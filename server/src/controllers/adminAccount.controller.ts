import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

import { ServiceCategory } from "../generated/prisma/client.js";

import {
  changeAdministratorPassword,
  createAdministrator,
  listAdministrators,
  resetAdministratorPassword,
  updateAdministratorProfile,
  updateAdministratorStatus,
} from "../services/adminAccount.service.js";

const createAdministratorSchema = z.object({
  name: z.string().trim().min(2).max(150),
  email: z
    .string()
    .trim()
    .email()
    .max(191)
    .transform((value) => value.toLowerCase()),
  password: z.string().min(12).max(128),
  managedService: z.nativeEnum(ServiceCategory),
});

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(150),
  email: z
    .string()
    .trim()
    .email()
    .max(191)
    .transform((value) => value.toLowerCase()),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  newPassword: z.string().min(12).max(128),
});

const resetAdministratorPasswordSchema = z.object({
  newPassword: z.string().min(12).max(128),
});

const updateStatusSchema = z.object({
  isActive: z.boolean(),
});

function getPrismaErrorCode(error: unknown): string | null {
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string"
  ) {
    return error.code;
  }

  return null;
}

export async function getAdministrators(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const administrators = await listAdministrators();

    res.status(200).json({
      success: true,
      data: administrators,
    });
  } catch (error) {
    next(error);
  }
}

export async function addAdministrator(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = createAdministratorSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Please check the administrator details.",
        errors: parsed.error.flatten(),
      });
      return;
    }

    const administrator = await createAdministrator(parsed.data);

    res.status(201).json({
      success: true,
      message: "Service administrator created successfully.",
      data: administrator,
    });
  } catch (error) {
    if (getPrismaErrorCode(error) === "P2002") {
      res.status(409).json({
        success: false,
        message:
          "An administrator with this email or service assignment already exists.",
      });
      return;
    }

    next(error);
  }
}

export async function changeAdministratorStatus(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const targetAdminId = req.params.id;
    const currentAdminId = req.admin?.id;

    if (typeof targetAdminId !== "string" || !targetAdminId.trim()) {
      res.status(400).json({
        success: false,
        message: "Invalid administrator ID.",
      });
      return;
    }

    if (!currentAdminId) {
      res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
      return;
    }

    const parsed = updateStatusSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "A valid account status is required.",
        errors: parsed.error.flatten(),
      });
      return;
    }

    const result = await updateAdministratorStatus(
      targetAdminId,
      currentAdminId,
      parsed.data.isActive,
    );

    if (result.error === "SELF_DEACTIVATION") {
      res.status(400).json({
        success: false,
        message: "You cannot deactivate your own administrator account.",
      });
      return;
    }

    if (result.error === "NOT_FOUND") {
      res.status(404).json({
        success: false,
        message: "Administrator not found.",
      });
      return;
    }

    if (result.error === "LAST_ACTIVE_SUPER_ADMIN") {
      res.status(409).json({
        success: false,
        message: "The last active Super Admin cannot be deactivated.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: result.unchanged
        ? "The administrator account already has this status."
        : "Administrator status updated successfully.",
      data: result.administrator,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateOwnProfile(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const adminId = req.admin?.id;

    if (!adminId) {
      res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
      return;
    }

    const parsed = updateProfileSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Please check your profile details.",
        errors: parsed.error.flatten(),
      });
      return;
    }

    const administrator = await updateAdministratorProfile(
      adminId,
      parsed.data,
    );

    res.status(200).json({
      success: true,
      message: "Your profile has been updated successfully.",
      data: administrator,
    });
  } catch (error) {
    if (getPrismaErrorCode(error) === "P2002") {
      res.status(409).json({
        success: false,
        message:
          "This email address is already associated with another account.",
      });
      return;
    }

    next(error);
  }
}

export async function updateOwnPassword(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const adminId = req.admin?.id;

    if (!adminId) {
      res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
      return;
    }

    const parsed = changePasswordSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Please check the password requirements.",
        errors: parsed.error.flatten(),
      });
      return;
    }

    if (parsed.data.currentPassword === parsed.data.newPassword) {
      res.status(400).json({
        success: false,
        message:
          "Your new password must be different from your current password.",
      });
      return;
    }

    const result = await changeAdministratorPassword(
      adminId,
      parsed.data.currentPassword,
      parsed.data.newPassword,
    );

    if (result.error === "INVALID_CURRENT_PASSWORD") {
      res.status(400).json({
        success: false,
        message: "Your current password is incorrect.",
      });
      return;
    }

    if (result.error === "NOT_FOUND") {
      res.status(404).json({
        success: false,
        message: "Administrator account not found.",
      });
      return;
    }

    // Password changes revoke all sessions, including the current session.
    res.clearCookie("admin_session", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/admin",
    });

    res.status(200).json({
      success: true,
      message: "Password changed successfully. Please log in again.",
    });
  } catch (error) {
    next(error);
  }
}

export async function resetAdministratorPasswordBySuperAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const targetAdminId = req.params.id;
    const currentAdminId = req.admin?.id;

    if (typeof targetAdminId !== "string" || !targetAdminId.trim()) {
      res.status(400).json({
        success: false,
        message: "Invalid administrator ID.",
      });
      return;
    }

    if (!currentAdminId) {
      res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
      return;
    }

    const parsed = resetAdministratorPasswordSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "The new password must contain between 12 and 128 characters.",
        errors: parsed.error.flatten(),
      });
      return;
    }

    const result = await resetAdministratorPassword(
      targetAdminId,
      currentAdminId,
      parsed.data.newPassword,
    );

    if (result.error === "SELF_RESET") {
      res.status(400).json({
        success: false,
        message:
          "You cannot reset your own password from administrator management. Use My Profile instead.",
      });
      return;
    }

    if (result.error === "NOT_FOUND") {
      res.status(404).json({
        success: false,
        message: "Administrator not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message:
        "Administrator password reset successfully. All existing sessions have been revoked.",
      data: null,
    });
  } catch (error) {
    next(error);
  }
}
