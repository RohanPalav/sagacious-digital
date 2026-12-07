"use client";

import Image from "next/image";
import Link from "next/link";

const SOFTWARE_SERVICES = [
  {
    number: "01",
    title: "Website Development",
    subtitle: "Your Digital First Impression",
    description:
      "Your website is often the first interaction someone has with your business. We build purposeful, responsive websites that communicate your identity, present your offerings and create a meaningful experience for visitors.",
    points: [
      "Business and corporate websites",
      "Responsive and mobile-friendly layouts",
      "Landing pages and portfolio websites",
      "Content management and website updates",
      "Search-engine-friendly website structure",
    ],
    visual: "website",
  },
  {
    number: "02",
    title: "Web Application Development",
    subtitle: "Beyond Traditional Websites",
    description:
      "When a standard website is not enough, web applications can bring your business processes into one accessible digital environment. We develop interactive applications designed around the way your organisation operates.",
    points: [
      "Custom dashboards and management portals",
      "User accounts and role-based access",
      "Administrative and reporting systems",
      "Workflow and process management",
      "Interactive business applications",
    ],
    visual: "application",
  },
  {
    number: "03",
    title: "Custom Software Development",
    subtitle: "Software Built Around Your Needs",
    description:
      "Every organisation has its own challenges and workflows. Custom software helps address requirements that off-the-shelf products may not fully accommodate. We develop solutions around your processes, objectives and operational needs.",
    points: [
      "Business-specific software applications",
      "Internal management systems",
      "Workflow automation solutions",
      "Data handling and processing systems",
      "Software enhancements and maintenance",
    ],
    visual: "custom",
  },
  {
    number: "04",
    title: "CRM & ERP Solutions",
    subtitle: "Bringing Business Operations Together",
    description:
      "Managing customers, employees, resources and operations across disconnected systems can become complicated. CRM and ERP solutions help bring important business information and processes into a more organised environment.",
    points: [
      "Customer relationship management",
      "Employee and resource management",
      "Inventory and operational tracking",
      "Centralised business information",
      "Management dashboards and reports",
    ],
    visual: "management",
  },
  {
    number: "05",
    title: "E-commerce Development",
    subtitle: "Taking Your Business Online",
    description:
      "An effective online store should make discovering products and completing purchases straightforward. We develop e-commerce experiences that help businesses present their products, manage their stores and serve customers online.",
    points: [
      "Online storefront development",
      "Product and catalogue management",
      "Shopping cart and checkout experiences",
      "Payment gateway integration",
      "Order and customer management",
    ],
    visual: "commerce",
  },
  {
    number: "06",
    title: "API Development & Integration",
    subtitle: "Connecting Your Digital Ecosystem",
    description:
      "Different applications and systems often need to communicate with one another. APIs make these connections possible, helping information move between platforms and allowing separate services to work together.",
    points: [
      "Custom API development",
      "Third-party API integration",
      "Application-to-application communication",
      "Data exchange and synchronisation",
      "Integration of external services",
    ],
    visual: "integration",
  },
];

const DEVELOPMENT_CAPABILITIES = [
  {
    number: "01",
    title: "User Experience",
    description:
      "Interfaces designed around usability, clarity and the needs of the people using them.",
  },
  {
    number: "02",
    title: "Frontend Engineering",
    description:
      "Responsive and interactive interfaces that work across different screen sizes and devices.",
  },
  {
    number: "03",
    title: "Backend Development",
    description:
      "Application logic, server-side functionality and the systems that power digital products.",
  },
  {
    number: "04",
    title: "Database Management",
    description:
      "Structured data storage and retrieval designed around application requirements.",
  },
  {
    number: "05",
    title: "System Integration",
    description:
      "Connecting applications, services and existing business systems where required.",
  },
  {
    number: "06",
    title: "Testing & Maintenance",
    description:
      "Testing, improvements and ongoing support to help applications remain reliable.",
  },
];

const DEVELOPMENT_PROCESS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding your business, requirements, challenges and the outcome you want to achieve.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the scope, map the solution and establish the structure and functionality needed.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We bring the solution to life through design, development, integration and testing.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We evaluate the result, address refinements and help the solution evolve with your requirements.",
  },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-[3px] w-8 rounded-full bg-brand-accent" />
      <span className="text-xs font-bold uppercase tracking-[0.19em] text-brand-primary sm:text-sm">
        {children}
      </span>
    </div>
  );
}

