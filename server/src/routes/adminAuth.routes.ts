import { Router } from "express";
import rateLimit, { ipKeyGenerator } from "express-rate-limit";
import { z } from "zod";

import {
  getCurrentAdmin,
  login,
  logout,
} from "../controllers/adminAuth.controller.js";

import {
  authenticateAdmin,
  verifyAdminOrigin,
} from "../middleware/authenticateAdmin.js";

import { validateRequest } from "../middleware/validateRequest.js";

const router = Router();

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(191)
    .transform((value) => value.toLowerCase()),

  password: z
    .string()
    .min(1, "Password is required.")
    .max(128, "Password is too long."),
});

// General protection: limits failed login attempts from one IP.
const globalLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message:
      "Too many login attempts from this network. Please try again later.",
  },
});

// Account-specific protection: limits failed attempts for an
// individual administrator email from a particular IP.
const accountLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,

  keyGenerator: (req) => {
    const ip = ipKeyGenerator(
      req.ip ?? req.socket.remoteAddress ?? "127.0.0.1",
    );

    const email =
      typeof req.body?.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "unknown";

    return `${ip}:${email}`;
  },

  message: {
    success: false,
    message:
      "Too many failed login attempts for this account. Please try again later.",
  },
});

// Authentication endpoints.
router.post(
  "/login",
  verifyAdminOrigin,
  globalLoginLimiter,
  validateRequest(loginSchema),
  accountLoginLimiter,
  login,
);

router.post("/logout", verifyAdminOrigin, authenticateAdmin, logout);

router.get("/me", authenticateAdmin, getCurrentAdmin);

export default router;
