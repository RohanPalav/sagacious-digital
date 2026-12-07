import { prisma } from "../config/prisma.js";

import type { EnquiryStatus } from "../generated/prisma/client.js";
import type { Request } from "express";

import { getManagedServiceLabel } from "../constants/services.js";

type AdminContext = NonNullable<Request["admin"]>;

interface EnquiryListOptions {
  page: number;
  limit: number;
  search?: string;
  status?: EnquiryStatus;
  service?: string;
  sortBy: "createdAt" | "updatedAt" | "fullName";
  sortOrder: "asc" | "desc";
}

function getServiceScope(admin: AdminContext): string | undefined {
  if (admin.role === "SUPER_ADMIN") {
    return undefined;
  }

  return getManagedServiceLabel(admin.managedService) ?? undefined;
}

export async function getDashboardData(admin: AdminContext) {
  const serviceScope = getServiceScope(admin);

  const where = serviceScope ? { service: serviceScope } : {};

  const [
    total,
    newCount,
    inProgress,
    resolved,
    recentEnquiries,
    serviceBreakdown,
  ] = await Promise.all([
    prisma.enquiry.count({ where }),

    prisma.enquiry.count({
      where: { ...where, status: "NEW" },
    }),

    prisma.enquiry.count({
      where: { ...where, status: "IN_PROGRESS" },
    }),

    prisma.enquiry.count({
      where: { ...where, status: "RESOLVED" },
    }),

    prisma.enquiry.findMany({
      where,
      take: 8,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        email: true,
        service: true,
        status: true,
        createdAt: true,
      },
    }),

    prisma.enquiry.groupBy({
      by: ["service"],
      where,
      _count: { _all: true },
      orderBy: { _count: { service: "desc" } },
    }),
  ]);

  return {
    statistics: {
      total,
      new: newCount,
      inProgress,
      resolved,
    },
    recentEnquiries,
    serviceBreakdown: serviceBreakdown.map((item) => ({
      service: item.service,
      count: item._count._all,
    })),
  };
}

export async function getEnquiries(
  options: EnquiryListOptions,
  admin: AdminContext,
) {
  const { page, limit, search, status, service, sortBy, sortOrder } = options;

  const serviceScope = getServiceScope(admin);

  // Service administrators are always restricted to their assignment.
  // The optional service query parameter can never override that scope.
  const where = {
    ...(serviceScope ? { service: serviceScope } : service ? { service } : {}),
    ...(status ? { status } : {}),
    ...(search
      ? {
          OR: [
            { fullName: { contains: search } },
            { email: { contains: search } },
            { phone: { contains: search } },
            { company: { contains: search } },
          ],
        }
      : {}),
  };

  const orderBy =
    sortBy === "fullName"
      ? { fullName: sortOrder }
      : sortBy === "updatedAt"
        ? { updatedAt: sortOrder }
        : { createdAt: sortOrder };

  const [items, total] = await prisma.$transaction([
    prisma.enquiry.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        company: true,
        service: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    }),

    prisma.enquiry.count({ where }),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getEnquiryById(id: string, admin: AdminContext) {
  const serviceScope = getServiceScope(admin);

  return prisma.enquiry.findFirst({
    where: {
      id,
      ...(serviceScope ? { service: serviceScope } : {}),
    },
    include: {
      notes: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          content: true,
          createdAt: true,
          updatedAt: true,
          admin: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      },
      activities: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          action: true,
          description: true,
          oldStatus: true,
          newStatus: true,
          createdAt: true,
          admin: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });
}

export async function updateEnquiryStatus(
  enquiryId: string,
  admin: AdminContext,
  newStatus: EnquiryStatus,
) {
  const serviceScope = getServiceScope(admin);

  return prisma.$transaction(async (transaction) => {
    const existing = await transaction.enquiry.findFirst({
      where: {
        id: enquiryId,
        ...(serviceScope ? { service: serviceScope } : {}),
      },
      select: {
        id: true,
        status: true,
      },
    });

    if (!existing) {
      return null;
    }

    if (existing.status === newStatus) {
      return {
        unchanged: true as const,
        enquiry: existing,
      };
    }

    const updated = await transaction.enquiry.update({
      where: { id: enquiryId },
      data: { status: newStatus },
      select: {
        id: true,
        status: true,
        updatedAt: true,
      },
    });

    await transaction.enquiryActivity.create({
      data: {
        action: "STATUS_CHANGED",
        description: `Enquiry status changed from ${existing.status} to ${newStatus}.`,
        oldStatus: existing.status,
        newStatus,
        enquiryId,
        adminId: admin.id,
      },
    });

    return {
      unchanged: false as const,
      enquiry: updated,
    };
  });
}

export async function addEnquiryNote(
  enquiryId: string,
  admin: AdminContext,
  content: string,
) {
  const serviceScope = getServiceScope(admin);

  return prisma.$transaction(async (transaction) => {
    const enquiry = await transaction.enquiry.findFirst({
      where: {
        id: enquiryId,
        ...(serviceScope ? { service: serviceScope } : {}),
      },
      select: { id: true },
    });

    if (!enquiry) {
      return null;
    }

    const note = await transaction.enquiryNote.create({
      data: {
        content,
        enquiryId,
        adminId: admin.id,
      },
      select: {
        id: true,
        content: true,
        createdAt: true,
        admin: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    await transaction.enquiryActivity.create({
      data: {
        action: "NOTE_ADDED",
        description: "An internal note was added to this enquiry.",
        enquiryId,
        adminId: admin.id,
      },
    });

    return note;
  });
}
