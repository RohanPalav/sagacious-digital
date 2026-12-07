import type { AdminRole, ServiceCategory } from "../generated/prisma/client.js";

declare global {
  namespace Express {
    interface Request {
      admin?: {
        id: string;
        name: string;
        email: string;
        role: AdminRole;
        managedService: ServiceCategory | null;
      };
    }
  }
}

export {};
