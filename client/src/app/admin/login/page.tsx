"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { ApiError, loginAdmin } from "@/lib/admin-api";

function BrandLogo({ size = "normal" }: { size?: "normal" | "small" }) {
  const isSmall = size === "small";

  const logoSize = isSmall ? 48 : 52;

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex shrink-0 items-center justify-center ${
          isSmall ? "h-12 w-12" : "h-[52px] w-[52px]"
        }`}
        aria-hidden="true"
      >
        <Image
          src="/assets/logo/sagacious-symbol.png"
          alt=""
          width={logoSize}
          height={logoSize}
          priority
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <div
          className={`flex flex-wrap items-center gap-x-1.5 font-heading font-bold tracking-tight ${
            isSmall ? "text-base sm:text-lg" : "text-lg sm:text-xl"
          }`}
        >
          <span className="text-white">SAGACIOUS</span>
          <span className="text-[#baf3ef]">DIGITAL</span>
        </div>

        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
            isSmall ? "text-white/65" : "text-white/65"
          }`}
        >
          Administration
        </span>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      await loginAdmin(email.trim(), password);
      router.replace("/admin/dashboard");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#eef4f6] px-5 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#13b8c5]/10 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-32 h-[500px] w-[500px] rounded-full bg-[#087f8c]/10 blur-[110px]"
      />

      <div className="relative grid w-full max-w-[1000px] overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_30px_100px_rgba(39,55,70,0.12)] md:grid-cols-[0.95fr_1.05fr]">
        {/* Branding Panel */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(145deg,#075e68_0%,#087f8c_48%,#13a9b5_100%)] p-10 text-white md:flex lg:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-24 top-20 h-72 w-72 rounded-full border border-white/15"
          />

          <div
            aria-hidden="true"
            className="absolute -right-10 top-36 h-44 w-44 rounded-full border border-white/15"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative z-10">
            <BrandLogo />
          </div>

          <div className="relative z-10 max-w-sm">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90">
              <ShieldCheck size={15} />
              Secure administrator access
            </div>

            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight lg:text-[42px]">
              Manage your
              <span className="block text-[#baf3ef]">digital operations.</span>
            </h1>

            <p className="mt-5 text-sm leading-7 text-white/75">
              A central workspace to manage enquiries, monitor activity and
              coordinate your administration team.
            </p>
          </div>

          <p className="relative z-10 text-xs font-medium tracking-wide text-white/65">
            Insightful Thinking. Intelligent Innovation.
          </p>
        </section>

        {/* Login Form */}
        <section className="flex items-center justify-center px-7 py-12 sm:px-12 lg:px-14">
          <div className="w-full max-w-[390px]">
            <div className="mb-10 md:hidden">
              <div className="rounded-xl bg-[linear-gradient(90deg,rgba(19,184,197,0.13),rgba(255,255,255,0.7))] p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center">
                    <Image
                      src="/assets/logo/sagacious-symbol.png"
                      alt="Sagacious Digital"
                      width={52}
                      height={52}
                      priority
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-1.5 font-heading text-base font-bold tracking-tight sm:text-lg">
                      <span className="text-[#273746]">SAGACIOUS</span>
                      <span className="text-[#087f8c]">DIGITAL</span>
                    </div>

                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      Insightful Thinking. Intelligent Innovation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#087f8c]">
                Welcome back
              </p>

              <h2 className="font-heading text-3xl font-bold tracking-tight text-[#273746]">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your administrator credentials to continue.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              autoComplete="off"
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="off"
                    required
                    maxLength={191}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-4 text-sm text-[#273746] outline-none transition placeholder:text-slate-400 focus:border-[#13b8c5] focus:bg-white focus:ring-4 focus:ring-[#13b8c5]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    maxLength={128}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-12 text-sm text-[#273746] outline-none transition placeholder:text-slate-400 focus:border-[#13b8c5] focus:bg-white focus:ring-4 focus:ring-[#13b8c5]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#087f8c] px-5 text-sm font-bold text-white shadow-lg shadow-[#087f8c]/20 transition hover:bg-[#066c77] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
                {!loading && <ArrowRight size={17} />}
              </button>
            </form>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} />
              Protected administrator access
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
