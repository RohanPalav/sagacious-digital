"use client";

import Image from "next/image";
import Link from "next/link";

const MARKETING_SERVICES = [
  {
    number: "01",
    title: "AV, Animation & Photography",
    subtitle: "Bringing Ideas to Life Visually",
    description:
      "Strong visuals help businesses communicate their message, capture attention and create memorable experiences. We support visual content requirements through audio-visual production, animation and photography, helping brands present their ideas in an engaging way.",
    points: [
      "Audio-visual production",
      "Promotional and corporate photography",
      "2D and 3D animation",
      "Motion graphics and visual effects",
      "Product and brand photography",
    ],
    visual: "production",
  },
  {
    number: "02",
    title: "Event BTL, Exhibitions, Communication Activities & Execution",
    subtitle: "Creating Experiences Beyond the Screen",
    description:
      "Direct audience engagement can make a brand more memorable. We support the planning and execution of brand activation activities, exhibitions and communication initiatives that bring businesses closer to their audiences through meaningful real-world experiences.",
    points: [
      "Below-the-line (BTL) activities",
      "Exhibition planning and execution",
      "Brand activations and promotional events",
      "On-ground communication activities",
      "Event branding and coordination",
    ],
    visual: "events",
  },
  {
    number: "03",
    title: "Multimedia",
    subtitle: "Communicating Through Multiple Formats",
    description:
      "Different messages need different ways of being presented. We bring together visual, audio and interactive elements to create multimedia content that makes information more engaging, accessible and easier to understand.",
    points: [
      "Multimedia presentations",
      "Interactive digital content",
      "Audio and video integration",
      "Corporate and promotional media",
      "Visual communication materials",
    ],
    visual: "multimedia",
  },
  {
    number: "04",
    title: "Print & Static Design",
    subtitle: "Design That Makes an Impression",
    description:
      "Physical and static brand materials remain an important part of business communication. We create thoughtful designs that maintain visual consistency, communicate information clearly and help businesses present a recognisable brand identity.",
    points: [
      "Brochures and company profiles",
      "Posters, flyers and banners",
      "Business cards and stationery",
      "Print advertisements and catalogues",
      "Branding and promotional creatives",
    ],
    visual: "print",
  },
  {
    number: "05",
    title:
      "Social, Web, Digital, Influencers, Marketing Interactive Media & Emerging Technology AI",
    subtitle: "Connecting Brands with the Digital World",
    description:
      "Digital platforms offer businesses new ways to reach audiences, build communities and communicate their identity. We bring together digital marketing, social media, influencer engagement and interactive technologies to help brands create a more connected online presence.",
    points: [
      "Social media and digital marketing",
      "Website and digital communication",
      "Influencer marketing and collaborations",
      "Interactive media and digital campaigns",
      "Emerging technology and AI-driven experiences",
    ],
    visual: "digital",
  },
];

const MARKETING_CAPABILITIES = [
  {
    number: "01",
    title: "Creative Production",
    description:
      "Visual storytelling through audio-visual production, photography, animation and motion graphics.",
  },
  {
    number: "02",
    title: "Events & Brand Activations",
    description:
      "Planning and execution of exhibitions, BTL activities and audience-focused brand experiences.",
  },
  {
    number: "03",
    title: "Multimedia Communication",
    description:
      "Combining visual, audio and interactive formats to create engaging communication materials.",
  },
  {
    number: "04",
    title: "Print & Brand Design",
    description:
      "Designing print materials and static creatives that communicate your brand consistently.",
  },
  {
    number: "05",
    title: "Digital & Social Media",
    description:
      "Building digital communication through websites, social platforms, influencer engagement and campaigns.",
  },
  {
    number: "06",
    title: "Interactive & Emerging Media",
    description:
      "Exploring interactive experiences and emerging technologies, including AI, for modern brand communication.",
  },
];

