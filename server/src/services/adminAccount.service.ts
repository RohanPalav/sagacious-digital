import type { ServiceCategory } from "../generated/prisma/client.js";

import { prisma } from "../config/prisma.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

export async function listAdministrators() {
  return prisma.admin.findMany({
    orderBy: [{ role: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      managedService: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function createAdministrator(input: {
  name: string;
  email: string;
  password: string;
  managedService: ServiceCategory;
}) {
  const passwordHash = await hashPassword(input.password);

  return prisma.admin.create({
    data: {
      name: input.name,
      email: input.email.toLowerCase(),
      passwordHash,
      role: "SERVICE_ADMIN",
      managedService: input.managedService,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      managedService: true,
      isActive: true,
      createdAt: true,
    },
  });
}

export async function updateAdministratorStatus(
  targetAdminId: string,
  currentAdminId: string,
  isActive: boolean,
) {
  if (targetAdminId === currentAdminId) {
    return { error: "SELF_DEACTIVATION" as const };
  }

  return prisma.$transaction(
    async (transaction) => {
      const target = await transaction.admin.findUnique({
        where: { id: targetAdminId },
        select: {
          id: true,
          role: true,
          managedService: true,
          isActive: true,
        },
      });

      if (!target) {
        return { error: "NOT_FOUND" as const };
      }

      if (target.isActive === isActive) {
        return {
          error: null,
          unchanged: true as const,
          administrator: target,
        };
      }

      if (!isActive && target.role === "SUPER_ADMIN") {
        const activeSuperAdmins = await transaction.admin.count({
          where: {
            role: "SUPER_ADMIN",
            isActive: true,
          },
        });

        if (activeSuperAdmins <= 1) {
          return { error: "LAST_ACTIVE_SUPER_ADMIN" as const };
        }
      }

      const administrator = await transaction.admin.update({
        where: { id: targetAdminId },
        data: { isActive },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          managedService: true,
          isActive: true,
          updatedAt: true,
        },
      });

      if (!isActive) {
        await transaction.adminSession.updateMany({
          where: {
            adminId: targetAdminId,
            revokedAt: null,
          },
          data: {
            revokedAt: new Date(),
          },
        });
      }

      return {
        error: null,
        unchanged: false as const,
        administrator,
      };
    },
    {
      isolationLevel: "Serializable",
    },
  );
}

export async function updateAdministratorProfile(
  adminId: string,
  input: { name: string; email: string },
) {
  return prisma.admin.update({
    where: { id: adminId },
    data: {
      name: input.name,
      email: input.email.toLowerCase(),
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      managedService: true,
      isActive: true,
    },
  });
}

export async function changeAdministratorPassword(
  adminId: string,
  currentPassword: string,
  newPassword: string,
) {
  const administrator = await prisma.admin.findUnique({
    where: { id: adminId },
    select: {
      id: true,
      passwordHash: true,
    },
  });

  if (!administrator) {
    return { error: "NOT_FOUND" as const };
  }

  const passwordMatches = await verifyPassword(
    currentPassword,
    administrator.passwordHash,
  );

  if (!passwordMatches) {
    return { error: "INVALID_CURRENT_PASSWORD" as const };
  }

  const passwordHash = await hashPassword(newPassword);

  await prisma.$transaction(async (transaction) => {
    await transaction.admin.update({
      where: { id: adminId },
      data: { passwordHash },
    });

    // Revoke every existing session, including the current one.
    await transaction.adminSession.updateMany({
      where: {
        adminId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  });

  return { error: null as null };
}

export async function resetAdministratorPassword(
  targetAdminId: string,
  currentAdminId: string,
  newPassword: string,
) {
  if (targetAdminId === currentAdminId) {
    return { error: "SELF_RESET" as const };
  }

  const administrator = await prisma.admin.findUnique({
    where: { id: targetAdminId },
    select: { id: true },
  });

  if (!administrator) {
    return { error: "NOT_FOUND" as const };
  }

  const passwordHash = await hashPassword(newPassword);

  await prisma.$transaction(async (transaction) => {
    await transaction.admin.update({
      where: { id: targetAdminId },
      data: { passwordHash },
    });

    // Invalidate all sessions belonging to the target administrator.
    await transaction.adminSession.updateMany({
      where: {
        adminId: targetAdminId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  });

  return { error: null as null };
}
