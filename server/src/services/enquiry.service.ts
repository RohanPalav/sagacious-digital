import { prisma } from "../config/prisma.js";
import type { EnquiryInput } from "../validators/enquiry.schema.js";

export async function createEnquiry(input: EnquiryInput) {
  return prisma.$transaction(async (transaction) => {
    const enquiry = await transaction.enquiry.create({
      data: {
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        company: input.company ?? null,
        service: input.service,
        message: input.message,
      },
      select: {
        id: true,
        status: true,
        createdAt: true,
      },
    });

    await transaction.enquiryActivity.create({
      data: {
        action: "ENQUIRY_CREATED",
        description: "Enquiry submitted through the website.",
        enquiryId: enquiry.id,
        newStatus: "NEW",
      },
    });

    return enquiry;
  });
}
