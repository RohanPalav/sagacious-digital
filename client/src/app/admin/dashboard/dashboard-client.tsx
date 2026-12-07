"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Inbox,
  MessageSquare,
  RefreshCw,
  TrendingUp,
} from "lucide-react";

import {
  ApiError,
  DashboardData,
  EnquiryStatus,
  getDashboard,
} from "@/lib/admin-api";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function statusClasses(status: EnquiryStatus) {
  switch (status) {
    case "NEW":
      return "bg-blue-50 text-blue-700";
    case "IN_PROGRESS":
      return "bg-amber-50 text-amber-700";
    case "RESOLVED":
      return "bg-emerald-50 text-emerald-700";
  }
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

const initialDashboard: DashboardData = {
  statistics: {
    total: 0,
    new: 0,
    inProgress: 0,
    resolved: 0,
  },
  recentEnquiries: [],
  serviceBreakdown: [],
};

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardData>(initialDashboard);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const response = await getDashboard();
      setDashboard(response.data);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to load dashboard information.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function fetchDashboard() {
      try {
        const response = await getDashboard();

        if (active) {
          setDashboard(response.data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof ApiError
              ? err.message
              : "Unable to load dashboard information.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void fetchDashboard();

    return () => {
      active = false;
    };
  }, []);

  const statistics = dashboard.statistics;

  const statCards = [
    {
      label: "Total enquiries",
      value: statistics.total,
      icon: Inbox,
      description: "All enquiries received",
      iconStyle: "bg-[#e6f4f5] text-[#087f8c]",
    },
    {
      label: "New enquiries",
      value: statistics.new,
      icon: MessageSquare,
      description: "Awaiting initial review",
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      label: "In progress",
      value: statistics.inProgress,
      icon: Clock3,
      description: "Currently being handled",
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      label: "Resolved",
      value: statistics.resolved,
      icon: CheckCircle2,
      description: "Successfully completed",
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
  ];

  const maximumServiceCount = Math.max(
    1,
    ...dashboard.serviceBreakdown.map((item) => item.count),
  );

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f8c]">
            Overview
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#273746] sm:text-3xl">
            Dashboard
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Monitor enquiries and get an overview of your business activity.
          </p>
        </div>

        <button
          type="button"
          onClick={loadDashboard}
          disabled={loading}
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:border-[#087f8c]/30 hover:text-[#087f8c] disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </section>

      {error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={loadDashboard}
            className="font-bold underline"
          >
            Try again
          </button>
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(39,55,70,0.035)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(39,55,70,0.07)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-500">
                  {card.label}
                </span>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconStyle}`}
                >
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-5 font-heading text-3xl font-bold tracking-tight text-[#273746]">
                {loading ? "—" : card.value.toLocaleString("en-IN")}
              </p>

              <p className="mt-1 text-xs text-slate-400">{card.description}</p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_3px_16px_rgba(39,55,70,0.035)]">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h3 className="font-heading text-base font-bold text-[#273746]">
                Recent enquiries
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                The latest enquiries submitted through your website
              </p>
            </div>

            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087f8c] hover:text-[#066c77]"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-4 p-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-12 animate-pulse rounded-lg bg-slate-100"
                />
              ))}
            </div>
          ) : dashboard.recentEnquiries.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f5f5] text-[#087f8c]">
                <Inbox size={22} />
              </div>
              <p className="mt-4 text-sm font-bold text-[#273746]">
                No enquiries yet
              </p>
              <p className="mt-1 text-xs text-slate-400">
                New website enquiries will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-left">
                <thead>
                  <tr className="bg-slate-50/70 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="px-6 py-3">Contact</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-6 py-3">Received</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {dashboard.recentEnquiries.map((enquiry) => (
                    <tr
                      key={enquiry.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-4">
                        <Link
                          href={`/admin/enquiries/${enquiry.id}`}
                          className="block"
                        >
                          <p className="text-sm font-bold text-[#273746] hover:text-[#087f8c]">
                            {enquiry.fullName}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {enquiry.email}
                          </p>
                        </Link>
                      </td>

                      <td className="px-4 py-4 text-xs font-medium text-slate-600">
                        {enquiry.service}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${statusClasses(enquiry.status)}`}
                        >
                          {statusLabel(enquiry.status)}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-6 py-4 text-xs text-slate-500">
                        {formatDate(enquiry.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_16px_rgba(39,55,70,0.035)] sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5f5] text-[#087f8c]">
              <TrendingUp size={19} />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-[#273746]">
                Enquiries by service
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Distribution across service categories
              </p>
            </div>
          </div>

          {loading ? (
            <div className="mt-8 space-y-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="space-y-2">
                  <div className="h-3 w-2/3 animate-pulse rounded bg-slate-100" />
                  <div className="h-2 animate-pulse rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : dashboard.serviceBreakdown.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-400">
              No service data available yet.
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              {dashboard.serviceBreakdown.map((item) => (
                <div key={item.service}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-600">
                      {item.service}
                    </span>
                    <span className="text-xs font-bold tabular-nums text-[#273746]">
                      {item.count}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#087f8c,#13b8c5)] transition-all duration-700"
                      style={{
                        width: `${(item.count / maximumServiceCount) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
