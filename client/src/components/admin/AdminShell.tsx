"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

import { getCurrentAdmin, logoutAdmin } from "@/lib/admin-api";
import type { AdminUser } from "@/lib/admin-api";

interface AdminShellProps {
  children: React.ReactNode;
}

const navigation = [
  {
    label: "Overview",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Enquiries",
    href: "/admin/enquiries",
    icon: MessageSquare,
  },
];

function AdminShellContent({ children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Prevent multiple logout requests.
  const logoutStartedRef = useRef(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      return;
    }

    let active = true;

    async function verifySession() {
      try {
        const response = await getCurrentAdmin();

        if (active && !logoutStartedRef.current) {
          setAdmin(response.data.admin);
        }
      } catch {
        if (active && !logoutStartedRef.current) {
          window.location.replace("/admin/login");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void verifySession();

    return () => {
      active = false;
    };
  }, [isLoginPage, router]);

  async function handleLogout() {
    if (logoutStartedRef.current) {
      return;
    }

    logoutStartedRef.current = true;
    setLoggingOut(true);

    try {
      await logoutAdmin();
    } catch (error) {
      console.error("[Logout] Server logout failed:", error);
    } finally {
      setAdmin(null);
      window.location.replace("/admin/login");
    }
  }

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (loading || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#eef4f6]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#087f8c]/20 border-t-[#087f8c]" />
          <p className="text-sm font-medium text-slate-500">
            Securing your workspace...
          </p>
        </div>
      </div>
    );
  }

  const isSuperAdmin = admin.role === "SUPER_ADMIN";

  const menuItems = [
    ...navigation,
    ...(isSuperAdmin
      ? [
          {
            label: "Administrators",
            href: "/admin/administrators",
            icon: Users,
          },
        ]
      : []),
    {
      label: "My Profile",
      href: "/admin/profile",
      icon: Settings,
    },
  ];

  return (
    <div className="admin-shell min-h-screen bg-[#eef4f6]">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-white/15 bg-[linear-gradient(155deg,#087f8c_0%,#0b9aa7_48%,#13b8c5_100%)] shadow-[8px_0_35px_rgba(8,127,140,0.12)] transition-transform duration-300 ease-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-[88px] shrink-0 items-center border-b border-white/20 px-6">
          <Link
            href="/admin/dashboard"
            aria-label="Sagacious Digital Admin"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center"
          >
            <div className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-white p-1.5 shadow-lg shadow-[#064f59]/15 transition-all duration-300 group-hover:scale-105 group-hover:rotate-2 group-hover:shadow-xl">
              <Image
                src="/assets/logo/sagacious-symbol.png"
                alt="Sagacious Digital"
                width={52}
                height={52}
                priority
                className="h-full w-full object-contain"
              />
            </div>
          </Link>

          <div className="ml-3">
            <p className="text-base font-bold tracking-wide text-white">
              SAGACIOUS
            </p>
            <p className="text-xs font-semibold tracking-[0.16em] text-white/75">
              ADMIN WORKSPACE
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="ml-auto rounded-lg p-2 text-white/80 transition-all duration-200 hover:bg-white/15 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.18em] text-white/65">
            Workspace
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              const active =
                pathname === item.href ||
                (item.href !== "/admin/dashboard" &&
                  pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] font-semibold transition-all duration-300 ${
                    active
                      ? "bg-white text-[#087f8c] shadow-lg shadow-[#075b65]/15"
                      : "text-white/85 hover:translate-x-1 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <Icon
                    size={20}
                    strokeWidth={active ? 2.4 : 2}
                    className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                  />

                  <span>{item.label}</span>

                  {active && (
                    <span className="ml-auto h-2.5 w-2.5 rounded-full bg-[#13b8c5] shadow-[0_0_10px_rgba(19,184,197,0.45)]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Secure workspace */}
        <div className="mt-auto p-5">
          <div className="rounded-2xl border border-white/40 bg-[#075f6b]/45 p-4 shadow-sm backdrop-blur-md">
            <div className="mb-2 flex items-center gap-2 text-white">
              <ShieldCheck size={19} />
              <span className="text-sm font-bold">Secure workspace</span>
            </div>

            <p className="text-[13px] leading-5 text-white/95">
              Your administrator session is protected and access-controlled.
            </p>
          </div>

          <p className="mt-5 text-center text-[12px] font-bold tracking-wide text-white">
            SAGACIOUS DIGITAL
          </p>
        </div>
      </aside>

      {/* Main content */}
      <div className="min-h-screen lg:pl-[270px]">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-[88px] items-center justify-between border-b border-white/15 bg-[linear-gradient(105deg,#087f8c_0%,#0c9eaa_55%,#13b8c5_100%)] px-5 shadow-[0_5px_25px_rgba(8,127,140,0.16)] sm:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-white/25 bg-white/10 p-2.5 text-white transition-all duration-300 hover:scale-105 hover:bg-white/20 active:scale-95 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div>
              <p className="text-xs font-medium tracking-wide text-white/70">
                Sagacious Digital / Admin
              </p>

              <h1 className="mt-0.5 font-heading text-xl font-bold text-white sm:text-2xl">
                {menuItems.find((item) => item.href === pathname)?.label ||
                  "Workspace"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-[15px] font-bold text-white">{admin.name}</p>

              <p className="mt-0.5 text-xs font-medium text-white/70">
                {isSuperAdmin ? "Super Administrator" : "Service Administrator"}
              </p>
            </div>

            {/* White profile avatar */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white bg-white text-base font-bold text-[#087f8c] shadow-sm">
              {admin.name.charAt(0).toUpperCase()}
            </div>

            {/* White logout button */}
            <button
              type="button"
              disabled={loggingOut}
              onClick={handleLogout}
              title="Sign out"
              aria-label="Sign out"
              className="rounded-xl border border-white bg-white p-3 text-[#087f8c] shadow-sm transition-all duration-300 hover:scale-105 hover:bg-white/90 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loggingOut ? (
                <span className="block h-[19px] w-[19px] animate-spin rounded-full border-2 border-[#087f8c]/30 border-t-[#087f8c]" />
              ) : (
                <LogOut size={19} />
              )}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminShell({ children }: AdminShellProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#eef4f6]">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#087f8c]/20 border-t-[#087f8c]" />
        </div>
      }
    >
      <AdminShellContent>{children}</AdminShellContent>
    </Suspense>
  );
}
