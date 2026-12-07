import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import enquiryRoutes from "./routes/enquiry.routes.js";
import adminAuthRoutes from "./routes/adminAuth.routes.js";
import adminRoutes from "./routes/admin.routes.js";

import type { ErrorRequestHandler } from "express";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  }),
);

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Sagacious Digital API is running.",
    timestamp: new Date().toISOString(),
  });
});

// Public website enquiry submission.
app.use("/api/enquiries", enquiryRoutes);

// Administrator authentication.
app.use("/api/admin/auth", adminAuthRoutes);

// Protected administrator dashboard and enquiry management.
app.use("/api/admin", adminRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "The requested API endpoint was not found.",
  });
});

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error("API Error:", error);

  res.status(500).json({
    success: false,
    message: "An unexpected server error occurred. Please try again later.",
  });
};

app.use(errorHandler);

export default app;
