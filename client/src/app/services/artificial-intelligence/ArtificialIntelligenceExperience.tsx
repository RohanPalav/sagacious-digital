"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const AI_SERVICES = [
  {
    number: "01",
    title: "AI Integration",
    subtitle: "Bringing Intelligence Into Your Systems",
    description:
      "Artificial intelligence can add new capabilities to the systems businesses already use. We help explore and integrate suitable AI services into existing applications and workflows, making intelligent functionality part of your digital environment.",
    points: [
      "Third-party AI service integration",
      "AI API implementation",
      "Integration with existing applications",
      "Intelligent features for business systems",
      "AI-assisted information processing",
    ],
    visual: "integration",
  },
  {
    number: "02",
    title: "Chatbots & Virtual Assistants",
    subtitle: "Making Every Interaction Smarter",
    description:
      "Chatbots and virtual assistants can help people access information and interact with digital services more conveniently. We develop conversational experiences designed around your business information, users and communication requirements.",
    points: [
      "Website chatbots",
      "AI-powered virtual assistants",
      "Frequently asked question automation",
      "Customer enquiry assistance",
      "Knowledge-based conversational systems",
    ],
    visual: "chatbot",
  },
  {
    number: "03",
    title: "Business Process Automation",
    subtitle: "Reducing Repetitive Work",
    description:
      "Many business processes involve repetitive tasks that consume time and effort. AI-assisted automation can help streamline selected activities, coordinate information and reduce manual intervention where appropriate.",
    points: [
      "Repetitive task automation",
      "AI-assisted workflow management",
      "Automated information processing",
      "Document and data handling workflows",
      "Application and service integrations",
    ],
    visual: "automation",
  },
  {
    number: "04",
    title: "AI-Powered Applications",
    subtitle: "Building Smarter Digital Experiences",
    description:
      "AI-powered applications combine traditional software functionality with intelligent capabilities. We help develop application experiences that can interpret information, assist users and support specific business requirements.",
    points: [
      "AI-enabled web applications",
      "Intelligent search functionality",
      "Recommendation-based features",
      "AI-assisted user experiences",
      "Integration of language models and AI services",
    ],
    visual: "applications",
  },
  {
    number: "05",
    title: "Data Analytics & Insights",
    subtitle: "Turning Information Into Understanding",
    description:
      "Business data can reveal useful patterns and opportunities when it is organised and analysed effectively. We help explore analytics solutions that make information easier to understand and support more informed decision-making.",
    points: [
      "Data analysis and visualisation",
      "Interactive reporting dashboards",
      "Pattern and trend identification",
      "AI-assisted data interpretation",
      "Business intelligence solutions",
    ],
    visual: "analytics",
  },
  {
    number: "06",
    title: "Intelligent Document Processing",
    subtitle: "Making Information Easier to Work With",
    description:
      "Businesses often handle large volumes of documents containing information that needs to be extracted, organised and processed. Intelligent document processing can help simplify these activities and make information more accessible.",
    points: [
      "Document data extraction",
      "Text recognition and processing",
      "Document classification",
      "Information organisation",
      "Automated document workflows",
    ],
    visual: "documents",
  },
];

const AI_CAPABILITIES = [
  {
    number: "01",
    title: "AI Integration",
    description:
      "Connecting suitable AI services and models with existing applications and business systems.",
  },
  {
    number: "02",
    title: "Conversational AI",
    description:
      "Creating chatbot and virtual assistant experiences that help users interact with information.",
  },
  {
    number: "03",
    title: "Workflow Automation",
    description:
      "Applying intelligent automation to repetitive processes and information-handling tasks.",
  },
  {
    number: "04",
    title: "AI Application Development",
    description:
      "Building digital applications with intelligent features designed around specific requirements.",
  },
  {
    number: "05",
    title: "Data Intelligence",
    description:
      "Using analytics and AI-assisted interpretation to make business information more useful.",
  },
  {
    number: "06",
    title: "Document Intelligence",
    description:
      "Extracting, classifying and organising information from digital documents.",
  },
];

const AI_PROCESS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We identify the problem, understand your existing workflows and determine where artificial intelligence could add practical value.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We explore suitable AI approaches, define the requirements and establish how the solution should fit into your environment.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We build and integrate the required AI functionality, then test how it performs against the intended use cases.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We evaluate the results, refine the experience and identify opportunities to improve the solution as requirements evolve.",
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

