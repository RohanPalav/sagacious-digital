import "dotenv/config";

import { prisma } from "../config/prisma.js";
import { hashPassword } from "../utils/password.js";

async function createSuperAdmin(): Promise<void> {
  const name = process.env.INITIAL_ADMIN_NAME?.trim();
  const email = process.env.INITIAL_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.INITIAL_ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "INITIAL_ADMIN_NAME, INITIAL_ADMIN_EMAIL and INITIAL_ADMIN_PASSWORD are required.",
    );
  }

  if (name.length < 2 || name.length > 150) {
    throw new Error("Administrator name must contain 2 to 150 characters.");
  }

  if (email.length > 191 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please provide a valid administrator email address.");
  }

  if (password.length < 12 || password.length > 128) {
    throw new Error("The initial password must contain 12 to 128 characters.");
  }

  const existingAdmin = await prisma.admin.findFirst({
    select: {
      id: true,
    },
  });

  if (existingAdmin) {
    throw new Error(
      "An administrator already exists. Initial Super Admin creation is disabled.",
    );
  }

  const existingEmail = await prisma.admin.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existingEmail) {
    throw new Error("An administrator with this email already exists.");
  }

  const passwordHash = await hashPassword(password);

  const admin = await prisma.admin.create({
    data: {
      name,
      email,
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  console.log("Initial Super Admin created successfully.");
  console.log({
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  });
}

async function main(): Promise<void> {
  try {
    await prisma.$connect();
    await createSuperAdmin();
  } catch (error) {
    console.error(
      "Super Admin creation failed:",
      error instanceof Error ? error.message : error,
    );

    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

void main();
