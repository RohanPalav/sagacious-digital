import type { ServiceCategory } from "../generated/prisma/client.js";

export const SERVICE_LABELS: Record<ServiceCategory, string> = {
  SOFTWARE_SOLUTIONS: "Software Solutions",
  HARDWARE_IT: "Hardware & IT",
  ARTIFICIAL_INTELLIGENCE: "Artificial Intelligence",
  CLOUD_SOLUTIONS: "Cloud Solutions",
  MOBILE_APPLICATIONS: "Mobile Applications",
  DIGITAL_MARKETING: "Digital Marketing",
};

export function getManagedServiceLabel(
  managedService: ServiceCategory | null,
): string | null {
  if (!managedService) {
    return null;
  }

  return SERVICE_LABELS[managedService];
}