import { createHash, randomBytes } from "node:crypto";

import { prisma } from "../config/prisma.js";
import { verifyPassword } from "../utils/password.js";

const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

function hashSessionToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function loginAdmin(email: string, password: string) {
  const admin = await prisma.admin.findUnique({
    where: {
      email: email.toLowerCase(),
    },
  });

  if (!admin || !admin.isActive) {
    return null;
  }

  // A Service Administrator must have an assigned service.
  if (admin.role === "SERVICE_ADMIN" && !admin.managedService) {
    return null;
  }

  const passwordMatches = await verifyPassword(password, admin.passwordHash);

  if (!passwordMatches) {
    return null;
  }

  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  await prisma.adminSession.create({
    data: {
      tokenHash: hashSessionToken(token),
      adminId: admin.id,
      expiresAt,
    },
  });

  return {
    token,
    expiresAt,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      managedService: admin.managedService,
    },
  };
}

export async function getAdminFromSession(token: string) {
  const tokenHash = hashSessionToken(token);

  const session = await prisma.adminSession.findFirst({
    where: {
      tokenHash,
      revokedAt: null,
      expiresAt: {
        gt: new Date(),
      },
      admin: {
        isActive: true,
      },
    },
    select: {
      id: true,
      admin: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          managedService: true,
          isActive: true,
        },
      },
    },
  });

  if (!session || !session.admin.isActive) {
    return null;
  }

  // Do not establish a session for an incorrectly configured service admin.
  if (session.admin.role === "SERVICE_ADMIN" && !session.admin.managedService) {
    return null;
  }

  return {
    sessionId: session.id,
    admin: {
      id: session.admin.id,
      name: session.admin.name,
      email: session.admin.email,
      role: session.admin.role,
      managedService: session.admin.managedService,
    },
  };
}

export async function revokeAdminSession(token: string): Promise<void> {
  const tokenHash = hashSessionToken(token);

  await prisma.adminSession.updateMany({
    where: {
      tokenHash,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });
}