function AIVisual({ type, number }: { type: string; number: string }) {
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

      {/* AI Integration */}
      {type === "integration" && (
        <div className="relative flex w-full max-w-[370px] items-center justify-center">
          <div className="absolute h-60 w-60 rounded-full border border-dashed border-brand-primary/20" />
          <div className="absolute h-44 w-44 rounded-full border border-brand-primary/20" />

          <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-4xl font-bold text-white shadow-[0_20px_40px_rgba(8,127,140,0.25)]">
            AI
          </div>

          {[
            { position: "left-5 top-8", label: "API" },
            { position: "right-5 top-8", label: "APP" },
            { position: "left-8 bottom-5", label: "DB" },
            { position: "right-8 bottom-5", label: "↗" },
          ].map((item) => (
            <div
              key={item.label}
              className={`absolute ${item.position} flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-sm font-bold text-brand-primary shadow-lg`}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}

      {/* Chatbots */}
      {type === "chatbot" && (
        <div className="relative w-full max-w-[340px] rounded-2xl border border-white bg-white p-5 shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
          <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-sm font-bold text-white">
              AI
            </div>

            <div>
              <div className="h-2.5 w-24 rounded-full bg-brand-primary/80" />
              <div className="mt-2 h-2 w-16 rounded-full bg-slate-200" />
            </div>

            <span className="ml-auto h-2.5 w-2.5 rounded-full bg-[#13B8C5]" />
          </div>

          <div className="space-y-4">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#EAF5F5] p-3">
              <div className="h-2 w-36 rounded-full bg-brand-primary/40" />
              <div className="mt-2 h-2 w-24 rounded-full bg-brand-primary/30" />
            </div>

            <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#087F8C] to-[#13B8C5] p-3">
              <div className="h-2 w-28 rounded-full bg-white/70" />
            </div>

            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#EAF5F5] p-3">
              <div className="h-2 w-32 rounded-full bg-brand-primary/40" />
              <div className="mt-2 h-2 w-24 rounded-full bg-brand-primary/30" />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-100 px-3 py-3">
            <div className="h-2 w-28 rounded-full bg-slate-200" />
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-primary text-sm text-white">
              →
            </div>
          </div>
        </div>
      )}

      {/* Business Process Automation */}
      {type === "automation" && (
        <div className="relative flex w-full max-w-[360px] flex-col items-center gap-5">
          <div className="flex h-16 w-48 items-center justify-center rounded-xl border border-white bg-white shadow-md">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E7F3F4] text-lg text-brand-primary">
                ↳
              </span>
              <span className="text-xs font-bold text-brand-dark">Input</span>
            </div>
          </div>

          <div className="h-6 w-px bg-brand-primary/40" />

          <div className="flex h-20 w-56 items-center justify-center rounded-2xl bg-gradient-to-r from-[#087F8C] to-[#13B8C5] shadow-[0_15px_35px_rgba(8,127,140,0.25)]">
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">⚙</span>
              <span className="text-sm font-bold">Automation</span>
            </div>
          </div>

          <div className="h-6 w-px bg-brand-primary/40" />

          <div className="flex h-16 w-48 items-center justify-center rounded-xl border border-white bg-white shadow-md">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E7F3F4] text-lg text-brand-primary">
                ✓
              </span>
              <span className="text-xs font-bold text-brand-dark">Output</span>
            </div>
          </div>
        </div>
      )}

      {/* AI-Powered Applications */}
      {type === "applications" && (
        <div className="relative w-full max-w-[360px] rounded-xl border border-white bg-white p-4 shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
          <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="h-3 w-28 rounded-full bg-brand-primary/80" />
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E7F3F4] text-xs font-bold text-brand-primary">
              AI
            </div>
          </div>

          <div className="grid grid-cols-[1fr_1fr] gap-3">
            <div className="flex h-28 flex-col justify-between rounded-lg bg-[#EAF5F5] p-3">
              <span className="text-xl text-brand-primary">✧</span>
              <div>
                <div className="h-2 w-20 rounded-full bg-brand-primary/60" />
                <div className="mt-2 h-2 w-14 rounded-full bg-slate-300" />
              </div>
            </div>

            <div className="flex h-28 flex-col justify-between rounded-lg bg-[#D8EFF0] p-3">
              <span className="text-xl text-brand-primary">⌕</span>
              <div>
                <div className="h-2 w-20 rounded-full bg-brand-primary/60" />
                <div className="mt-2 h-2 w-14 rounded-full bg-slate-300" />
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2 rounded-lg border border-slate-100 p-3">
            <div className="h-2 w-full rounded-full bg-slate-200" />
            <div className="h-2 w-4/5 rounded-full bg-slate-200" />
            <div className="h-2 w-3/5 rounded-full bg-slate-200" />
          </div>
        </div>
      )}

      {/* Data Analytics */}
      {type === "analytics" && (
        <div className="relative w-full max-w-[360px] rounded-xl border border-white bg-white p-5 shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
          <div className="mb-5 flex items-center justify-between">
            <div className="h-3 w-28 rounded-full bg-brand-primary/80" />
            <div className="h-7 w-7 rounded-lg bg-[#E7F3F4]" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {["bg-[#D8F0F1]", "bg-[#C9E9EB]", "bg-[#B7E1E4]"].map(
              (color, index) => (
                <div key={index} className={`${color} rounded-lg p-3`}>
                  <div className="h-2 w-8 rounded-full bg-brand-primary/40" />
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

      {/* Intelligent Document Processing */}
      {type === "documents" && (
        <div className="relative flex w-full max-w-[360px] items-center justify-center gap-5">
          <div className="relative w-36 rounded-xl border border-white bg-white p-4 shadow-lg">
            <div className="mb-4 h-8 w-8 rounded-lg bg-[#DDF1F2]" />
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="h-2 w-3/5 rounded-full bg-slate-200" />
            </div>
            <div className="mt-4 h-8 rounded-md bg-[#E7F3F4]" />
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold text-brand-primary">→</span>
            <span className="rounded-full bg-brand-primary px-3 py-2 text-xs font-bold text-white shadow-lg">
              AI
            </span>
            <span className="text-2xl font-bold text-brand-primary">→</span>
          </div>

          <div className="flex w-36 flex-col gap-3 rounded-xl border border-white bg-white p-4 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-brand-accent" />
              <div className="h-2 w-20 rounded-full bg-brand-primary/50" />
            </div>

            {[0, 1, 2].map((item) => (
              <div key={item} className="h-7 rounded-md bg-[#E7F3F4] p-2">
                <div className="h-2 w-4/5 rounded-full bg-brand-primary/40" />
              </div>
            ))}

            <div className="flex h-7 items-center justify-center rounded-md bg-brand-primary text-xs font-bold text-white">
              Processed
            </div>
          </div>
        </div>
      )}

      <span className="absolute bottom-6 right-7 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/45">
        Artificial Intelligence
      </span>
    </div>
  );
}

function OfferingSection({
  service,
  index,
}: {
  service: (typeof AI_SERVICES)[number];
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
        <AIVisual type={service.visual} number={service.number} />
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

export default function ArtificialIntelligenceExperience() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-[#073D49] px-6 py-24 sm:px-8 lg:min-h-[650px] lg:px-12">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/assets/images/services/artificial-intelligence.png"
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
                Artificial Intelligence
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
              Turning Possibilities Into
              <span className="mt-2 block bg-gradient-to-r from-[#70E0E1] to-[#B8F2F0] bg-clip-text text-transparent">
                Intelligent Solutions.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              From intelligent integrations and conversational experiences to
              automated workflows and AI-powered applications, we help explore
              how artificial intelligence can make technology work smarter.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl"
              >
                Discuss Your AI Project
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
          Intelligent Innovation
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionEyebrow>Beyond Traditional Technology</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Making technology{" "}
              <span className="text-brand-primary">think smarter.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
            <p>
              Artificial intelligence is creating new ways to interact with
              information, automate tasks and build digital experiences.
              However, its real value comes from applying it to problems where
              it can make a meaningful difference.
            </p>

            <p>
              At Sagacious Digital, we look at how AI can complement existing
              systems and support practical business requirements. Whether that
              means introducing conversational tools, simplifying repetitive
              processes or adding intelligent features to an application, the
              focus remains on useful outcomes rather than technology for its
              own sake.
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
              Intelligent solutions for{" "}
              <span className="text-brand-primary">
                real-world possibilities.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              Explore how artificial intelligence can support your business
              through connected systems, smarter interactions and more efficient
              processes.
            </p>
          </div>

          <div className="space-y-24 lg:space-y-32">
            {AI_SERVICES.map((service, index) => (
              <OfferingSection
                key={service.number}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* AI CAPABILITIES */}
      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-accent/10 blur-[120px]" />

        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-3xl">
            <SectionEyebrow>Our Capabilities</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              The intelligence behind{" "}
              <span className="text-brand-primary">
                smarter digital experiences.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              Effective AI solutions bring together the right technologies,
              useful applications and a clear understanding of the problem they
              are designed to address.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AI_CAPABILITIES.map((capability) => (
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

      {/* AI DEVELOPMENT PROCESS */}
      <section className="relative overflow-hidden bg-[#073D49] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-brand-accent/15 blur-[120px]" />

        <div className="relative mx-auto max-w-[1300px]">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <SectionEyebrow>How We Approach AI Development</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              From identifying opportunities to{" "}
              <span className="text-[#70E0E1]">intelligent outcomes.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-white/65">
              A thoughtful approach helps ensure that AI is applied to the right
              problems and that the resulting solution remains aligned with your
              objectives.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {AI_PROCESS.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#70E0E1]/40 bg-[#70E0E1]/10 font-heading text-sm font-bold text-[#8CE9E8]">
                    {step.number}
                  </span>

                  {index !== AI_PROCESS.length - 1 && (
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
              <SectionEyebrow>Have an AI Idea in Mind?</SectionEyebrow>

              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                Let&apos;s explore what{" "}
                <span className="text-brand-primary">
                  intelligent technology can do.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-brand-muted">
                Whether you are exploring AI for the first time or looking to
                introduce intelligent features into an existing system,
                let&apos;s discuss the possibilities.
              </p>

              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-brand-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
              >
                Discuss Your AI Project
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
