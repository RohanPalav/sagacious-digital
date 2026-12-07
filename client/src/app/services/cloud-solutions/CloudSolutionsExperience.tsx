"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const CLOUD_SERVICES = [
  {
    number: "01",
    title: "Cloud Consulting & Strategy",
    subtitle: "Finding the Right Cloud Approach",
    description:
      "Moving to the cloud starts with understanding your requirements, existing systems and long-term objectives. We help explore suitable cloud approaches and identify how cloud technology can support your organisation.",
    points: [
      "Cloud readiness assessment",
      "Cloud platform evaluation",
      "Infrastructure planning",
      "Cloud adoption strategy",
      "Technology and resource recommendations",
    ],
    visual: "consulting",
  },
  {
    number: "02",
    title: "Cloud Migration",
    subtitle: "Moving Your Systems to the Cloud",
    description:
      "Moving applications, data and workloads to a cloud environment requires careful planning. We help plan and support migration activities with a focus on compatibility, continuity and your operational requirements.",
    points: [
      "Application migration planning",
      "Data migration support",
      "Workload migration",
      "Cloud environment preparation",
      "Post-migration verification",
    ],
    visual: "migration",
  },
  {
    number: "03",
    title: "Cloud Infrastructure Setup",
    subtitle: "Building Your Cloud Foundation",
    description:
      "A well-organised cloud environment provides the foundation for applications and digital services. We help configure cloud resources and infrastructure components around your technical and operational needs.",
    points: [
      "Cloud resource configuration",
      "Virtual machine setup",
      "Cloud networking",
      "Storage configuration",
      "Environment and access setup",
    ],
    visual: "infrastructure",
  },
  {
    number: "04",
    title: "Cloud Hosting & Deployment",
    subtitle: "Making Your Applications Accessible",
    description:
      "Cloud hosting provides a way to make websites, applications and services available through internet-connected infrastructure. We help prepare hosting environments and support application deployment.",
    points: [
      "Website and application hosting",
      "Cloud deployment configuration",
      "Application environment setup",
      "Domain and hosting coordination",
      "Deployment verification",
    ],
    visual: "hosting",
  },
  {
    number: "05",
    title: "Cloud Security & Backup",
    subtitle: "Protecting Your Digital Environment",
    description:
      "Cloud environments need appropriate access controls, data protection and backup practices. We help establish security-conscious configurations and backup approaches that support the protection and recovery of important information.",
    points: [
      "Identity and access configuration",
      "Cloud security settings",
      "Data backup planning",
      "Backup configuration",
      "Recovery planning and verification",
    ],
    visual: "security",
  },
  {
    number: "06",
    title: "Cloud Monitoring & Optimisation",
    subtitle: "Keeping Your Cloud Environment Efficient",
    description:
      "Cloud environments benefit from regular monitoring and review. We help assess resource usage, observe system performance and identify opportunities to improve the efficiency and reliability of cloud resources.",
    points: [
      "Resource usage monitoring",
      "Performance observation",
      "Cloud resource optimisation",
      "Availability and health checks",
      "Usage and configuration reviews",
    ],
    visual: "monitoring",
  },
];

const CLOUD_CAPABILITIES = [
  {
    number: "01",
    title: "Cloud Consulting",
    description:
      "Evaluating cloud requirements and identifying suitable approaches for your organisation.",
  },
  {
    number: "02",
    title: "Cloud Migration",
    description:
      "Planning and supporting the movement of applications, data and workloads to cloud environments.",
  },
  {
    number: "03",
    title: "Cloud Infrastructure",
    description:
      "Configuring cloud resources, virtual machines, storage and networking components.",
  },
  {
    number: "04",
    title: "Cloud Deployment",
    description:
      "Preparing hosting environments and deploying websites, applications and digital services.",
  },
  {
    number: "05",
    title: "Cloud Protection",
    description:
      "Establishing appropriate access controls, backup configurations and recovery practices.",
  },
  {
    number: "06",
    title: "Cloud Optimisation",
    description:
      "Reviewing resource usage and performance to identify opportunities for improvement.",
  },
];

