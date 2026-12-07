"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  CircleDot,
  Clock3,
  Check,
  ChevronDown,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Send,
  UserRound,
} from "lucide-react";

import {
  addEnquiryNote,
  getEnquiry,
  updateEnquiryStatus,
  ApiError,
} from "@/lib/admin-api";

import type { EnquiryDetails, EnquiryStatus } from "@/lib/admin-api";

const STATUS_OPTIONS: {
  value: EnquiryStatus;
  label: string;
}[] = [
  { value: "NEW", label: "New" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "RESOLVED", label: "Resolved" },
];

/* -------------------------------------------------------
   Custom status dropdown
   ------------------------------------------------------- */

interface StyledStatusSelectProps {
  value: EnquiryStatus;
  options: { value: EnquiryStatus; label: string }[];
  onChange: (value: EnquiryStatus) => void;
  disabled?: boolean;
}

function StyledStatusSelect({
  value,
  options,
  onChange,
  disabled = false,
}: StyledStatusSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id="enquiry-status"
        type="button"
        aria-label="Update enquiry status"
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((previous) => !previous)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={`group flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left text-sm font-semibold text-[#344b5b] shadow-[0_2px_8px_rgba(39,55,70,0.04)] outline-none transition-all duration-200 hover:border-[#087f8c]/50 hover:bg-[#faffff] focus:border-[#087f8c] focus:ring-4 focus:ring-[#087f8c]/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${
          open
            ? "border-[#087f8c] ring-4 ring-[#087f8c]/10"
            : "border-slate-200"
        }`}
      >
        <span>{selectedOption?.label ?? value}</span>

        <ChevronDown
          size={17}
          strokeWidth={2.2}
          className={`shrink-0 text-[#087f8c] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && !disabled && (
        <div
          role="listbox"
          aria-labelledby="enquiry-status"
          className="absolute left-0 top-[calc(100%+8px)] z-50 w-full overflow-hidden rounded-xl border border-[#d7e8ea] bg-white p-1.5 shadow-[0_14px_35px_rgba(20,65,75,0.16)] ring-1 ring-[#087f8c]/5"
        >
          {options.map((option) => {
            const selected = option.value === value;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  setOpen(false);
                  if (!selected) onChange(option.value);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-3 text-left text-sm transition-colors duration-150 ${
                  selected
                    ? "bg-[#e8f6f7] font-bold text-[#087f8c]"
                    : "font-medium text-slate-600 hover:bg-[#f0f9fa] hover:text-[#087f8c]"
                }`}
              >
                <span>{option.label}</span>

                {selected && (
                  <Check
                    size={16}
                    strokeWidth={2.5}
                    className="text-[#087f8c]"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   Date formatting
   ------------------------------------------------------- */

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/* -------------------------------------------------------
   Status helpers
   ------------------------------------------------------- */

function getStatusStyles(status: EnquiryStatus) {
  switch (status) {
    case "NEW":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "IN_PROGRESS":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "RESOLVED":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    default:
      return "bg-slate-50 text-slate-700 border-slate-200";
  }
}

function getStatusLabel(status: EnquiryStatus) {
  return (
    STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status
  );
}

function getActivityLabel(action: string) {
  const labels: Record<string, string> = {
    ENQUIRY_CREATED: "Enquiry received",
    STATUS_CHANGED: "Status updated",
    NOTE_ADDED: "Internal note added",
  };

  return labels[action] || action.replaceAll("_", " ").toLowerCase();
}

/* -------------------------------------------------------
   Enquiry details page
   ------------------------------------------------------- */

export default function EnquiryDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const enquiryId = params.id;

  const [enquiry, setEnquiry] = useState<EnquiryDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [pageError, setPageError] = useState("");

  const [statusSaving, setStatusSaving] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const [noteSaving, setNoteSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");

  const loadEnquiry = useCallback(
    async (showRefresh = false) => {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setPageError("");

      try {
        const response = await getEnquiry(enquiryId);
        setEnquiry(response.data);
      } catch (error) {
        setPageError(
          error instanceof ApiError
            ? error.message
            : "Unable to load this enquiry. Please try again.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [enquiryId],
  );

  useEffect(() => {
    let active = true;

    async function fetchEnquiry() {
      try {
        const response = await getEnquiry(enquiryId);

        if (active) {
          setEnquiry(response.data);
          setPageError("");
        }
      } catch (error) {
        if (active) {
          setPageError(
            error instanceof ApiError
              ? error.message
              : "Unable to load this enquiry. Please try again.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void fetchEnquiry();

    return () => {
      active = false;
    };
  }, [enquiryId]);

  /* Update enquiry status */

  async function handleStatusChange(status: EnquiryStatus) {
    if (!enquiry || status === enquiry.status) {
      return;
    }

    setStatusSaving(true);
    setActionError("");
    setActionSuccess("");

    try {
      await updateEnquiryStatus(enquiry.id, status);
      await loadEnquiry(true);
      setActionSuccess("Enquiry status updated successfully.");
    } catch (error) {
      setActionError(
        error instanceof ApiError
          ? error.message
          : "Unable to update the enquiry status.",
      );
    } finally {
      setStatusSaving(false);
    }
  }

  /* Add internal note */

  async function handleAddNote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!enquiry || !noteContent.trim()) {
      return;
    }

    setNoteSaving(true);
    setActionError("");
    setActionSuccess("");

    try {
      await addEnquiryNote(enquiry.id, noteContent.trim());
      setNoteContent("");
      await loadEnquiry(true);
      setActionSuccess("Internal note added successfully.");
    } catch (error) {
      setActionError(
        error instanceof ApiError
          ? error.message
          : "Unable to add the note. Please try again.",
      );
    } finally {
      setNoteSaving(false);
    }
  }

  /* Loading state */

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500">
          <RefreshCw className="h-5 w-5 animate-spin" />
          <span className="text-sm font-medium">Loading enquiry...</span>
        </div>
      </div>
    );
  }

  /* Error state */

  if (pageError && !enquiry) {
    return (
      <div className="mx-auto max-w-3xl py-12">
        <Link
          href="/admin/enquiries"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-teal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to enquiries
        </Link>

        <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

            <div>
              <h2 className="font-heading text-lg font-bold text-red-800">
                Unable to load enquiry
              </h2>

              <p className="mt-1 text-sm text-red-700">{pageError}</p>

              <button
                type="button"
                onClick={() => void loadEnquiry()}
                className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!enquiry) {
    return null;
  }

  const sortedActivities = [...enquiry.activities].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">
      {/* Page header */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/admin/enquiries"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#087f8c]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to enquiries
          </Link>

          <h1 className="font-heading text-2xl font-bold tracking-tight text-[#273746] sm:text-3xl">
            Enquiry Details
          </h1>

          <p className="mt-1.5 text-[15px] text-slate-500">
            Review the enquiry, manage its status and keep internal notes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadEnquiry(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-[#087f8c]/30 hover:bg-[#faffff] hover:text-[#087f8c] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </div>

      {/* Action feedback */}

      {(actionError || actionSuccess || (pageError && enquiry)) && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            actionError || pageError
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {actionError || pageError || actionSuccess}
        </div>
      )}

      {/* Main summary */}

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(39,55,70,0.035)] sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyles(enquiry.status)}`}
              >
                {getStatusLabel(enquiry.status)}
              </span>

              <span className="text-xs font-medium text-slate-400">
                ID: {enquiry.id}
              </span>
            </div>

            <h2 className="mt-3 break-words font-heading text-2xl font-bold text-[#273746] sm:text-[26px]">
              {enquiry.fullName}
            </h2>

            <p className="mt-1 text-[15px] font-medium text-slate-500">
              {enquiry.service}
            </p>
          </div>

          {/* Custom status dropdown */}

          <div className="w-full lg:max-w-xs">
            <label
              htmlFor="enquiry-status"
              className="mb-2 block font-heading text-sm font-semibold text-[#273746]"
            >
              Update enquiry status
            </label>

            <StyledStatusSelect
              value={enquiry.status}
              options={STATUS_OPTIONS}
              onChange={(value) => void handleStatusChange(value)}
              disabled={statusSaving}
            />

            {statusSaving && (
              <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                Updating status...
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-teal-50 p-2">
              <CalendarDays className="h-4 w-4 text-teal-700" />
            </div>

            <div>
              <p className="text-[13px] font-medium text-slate-500">
                Received on
              </p>
              <p className="mt-1 text-sm font-semibold text-[#273746]">
                {formatDateTime(enquiry.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-teal-50 p-2">
              <Clock3 className="h-4 w-4 text-teal-700" />
            </div>

            <div>
              <p className="text-[13px] font-medium text-slate-500">
                Last updated
              </p>
              <p className="mt-1 text-sm font-semibold text-[#273746]">
                {formatDateTime(enquiry.updatedAt)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-teal-50 p-2">
              <BriefcaseBusinessIcon />
            </div>

            <div>
              <p className="text-[13px] font-medium text-slate-500">
                Interested service
              </p>
              <p className="mt-1 text-sm font-semibold text-[#273746]">
                {enquiry.service}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)]">
        {/* Left column */}

        <div className="space-y-6">
          {/* Contact information */}

          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(39,55,70,0.035)] sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-2.5">
                <UserRound className="h-5 w-5 text-teal-700" />
              </div>

              <div>
                <h3 className="font-heading text-base font-bold text-[#273746]">
                  Contact Information
                </h3>

                <p className="mt-0.5 text-[13px] text-slate-500">
                  Details provided by the prospective client
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-[13px] font-medium text-slate-500">
                  Full name
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#273746]">
                  {enquiry.fullName}
                </p>
              </div>

              <div>
                <p className="text-[13px] font-medium text-slate-500">Email</p>

                <a
                  href={`mailto:${enquiry.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 break-all text-sm font-semibold text-[#087f8c] hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {enquiry.email}
                </a>
              </div>

              <div>
                <p className="text-[13px] font-medium text-slate-500">Phone</p>

                <a
                  href={`tel:${enquiry.phone}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[#087f8c] hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {enquiry.phone}
                </a>
              </div>

              <div>
                <p className="text-[13px] font-medium text-slate-500">
                  Company / Organisation
                </p>

                <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[#273746]">
                  <Building2 className="h-4 w-4 text-slate-400" />
                  {enquiry.company || "Not provided"}
                </p>
              </div>
            </div>
          </section>

          {/* Enquiry message */}

          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(39,55,70,0.035)] sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-2.5">
                <MessageSquare className="h-5 w-5 text-teal-700" />
              </div>

              <div>
                <h3 className="font-heading text-base font-bold text-[#273746]">
                  Enquiry Message
                </h3>

                <p className="mt-0.5 text-[13px] text-slate-500">
                  Original message submitted through the website
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 text-sm leading-7 whitespace-pre-wrap text-slate-700">
              {enquiry.message || "No message was provided."}
            </div>
          </section>

          {/* Internal notes */}

          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(39,55,70,0.035)] sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-2.5">
                <MessageSquare className="h-5 w-5 text-amber-700" />
              </div>

              <div>
                <h3 className="font-heading text-base font-bold text-[#273746]">
                  Internal Notes
                </h3>
                <p className="mt-0.5 text-[13px] text-slate-500">
                  Private notes for the administration team
                </p>
              </div>
            </div>

            <form onSubmit={handleAddNote} className="space-y-3">
              <label
                htmlFor="internal-note"
                className="block text-sm font-semibold text-[#344b5b]"
              >
                Add a note
              </label>

              <textarea
                id="internal-note"
                value={noteContent}
                onChange={(event) => setNoteContent(event.target.value)}
                placeholder="Record a follow-up, discussion, or important detail..."
                rows={4}
                maxLength={5000}
                required
                className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#273746] outline-none transition placeholder:text-slate-400 focus:border-[#087f8c] focus:ring-4 focus:ring-[#087f8c]/10"
              />

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <span className="text-xs text-slate-400">
                  {noteContent.length}/5000 characters
                </span>

                <button
                  type="submit"
                  disabled={noteSaving || !noteContent.trim()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087f8c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#076d78] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {noteSaving ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}

                  {noteSaving ? "Saving..." : "Add Note"}
                </button>
              </div>
            </form>

            <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
              {enquiry.notes.length === 0 ? (
                <div className="rounded-xl bg-slate-50 px-4 py-6 text-center">
                  <MessageSquare className="mx-auto h-6 w-6 text-slate-300" />

                  <p className="mt-2 text-sm font-semibold text-[#344b5b]">
                    No internal notes yet
                  </p>

                  <p className="mt-1 text-[13px] text-slate-400">
                    Notes added by administrators will appear here.
                  </p>
                </div>
              ) : (
                enquiry.notes.map((note) => (
                  <article
                    key={note.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <p className="text-sm font-semibold text-[#273746]">
                        {note.admin.name}
                      </p>

                      <time className="text-xs text-slate-400">
                        {formatDateTime(note.createdAt)}
                      </time>
                    </div>

                    <p className="mt-3 text-sm leading-6 whitespace-pre-wrap text-slate-700">
                      {note.content}
                    </p>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right column */}

        <div className="space-y-6">
          {/* Activity timeline */}

          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(39,55,70,0.035)] sm:p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-2.5">
                <Activity className="h-5 w-5 text-indigo-700" />
              </div>

              <div>
                <h3 className="font-heading text-base font-bold text-[#273746]">
                  Activity Timeline
                </h3>

                <p className="mt-0.5 text-[13px] text-slate-500">
                  History of actions on this enquiry
                </p>
              </div>
            </div>

            {sortedActivities.length === 0 ? (
              <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                No activity recorded yet.
              </p>
            ) : (
              <div className="relative space-y-6">
                {sortedActivities.map((item, index) => (
                  <div key={item.id} className="relative flex gap-3">
                    {index !== sortedActivities.length - 1 && (
                      <div className="absolute left-[11px] top-7 h-[calc(100%+12px)] w-px bg-slate-200" />
                    )}

                    <div className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-teal-200 bg-teal-50">
                      {item.action === "STATUS_CHANGED" ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-700" />
                      ) : item.action === "NOTE_ADDED" ? (
                        <MessageSquare className="h-3.5 w-3.5 text-teal-700" />
                      ) : (
                        <CircleDot className="h-3.5 w-3.5 text-teal-700" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 pb-1">
                      <p className="text-sm font-semibold text-[#273746]">
                        {getActivityLabel(item.action)}
                      </p>

                      {item.description && (
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {item.description}
                        </p>
                      )}

                      {item.oldStatus && item.newStatus && (
                        <p className="mt-2 text-xs text-slate-500">
                          {getStatusLabel(item.oldStatus)}
                          {" → "}
                          <span className="font-semibold text-[#087f8c]">
                            {getStatusLabel(item.newStatus)}
                          </span>
                        </p>
                      )}

                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                        <span>{formatDateTime(item.createdAt)}</span>

                        {item.admin && (
                          <>
                            <span>·</span>
                            <span>{item.admin.name}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Quick information */}

          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(39,55,70,0.035)] sm:p-6">
            <h3 className="font-heading text-base font-bold text-[#273746]">
              Enquiry Overview
            </h3>

            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-500">Current status</span>

                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusStyles(enquiry.status)}`}
                >
                  {getStatusLabel(enquiry.status)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-500">Notes added</span>

                <span className="text-sm font-semibold text-[#273746]">
                  {enquiry.notes.length}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-500">Activity entries</span>

                <span className="text-sm font-semibold text-[#273746]">
                  {enquiry.activities.length}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-[13px] font-medium text-slate-500">
                  Enquiry received
                </p>

                <p className="mt-1 text-sm font-semibold text-[#273746]">
                  {formatDate(enquiry.createdAt)}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="flex justify-start">
        <button
          type="button"
          onClick={() => router.push("/admin/enquiries")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#087f8c]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to all enquiries
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   Service icon
   ------------------------------------------------------- */

function BriefcaseBusinessIcon() {
  return <Building2 className="h-4 w-4 text-teal-700" />;
}
