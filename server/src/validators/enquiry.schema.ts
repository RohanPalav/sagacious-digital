import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(150, "Name cannot exceed 150 characters."),

  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(191, "Email address is too long.")
    .transform((value) => value.toLowerCase()),

  phone: z
    .string()
    .trim()
    .min(7, "Please provide a valid phone number.")
    .max(30, "Phone number is too long.")
    .regex(/^[0-9+\-().\s]+$/, "Phone number contains invalid characters."),

  company: z
    .string()
    .trim()
    .max(191, "Company name cannot exceed 191 characters.")
    .optional()
    .transform((value) => value || undefined),

  service: z.enum([
    "Software Solutions",
    "Hardware & IT",
    "Artificial Intelligence",
    "Cloud Solutions",
    "Mobile Applications",
    "Digital Marketing",
  ]),

  message: z
    .string()
    .trim()
    .min(20, "Message must contain at least 20 characters.")
    .max(5000, "Message cannot exceed 5000 characters."),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
