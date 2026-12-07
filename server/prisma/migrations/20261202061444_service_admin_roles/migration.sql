
-- Add the service assignment column.
ALTER TABLE `Admin`
ADD COLUMN `managedService` ENUM(
  'SOFTWARE_SOLUTIONS',
  'HARDWARE_IT',
  'ARTIFICIAL_INTELLIGENCE',
  'CLOUD_SOLUTIONS',
  'MOBILE_APPLICATIONS',
  'DIGITAL_MARKETING'
) NULL;

-- Revoke existing sessions belonging to legacy ADMIN accounts.
-- They must log in again under the new role and service assignment.
UPDATE `AdminSession` AS session
INNER JOIN `Admin` AS admin
  ON admin.id = session.adminId
SET session.revokedAt = CURRENT_TIMESTAMP(3)
WHERE admin.role = 'ADMIN'
  AND session.revokedAt IS NULL;

-- Temporarily use VARCHAR so the old enum values can be converted safely.
ALTER TABLE `Admin`
MODIFY COLUMN `role` VARCHAR(32) NOT NULL DEFAULT 'SERVICE_ADMIN';

-- Convert existing regular administrators to service administrators.
-- The existing administrator account will initially manage Software Solutions.
UPDATE `Admin`
SET
  `role` = 'SERVICE_ADMIN',
  `managedService` = 'SOFTWARE_SOLUTIONS'
WHERE `role` = 'ADMIN';

-- Restore the final role enum.
ALTER TABLE `Admin`
MODIFY COLUMN `role` ENUM('SUPER_ADMIN', 'SERVICE_ADMIN')
NOT NULL DEFAULT 'SERVICE_ADMIN';

-- Add indexes.
CREATE UNIQUE INDEX `Admin_role_managedService_key`
ON `Admin`(`role`, `managedService`);

CREATE INDEX `Enquiry_service_createdAt_idx`
ON `Enquiry`(`service`, `createdAt`);
