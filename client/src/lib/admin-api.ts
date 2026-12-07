const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export type AdminRole = "SUPER_ADMIN" | "SERVICE_ADMIN";

export type ServiceCategory =
  | "SOFTWARE_SOLUTIONS"
  | "HARDWARE_IT"
  | "ARTIFICIAL_INTELLIGENCE"
  | "CLOUD_SOLUTIONS"
  | "MOBILE_APPLICATIONS"
  | "DIGITAL_MARKETING";

export type EnquiryStatus = "NEW" | "IN_PROGRESS" | "RESOLVED";

export const SERVICE_OPTIONS: {
  value: ServiceCategory;
  label: string;
}[] = [
  { value: "SOFTWARE_SOLUTIONS", label: "Software Solutions" },
  { value: "HARDWARE_IT", label: "Hardware & IT" },
  { value: "ARTIFICIAL_INTELLIGENCE", label: "Artificial Intelligence" },
  { value: "CLOUD_SOLUTIONS", label: "Cloud Solutions" },
  { value: "MOBILE_APPLICATIONS", label: "Mobile Applications" },
  { value: "DIGITAL_MARKETING", label: "Digital Marketing" },
];

export const SERVICE_LABELS: Record<ServiceCategory, string> = {
  SOFTWARE_SOLUTIONS: "Software Solutions",
  HARDWARE_IT: "Hardware & IT",
  ARTIFICIAL_INTELLIGENCE: "Artificial Intelligence",
  CLOUD_SOLUTIONS: "Cloud Solutions",
  MOBILE_APPLICATIONS: "Mobile Applications",
  DIGITAL_MARKETING: "Digital Marketing",
};

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  managedService: ServiceCategory | null;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface DashboardData {
  statistics: {
    total: number;
    new: number;
    inProgress: number;
    resolved: number;
  };
  recentEnquiries: {
    id: string;
    fullName: string;
    email: string;
    service: string;
    status: EnquiryStatus;
    createdAt: string;
  }[];
  serviceBreakdown: {
    service: string;
    count: number;
  }[];
}

export interface Enquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  message?: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryNote {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  admin: {
    id: string;
    name: string;
    email: string;
  };
}

export interface EnquiryActivity {
  id: string;
  action: string;
  description: string | null;
  oldStatus: EnquiryStatus | null;
  newStatus: EnquiryStatus | null;
  createdAt: string;
  admin: {
    id: string;
    name: string;
  } | null;
}

export interface EnquiryDetails extends Enquiry {
  message: string;
  notes: EnquiryNote[];
  activities: EnquiryActivity[];
}

export interface EnquiryListResponse {
  items: Enquiry[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface EnquiryListOptions {
  page: number;
  limit: number;
  search?: string;
  status?: EnquiryStatus;
  service?: string;
  sortBy?: "createdAt" | "updatedAt" | "fullName";
  sortOrder?: "asc" | "desc";
}

export interface Administrator {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  managedService: ServiceCategory | null;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateAdministratorInput {
  name: string;
  email: string;
  password: string;
  managedService: ServiceCategory;
}

export interface UpdateProfileInput {
  name: string;
  email: string;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export interface ResetAdministratorPasswordInput {
  newPassword: string;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function adminRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  headers.set("Accept", "application/json");

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/admin${endpoint}`, {
      ...options,
      headers,
      credentials: "include",
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Unable to connect to the server. Please check whether the backend is running.",
      0,
    );
  }

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      result?.message || "Something went wrong. Please try again.",
      response.status,
    );
  }

  return result as T;
}

// Authentication

export async function loginAdmin(email: string, password: string) {
  return adminRequest<ApiResponse<{ admin: AdminUser; expiresAt: string }>>(
    "/auth/login",
    {
      method: "POST",
      body: JSON.stringify({ email, password }),
    },
  );
}

export async function logoutAdmin() {
  return adminRequest<ApiResponse<null>>("/auth/logout", {
    method: "POST",
  });
}

export async function getCurrentAdmin() {
  return adminRequest<ApiResponse<{ admin: AdminUser }>>("/auth/me");
}

// Dashboard

export async function getDashboard() {
  return adminRequest<ApiResponse<DashboardData>>("/dashboard");
}

// Enquiry list

export async function getEnquiries(options: EnquiryListOptions) {
  const params = new URLSearchParams();

  params.set("page", String(options.page));
  params.set("limit", String(options.limit));
  params.set("sortBy", options.sortBy || "createdAt");
  params.set("sortOrder", options.sortOrder || "desc");

  if (options.search?.trim()) {
    params.set("search", options.search.trim());
  }

  if (options.status) {
    params.set("status", options.status);
  }

  if (options.service) {
    params.set("service", options.service);
  }

  return adminRequest<ApiResponse<EnquiryListResponse>>(
    `/enquiries?${params.toString()}`,
  );
}

// Enquiry details

export async function getEnquiry(id: string) {
  return adminRequest<ApiResponse<EnquiryDetails>>(
    `/enquiries/${encodeURIComponent(id)}`,
  );
}

// Update enquiry status

export async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  return adminRequest<ApiResponse<unknown>>(
    `/enquiries/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    },
  );
}

// Add an internal enquiry note

export async function addEnquiryNote(id: string, content: string) {
  return adminRequest<ApiResponse<unknown>>(
    `/enquiries/${encodeURIComponent(id)}/notes`,
    {
      method: "POST",
      body: JSON.stringify({ content }),
    },
  );
}

// Administrator management

export async function getAdministrators() {
  return adminRequest<ApiResponse<Administrator[]>>("/administrators");
}

export async function createAdministrator(input: CreateAdministratorInput) {
  return adminRequest<ApiResponse<Administrator>>("/administrators", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateAdministratorStatus(id: string, isActive: boolean) {
  return adminRequest<ApiResponse<Administrator>>(
    `/administrators/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({ isActive }),
    },
  );
}

export async function resetAdministratorPassword(
  id: string,
  input: ResetAdministratorPasswordInput,
) {
  return adminRequest<ApiResponse<null>>(
    `/administrators/${encodeURIComponent(id)}/password`,
    {
      method: "PATCH",
      body: JSON.stringify(input),
    },
  );
}

// Own profile

export async function updateOwnProfile(input: UpdateProfileInput) {
  return adminRequest<ApiResponse<AdminUser>>("/profile", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function changeOwnPassword(input: ChangePasswordInput) {
  return adminRequest<ApiResponse<null>>("/profile/password", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