const MARKETING_PROCESS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding your brand, audience, communication requirements and the experience you want to create.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We develop a creative direction, identify suitable formats and organise the activities needed to bring the idea together.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We bring the concept to life through creative production, design, coordination and campaign execution.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We review the outcome, gather feedback and identify opportunities to refine future communication and campaigns.",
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

      {/* AV, Animation & Photography */}
      {type === "production" && (
        <div className="relative flex w-full max-w-[370px] items-center justify-center">
          {/* Main visual frame */}
          <div className="relative w-full rotate-[-2deg] rounded-2xl border border-white/80 bg-white p-4 shadow-[0_25px_55px_rgba(7,85,98,0.16)] transition-transform duration-700 hover:rotate-0">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#13B8C5]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-primary">
                  Creative Studio
                </span>
              </div>
              <span className="text-xs text-brand-primary/50">01 / 03</span>
            </div>

            <div className="relative flex h-[165px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5]">
              <div className="absolute h-36 w-36 rounded-full border border-white/20" />
              <div className="absolute h-24 w-24 rounded-full border border-white/30" />

              <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-4xl text-white shadow-xl backdrop-blur-sm">
                ▶
              </div>

              <span className="absolute bottom-4 left-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
                Visual storytelling
              </span>

              <span className="absolute right-4 top-4 text-2xl text-white/70">
                ✳
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="flex h-14 items-center justify-center rounded-lg bg-[#EAF5F5] text-xl text-brand-primary">
                ◉
              </div>
              <div className="flex h-14 items-center justify-center rounded-lg bg-[#EAF5F5] text-xl text-brand-primary">
                ▷
              </div>
              <div className="flex h-14 items-center justify-center rounded-lg bg-[#EAF5F5] text-xl text-brand-primary">
                ✦
              </div>
            </div>
          </div>

          <div className="absolute -bottom-3 -right-2 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[#D5EAEC] bg-brand-primary text-2xl text-white shadow-lg">
            ✦
          </div>
        </div>
      )}

      {/* Events, BTL & Exhibitions */}
      {type === "events" && (
        <div className="relative w-full max-w-[370px]">
          <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white p-5 shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-primary">
                  Brand Experience
                </span>
                <div className="mt-1 h-2 w-28 rounded-full bg-slate-200" />
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7F3F4] text-lg text-brand-primary">
                ✧
              </div>
            </div>

            {/* Exhibition stand */}
            <div className="relative flex h-[180px] items-end justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#D7EFF0] to-[#B9DFE2]">
              <div className="absolute left-0 top-0 h-full w-1/4 bg-white/15" />
              <div className="absolute right-0 top-0 h-full w-1/4 bg-white/15" />

              <div className="absolute top-5 flex h-5 w-28 items-center justify-center rounded-full bg-white/70">
                <span className="text-[8px] font-bold tracking-[0.2em] text-brand-primary">
                  EXHIBITION
                </span>
              </div>

              <div className="relative z-10 flex h-[125px] w-[75%] items-center justify-center rounded-t-xl border-x-4 border-t-4 border-white bg-gradient-to-br from-[#087F8C] to-[#13B8C5] shadow-xl">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-2xl text-white">
                    ✦
                  </div>
                  <span className="mt-2 block text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                    Your Brand
                  </span>
                </div>
              </div>

              <div className="absolute bottom-0 h-3 w-full bg-[#087F8C]/20" />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="h-2 w-24 rounded-full bg-slate-200" />
              <div className="h-7 w-20 rounded-lg bg-brand-primary" />
            </div>
          </div>

          <div className="absolute -right-3 -top-3 flex h-12 w-12 items-center justify-center rounded-xl border-4 border-[#D5EAEC] bg-white text-xl text-brand-primary shadow-lg">
            ↗
          </div>
        </div>
      )}

      {/* Multimedia */}
      {type === "multimedia" && (
        <div className="relative flex w-full max-w-[370px] items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full border border-brand-primary/15" />
          <div className="absolute h-48 w-48 rounded-full border border-brand-primary/20" />

          {/* Central screen */}
          <div className="relative z-10 w-[230px] rotate-[-3deg] overflow-hidden rounded-xl border-4 border-white bg-white shadow-[0_25px_55px_rgba(7,85,98,0.16)]">
            <div className="flex h-8 items-center gap-1.5 border-b border-slate-100 px-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#13B8C5]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#9CCDD1]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8E5E8]" />
            </div>

            <div className="relative flex h-[140px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#087F8C] to-[#13B8C5]">
              <div className="absolute h-32 w-32 rounded-full border border-white/20" />
              <div className="absolute h-20 w-20 rounded-full border border-white/30" />
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-2xl text-white backdrop-blur-sm">
                ▶
              </div>
            </div>

            <div className="space-y-2 p-3">
              <div className="h-2 w-3/4 rounded-full bg-brand-primary/60" />
              <div className="h-1.5 w-full rounded-full bg-slate-200" />
              <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
            </div>
          </div>

          {/* Floating media symbols */}
          <div className="absolute left-2 top-9 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-2xl text-brand-primary shadow-lg">
            ♪
          </div>

          <div className="absolute right-1 top-12 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ◉
          </div>

          <div className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ▷
          </div>

          <div className="absolute bottom-2 right-7 flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ✦
          </div>
        </div>
      )}

      {/* Print & Static Design */}
      {type === "print" && (
        <div className="relative flex w-full max-w-[370px] items-center justify-center">
          {/* Back sheet */}
          <div className="absolute h-[245px] w-[185px] rotate-[12deg] rounded-xl border border-white bg-[#BCE0E3] shadow-lg" />

          {/* Middle sheet */}
          <div className="absolute h-[245px] w-[185px] rotate-[-9deg] rounded-xl border border-white bg-[#EAF5F5] shadow-lg">
            <div className="p-4">
              <div className="h-2 w-16 rounded-full bg-brand-primary/60" />
              <div className="mt-4 h-20 rounded-lg bg-gradient-to-br from-[#087F8C] to-[#13B8C5]" />
              <div className="mt-4 h-2 w-full rounded-full bg-slate-200" />
              <div className="mt-2 h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="mt-2 h-2 w-3/5 rounded-full bg-slate-200" />
            </div>
          </div>

          {/* Main brochure */}
          <div className="relative z-10 h-[255px] w-[190px] rotate-[3deg] overflow-hidden rounded-xl border border-white bg-white shadow-[0_25px_55px_rgba(7,85,98,0.18)] transition-transform duration-700 hover:rotate-0">
            <div className="relative flex h-[145px] flex-col justify-end overflow-hidden bg-gradient-to-br from-[#087F8C] to-[#13B8C5] p-5">
              <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/20" />
              <div className="absolute -right-3 top-5 h-24 w-24 rounded-full border border-white/20" />

              <span className="relative z-10 text-[9px] font-bold uppercase tracking-[0.2em] text-white/70">
                Creative Design
              </span>
              <strong className="relative z-10 mt-2 font-heading text-xl leading-tight text-white">
                Make it
                <br />
                memorable.
              </strong>
            </div>

            <div className="space-y-2 p-4">
              <div className="h-2 w-4/5 rounded-full bg-brand-primary/70" />
              <div className="h-1.5 w-full rounded-full bg-slate-200" />
              <div className="h-1.5 w-5/6 rounded-full bg-slate-200" />
              <div className="mt-4 flex gap-2">
                <div className="h-5 w-5 rounded-md bg-[#D8F0F1]" />
                <div className="h-5 w-5 rounded-md bg-[#BCE0E3]" />
                <div className="h-5 w-5 rounded-md bg-[#087F8C]" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-1 -right-1 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-[#D5EAEC] bg-brand-primary text-2xl text-white shadow-lg">
            ✎
          </div>
        </div>
      )}

      {/* Social, Web, Digital & Emerging Technology */}
      {type === "digital" && (
        <div className="relative flex w-full max-w-[370px] items-center justify-center">
          {/* Main digital dashboard */}
          <div className="relative z-10 w-full rotate-[2deg] overflow-hidden rounded-xl border border-white/80 bg-white shadow-[0_25px_55px_rgba(7,85,98,0.16)] transition-transform duration-700 hover:rotate-0">
            <div className="flex h-11 items-center justify-between border-b border-slate-100 px-4">
              <div className="h-2.5 w-24 rounded-full bg-brand-primary/80" />
              <div className="flex gap-2">
                <div className="h-5 w-5 rounded-full bg-[#DDF1F2]" />
                <div className="h-5 w-5 rounded-full bg-[#DDF1F2]" />
              </div>
            </div>

            <div className="grid grid-cols-[1fr_1fr] gap-3 p-4">
              <div className="rounded-lg bg-[#EAF5F5] p-3">
                <div className="flex h-20 items-center justify-center rounded-md bg-gradient-to-br from-[#087F8C] to-[#13B8C5]">
                  <span className="text-3xl text-white">◎</span>
                </div>
                <div className="mt-3 h-2 w-4/5 rounded-full bg-slate-300" />
                <div className="mt-2 h-1.5 w-3/5 rounded-full bg-slate-200" />
              </div>

              <div className="rounded-lg bg-[#EAF5F5] p-3">
                <div className="flex h-20 items-center justify-center rounded-md bg-[#CDE8EA]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl text-brand-primary shadow-sm">
                    ✦
                  </div>
                </div>
                <div className="mt-3 h-2 w-4/5 rounded-full bg-slate-300" />
                <div className="mt-2 h-1.5 w-3/5 rounded-full bg-slate-200" />
              </div>
            </div>

            <div className="mx-4 mb-4 flex items-center justify-between rounded-lg bg-[#073D49] px-4 py-3">
              <span className="text-[10px] font-semibold text-white">
                Digital Presence
              </span>
              <span className="text-lg text-[#70E0E1]">↗</span>
            </div>
          </div>

          {/* Floating AI symbol */}
          <div className="absolute -right-3 -top-5 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-[#D5EAEC] bg-brand-primary text-sm font-bold text-white shadow-lg">
            AI
          </div>

          {/* Floating social symbol */}
          <div className="absolute -bottom-4 -left-3 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-[#D5EAEC] bg-white text-2xl text-brand-primary shadow-lg">
            ◎
          </div>
        </div>
      )}

      <span className="absolute bottom-6 right-7 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/45">
        Digital Marketing
      </span>
    </div>
  );
}

