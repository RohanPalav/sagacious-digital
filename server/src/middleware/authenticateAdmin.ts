import type { RequestHandler } from "express";
import type { AdminRole } from "../generated/prisma/client.js";

import { getAdminFromSession } from "../services/adminAuth.service.js";

export const authenticateAdmin: RequestHandler = async (req, res, next) => {
  try {
    const token = req.cookies?.admin_session;

    if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) {
      res.status(401).json({
        success: false,
        message: "Authentication is required.",
      });
      return;
    }

    const session = await getAdminFromSession(token);

    if (!session) {
      res.clearCookie("admin_session", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/api/admin",
      });

      res.status(401).json({
        success: false,
        message: "Your session has expired. Please log in again.",
      });
      return;
    }

    const { admin } = session;

    // A service administrator without an assignment must never receive
    // unrestricted access.
    if (admin.role === "SERVICE_ADMIN" && admin.managedService === null) {
      res.clearCookie("admin_session", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/api/admin",
      });

      res.status(403).json({
        success: false,
        message:
          "This account has no assigned service. Contact the Super Admin.",
      });
      return;
    }

    req.admin = admin;

    next();
  } catch (error) {
    next(error);
  }
};

export function requireRole(...allowedRoles: AdminRole[]): RequestHandler {
  return (req, res, next) => {
    if (!req.admin || !allowedRoles.includes(req.admin.role)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to perform this action.",
      });
      return;
    }

    next();
  };
}

export const verifyAdminOrigin: RequestHandler = (req, res, next) => {
  const allowedOrigin = process.env.CLIENT_URL || "http://localhost:3000";
  const requestOrigin = req.get("origin");

  if (!requestOrigin || requestOrigin !== allowedOrigin) {
    res.status(403).json({
      success: false,
      message: "This request origin is not permitted.",
    });
    return;
  }

  next();
};
