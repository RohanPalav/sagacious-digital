"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const MOBILE_SERVICES = [
  {
    number: "01",
    title: "Mobile App Strategy & Consulting",
    subtitle: "Starting With the Right Direction",
    description:
      "A successful mobile application begins with a clear understanding of its purpose and users. We help explore your idea, identify important features and define a practical direction for turning your concept into a mobile experience.",
    points: [
      "Mobile app requirement analysis",
      "Feature planning and prioritisation",
      "Platform selection guidance",
      "Application architecture planning",
      "Technical feasibility assessment",
    ],
    visual: "strategy",
  },
  {
    number: "02",
    title: "UI/UX Design for Mobile",
    subtitle: "Experiences Designed for People",
    description:
      "A mobile application should feel natural and intuitive to use. We focus on organising information, designing clear interfaces and creating user journeys that make everyday interactions easier.",
    points: [
      "Mobile interface design",
      "User journey planning",
      "Wireframes and interactive prototypes",
      "Navigation and layout design",
      "Responsive screen experiences",
    ],
    visual: "design",
  },
  {
    number: "03",
    title: "Android App Development",
    subtitle: "Building for the Android Ecosystem",
    description:
      "Android applications help businesses reach users across a wide range of mobile devices. We develop Android experiences around your application requirements, functionality and intended audience.",
    points: [
      "Native Android application development",
      "Application feature implementation",
      "API and backend integration",
      "Device compatibility considerations",
      "Application testing and refinement",
    ],
    visual: "android",
  },
  {
    number: "04",
    title: "iOS App Development",
    subtitle: "Creating Experiences for Apple Devices",
    description:
      "iOS applications provide a dedicated experience for users within the Apple ecosystem. We help build applications with a focus on usability, platform conventions and the functionality your project requires.",
    points: [
      "iPhone application development",
      "iOS interface implementation",
      "API and backend integration",
      "Platform-specific functionality",
      "Application testing and refinement",
    ],
    visual: "ios",
  },
  {
    number: "05",
    title: "Cross-Platform App Development",
    subtitle: "One Idea, Multiple Platforms",
    description:
      "Cross-platform development can help deliver mobile experiences across different operating systems while sharing much of the underlying codebase. We explore suitable technologies and approaches based on your project requirements.",
    points: [
      "Cross-platform application development",
      "Shared application architecture",
      "Android and iOS support",
      "Reusable interface components",
      "Platform compatibility testing",
    ],
    visual: "crossplatform",
  },
  {
    number: "06",
    title: "App Maintenance & Support",
    subtitle: "Keeping Your Application Up to Date",
    description:
      "A mobile application needs attention even after its initial release. We help address technical issues, review application performance and support updates as user needs and platform requirements evolve.",
    points: [
      "Application bug fixing",
      "Performance improvements",
      "Compatibility updates",
      "Feature enhancements",
      "Ongoing technical assistance",
    ],
    visual: "maintenance",
  },
];

const MOBILE_CAPABILITIES = [
  {
    number: "01",
    title: "App Strategy",
    description:
      "Defining application goals, understanding users and planning the right technical direction.",
  },
  {
    number: "02",
    title: "Mobile UI/UX",
    description:
      "Designing intuitive interfaces and user journeys for mobile devices.",
  },
  {
    number: "03",
    title: "Android Development",
    description:
      "Building mobile applications for the Android ecosystem and its range of devices.",
  },
  {
    number: "04",
    title: "iOS Development",
    description:
      "Creating application experiences for iPhone and other supported Apple platforms.",
  },
  {
    number: "05",
    title: "Cross-Platform Development",
    description:
      "Developing applications for multiple mobile platforms using suitable shared technologies.",
  },
  {
    number: "06",
    title: "Application Support",
    description:
      "Maintaining, refining and improving mobile applications after their release.",
  },
];

const MOBILE_PROCESS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We understand your application idea, intended users, business objectives and the problems your app should address.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the features, select suitable technologies and plan the application structure and user experience.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We design, build and integrate the application, testing its functionality across the intended devices and platforms.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We review feedback, address issues and identify opportunities to refine the application as requirements evolve.",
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

