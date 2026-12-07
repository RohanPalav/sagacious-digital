"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LockKeyhole,
  Mail,
  Pencil,
  Save,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

import {
  ApiError,
  changeOwnPassword,
  getCurrentAdmin,
  updateOwnProfile,
  SERVICE_LABELS,
} from "@/lib/admin-api";

import type { AdminUser, ServiceCategory } from "@/lib/admin-api";

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

function getRoleLabel(role: AdminUser["role"]) {
  return role === "SUPER_ADMIN"
    ? "Super Administrator"
    : "Service Administrator";
}

export default function AdminProfilePage() {
  const router = useRouter();

  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Profile editing
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  // Password changing
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Password visibility
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getCurrentAdmin()
      .then((response) => {
        if (cancelled) return;

        const currentAdmin = response.data.admin;

        setAdmin(currentAdmin);
        setProfileName(currentAdmin.name);
        setProfileEmail(currentAdmin.email);
        setProfileError("");
      })
      .catch((error: unknown) => {
        if (cancelled) return;

        if (error instanceof ApiError && error.status === 401) {
          router.replace("/admin/login");
          return;
        }

        setProfileError(getErrorMessage(error));
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [router]);

  function startEditingProfile() {
    if (!admin) return;

    setProfileName(admin.name);
    setProfileEmail(admin.email);
    setProfileError("");
    setProfileSuccess("");
    setEditingProfile(true);
  }

  function cancelEditingProfile() {
    if (!admin || savingProfile) return;

    setProfileName(admin.name);
    setProfileEmail(admin.email);
    setProfileError("");
    setEditingProfile(false);
  }

  async function handleProfileUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setProfileError("");
    setProfileSuccess("");

    const name = profileName.trim();
    const email = profileEmail.trim().toLowerCase();

    if (name.length < 2 || name.length > 150) {
      setProfileError("Your name must contain between 2 and 150 characters.");
      return;
    }

    if (
      !email ||
      email.length > 191 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setProfileError("Please enter a valid email address.");
      return;
    }

    setSavingProfile(true);

    try {
      const response = await updateOwnProfile({
        name,
        email,
      });

      setAdmin(response.data);
      setProfileName(response.data.name);
      setProfileEmail(response.data.email);
      setEditingProfile(false);

      setProfileSuccess(
        response.message || "Your profile has been updated successfully.",
      );
    } catch (error) {
      setProfileError(getErrorMessage(error));
    } finally {
      setSavingProfile(false);
    }
  }

  function resetPasswordForm() {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
    setPasswordSuccess("");
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  }

  async function handlePasswordChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }

    if (newPassword.length < 12 || newPassword.length > 128) {
      setPasswordError(
        "Your new password must contain between 12 and 128 characters.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("The new passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        "Your new password must be different from your current password.",
      );
      return;
    }

    setChangingPassword(true);

    try {
      const response = await changeOwnPassword({
        currentPassword,
        newPassword,
      });

      setPasswordSuccess(
        response.message ||
          "Password changed successfully. Please sign in again.",
      );

      resetPasswordForm();

      // The backend revokes all sessions and clears the session cookie.
      // Redirect to the login page after displaying the confirmation.
      window.setTimeout(() => {
        router.replace("/admin/login");
        router.refresh();
      }, 1200);
    } catch (error) {
      setPasswordError(getErrorMessage(error));
    } finally {
      setChangingPassword(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#087f8c]" />
          <p className="text-sm font-medium text-slate-500">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <AlertCircle className="mx-auto h-9 w-9 text-red-500" />
        <h2 className="mt-4 font-heading text-xl font-bold text-[#273746]">
          Unable to load your profile
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          {profileError || "Please try signing in again."}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 rounded-xl bg-[#087f8c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066b76]"
        >
          Try again
        </button>
      </div>
    );
  }

  const isSuperAdmin = admin.role === "SUPER_ADMIN";

  const managedService = admin.managedService
    ? SERVICE_LABELS[admin.managedService as ServiceCategory]
    : null;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 pb-10">
      {/* Page heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-teal-700">
          <UserRound className="h-4 w-4" />
          Account Settings
        </div>

        <h1 className="font-heading text-3xl font-bold tracking-tight text-[#273746]">
          My Profile
        </h1>

        <p className="mt-1.5 text-[15px] text-slate-500">
          Manage your personal information and account security.
        </p>
      </div>

      {/* Profile feedback */}
      {(profileError || profileSuccess) && (
        <div
          className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
            profileError
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {profileError ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{profileError || profileSuccess}</span>
        </div>
      )}

      {/* Profile overview */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-[linear-gradient(110deg,#e8f6f6,#ffffff)] px-6 py-7 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#087f8c] font-heading text-3xl font-bold text-white shadow-lg shadow-[#087f8c]/20">
              {admin.name.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[#273746]">
                {admin.name}
              </h2>
              <p className="mt-1 break-all text-[15px] text-slate-500">
                {admin.email}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    isSuperAdmin
                      ? "bg-violet-100 text-violet-700"
                      : "bg-teal-100 text-teal-700"
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {getRoleLabel(admin.role)}
                </span>

                {managedService && (
                  <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
                    {managedService}
                  </span>
                )}
              </div>
            </div>

            {!editingProfile && (
              <button
                type="button"
                onClick={startEditingProfile}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
              >
                <Pencil className="h-4 w-4" />
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Personal information */}
        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <h3 className="font-heading text-xl font-bold text-[#273746]">
              Personal Information
            </h3>
            <p className="mt-1 text-[14px] text-slate-500">
              Your name and email address associated with this account.
            </p>
          </div>

          <form onSubmit={handleProfileUpdate}>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full name
                </label>

                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="profile-name"
                    type="text"
                    value={profileName}
                    onChange={(event) => setProfileName(event.target.value)}
                    disabled={!editingProfile || savingProfile}
                    minLength={2}
                    maxLength={150}
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-[15px] text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 disabled:cursor-not-allowed disabled:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="profile-email"
                    type="email"
                    value={profileEmail}
                    onChange={(event) => setProfileEmail(event.target.value)}
                    disabled={!editingProfile || savingProfile}
                    maxLength={191}
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-[15px] text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100 disabled:cursor-not-allowed disabled:text-slate-500"
                  />
                </div>
              </div>
            </div>

            {editingProfile && (
              <div className="mt-6 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={cancelEditingProfile}
                  disabled={savingProfile}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087f8c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066b76] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {savingProfile ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving changes...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Account information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-start gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold text-[#273746]">
              Account Information
            </h3>
            <p className="mt-1 text-[14px] text-slate-500">
              Your access level and assigned responsibilities.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Administrator Role
            </p>
            <p className="mt-2 text-[15px] font-semibold text-[#344b5b]">
              {getRoleLabel(admin.role)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Assigned Service
            </p>
            <p className="mt-2 text-[15px] font-semibold text-[#344b5b]">
              {managedService || "All Services"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:col-span-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Account ID
            </p>
            <p className="mt-2 break-all font-mono text-xs text-slate-600">
              {admin.id}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/60 p-4">
          <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
          <p className="text-[13px] leading-6 text-teal-800">
            Your administrator role and service assignment are managed by the
            Super Administrator. You cannot modify these settings yourself.
          </p>
        </div>
      </section>

      {/* Change password */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-6 sm:px-8">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-[#273746]">
                Change Password
              </h3>
              <p className="mt-1 text-[14px] text-slate-500">
                Update your password to keep your account secure.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handlePasswordChange} className="space-y-5 p-6 sm:p-8">
          {passwordError && (
            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{passwordError}</span>
            </div>
          )}

          {passwordSuccess && (
            <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{passwordSuccess} Redirecting you to sign in...</span>
            </div>
          )}

          <div>
            <label
              htmlFor="current-password"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Current password
            </label>

            <div className="relative">
              <input
                id="current-password"
                type={showCurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                disabled={changingPassword || !!passwordSuccess}
                autoComplete="current-password"
                required
                placeholder="Enter your current password"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-[15px] text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 disabled:bg-slate-50"
              />

              <button
                type="button"
                onClick={() => setShowCurrentPassword((previous) => !previous)}
                aria-label={
                  showCurrentPassword
                    ? "Hide current password"
                    : "Show current password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-teal-50 hover:text-teal-700"
              >
                {showCurrentPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="new-password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                New password
              </label>

              <div className="relative">
                <input
                  id="new-password"
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  disabled={changingPassword || !!passwordSuccess}
                  minLength={12}
                  maxLength={128}
                  autoComplete="new-password"
                  required
                  placeholder="Minimum 12 characters"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-[15px] text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 disabled:bg-slate-50"
                />

                <button
                  type="button"
                  onClick={() => setShowNewPassword((previous) => !previous)}
                  aria-label={
                    showNewPassword ? "Hide new password" : "Show new password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-teal-50 hover:text-teal-700"
                >
                  {showNewPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Confirm new password
              </label>

              <div className="relative">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  disabled={changingPassword || !!passwordSuccess}
                  minLength={12}
                  maxLength={128}
                  autoComplete="new-password"
                  required
                  placeholder="Re-enter new password"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-[15px] text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 disabled:bg-slate-50"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirmation password"
                      : "Show confirmation password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-teal-50 hover:text-teal-700"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
            <p className="text-[13px] leading-6 text-slate-500">
              Your new password must contain at least 12 characters. After a
              successful change, all existing sessions will be revoked and you
              will need to sign in again.
            </p>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-5">
            <button
              type="submit"
              disabled={changingPassword || !!passwordSuccess}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#087f8c] px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#066b76] hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {changingPassword ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Updating password...
                </>
              ) : (
                <>
                  <LockKeyhole className="h-4 w-4" />
                  Update Password
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
