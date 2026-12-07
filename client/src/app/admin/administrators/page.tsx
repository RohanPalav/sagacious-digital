"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  KeyRound,
  Loader2,
  Mail,
  Plus,
  RefreshCw,
  ShieldCheck,
  UserRound,
  UserRoundX,
  Users,
  X,
} from "lucide-react";

import {
  ApiError,
  createAdministrator,
  getAdministrators,
  getCurrentAdmin,
  resetAdministratorPassword,
  updateAdministratorStatus,
} from "@/lib/admin-api";

import type { Administrator, ServiceCategory } from "@/lib/admin-api";

type AdministratorRecord = Administrator & {
  managedService: ServiceCategory | null;
};

const SERVICE_OPTIONS: {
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

const SERVICE_LABELS: Record<ServiceCategory, string> = {
  SOFTWARE_SOLUTIONS: "Software Solutions",
  HARDWARE_IT: "Hardware & IT",
  ARTIFICIAL_INTELLIGENCE: "Artificial Intelligence",
  CLOUD_SOLUTIONS: "Cloud Solutions",
  MOBILE_APPLICATIONS: "Mobile Applications",
  DIGITAL_MARKETING: "Digital Marketing",
};

const INITIAL_FORM = {
  name: "",
  email: "",
  password: "",
  managedService: "" as ServiceCategory | "",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

function StatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
        isActive
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-slate-100 text-slate-500"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-500" : "bg-slate-400"
        }`}
      />
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

function RoleBadge({ role }: { role: Administrator["role"] }) {
  const isSuperAdmin = role === "SUPER_ADMIN";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
        isSuperAdmin
          ? "bg-violet-50 text-violet-700"
          : "bg-teal-50 text-teal-700"
      }`}
    >
      {isSuperAdmin ? (
        <ShieldCheck className="h-3.5 w-3.5" />
      ) : (
        <UserRound className="h-3.5 w-3.5" />
      )}
      {isSuperAdmin ? "Super Admin" : "Service Admin"}
    </span>
  );
}

