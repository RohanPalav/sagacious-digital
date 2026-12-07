import { Router } from "express";

import {
  changeEnquiryStatus,
  createEnquiryNote,
  getDashboard,
  getEnquiryDetails,
  listEnquiries,
} from "../controllers/admin.controller.js";

import {
  addAdministrator,
  changeAdministratorStatus,
  getAdministrators,
  resetAdministratorPasswordBySuperAdmin,
  updateOwnPassword,
  updateOwnProfile,
} from "../controllers/adminAccount.controller.js";

import {
  authenticateAdmin,
  requireRole,
  verifyAdminOrigin,
} from "../middleware/authenticateAdmin.js";

const router = Router();

// Every route requires an authenticated administrator.
router.use(authenticateAdmin);

// Dashboard.
router.get("/dashboard", getDashboard);

// Administrator management: Super Admin only.
router.get("/administrators", requireRole("SUPER_ADMIN"), getAdministrators);

router.post(
  "/administrators",
  verifyAdminOrigin,
  requireRole("SUPER_ADMIN"),
  addAdministrator,
);

router.patch(
  "/administrators/:id/status",
  verifyAdminOrigin,
  requireRole("SUPER_ADMIN"),
  changeAdministratorStatus,
);

router.patch(
  "/administrators/:id/password",
  verifyAdminOrigin,
  requireRole("SUPER_ADMIN"),
  resetAdministratorPasswordBySuperAdmin,
);

// Own profile: available to both administrator roles.
router.patch("/profile", verifyAdminOrigin, updateOwnProfile);

router.post("/profile/password", verifyAdminOrigin, updateOwnPassword);

// Enquiry management.
router.get("/enquiries", listEnquiries);
router.get("/enquiries/:id", getEnquiryDetails);

// Enquiry status and internal notes.
router.patch("/enquiries/:id/status", verifyAdminOrigin, changeEnquiryStatus);

router.post("/enquiries/:id/notes", verifyAdminOrigin, createEnquiryNote);

export default router;
