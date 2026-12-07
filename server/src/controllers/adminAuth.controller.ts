import type { RequestHandler } from "express";

import {
  loginAdmin,
  revokeAdminSession,
} from "../services/adminAuth.service.js";

const COOKIE_NAME = "admin_session";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/api/admin",
};

export const login: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    const result = await loginAdmin(email, password);

    if (!result) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
      return;
    }

    res.cookie(COOKIE_NAME, result.token, {
      ...COOKIE_OPTIONS,
      expires: result.expiresAt,
    });

    res.status(200).json({
      success: true,
      message: "You have logged in successfully.",
      data: {
        admin: result.admin,
        expiresAt: result.expiresAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout: RequestHandler = async (req, res, next) => {
  try {
    const token = req.cookies?.[COOKIE_NAME];

    if (typeof token === "string") {
      await revokeAdminSession(token);
    }

    res.clearCookie(COOKIE_NAME, COOKIE_OPTIONS);

    res.status(200).json({
      success: true,
      message: "You have been logged out successfully.",
    });
  } catch (error) {
    next(error);
  }
};

export const getCurrentAdmin: RequestHandler = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      admin: req.admin,
    },
  });
};