function MobileVisual({ type, number }: { type: string; number: string }) {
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

      {/* Mobile App Strategy */}
      {type === "strategy" && (
        <div className="relative flex w-full max-w-[360px] items-center justify-center gap-5">
          <div className="relative w-32 rounded-[24px] border-[5px] border-[#254D59] bg-white p-3 shadow-xl">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200" />
            <div className="mb-3 h-12 rounded-xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5]" />
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="mt-4 h-7 rounded-lg bg-[#E7F3F4]" />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {["Idea", "Plan", "Build"].map((label, index) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-white bg-white px-4 py-3 shadow-md"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E7F3F4] text-xs font-bold text-brand-primary">
                  0{index + 1}
                </span>
                <span className="text-xs font-bold text-brand-dark">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* UI/UX Design */}
      {type === "design" && (
        <div className="relative flex w-full max-w-[350px] items-center justify-center gap-5">
          <div className="w-36 rounded-[24px] border-[5px] border-[#254D59] bg-white p-3 shadow-xl">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200" />
            <div className="h-20 rounded-xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5]" />
            <div className="mt-3 h-2 w-4/5 rounded-full bg-brand-primary/40" />
            <div className="mt-2 h-2 w-full rounded-full bg-slate-200" />
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="h-10 rounded-lg bg-[#E7F3F4]" />
              <div className="h-10 rounded-lg bg-[#D5EAEC]" />
            </div>
            <div className="mt-3 h-7 rounded-lg bg-brand-primary" />
          </div>

          <div className="flex flex-col gap-3">
            {["Aa", "◈", "▦"].map((item) => (
              <div
                key={item}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-lg font-bold text-brand-primary shadow-md"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Android Development */}
      {type === "android" && (
        <div className="relative flex items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full border border-dashed border-brand-primary/20" />

          <div className="relative w-36 rounded-[27px] border-[6px] border-[#254D59] bg-white p-3 shadow-[0_25px_50px_rgba(7,85,98,0.18)]">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200" />

            <div className="flex h-24 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5]">
              <span className="text-3xl text-white">A</span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/80">
                Android
              </span>
            </div>

            <div className="mt-4 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="mt-4 h-8 rounded-lg bg-[#E7F3F4]" />
            </div>
          </div>

          <div className="absolute -right-12 top-12 flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-lg font-bold text-brand-primary shadow-lg">
            ✓
          </div>

          <div className="absolute -bottom-3 -left-12 flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-lg font-bold text-brand-primary shadow-lg">
            ↗
          </div>
        </div>
      )}

      {/* iOS Development */}
      {type === "ios" && (
        <div className="relative flex items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full border border-dashed border-brand-primary/20" />

          <div className="relative w-36 rounded-[27px] border-[6px] border-[#254D59] bg-white p-3 shadow-[0_25px_50px_rgba(7,85,98,0.18)]">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200" />

            <div className="flex h-24 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5]">
              <span className="text-3xl text-white">✦</span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/80">
                iOS
              </span>
            </div>

            <div className="mt-4 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="mt-4 h-8 rounded-lg bg-[#E7F3F4]" />
            </div>
          </div>

          <div className="absolute -right-12 top-12 flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-lg font-bold text-brand-primary shadow-lg">
            ✓
          </div>

          <div className="absolute -bottom-3 -left-12 flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-lg font-bold text-brand-primary shadow-lg">
            ↗
          </div>
        </div>
      )}

      {/* Cross-Platform Development */}
      {type === "crossplatform" && (
        <div className="relative flex w-full max-w-[360px] items-center justify-center gap-5">
          <div className="flex flex-col items-center">
            <div className="w-28 rounded-[22px] border-[5px] border-[#254D59] bg-white p-3 shadow-xl">
              <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-slate-200" />
              <div className="h-20 rounded-lg bg-gradient-to-br from-[#087F8C] to-[#13B8C5]" />
              <div className="mt-3 h-2 rounded-full bg-slate-200" />
              <div className="mt-2 h-2 w-4/5 rounded-full bg-slate-200" />
            </div>
            <span className="mt-3 text-xs font-bold text-brand-primary">
              Android
            </span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="rounded-full bg-brand-primary px-4 py-3 text-xs font-bold text-white shadow-lg">
              Shared
            </div>
            <span className="text-2xl font-bold text-brand-primary">↔</span>
            <div className="rounded-full border border-white bg-white px-4 py-3 text-xs font-bold text-brand-primary shadow-lg">
              Code
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-28 rounded-[22px] border-[5px] border-[#254D59] bg-white p-3 shadow-xl">
              <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-slate-200" />
              <div className="h-20 rounded-lg bg-gradient-to-br from-[#087F8C] to-[#13B8C5]" />
              <div className="mt-3 h-2 rounded-full bg-slate-200" />
              <div className="mt-2 h-2 w-4/5 rounded-full bg-slate-200" />
            </div>
            <span className="mt-3 text-xs font-bold text-brand-primary">
              iOS
            </span>
          </div>
        </div>
      )}

      {/* App Maintenance */}
      {type === "maintenance" && (
        <div className="relative flex w-full max-w-[350px] items-center justify-center">
          <div className="absolute h-60 w-60 rounded-full border border-dashed border-brand-primary/20" />

          <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-5xl text-white shadow-[0_20px_40px_rgba(8,127,140,0.25)]">
            ↻
          </div>

          <div className="absolute left-5 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ✓
          </div>

          <div className="absolute right-5 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ⚙
          </div>

          <div className="absolute bottom-5 left-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            +
          </div>

          <div className="absolute bottom-5 right-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ↗
          </div>
        </div>
      )}

      <span className="absolute bottom-6 right-7 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/45">
        Mobile Applications
      </span>
    </div>
  );
}

function OfferingSection({
  service,
  index,
}: {
  service: (typeof MOBILE_SERVICES)[number];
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
        <MobileVisual type={service.visual} number={service.number} />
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

export default function MobileApplicationsExperience() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-[#073D49] px-6 py-24 sm:px-8 lg:min-h-[650px] lg:px-12">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/assets/images/services/mobile-applications.png"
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
                Mobile Applications
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
              Ideas That Move With You.
              <span className="mt-2 block bg-gradient-to-r from-[#70E0E1] to-[#B8F2F0] bg-clip-text text-transparent">
                Experiences Built for Mobile.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              From intuitive interfaces and Android applications to iOS and
              cross-platform experiences, we help turn your ideas into mobile
              solutions designed around the people who use them.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl"
              >
                Discuss Your App Idea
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
          Built Around You
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionEyebrow>Beyond the Screen</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Bringing your ideas closer to{" "}
              <span className="text-brand-primary">your users.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
            <p>
              Mobile applications have become an important part of how people
              interact with businesses, access services and manage everyday
              activities. A useful mobile experience needs more than features:
              it needs to be intuitive, reliable and designed around its users.
            </p>

            <p>
              At Sagacious Digital, we approach mobile application development
              by bringing together planning, design and technology. Whether you
              have an idea for a new application or want to extend an existing
              digital service to mobile devices, we help explore the right
              approach for your project.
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
              Mobile solutions designed for{" "}
              <span className="text-brand-primary">
                the way people connect.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              Explore our mobile application services, covering the strategy,
              design, development and ongoing support needed to create useful
              mobile experiences.
            </p>
          </div>

          <div className="space-y-24 lg:space-y-32">
            {MOBILE_SERVICES.map((service, index) => (
              <OfferingSection
                key={service.number}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE CAPABILITIES */}
      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-accent/10 blur-[120px]" />

        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-3xl">
            <SectionEyebrow>Our Capabilities</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Everything that goes into{" "}
              <span className="text-brand-primary">
                a better mobile experience.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              From shaping the initial idea to building and maintaining the
              application, our capabilities cover the key stages of mobile
              application development.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MOBILE_CAPABILITIES.map((capability) => (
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

      {/* MOBILE DEVELOPMENT PROCESS */}
      <section className="relative overflow-hidden bg-[#073D49] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-brand-accent/15 blur-[120px]" />

        <div className="relative mx-auto max-w-[1300px]">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <SectionEyebrow>How We Approach App Development</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              From the first idea to{" "}
              <span className="text-[#70E0E1]">an experience people love.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-white/65">
              A structured development approach helps turn your application idea
              into a thoughtful, functional and continuously improving mobile
              experience.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {MOBILE_PROCESS.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#70E0E1]/40 bg-[#70E0E1]/10 font-heading text-sm font-bold text-[#8CE9E8]">
                    {step.number}
                  </span>

                  {index !== MOBILE_PROCESS.length - 1 && (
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
              <SectionEyebrow>Have an App Idea?</SectionEyebrow>

              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                Let&apos;s turn your idea into{" "}
                <span className="text-brand-primary">
                  something people can use.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-brand-muted">
                Whether you are starting with an idea, planning a new mobile
                application or improving an existing one, let&apos;s discuss how
                we can bring your vision to life.
              </p>

              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-brand-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
              >
                Discuss Your App Idea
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