function ServiceVisual({ type, number }: { type: string; number: string }) {
  return (
    <div className="relative flex min-h-[310px] items-center justify-center overflow-hidden rounded-[26px] border border-brand-primary/10 bg-gradient-to-br from-[#E0F2F3] via-[#D5EAEC] to-[#C8E5E8] p-6 sm:min-h-[360px]">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-accent/20 blur-[70px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand-primary/15 blur-[70px]"
      />

      {/* Visual number */}
      <span className="absolute left-7 top-6 font-heading text-sm font-bold tracking-[0.2em] text-brand-primary/55">
        {number}
      </span>

      {/* Website visual */}
      {type === "website" && (
        <div className="relative w-full max-w-[370px] rotate-[-2deg] rounded-xl border border-white/80 bg-white p-3 shadow-[0_25px_55px_rgba(7,85,98,0.16)] transition-transform duration-700 hover:rotate-0">
          <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
            <span className="h-2 w-2 rounded-full bg-[#13B8C5]" />
            <span className="h-2 w-2 rounded-full bg-[#9CCDD1]" />
            <span className="h-2 w-2 rounded-full bg-[#C8E5E8]" />
            <div className="ml-3 h-2 w-24 rounded-full bg-slate-100" />
          </div>

          <div className="grid grid-cols-[1.1fr_0.9fr] gap-3 py-5">
            <div className="flex flex-col justify-center gap-3">
              <div className="h-3 w-4/5 rounded-full bg-[#087F8C]/80" />
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="h-2 w-5/6 rounded-full bg-slate-200" />
              <div className="mt-2 h-8 w-24 rounded-md bg-gradient-to-r from-[#087F8C] to-[#13B8C5]" />
            </div>

            <div className="flex items-center justify-center rounded-lg bg-gradient-to-br from-[#B6E5E8] to-[#6ECBD0] p-4">
              <div className="h-20 w-20 rounded-full border-[10px] border-white/80 bg-[#087F8C]/30 shadow-inner" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
            <div className="h-12 rounded-md bg-[#EAF5F5]" />
            <div className="h-12 rounded-md bg-[#EAF5F5]" />
            <div className="h-12 rounded-md bg-[#EAF5F5]" />
          </div>
        </div>
      )}

      {/* Web application visual */}
      {type === "application" && (
        <div className="relative w-full max-w-[370px] overflow-hidden rounded-xl border border-white/80 bg-white shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
          <div className="flex h-12 items-center justify-between border-b border-slate-100 px-4">
            <div className="h-2.5 w-24 rounded-full bg-brand-primary/80" />
            <div className="flex gap-2">
              <div className="h-5 w-5 rounded-full bg-[#DDF1F2]" />
              <div className="h-5 w-5 rounded-full bg-[#DDF1F2]" />
            </div>
          </div>

          <div className="grid grid-cols-[70px_1fr]">
            <div className="flex flex-col gap-4 bg-[#073D49] p-4">
              <div className="h-5 w-5 rounded bg-white/30" />
              <div className="h-2 w-full rounded bg-white/50" />
              <div className="h-2 w-full rounded bg-white/20" />
              <div className="h-2 w-full rounded bg-white/20" />
              <div className="h-2 w-full rounded bg-white/20" />
            </div>

            <div className="space-y-4 p-4">
              <div className="h-3 w-28 rounded-full bg-slate-200" />

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-[#EAF5F5] p-3">
                  <div className="h-2 w-10 rounded-full bg-brand-primary/50" />
                  <div className="mt-3 h-5 w-12 rounded bg-brand-primary/80" />
                </div>
                <div className="rounded-lg bg-[#EAF5F5] p-3">
                  <div className="h-2 w-10 rounded-full bg-brand-primary/50" />
                  <div className="mt-3 h-5 w-12 rounded bg-brand-accent/80" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="h-2 w-full rounded-full bg-slate-100" />
                <div className="h-2 w-4/5 rounded-full bg-slate-100" />
                <div className="h-2 w-5/6 rounded-full bg-slate-100" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom software visual */}
      {type === "custom" && (
        <div className="relative flex w-full max-w-[350px] items-center justify-center">
          <div className="absolute h-56 w-56 rounded-full border border-brand-primary/15" />
          <div className="absolute h-40 w-40 rounded-full border border-brand-primary/20" />

          <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-4xl text-white shadow-[0_20px_40px_rgba(8,127,140,0.25)]">
            {"</>"}
          </div>

          <div className="absolute left-4 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            {"{ }"}
          </div>

          <div className="absolute right-4 top-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            {"⚙"}
          </div>

          <div className="absolute bottom-5 left-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            {"↔"}
          </div>

          <div className="absolute bottom-5 right-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            {"✓"}
          </div>
        </div>
      )}

      {/* CRM / ERP visual */}
      {type === "management" && (
        <div className="relative w-full max-w-[360px] rounded-xl border border-white bg-white p-5 shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
          <div className="mb-5 flex items-center justify-between">
            <div className="h-3 w-28 rounded-full bg-brand-primary/80" />
            <div className="h-7 w-7 rounded-full bg-[#DDF1F2]" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {["bg-[#D8F0F1]", "bg-[#C9E9EB]", "bg-[#B7E1E4]"].map(
              (color, index) => (
                <div key={index} className={`${color} rounded-lg p-3`}>
                  <div className="h-2 w-7 rounded-full bg-brand-primary/40" />
                  <div className="mt-3 h-4 w-10 rounded bg-brand-primary/80" />
                </div>
              ),
            )}
          </div>

          <div className="mt-5 rounded-lg border border-slate-100 p-4">
            <div className="mb-4 h-2 w-24 rounded-full bg-slate-200" />

            <div className="flex h-24 items-end justify-around gap-3">
              {[35, 65, 45, 85, 55, 95].map((height, index) => (
                <div
                  key={index}
                  style={{ height: `${height}%` }}
                  className="w-full rounded-t-md bg-gradient-to-t from-[#087F8C] to-[#40C6CB]"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* E-commerce visual */}
      {type === "commerce" && (
        <div className="relative w-full max-w-[360px] rounded-xl border border-white bg-white p-4 shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-3 w-24 rounded-full bg-brand-primary/80" />
            <div className="h-7 w-7 rounded-full bg-[#DDF1F2]" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#EAF5F5] p-3">
              <div className="flex h-24 items-center justify-center rounded-md bg-[#CDE8EA]">
                <div className="h-14 w-12 rounded-lg bg-white shadow-md" />
              </div>
              <div className="mt-3 h-2 w-4/5 rounded-full bg-slate-300" />
              <div className="mt-2 h-2 w-2/5 rounded-full bg-brand-primary/70" />
            </div>

            <div className="rounded-lg bg-[#EAF5F5] p-3">
              <div className="flex h-24 items-center justify-center rounded-md bg-[#BCE0E3]">
                <div className="h-12 w-12 rounded-full border-[8px] border-white shadow-md" />
              </div>
              <div className="mt-3 h-2 w-4/5 rounded-full bg-slate-300" />
              <div className="mt-2 h-2 w-2/5 rounded-full bg-brand-primary/70" />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-lg bg-[#073D49] px-4 py-3">
            <span className="text-xs font-semibold text-white">
              Shopping Cart
            </span>
            <span className="text-lg text-[#70E0E1]">→</span>
          </div>
        </div>
      )}

      {/* API integration visual */}
      {type === "integration" && (
        <div className="relative flex w-full max-w-[360px] items-center justify-between gap-3">
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white bg-white text-2xl text-brand-primary shadow-lg">
              {"</>"}
            </div>
            <span className="text-xs font-semibold text-brand-dark">App A</span>
          </div>

          <div className="relative flex flex-1 flex-col items-center gap-2">
            <div className="h-[2px] w-full bg-brand-primary/40" />
            <div className="absolute top-[-17px] flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white shadow-lg">
              API
            </div>
            <div className="h-[2px] w-full bg-brand-primary/40" />
            <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-brand-primary">
              Connect
            </span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white bg-white text-2xl text-brand-primary shadow-lg">
              {"⚙"}
            </div>
            <span className="text-xs font-semibold text-brand-dark">App B</span>
          </div>
        </div>
      )}

      <span className="absolute bottom-6 right-7 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/45">
        Software Solutions
      </span>
    </div>
  );
}

function OfferingSection({
  service,
  index,
}: {
  service: (typeof SOFTWARE_SERVICES)[number];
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
        <ServiceVisual type={service.visual} number={service.number} />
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

export default function SoftwareSolutionsExperience() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-[#073D49] px-6 py-24 sm:px-8 lg:min-h-[650px] lg:px-12">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/assets/images/services/software-solutions.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#052F3B]/95 via-[#064D59]/85 to-[#087F8C]/55" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#052F3B]/45 via-transparent to-transparent" />

        <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-brand-accent/20 blur-[120px]" />

        <div className="mx-auto w-full max-w-[1400px]">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-[#70E0E1]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8CE9E8] sm:text-sm">
                Software Solutions
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
              Building Digital Experiences.
              <span className="mt-2 block bg-gradient-to-r from-[#70E0E1] to-[#B8F2F0] bg-clip-text text-transparent">
                Creating Possibilities.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              From engaging websites and powerful web applications to
              business-specific software and connected digital systems, we
              create solutions that help turn your ideas into practical
              technology.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl"
              >
                Discuss Your Project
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
          Thoughtful Technology
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionEyebrow>More Than Just Code</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Technology should work around your{" "}
              <span className="text-brand-primary">ideas.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
            <p>
              Every business has different goals, workflows and challenges. The
              software supporting it should reflect those differences instead of
              forcing everything into a one-size-fits-all approach.
            </p>

            <p>
              At Sagacious Digital, we focus on understanding what you want to
              achieve and translating those requirements into useful digital
              solutions. Whether you need a website to establish your online
              presence or a custom application to simplify operations, we
              approach development with your objectives in mind.
            </p>
          </div>
        </div>
      </section>

      {/* SIX SOFTWARE OFFERINGS */}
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
          <div className="mx-auto max-w-[1300px]">
            <div className="mx-auto mb-20 max-w-3xl text-center">
              <SectionEyebrow>What We Do</SectionEyebrow>

              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                Software solutions for{" "}
                <span className="text-brand-primary">every possibility.</span>
              </h2>

              <p className="mt-6 text-base leading-8 text-brand-muted">
                Explore our software development capabilities, from creating
                your first digital presence to building connected systems that
                support your business operations.
              </p>
            </div>

            <div className="space-y-24 lg:space-y-32">
              {SOFTWARE_SERVICES.map((service, index) => (
                <OfferingSection
                  key={service.number}
                  service={service}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT CAPABILITIES */}
      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-accent/10 blur-[120px]" />

        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-3xl">
            <SectionEyebrow>Our Capabilities</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              The building blocks behind{" "}
              <span className="text-brand-primary">great software.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              A successful software solution involves more than writing code. It
              requires the right combination of planning, design, engineering
              and ongoing attention.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEVELOPMENT_CAPABILITIES.map((capability) => (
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

                {/* Subtle background decoration */}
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

                {/* Bottom decorative accent */}
                <div
                  aria-hidden="true"
                  className="relative z-10 mt-6 h-[2px] w-8 rounded-full bg-brand-accent/40 transition-all duration-500 group-hover:w-16 group-hover:bg-brand-accent"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="relative overflow-hidden bg-[#073D49] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-brand-accent/15 blur-[120px]" />

        <div className="relative mx-auto max-w-[1300px]">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <SectionEyebrow>How We Approach Development</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              From an idea to a{" "}
              <span className="text-[#70E0E1]">working solution.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-white/65">
              A clear development process helps keep the project focused,
              organised and aligned with the outcome you want.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {DEVELOPMENT_PROCESS.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#70E0E1]/40 bg-[#70E0E1]/10 font-heading text-sm font-bold text-[#8CE9E8]">
                    {step.number}
                  </span>

                  {index !== DEVELOPMENT_PROCESS.length - 1 && (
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

            <SectionEyebrow>Have a Project in Mind?</SectionEyebrow>

            <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Let&apos;s build something{" "}
              <span className="text-brand-primary">together.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-brand-muted">
              Whether you have a clearly defined requirement or just the
              beginning of an idea, let&apos;s talk about what the right
              software solution could look like for your business.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-brand-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
            >
              Let&apos;s Discuss Your Project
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
      </section>
    </>
  );
}