function OfferingSection({
  service,
  index,
}: {
  service: (typeof MARKETING_SERVICES)[number];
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

export default function DigitalMarketingExperience() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-[#073D49] px-6 py-24 sm:px-8 lg:min-h-[650px] lg:px-12">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/assets/images/services/digital-marketing.png"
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
                Digital Marketing
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
              Creating Connections.
              <span className="mt-2 block bg-gradient-to-r from-[#70E0E1] to-[#B8F2F0] bg-clip-text text-transparent">
                Inspiring Engagement.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              From visual storytelling and creative production to events,
              multimedia, print design and digital campaigns, we help brands
              communicate their ideas and connect with audiences through
              meaningful experiences.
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
                Explore Services
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 lg:flex">
          <span className="h-px w-10 bg-white/40" />
          Creative Communication
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionEyebrow>More Than Just Marketing</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Every brand has a story worth{" "}
              <span className="text-brand-primary">sharing.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
            <p>
              The way a business communicates shapes how people understand and
              remember its brand. From a photograph or a printed brochure to an
              exhibition or a digital campaign, every interaction contributes to
              that experience.
            </p>

            <p>
              At Sagacious Digital, we bring creative production, design, events
              and digital communication together to help businesses express
              their identity and engage their audiences. Our focus is on
              creating communication that is purposeful, consistent and suited
              to the message you want to deliver.
            </p>
          </div>
        </div>
      </section>

      {/* FIVE MARKETING OFFERINGS */}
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
                Creative solutions for{" "}
                <span className="text-brand-primary">every interaction.</span>
              </h2>

              <p className="mt-6 text-base leading-8 text-brand-muted">
                Explore our creative and marketing capabilities, from producing
                visual content and organising brand experiences to developing
                digital communication that connects with your audience.
              </p>
            </div>

            <div className="space-y-24 lg:space-y-32">
              {MARKETING_SERVICES.map((service, index) => (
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

      {/* MARKETING CAPABILITIES */}
      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-accent/10 blur-[120px]" />

        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-3xl">
            <SectionEyebrow>Our Capabilities</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              The creative elements behind{" "}
              <span className="text-brand-primary">
                meaningful communication.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              Effective brand communication brings together creativity, planning
              and execution. We combine different capabilities to help
              businesses deliver their message across multiple formats and
              platforms.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MARKETING_CAPABILITIES.map((capability) => (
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

      {/* MARKETING PROCESS */}
      <section className="relative overflow-hidden bg-[#073D49] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-brand-accent/15 blur-[120px]" />

        <div className="relative mx-auto max-w-[1300px]">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <SectionEyebrow>How We Approach Marketing</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              From an idea to a{" "}
              <span className="text-[#70E0E1]">meaningful experience.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-white/65">
              A structured creative process helps ensure that every activity is
              aligned with your brand, your audience and the message you want to
              communicate.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {MARKETING_PROCESS.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#70E0E1]/40 bg-[#70E0E1]/10 font-heading text-sm font-bold text-[#8CE9E8]">
                    {step.number}
                  </span>

                  {index !== MARKETING_PROCESS.length - 1 && (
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

            <SectionEyebrow>Have a Creative Project in Mind?</SectionEyebrow>

            <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Let&apos;s create something{" "}
              <span className="text-brand-primary">memorable.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-brand-muted">
              Whether you are planning an event, developing a creative campaign
              or looking to strengthen your brand communication, let&apos;s
              discuss how we can bring your ideas to life.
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