const CLOUD_PROCESS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding your existing systems, infrastructure requirements, workloads and cloud objectives.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify a suitable cloud approach, map the required resources and establish an implementation plan.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We configure the cloud environment, prepare infrastructure and support the deployment or migration of your systems.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We review performance, resource usage and configurations to identify opportunities for ongoing improvement.",
  },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-[3px] w-8 rounded-full bg-brand-accent" />

      <span className="text-xs font-bold uppercase tracking-[0.19em] text-brand-primary sm:text-sm">
        {children}
      </span>
    </div>
  );
}

function CloudVisual({ type, number }: { type: string; number: string }) {
  return (
    <div className="relative flex min-h-[310px] items-center justify-center overflow-hidden rounded-[26px] border border-brand-primary/10 bg-gradient-to-br from-[#E0F2F3] via-[#D5EAEC] to-[#C8E5E8] p-6 sm:min-h-[360px]">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-accent/20 blur-[70px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand-primary/15 blur-[70px]"
      />

      <span className="absolute left-7 top-6 font-heading text-sm font-bold tracking-[0.2em] text-brand-primary/55">
        {number}
      </span>

      {/* Cloud Consulting & Strategy */}
      {type === "consulting" && (
        <div className="relative flex w-full max-w-[360px] flex-col items-center">
          <div className="flex h-28 w-48 items-center justify-center rounded-[45%] border border-white bg-gradient-to-br from-white to-[#D8EFF0] shadow-[0_20px_45px_rgba(7,85,98,0.13)]">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-2xl font-bold text-white shadow-lg">
              ☁
            </div>
          </div>

          <div className="h-10 w-px bg-brand-primary/35" />

          <div className="grid w-full grid-cols-3 gap-3">
            {["Plan", "Build", "Scale"].map((label) => (
              <div
                key={label}
                className="rounded-xl border border-white bg-white px-2 py-4 text-center text-xs font-bold text-brand-primary shadow-md"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cloud Migration */}
      {type === "migration" && (
        <div className="relative flex w-full max-w-[370px] items-center justify-center gap-5">
          <div className="flex w-28 flex-col items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-lg">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E7F3F4] text-2xl text-brand-primary">
              ▤
            </div>
            <span className="text-xs font-bold text-brand-dark">Existing</span>
            <div className="h-1.5 w-16 rounded-full bg-slate-200" />
            <div className="h-1.5 w-12 rounded-full bg-slate-200" />
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl font-bold text-brand-primary">→</span>
            <span className="rounded-full bg-brand-primary px-3 py-1.5 text-[10px] font-bold text-white">
              MOVE
            </span>
          </div>

          <div className="flex w-28 flex-col items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-lg">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-2xl text-white">
              ☁
            </div>
            <span className="text-xs font-bold text-brand-dark">Cloud</span>
            <div className="h-1.5 w-16 rounded-full bg-[#B7E1E4]" />
            <div className="h-1.5 w-12 rounded-full bg-[#B7E1E4]" />
          </div>
        </div>
      )}

      {/* Cloud Infrastructure */}
      {type === "infrastructure" && (
        <div className="relative flex w-full max-w-[360px] flex-col items-center">
          <div className="flex h-16 w-48 items-center justify-center rounded-xl bg-gradient-to-r from-[#087F8C] to-[#13B8C5] text-2xl text-white shadow-lg">
            ☁
          </div>

          <div className="h-8 w-px bg-brand-primary/40" />

          <div className="h-px w-[72%] bg-brand-primary/40" />

          <div className="grid w-full grid-cols-3 gap-3">
            {["Compute", "Storage", "Network"].map((label) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-xl border border-white bg-white p-3 shadow-md"
              >
                <div className="mb-3 h-8 w-8 rounded-lg bg-[#DDF1F2]" />
                <span className="text-[10px] font-bold text-brand-primary sm:text-xs">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cloud Hosting & Deployment */}
      {type === "hosting" && (
        <div className="relative w-full max-w-[340px] rounded-xl border border-white bg-white p-4 shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
          <div className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-[#13B8C5]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8DCFD3]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#B8DFE1]" />
            <div className="ml-3 h-2 w-28 rounded-full bg-slate-200" />
          </div>

          <div className="rounded-lg bg-gradient-to-br from-[#E7F5F5] to-[#D3EBED] p-5">
            <div className="mb-4 h-3 w-28 rounded-full bg-brand-primary/60" />
            <div className="h-2 w-full rounded-full bg-brand-primary/20" />
            <div className="mt-2 h-2 w-4/5 rounded-full bg-brand-primary/20" />

            <div className="mt-5 flex items-center justify-between">
              <div className="h-8 w-24 rounded-lg bg-brand-primary" />
              <span className="text-xl text-brand-primary">☁</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs font-bold text-brand-primary">
              Deployment
            </span>
            <span className="rounded-full bg-[#E2F4F1] px-3 py-1 text-[10px] font-bold text-brand-primary">
              Ready
            </span>
          </div>
        </div>
      )}

      {/* Cloud Security & Backup */}
      {type === "security" && (
        <div className="relative flex w-full max-w-[360px] items-center justify-center">
          <div className="absolute h-60 w-60 rounded-full border border-dashed border-brand-primary/20" />
          <div className="absolute h-44 w-44 rounded-full border border-brand-primary/15" />

          <div className="relative z-10 flex h-32 w-28 flex-col items-center justify-center rounded-[45%_45%_55%_55%] bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-white shadow-[0_20px_40px_rgba(8,127,140,0.25)]">
            <span className="text-4xl">✓</span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-widest">
              Secure
            </span>
          </div>

          <div className="absolute left-5 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ☁
          </div>

          <div className="absolute right-5 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ↻
          </div>

          <div className="absolute bottom-5 left-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ✓
          </div>

          <div className="absolute bottom-5 right-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            +
          </div>
        </div>
      )}

      {/* Cloud Monitoring & Optimisation */}
      {type === "monitoring" && (
        <div className="relative w-full max-w-[360px] rounded-xl border border-white bg-white p-5 shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
          <div className="mb-5 flex items-center justify-between">
            <div className="h-3 w-32 rounded-full bg-brand-primary/80" />
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#13B8C5]" />
              <span className="text-[10px] font-bold text-brand-primary">
                LIVE
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {["Performance", "Resources"].map((label) => (
              <div key={label} className="rounded-lg bg-[#EAF5F5] p-3">
                <div className="text-[10px] font-semibold text-brand-muted">
                  {label}
                </div>
                <div className="mt-2 h-2 w-16 rounded-full bg-brand-primary/50" />
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-slate-100 p-4">
            <div className="mb-4 h-2 w-24 rounded-full bg-slate-200" />

            <svg
              viewBox="0 0 300 90"
              className="h-24 w-full"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 70 C35 70 35 48 65 48 S100 64 125 42 S165 50 190 25 S230 40 255 18 S280 24 295 8"
                stroke="#087F8C"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M5 70 C35 70 35 48 65 48 S100 64 125 42 S165 50 190 25 S230 40 255 18 S280 24 295 8 L295 90 L5 90 Z"
                fill="#13B8C5"
                fillOpacity="0.10"
              />
            </svg>
          </div>
        </div>
      )}

      <span className="absolute bottom-6 right-7 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/45">
        Cloud Solutions
      </span>
    </div>
  );
}

function OfferingSection({
  service,
  index,
}: {
  service: (typeof CLOUD_SERVICES)[number];
  index: number;
}) {
  const isReversed = index % 2 !== 0;

  return (
    <article
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
        isReversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="relative">
        <CloudVisual type={service.visual} number={service.number} />
      </div>

      <div className="py-2">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-heading text-sm font-bold tracking-[0.16em] text-brand-accent">
            {service.number}
          </span>

          <span className="h-px w-10 bg-brand-accent/50" />

          <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
            {service.subtitle}
          </span>
        </div>

        <h3 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl">
          {service.title}
        </h3>

        <p className="mt-5 text-base leading-8 text-brand-muted">
          {service.description}
        </p>

        <div className="mt-7">
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
            What we can help you with
          </h4>

          <ul className="grid gap-3 sm:grid-cols-2">
            {service.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm leading-6 text-brand-dark/85"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-xs font-bold text-brand-primary">
                  ✓
                </span>

                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function CloudSolutionsExperience() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-[#073D49] px-6 py-24 sm:px-8 lg:min-h-[650px] lg:px-12">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/assets/images/services/cloud-solutions.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#052F3B]/90 via-[#064D59]/75 to-[#087F8C]/45" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#052F3B]/45 via-transparent to-transparent" />

        <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-brand-accent/20 blur-[120px]" />

        <div className="mx-auto w-full max-w-[1400px]">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-[#70E0E1]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8CE9E8] sm:text-sm">
                Cloud Solutions
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
              A More Connected Way to Work.
              <span className="mt-2 block bg-gradient-to-r from-[#70E0E1] to-[#B8F2F0] bg-clip-text text-transparent">
                Powered by the Cloud.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              From cloud infrastructure and application hosting to migration,
              data protection and resource management, we help you explore cloud
              solutions that support the way your organisation works.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl"
              >
                Discuss Your Cloud Requirements
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="#our-solutions"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/70 hover:bg-white/20"
              >
                Explore Solutions
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 lg:flex">
          <span className="h-px w-10 bg-white/40" />
          Connected Possibilities
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionEyebrow>Beyond Traditional Infrastructure</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Technology that moves with{" "}
              <span className="text-brand-primary">your business.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
            <p>
              Cloud technology gives organisations new ways to host
              applications, manage resources and access digital services. It can
              provide flexibility in how technology is deployed and managed,
              while supporting changing operational requirements.
            </p>

            <p>
              At Sagacious Digital, we focus on understanding what your
              organisation needs from the cloud. Whether you are exploring cloud
              adoption, moving existing workloads, setting up hosting
              environments or reviewing your infrastructure, we help identify
              practical approaches aligned with your objectives.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section
        id="our-solutions"
        className="relative isolate scroll-mt-28 overflow-hidden bg-[#EEF4F6] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        {/* Subtle teal ambient accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-[-100px] -z-10 h-[450px] w-[450px] rounded-full bg-[#13B8C5]/[0.09] blur-[120px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-[-120px] -z-10 h-[400px] w-[400px] rounded-full bg-[#087F8C]/[0.07] blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1300px]">
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <SectionEyebrow>What We Do</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Cloud solutions for{" "}
              <span className="text-brand-primary">
                a more flexible future.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              Explore our cloud services, covering the infrastructure,
              deployment and management capabilities that help support your
              digital environment.
            </p>
          </div>

          <div className="space-y-24 lg:space-y-32">
            {CLOUD_SERVICES.map((service, index) => (
              <OfferingSection
                key={service.number}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CLOUD CAPABILITIES */}
      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-accent/10 blur-[120px]" />

        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-3xl">
            <SectionEyebrow>Our Capabilities</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              The foundation for{" "}
              <span className="text-brand-primary">
                connected digital operations.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              From planning your cloud environment to monitoring its
              performance, our capabilities cover the essential elements
              involved in working with cloud technology.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLOUD_CAPABILITIES.map((capability) => (
              <div
                key={capability.number}
                className="group relative isolate flex min-h-[250px] flex-col overflow-hidden rounded-2xl border border-brand-primary/10 bg-white p-7 shadow-[0_8px_30px_rgba(8,77,88,0.04)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-brand-accent/40 hover:bg-[#FBFFFF] hover:shadow-[0_22px_50px_rgba(8,127,140,0.13)]"
              >
                {/* Top accent line */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-0 rounded-r-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-700 ease-out group-hover:w-full"
                />

                {/* Background glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 -z-10 h-56 w-56 rounded-full bg-[#13B8C5]/[0.08] opacity-0 blur-[65px] transition-opacity duration-700 group-hover:opacity-100"
                />

                {/* Background decoration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-12 -z-10 h-40 w-40 rounded-full border border-brand-primary/[0.06] transition-all duration-700 group-hover:scale-125 group-hover:border-brand-accent/20"
                />

                {/* Card header */}
                <div className="relative z-10 mb-8 flex items-center justify-between">
                  <span className="font-heading text-sm font-bold tracking-[0.18em] text-brand-primary/55 transition-all duration-500 group-hover:translate-x-1 group-hover:text-brand-primary">
                    {capability.number}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7F3F4] text-brand-primary transition-all duration-500 group-hover:rotate-45 group-hover:bg-brand-primary group-hover:text-white group-hover:shadow-[0_5px_18px_rgba(8,127,140,0.25)]">
                    <span aria-hidden="true" className="text-base">
                      ↗
                    </span>
                  </span>
                </div>

                {/* Card content */}
                <div className="relative z-10 mt-auto">
                  <h3 className="font-heading text-xl font-bold text-brand-dark transition-colors duration-300 group-hover:text-brand-primary">
                    {capability.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-brand-muted transition-colors duration-300 group-hover:text-brand-dark/75">
                    {capability.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div
                  aria-hidden="true"
                  className="relative z-10 mt-6 h-[2px] w-8 rounded-full bg-brand-accent/40 transition-all duration-500 group-hover:w-16 group-hover:bg-brand-accent"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOUD SOLUTIONS PROCESS */}
      <section className="relative overflow-hidden bg-[#073D49] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-brand-accent/15 blur-[120px]" />

        <div className="relative mx-auto max-w-[1300px]">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <SectionEyebrow>How We Approach Cloud Solutions</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              From planning your infrastructure to{" "}
              <span className="text-[#70E0E1]">powering your operations.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-white/65">
              A structured approach helps ensure that your cloud environment is
              aligned with your requirements, implemented thoughtfully and
              reviewed as your needs evolve.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {CLOUD_PROCESS.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#70E0E1]/40 bg-[#70E0E1]/10 font-heading text-sm font-bold text-[#8CE9E8]">
                    {step.number}
                  </span>

                  {index !== CLOUD_PROCESS.length - 1 && (
                    <div className="hidden h-px flex-1 bg-gradient-to-r from-[#70E0E1]/50 to-white/10 lg:block" />
                  )}
                </div>

                <h3 className="font-heading text-xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/65">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1100px]">
          <div className="relative isolate overflow-hidden rounded-[28px] bg-white px-6 py-14 text-center shadow-[0_20px_65px_rgba(8,127,140,0.10)] sm:px-12 sm:py-16 lg:px-20">
            <div className="pointer-events-none absolute -right-28 -top-36 -z-10 h-80 w-80 rounded-full bg-brand-accent/15 blur-[90px]" />

            <div className="pointer-events-none absolute -bottom-40 -left-28 -z-10 h-80 w-80 rounded-full bg-brand-primary/10 blur-[90px]" />

            <div className="mx-auto flex max-w-3xl flex-col items-center">
              <SectionEyebrow>Ready to Explore the Cloud?</SectionEyebrow>

              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                Let&apos;s find the right cloud approach for{" "}
                <span className="text-brand-primary">your organisation.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-brand-muted">
                Whether you are considering cloud adoption, planning a migration
                or looking to improve your existing environment, let&apos;s
                discuss your requirements.
              </p>

              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-brand-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
              >
                Discuss Your Cloud Requirements
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <div className="mt-10 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary/55">
                <span className="h-px w-8 bg-brand-accent/50" />
                Sagacious Digital
                <span className="h-px w-8 bg-brand-accent/50" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
