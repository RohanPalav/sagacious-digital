"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Eye,
  Inbox,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  ApiError,
  Enquiry,
  EnquiryListResponse,
  EnquiryStatus,
  getEnquiries,
} from "@/lib/admin-api";

const SERVICES = [
  "Software Solutions",
  "Hardware & IT",
  "Artificial Intelligence",
  "Cloud Solutions",
  "Mobile Applications",
  "Digital Marketing",
] as const;

type SortField = "createdAt" | "updatedAt" | "fullName";
type SortOrder = "asc" | "desc";

const INITIAL_DATA: EnquiryListResponse = {
  items: [],
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function statusLabel(status: EnquiryStatus) {
  switch (status) {
    case "NEW":
      return "New";
    case "IN_PROGRESS":
      return "In progress";
    case "RESOLVED":
      return "Resolved";
  }
}

function statusClasses(status: EnquiryStatus) {
  switch (status) {
    case "NEW":
      return "border-blue-100 bg-blue-50 text-blue-700";
    case "IN_PROGRESS":
      return "border-amber-100 bg-amber-50 text-amber-700";
    case "RESOLVED":
      return "border-emerald-100 bg-emerald-50 text-emerald-700";
  }
}

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message;
  }

  return "Unable to load enquiries. Please try again.";
}

