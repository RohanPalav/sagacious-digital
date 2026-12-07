import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

import { EnquiryStatus } from "../generated/prisma/client.js";

import {
  getDashboardData,
  getEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  addEnquiryNote,
} from "../services/admin.service.js";

const enquiryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().max(191).optional(),
  status: z.nativeEnum(EnquiryStatus).optional(),
  service: z.string().trim().max(100).optional(),
  sortBy: z.enum(["createdAt", "updatedAt", "fullName"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

const updateStatusSchema = z.object({
  status: z.nativeEnum(EnquiryStatus),
});

const createNoteSchema = z.object({
  content: z.string().trim().min(1).max(5000),
});

function getParamId(req: Request, res: Response): string | null {
  const id = req.params.id;

  if (typeof id !== "string" || !id.trim()) {
    res.status(400).json({
      success: false,
      message: "Invalid enquiry ID.",
    });
    return null;
  }

  return id;
}

function requireAdmin(req: Request, res: Response) {
  if (!req.admin) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
    return null;
  }

  return req.admin;
}

export async function getDashboard(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const admin = requireAdmin(req, res);
    if (!admin) return;

    const dashboard = await getDashboardData(admin);

    res.status(200).json({
      success: true,
      data: dashboard,
    });
  } catch (error) {
    next(error);
  }
}

export async function listEnquiries(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const admin = requireAdmin(req, res);
    if (!admin) return;

    const parsed = enquiryQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Invalid enquiry filters.",
        errors: parsed.error.flatten(),
      });
      return;
    }

    const result = await getEnquiries(parsed.data, admin);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function getEnquiryDetails(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const admin = requireAdmin(req, res);
    if (!admin) return;

    const id = getParamId(req, res);
    if (!id) return;

    const enquiry = await getEnquiryById(id, admin);

    if (!enquiry) {
      res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
}

export async function changeEnquiryStatus(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const admin = requireAdmin(req, res);
    if (!admin) return;

    const id = getParamId(req, res);
    if (!id) return;

    const parsed = updateStatusSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
        errors: parsed.error.flatten(),
      });
      return;
    }

    const result = await updateEnquiryStatus(id, admin, parsed.data.status);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: result.unchanged
        ? "The enquiry already has this status."
        : "Enquiry status updated successfully.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function createEnquiryNote(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const admin = requireAdmin(req, res);
    if (!admin) return;

    const id = getParamId(req, res);
    if (!id) return;

    const parsed = createNoteSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Invalid note content.",
        errors: parsed.error.flatten(),
      });
      return;
    }

    const result = await addEnquiryNote(id, admin, parsed.data.content);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
      return;
    }

    res.status(201).json({
      success: true,
      message: "Note added successfully.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}
