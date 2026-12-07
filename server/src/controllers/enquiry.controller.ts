import type { RequestHandler } from "express";

import { createEnquiry } from "../services/enquiry.service.js";
import type { EnquiryInput } from "../validators/enquiry.schema.js";

export const submitEnquiry: RequestHandler = async (req, res, next) => {
  try {
    const input = req.body as EnquiryInput;

    const enquiry = await createEnquiry(input);

    res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};