function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold ${statusClasses(status)}`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabel(status)}
    </span>
  );
}

/* -------------------------------------------------------
   Custom dropdown
   ------------------------------------------------------- */

interface StyledSelectOption {
  value: string;
  label: string;
}

interface StyledSelectProps {
  id: string;
  value: string;
  options: StyledSelectOption[];
  onChange: (value: string) => void;
  className?: string;
  placement?: "top" | "bottom";
  ariaLabel: string;
}

function StyledSelect({
  id,
  value,
  options,
  onChange,
  className = "",
  placement = "bottom",
  ariaLabel,
}: StyledSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) {
      return;
    }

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
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={`group flex h-10 w-full items-center justify-between gap-3 rounded-xl border bg-white px-3.5 text-left text-[13px] font-semibold text-[#344b5b] shadow-[0_2px_8px_rgba(39,55,70,0.035)] outline-none transition-all duration-200 hover:border-[#087f8c]/45 hover:bg-[#faffff] focus:border-[#087f8c] focus:ring-4 focus:ring-[#087f8c]/10 ${
          open
            ? "border-[#087f8c] ring-4 ring-[#087f8c]/10"
            : "border-slate-200"
        }`}
      >
        <span className="truncate">
          {selectedOption?.label ?? "Select an option"}
        </span>

        <ChevronDown
          size={16}
          strokeWidth={2.2}
          className={`shrink-0 text-[#087f8c] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-labelledby={id}
          className={`absolute z-50 min-w-full overflow-hidden rounded-xl border border-[#d7e8ea] bg-white p-1.5 shadow-[0_14px_35px_rgba(20,65,75,0.16)] ring-1 ring-[#087f8c]/5 ${
            placement === "top"
              ? "bottom-[calc(100%+8px)]"
              : "top-[calc(100%+8px)]"
          }`}
        >
          <div className="max-h-64 overflow-y-auto">
            {options.map((option) => {
              const selected = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    if (!selected) {
                      onChange(option.value);
                    }

                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-[13px] transition-colors duration-150 ${
                    selected
                      ? "bg-[#e8f6f7] font-bold text-[#087f8c]"
                      : "font-medium text-slate-600 hover:bg-[#f0f9fa] hover:text-[#087f8c]"
                  }`}
                >
                  <span className="truncate">{option.label}</span>

                  {selected && (
                    <Check
                      size={15}
                      strokeWidth={2.5}
                      className="shrink-0 text-[#087f8c]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   Table sorting button
   ------------------------------------------------------- */

function SortButton({
  label,
  field,
  currentField,
  currentOrder,
  onSort,
}: {
  label: string;
  field: SortField;
  currentField: SortField;
  currentOrder: SortOrder;
  onSort: (field: SortField) => void;
}) {
  const active = currentField === field;

  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition ${
        active ? "text-[#087f8c]" : "text-slate-400 hover:text-slate-700"
      }`}
    >
      {label}

      {active ? (
        currentOrder === "asc" ? (
          <ArrowUp size={13} />
        ) : (
          <ArrowDown size={13} />
        )
      ) : (
        <ChevronsUpDown size={13} />
      )}
    </button>
  );
}

/* -------------------------------------------------------
   Enquiries page
   ------------------------------------------------------- */

export default function AdminEnquiriesPage() {
  const [data, setData] = useState<EnquiryListResponse>(INITIAL_DATA);

  const [searchDraft, setSearchDraft] = useState("");
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState<EnquiryStatus | "">("");
  const [service, setService] = useState("");

  const [sortBy, setSortBy] = useState<SortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchEnquiries() {
      try {
        const response = await getEnquiries({
          page,
          limit,
          search,
          status: status || undefined,
          service: service || undefined,
          sortBy,
          sortOrder,
        });

        if (active) {
          setData(response.data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void fetchEnquiries();

    return () => {
      active = false;
    };
  }, [page, limit, search, status, service, sortBy, sortOrder]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setPage(1);
    setSearch(searchDraft.trim());
  }

  function handleClearSearch() {
    setSearchDraft("");
    setSearch("");
    setPage(1);
    setLoading(true);
  }

  function handleStatusChange(value: string) {
    setStatus(value as EnquiryStatus | "");
    setPage(1);
    setLoading(true);
  }

  function handleServiceChange(value: string) {
    setService(value);
    setPage(1);
    setLoading(true);
  }

  function handleSort(field: SortField) {
    if (sortBy === field) {
      setSortOrder((previous) => (previous === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortOrder(field === "fullName" ? "asc" : "desc");
    }

    setPage(1);
    setLoading(true);
  }

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    setLoading(true);
  }

  function handleLimitChange(value: number) {
    setLimit(value);
    setPage(1);
    setLoading(true);
  }

  function handleRefresh() {
    setLoading(true);
    setError("");

    void getEnquiries({
      page,
      limit,
      search,
      status: status || undefined,
      service: service || undefined,
      sortBy,
      sortOrder,
    })
      .then((response) => {
        setData(response.data);
      })
      .catch((err: unknown) => {
        setError(getErrorMessage(err));
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function handleClearFilters() {
    setSearchDraft("");
    setSearch("");
    setStatus("");
    setService("");
    setSortBy("createdAt");
    setSortOrder("desc");
    setPage(1);
    setLoading(true);
  }

  const hasActiveFilters = Boolean(search || status || service);
  const totalPages = data.pagination.totalPages;
  const total = data.pagination.total;
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#087f8c]">
            <Inbox size={14} />
            <span>ENQUIRY MANAGEMENT</span>
          </div>

          <h1 className="mt-2 font-heading text-2xl font-bold text-[#273746] sm:text-3xl">
            Enquiries
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            View, search and manage enquiries received through your website.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-600 shadow-sm transition hover:border-[#087f8c]/30 hover:text-[#087f8c] disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </section>

      {/* Summary */}
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_16px_rgba(39,55,70,0.025)]">
          <p className="text-xs font-semibold text-slate-400">
            Total enquiries
          </p>
          <p className="mt-2 text-2xl font-bold text-[#273746]">
            {loading && data.pagination.total === 0
              ? "—"
              : total.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Matching your current filters
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_16px_rgba(39,55,70,0.025)]">
          <p className="text-xs font-semibold text-slate-400">Current page</p>
          <p className="mt-2 text-2xl font-bold text-[#273746]">
            {totalPages === 0 ? "—" : `${page} / ${totalPages}`}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {limit} records per page
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_16px_rgba(39,55,70,0.025)]">
          <p className="text-xs font-semibold text-slate-400">Active filters</p>
          <p className="mt-2 text-2xl font-bold text-[#273746]">
            {[search, status, service].filter(Boolean).length}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Search and filter conditions
          </p>
        </div>
      </section>

      {/* Search and filters */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_16px_rgba(39,55,70,0.025)] sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-[#087f8c]" />
          <h2 className="text-sm font-bold text-[#273746]">
            Search and filters
          </h2>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex flex-col gap-3 lg:flex-row"
        >
          <div className="relative min-w-0 flex-1">
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              placeholder="Search by name, email, phone or company..."
              maxLength={191}
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-10 text-sm text-[#273746] outline-none transition placeholder:text-slate-400 focus:border-[#087f8c] focus:bg-white focus:ring-4 focus:ring-[#087f8c]/10"
            />

            {searchDraft && (
              <button
                type="button"
                onClick={() => setSearchDraft("")}
                aria-label="Clear search input"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
          >
            Search
          </button>

          <button
            type="button"
            onClick={handleClearSearch}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            Clear
          </button>
        </form>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_auto]">
          <div>
            <label
              htmlFor="enquiry-status"
              className="mb-1.5 block text-[11px] font-bold text-slate-500"
            >
              Status
            </label>

            <StyledSelect
              id="enquiry-status"
              ariaLabel="Filter enquiries by status"
              value={status}
              onChange={handleStatusChange}
              options={[
                { value: "", label: "All statuses" },
                { value: "NEW", label: "New" },
                { value: "IN_PROGRESS", label: "In progress" },
                { value: "RESOLVED", label: "Resolved" },
              ]}
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-service"
              className="mb-1.5 block text-[11px] font-bold text-slate-500"
            >
              Service
            </label>

            <StyledSelect
              id="enquiry-service"
              ariaLabel="Filter enquiries by service"
              value={service}
              onChange={handleServiceChange}
              options={[
                { value: "", label: "All services" },
                ...SERVICES.map((item) => ({ value: item, label: item })),
              ]}
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleClearFilters}
              disabled={!hasActiveFilters && !searchDraft}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 lg:w-auto"
            >
              <X size={14} />
              Clear filters
            </button>
          </div>
        </div>
      </section>

      {/* Enquiry table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_3px_16px_rgba(39,55,70,0.025)]">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-sm font-bold text-[#273746]">All enquiries</h2>
            <p className="mt-1 text-xs text-slate-400">
              {loading
                ? "Updating enquiry records..."
                : total === 0
                  ? "No matching records"
                  : `Showing ${start}–${end} of ${total} enquiries`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="enquiry-sort"
              className="text-[11px] font-semibold text-slate-400"
            >
              Sort by
            </label>

            <StyledSelect
              id="enquiry-sort"
              ariaLabel="Sort enquiries by"
              value={sortBy}
              onChange={(value) => handleSort(value as SortField)}
              className="w-[150px]"
              options={[
                { value: "createdAt", label: "Date received" },
                { value: "updatedAt", label: "Last updated" },
                { value: "fullName", label: "Name" },
              ]}
            />

            <button
              type="button"
              onClick={() => {
                setSortOrder((previous) =>
                  previous === "asc" ? "desc" : "asc",
                );
                setPage(1);
                setLoading(true);
              }}
              title={`Current order: ${sortOrder === "asc" ? "Ascending" : "Descending"}`}
              aria-label="Toggle sort order"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#087f8c]/40 hover:text-[#087f8c]"
            >
              {sortOrder === "asc" ? (
                <ArrowUp size={15} />
              ) : (
                <ArrowDown size={15} />
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="m-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
            <AlertCircle size={17} className="mt-0.5 shrink-0 text-red-600" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-red-700">
                Unable to load enquiries
              </p>
              <p className="mt-1 text-xs leading-relaxed text-red-600">
                {error}
              </p>
            </div>
            <button
              type="button"
              onClick={handleRefresh}
              className="shrink-0 text-xs font-bold text-red-700 underline underline-offset-2"
            >
              Retry
            </button>
          </div>
        )}

        <div className="relative overflow-x-auto">
          {loading && data.items.length > 0 && (
            <div className="absolute inset-x-0 top-0 z-10 h-0.5 overflow-hidden bg-[#e6f4f5]">
              <div className="h-full w-1/3 animate-pulse rounded-full bg-[#087f8c]" />
            </div>
          )}

          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <th className="px-6 py-3.5">
                  <SortButton
                    label="Contact"
                    field="fullName"
                    currentField={sortBy}
                    currentOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>

                <th className="px-4 py-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Service
                </th>

                <th className="px-4 py-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Status
                </th>

                <th className="px-4 py-3.5">
                  <SortButton
                    label="Date received"
                    field="createdAt"
                    currentField={sortBy}
                    currentOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>

                <th className="px-4 py-3.5">
                  <SortButton
                    label="Last updated"
                    field="updatedAt"
                    currentField={sortBy}
                    currentOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>

                <th className="px-6 py-3.5 text-right text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading && data.items.length === 0 ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index}>
                    {Array.from({ length: 6 }).map((__, cellIndex) => (
                      <td key={cellIndex} className="px-5 py-5">
                        <div className="h-4 animate-pulse rounded-md bg-slate-100" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : data.items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f5f5] text-[#087f8c]">
                      {error ? <AlertCircle size={22} /> : <Inbox size={22} />}
                    </div>

                    <p className="mt-4 text-sm font-bold text-[#273746]">
                      {error
                        ? "Enquiries could not be displayed"
                        : hasActiveFilters
                          ? "No matching enquiries"
                          : "No enquiries received yet"}
                    </p>

                    <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-slate-400">
                      {error
                        ? "Check your connection and try loading the records again."
                        : hasActiveFilters
                          ? "Try changing your search term or removing some filters."
                          : "Enquiries submitted through the website will appear here."}
                    </p>

                    {hasActiveFilters && !error && (
                      <button
                        type="button"
                        onClick={handleClearFilters}
                        className="mt-4 text-xs font-bold text-[#087f8c] hover:underline"
                      >
                        Clear all filters
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                data.items.map((enquiry: Enquiry) => (
                  <tr
                    key={enquiry.id}
                    className="transition hover:bg-slate-50/70"
                  >
                    <td className="px-6 py-4">
                      <Link
                        href={`/admin/enquiries/${enquiry.id}`}
                        className="group block"
                      >
                        <p className="text-sm font-bold text-[#273746] transition group-hover:text-[#087f8c]">
                          {enquiry.fullName}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {enquiry.email}
                        </p>
                        {enquiry.company && (
                          <p className="mt-1 text-[11px] text-slate-400">
                            {enquiry.company}
                          </p>
                        )}
                      </Link>
                    </td>

                    <td className="px-4 py-4">
                      <span className="text-xs font-medium text-slate-600">
                        {enquiry.service}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={enquiry.status} />
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-xs font-semibold text-slate-600">
                        {formatDate(enquiry.createdAt)}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {formatDateTime(enquiry.createdAt)}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-xs font-medium text-slate-600">
                        {formatDate(enquiry.updatedAt)}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/enquiries/${enquiry.id}`}
                        aria-label={`View enquiry from ${enquiry.fullName}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-[#087f8c]/30 hover:bg-[#e8f5f5] hover:text-[#087f8c]"
                      >
                        <Eye size={15} />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2">
            <label
              htmlFor="enquiry-page-size"
              className="text-[11px] font-medium text-slate-400"
            >
              Rows per page
            </label>

            <StyledSelect
              id="enquiry-page-size"
              ariaLabel="Number of rows per page"
              value={String(limit)}
              onChange={(value) => handleLimitChange(Number(value))}
              className="w-[82px]"
              placement="top"
              options={[
                { value: "10", label: "10" },
                { value: "20", label: "20" },
                { value: "50", label: "50" },
                { value: "100", label: "100" },
              ]}
            />

            <span className="text-[11px] text-slate-400">
              {total === 0 ? "No records" : `${start}–${end} of ${total}`}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <p className="text-[11px] font-medium text-slate-400">
              Page {totalPages === 0 ? 0 : page} of {totalPages}
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handlePageChange(page - 1)}
                disabled={page <= 1 || loading}
                aria-label="Previous page"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#087f8c]/30 hover:text-[#087f8c] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>

              <button
                type="button"
                onClick={() => handlePageChange(page + 1)}
                disabled={page >= totalPages || loading}
                aria-label="Next page"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#087f8c]/30 hover:text-[#087f8c] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