export default function AdministratorsPage() {
  const [administrators, setAdministrators] = useState<AdministratorRecord[]>(
    [],
  );

  // Password reset state
  const [resetTarget, setResetTarget] = useState<AdministratorRecord | null>(
    null,
  );
  const [resetPassword, setResetPassword] = useState("");
  const [confirmResetPassword, setConfirmResetPassword] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetSuccess, setResetSuccess] = useState("");
  const [resetting, setResetting] = useState(false);

  const [currentAdminId, setCurrentAdminId] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [pageError, setPageError] = useState("");

  // Create administrator state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // Account status state
  const [updatingAdminId, setUpdatingAdminId] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");

  const loadAdministrators = useCallback(async (showRefresh = false) => {
    if (showRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setPageError("");

    try {
      const [adminResponse, currentAdminResponse] = await Promise.all([
        getAdministrators(),
        getCurrentAdmin(),
      ]);

      setAdministrators(adminResponse.data as AdministratorRecord[]);
      setCurrentAdminId(currentAdminResponse.data.admin.id);
    } catch (error) {
      setPageError(getErrorMessage(error));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function fetchAdministrators() {
      try {
        const [adminResponse, currentAdminResponse] = await Promise.all([
          getAdministrators(),
          getCurrentAdmin(),
        ]);

        if (active) {
          setAdministrators(adminResponse.data as AdministratorRecord[]);
          setCurrentAdminId(currentAdminResponse.data.admin.id);
          setPageError("");
        }
      } catch (error) {
        if (active) {
          setPageError(getErrorMessage(error));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void fetchAdministrators();

    return () => {
      active = false;
    };
  }, []);

  const assignedServices = useMemo(() => {
    return new Set(
      administrators
        .filter((admin) => admin.managedService)
        .map((admin) => admin.managedService as ServiceCategory),
    );
  }, [administrators]);

  const statistics = useMemo(() => {
    return {
      total: administrators.length,
      active: administrators.filter((admin) => admin.isActive).length,
      inactive: administrators.filter((admin) => !admin.isActive).length,
      serviceAdmins: administrators.filter(
        (admin) => admin.role === "SERVICE_ADMIN",
      ).length,
    };
  }, [administrators]);

  async function handleCreateAdministrator(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setFormError("");
    setFormSuccess("");

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    if (name.length < 2) {
      setFormError("Please enter a valid administrator name.");
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 12) {
      setFormError("The password must contain at least 12 characters.");
      return;
    }

    if (!form.managedService) {
      setFormError("Please assign a service to this administrator.");
      return;
    }

    if (assignedServices.has(form.managedService)) {
      setFormError("An administrator is already assigned to this service.");
      return;
    }

    setCreating(true);

    try {
      await createAdministrator({
        name,
        email,
        password: form.password,
        managedService: form.managedService,
      });

      setForm(INITIAL_FORM);
      setFormSuccess("Service administrator created successfully.");
      setShowCreateForm(false);

      await loadAdministrators(true);
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setCreating(false);
    }
  }

  async function handleStatusToggle(admin: AdministratorRecord) {
    const nextStatus = !admin.isActive;

    const confirmed = window.confirm(
      nextStatus
        ? `Are you sure you want to activate ${admin.name}'s account?`
        : `Are you sure you want to deactivate ${admin.name}'s account? They will no longer be able to sign in.`,
    );

    if (!confirmed) {
      return;
    }

    setUpdatingAdminId(admin.id);
    setActionError("");
    setActionSuccess("");

    try {
      const response = await updateAdministratorStatus(admin.id, nextStatus);

      const updatedAdmin = response.data as AdministratorRecord;

      setAdministrators((previous) =>
        previous.map((item) =>
          item.id === admin.id ? { ...item, ...updatedAdmin } : item,
        ),
      );

      setActionSuccess(
        response.message || "Administrator status updated successfully.",
      );
    } catch (error) {
      setActionError(getErrorMessage(error));
    } finally {
      setUpdatingAdminId("");
    }
  }

  async function handleResetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setResetError("");
    setResetSuccess("");

    if (!resetTarget) {
      return;
    }

    if (resetPassword.length < 12 || resetPassword.length > 128) {
      setResetError("The password must contain between 12 and 128 characters.");
      return;
    }

    if (resetPassword !== confirmResetPassword) {
      setResetError("The passwords do not match.");
      return;
    }

    const confirmed = window.confirm(
      `Reset the password for ${resetTarget.name}? Their existing sessions will be revoked.`,
    );

    if (!confirmed) {
      return;
    }

    setResetting(true);

    try {
      const response = await resetAdministratorPassword(resetTarget.id, {
        newPassword: resetPassword,
      });

      setResetSuccess(
        response.message || "Administrator password reset successfully.",
      );

      setResetTarget(null);
      setResetPassword("");
      setConfirmResetPassword("");
    } catch (error) {
      setResetError(getErrorMessage(error));
    } finally {
      setResetting(false);
    }
  }

  function closeCreateForm() {
    if (creating) {
      return;
    }

    setShowCreateForm(false);
    setForm(INITIAL_FORM);
    setFormError("");
  }

  function closeResetDialog() {
    if (resetting) {
      return;
    }

    setResetTarget(null);
    setResetPassword("");
    setConfirmResetPassword("");
    setResetError("");
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">
      {/* Page heading */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-teal-700">
            <Users className="h-4 w-4" />
            Access Management
          </div>

          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#273746]">
            Administrators
          </h1>

          <p className="mt-1.5 text-[15px] text-slate-500">
            Manage administrator accounts and service assignments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void loadAdministrators(true)}
            disabled={refreshing || loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => {
              setShowCreateForm(true);
              setFormError("");
              setFormSuccess("");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087f8c] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#066b76]"
          >
            <Plus className="h-4 w-4" />
            Add Administrator
          </button>
        </div>
      </div>

      {/* Feedback */}

      {(pageError ||
        actionError ||
        actionSuccess ||
        formSuccess ||
        resetSuccess) && (
        <div
          className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
            pageError || actionError
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {pageError || actionError ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          )}

          <span>
            {pageError ||
              actionError ||
              actionSuccess ||
              formSuccess ||
              resetSuccess}
          </span>
        </div>
      )}

      {/* Statistics */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-medium text-slate-600">
              Total administrators
            </span>
            <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-[#273746]">
            {statistics.total}
          </p>
          <p className="mt-1 text-xs text-slate-400">All registered accounts</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-medium text-slate-600">
              Active accounts
            </span>
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-[#273746]">
            {statistics.active}
          </p>
          <p className="mt-1 text-xs text-slate-400">Accounts with access</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-medium text-slate-600">
              Inactive accounts
            </span>
            <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600">
              <UserRoundX className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-[#273746]">
            {statistics.inactive}
          </p>
          <p className="mt-1 text-xs text-slate-400">Accounts without access</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-medium text-slate-600">
              Service administrators
            </span>
            <div className="rounded-xl bg-violet-50 p-2.5 text-violet-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-[#273746]">
            {statistics.serviceAdmins}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Assigned to individual services
          </p>
        </div>
      </div>

      {/* Create administrator form */}

      {showCreateForm && (
        <section className="overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-sm">
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-teal-50/50 px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-heading text-lg font-bold text-[#273746]">
                Create Service Administrator
              </h2>
              <p className="mt-1 text-[13px] text-slate-500">
                Create an account and assign responsibility for one service.
              </p>
            </div>

            <button
              type="button"
              onClick={closeCreateForm}
              disabled={creating}
              aria-label="Close form"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-slate-700 disabled:opacity-50"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form
            onSubmit={handleCreateAdministrator}
            className="space-y-5 p-5 sm:p-6"
          >
            {formError && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="admin-name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full name
                </label>
                <input
                  id="admin-name"
                  type="text"
                  value={form.name}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Enter administrator name"
                  minLength={2}
                  maxLength={150}
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="admin-email"
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        email: event.target.value,
                      }))
                    }
                    placeholder="admin@example.com"
                    maxLength={191}
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Initial password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={form.password}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      password: event.target.value,
                    }))
                  }
                  placeholder="Minimum 12 characters"
                  minLength={12}
                  maxLength={128}
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
                <p className="mt-1.5 text-xs text-slate-400">
                  The password must contain at least 12 characters.
                </p>
              </div>

              <div>
                <label
                  htmlFor="admin-service"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Assigned service
                </label>
                <select
                  id="admin-service"
                  value={form.managedService}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      managedService: event.target.value as
                        | ServiceCategory
                        | "",
                    }))
                  }
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                >
                  <option value="">Select a service</option>
                  {SERVICE_OPTIONS.map((service) => {
                    const assigned = assignedServices.has(service.value);

                    return (
                      <option
                        key={service.value}
                        value={service.value}
                        disabled={assigned}
                      >
                        {service.label}
                        {assigned ? " — Already assigned" : ""}
                      </option>
                    );
                  })}
                </select>
                <p className="mt-1.5 text-xs text-slate-400">
                  Each service can have one administrator assignment.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={closeCreateForm}
                disabled={creating}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={creating}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087f8c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066b76] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {creating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Create Administrator
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Administrator directory */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#273746]">
              Administrator Directory
            </h2>
            <p className="mt-1 text-[13px] text-slate-500">
              View and manage registered administrator accounts.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
            <Users className="h-4 w-4" />
            {administrators.length} account
            {administrators.length === 1 ? "" : "s"}
          </span>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-teal-700" />
            Loading administrator accounts...
          </div>
        ) : pageError ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <AlertCircle className="h-8 w-8 text-red-400" />
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Unable to load administrators
            </p>
            <p className="mt-1 max-w-md text-sm text-slate-500">{pageError}</p>
            <button
              type="button"
              onClick={() => void loadAdministrators()}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        ) : administrators.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <div className="rounded-2xl bg-teal-50 p-4">
              <Users className="h-7 w-7 text-teal-700" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold text-[#273746]">
              No administrators found
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500">
              Create a Service Administrator to begin assigning service
              responsibilities.
            </p>
            <button
              type="button"
              onClick={() => setShowCreateForm(true)}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              <Plus className="h-4 w-4" />
              Add Administrator
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse text-left font-sans">
                <thead>
                  <tr className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                    <th className="px-6 py-4">Administrator</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Assigned service</th>
                    <th className="px-6 py-4">Date added</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {administrators.map((admin) => {
                    const isCurrentAdmin = admin.id === currentAdminId;
                    const isUpdating = updatingAdminId === admin.id;

                    return (
                      <tr
                        key={admin.id}
                        className="transition hover:bg-slate-50/70"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e4f4f4] text-sm font-bold text-[#087f8c]">
                              {admin.name.charAt(0).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="truncate font-heading text-sm font-bold text-[#273746]">
                                  {admin.name}
                                </p>
                                {isCurrentAdmin && (
                                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                                    YOU
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 flex items-center gap-1.5 text-[13px] text-slate-500">
                                <Mail className="h-3 w-3 shrink-0" />
                                <span className="truncate">{admin.email}</span>
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <RoleBadge role={admin.role} />
                        </td>

                        <td className="px-6 py-4">
                          {admin.managedService ? (
                            <span className="text-sm font-semibold text-[#344b5b]">
                              {SERVICE_LABELS[admin.managedService]}
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400">
                              All services
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600">
                            <Clock3 className="h-3.5 w-3.5 text-slate-400" />
                            {formatDate(admin.createdAt)}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <StatusBadge isActive={admin.isActive} />
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            {!isCurrentAdmin && (
                              <button
                                type="button"
                                onClick={() => {
                                  setResetTarget(admin);
                                  setResetPassword("");
                                  setConfirmResetPassword("");
                                  setResetError("");
                                  setResetSuccess("");
                                }}
                                disabled={resetting || isUpdating}
                                title="Reset this administrator's password"
                                aria-label={`Reset password for ${admin.name}`}
                                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-white px-2.5 text-[11px] font-semibold text-amber-700 transition duration-200 hover:border-amber-300 hover:bg-amber-50 hover:shadow-sm active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <KeyRound className="h-3.5 w-3.5" />
                                Reset
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => void handleStatusToggle(admin)}
                              disabled={
                                isCurrentAdmin || isUpdating || resetting
                              }
                              title={
                                isCurrentAdmin
                                  ? "You cannot change your own account status here."
                                  : admin.isActive
                                    ? "Deactivate account"
                                    : "Activate account"
                              }
                              aria-label={`${admin.isActive ? "Deactivate" : "Activate"} ${admin.name}'s account`}
                              className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-semibold transition duration-200 hover:shadow-sm active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 ${
                                admin.isActive
                                  ? "border-red-200 bg-white text-red-600 hover:border-red-300 hover:bg-red-50"
                                  : "border-emerald-200 bg-white text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50"
                              }`}
                            >
                              {isUpdating ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : admin.isActive ? (
                                <UserRoundX className="h-3.5 w-3.5" />
                              ) : (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              )}

                              {isUpdating
                                ? "Updating..."
                                : admin.isActive
                                  ? "Deactivate"
                                  : "Activate"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
              <p className="text-xs leading-5 text-slate-400">
                Deactivating an account revokes its active sessions. The
                administrator will no longer be able to sign in. Your own
                account cannot be deactivated from this page.
              </p>
            </div>
          </>
        )}
      </section>

      {/* Reset administrator password dialog */}

      {resetTarget && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeResetDialog();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-password-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-amber-50/60 px-5 py-4 sm:px-6">
              <div>
                <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-amber-700">
                  <KeyRound className="h-4 w-4" />
                  Account security
                </div>
                <h2
                  id="reset-password-title"
                  className="font-heading text-lg font-bold text-[#273746]"
                >
                  Reset administrator password
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Set a new sign-in password for {resetTarget.name}.
                </p>
              </div>

              <button
                type="button"
                onClick={closeResetDialog}
                disabled={resetting}
                aria-label="Close password reset dialog"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-slate-700 disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleResetPassword}
              className="space-y-5 p-5 sm:p-6"
            >
              {resetError && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{resetError}</span>
                </div>
              )}

              <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800">
                Resetting the password will immediately revoke all existing
                sessions for this administrator. They will need to sign in again
                using the new password.
              </div>

              <div>
                <label
                  htmlFor="reset-admin-password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  New password
                </label>
                <input
                  id="reset-admin-password"
                  type="password"
                  value={resetPassword}
                  onChange={(event) => setResetPassword(event.target.value)}
                  minLength={12}
                  maxLength={128}
                  autoComplete="new-password"
                  required
                  placeholder="Enter a password (12–128 characters)"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              <div>
                <label
                  htmlFor="confirm-reset-admin-password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Confirm new password
                </label>
                <input
                  id="confirm-reset-admin-password"
                  type="password"
                  value={confirmResetPassword}
                  onChange={(event) =>
                    setConfirmResetPassword(event.target.value)
                  }
                  minLength={12}
                  maxLength={128}
                  autoComplete="new-password"
                  required
                  placeholder="Re-enter the new password"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
                <p className="mt-1.5 text-xs text-slate-400">
                  Use at least 12 characters. The password is not displayed
                  again after this operation.
                </p>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeResetDialog}
                  disabled={resetting}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={resetting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087f8c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066b76] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {resetting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Resetting password...
                    </>
                  ) : (
                    <>
                      <KeyRound className="h-4 w-4" />
                      Reset password
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
