import { Router } from "express";
import rateLimit from "express-rate-limit";

import { submitEnquiry } from "../controllers/enquiry.controller.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { enquirySchema } from "../validators/enquiry.schema.js";

const router = Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many enquiry submissions. Please try again later.",
  },
});

router.post("/", enquiryLimiter, validateRequest(enquirySchema), submitEnquiry);

export default router;
