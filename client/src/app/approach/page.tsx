import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Discover how Sagacious Digital approaches challenges: understanding requirements, exploring possibilities, planning solutions, creating and refining meaningful technology.",
};

const APPROACH_STAGES = [
  {
    number: "01",
    label: "UNDERSTAND",
    title: "Start With Understanding",
    subtitle: "Every good solution begins with the right questions.",
    description:
      "Before considering tools or technologies, we focus on understanding the challenge. We want to know what you are trying to achieve, what is getting in the way and what a successful outcome would look like.",
    points: [
      "Understand your goals and expectations",
      "Identify challenges and existing limitations",
      "Clarify requirements and priorities",
    ],
    accent: "from-[#087F8C] to-[#13B8C5]",
    symbol: "01",
  },
  {
    number: "02",
    label: "EXPLORE",
    title: "Explore the Possibilities",
    subtitle: "Look beyond the obvious answer.",
    description:
      "Once the requirements are clearer, we explore possible directions. Different challenges may call for different approaches, so we consider the available options before settling on a suitable path.",
    points: [
      "Explore potential solution approaches",
      "Consider suitable tools and technologies",
      "Evaluate feasibility and practical constraints",
    ],
    accent: "from-[#13A6B5] to-[#39C9CC]",
    symbol: "02",
  },
  {
    number: "03",
    label: "PLAN",
    title: "Give the Idea a Direction",
    subtitle: "Turn possibilities into a considered plan.",
    description:
      "A promising idea needs a clear direction. We organise the requirements, outline the solution and establish a practical path forward, keeping the intended outcome and agreed scope in focus.",
    points: [
      "Define the solution structure and scope",
      "Establish priorities and key milestones",
      "Align expectations before execution",
    ],
    accent: "from-[#087F8C] to-[#20B9C4]",
    symbol: "03",
  },
  {
    number: "04",
    label: "CREATE & REFINE",
    title: "Build, Test and Improve",
    subtitle: "Thoughtful execution makes the difference.",
    description:
      "With a direction in place, the solution can take shape. We believe in an iterative approach where development, testing and feedback help identify improvements and bring the result closer to its intended purpose.",
    points: [
      "Develop the solution around the agreed requirements",
      "Test functionality and review the experience",
      "Use feedback to identify and make improvements",
    ],
    accent: "from-[#13A6B5] to-[#087F8C]",
    symbol: "04",
  },
  {
    number: "05",
    label: "MOVE FORWARD",
    title: "Keep Looking Ahead",
    subtitle: "A solution should leave room for what comes next.",
    description:
      "Technology and requirements can evolve. Once a solution is ready, we consider the next steps based on the agreed scope — whether that means implementation, handover, maintenance or future enhancements.",
    points: [
      "Prepare for implementation and handover",
      "Discuss support and maintenance requirements",
      "Identify opportunities for future improvements",
    ],
    accent: "from-[#087F8C] to-[#13B8C5]",
    symbol: "05",
  },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-[3px] w-9 rounded-full bg-brand-accent" />
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
        {children}
      </span>
    </div>
  );
}

function ApproachNetwork() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[510px] items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full border border-brand-primary/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[18%] rounded-full border border-dashed border-brand-accent/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[29%] rounded-full border border-brand-primary/15"
      />

      <svg
        viewBox="0 0 500 500"
        fill="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="approachNetworkLine"
            x1="70"
            y1="80"
            x2="430"
            y2="420"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#13B8C5" />
            <stop offset="1" stopColor="#087F8C" />
          </linearGradient>

          <radialGradient id="approachNetworkGlow">
            <stop stopColor="#13B8C5" stopOpacity=".24" />
            <stop offset="1" stopColor="#13B8C5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="250" cy="250" r="155" fill="url(#approachNetworkGlow)" />

        <g
          stroke="url(#approachNetworkLine)"
          strokeWidth="2"
          strokeOpacity=".62"
          strokeLinecap="round"
        >
          <path d="M250 250 110 120 70 250 150 380 250 250" />
          <path d="M250 250 390 120 430 250 350 380 250 250" />
          <path d="M110 120 250 65 390 120" />
          <path d="M70 250 250 435 430 250" />
          <path d="M150 380 250 435 350 380" />
          <path d="M110 120 390 120" strokeDasharray="5 10" />
          <path d="M70 250 430 250" strokeDasharray="5 10" />
          <path d="M150 380 350 380" strokeDasharray="5 10" />
          <path d="M250 65V435" strokeDasharray="4 12" />
        </g>

        <g fill="#087F8C">
          <circle cx="250" cy="65" r="8" />
          <circle cx="110" cy="120" r="9" />
          <circle cx="390" cy="120" r="9" />
          <circle cx="70" cy="250" r="8" />
          <circle cx="430" cy="250" r="8" />
          <circle cx="150" cy="380" r="9" />
          <circle cx="350" cy="380" r="9" />
          <circle cx="250" cy="435" r="8" />
        </g>

        <g fill="#13B8C5">
          <circle cx="180" cy="185" r="6" />
          <circle cx="320" cy="185" r="6" />
          <circle cx="180" cy="315" r="6" />
          <circle cx="320" cy="315" r="6" />
        </g>

        <circle
          cx="250"
          cy="250"
          r="65"
          fill="#087F8C"
          fillOpacity=".07"
          stroke="#13B8C5"
          strokeWidth="2"
        />
        <circle
          cx="250"
          cy="250"
          r="45"
          fill="#087F8C"
          fillOpacity=".12"
          stroke="#087F8C"
          strokeOpacity=".35"
        />
        <circle cx="250" cy="250" r="26" fill="#087F8C" />
        <circle cx="250" cy="250" r="9" fill="white" />
      </svg>

      <div className="absolute left-[1%] top-[15%] rounded-xl border border-brand-primary/10 bg-white/90 px-4 py-3 shadow-lg shadow-brand-primary/5 backdrop-blur-md">
        <p className="text-xs font-bold text-brand-dark">Understand.</p>
        <p className="mt-1 text-[10px] text-brand-muted">Find the purpose</p>
      </div>

      <div className="absolute right-[0%] top-[17%] rounded-xl border border-brand-primary/10 bg-white/90 px-4 py-3 shadow-lg shadow-brand-primary/5 backdrop-blur-md">
        <p className="text-xs font-bold text-brand-dark">Explore.</p>
        <p className="mt-1 text-[10px] text-brand-muted">
          Discover possibilities
        </p>
      </div>

      <div className="absolute bottom-[12%] left-[3%] rounded-xl border border-brand-primary/10 bg-white/90 px-4 py-3 shadow-lg shadow-brand-primary/5 backdrop-blur-md">
        <p className="text-xs font-bold text-brand-dark">Create.</p>
        <p className="mt-1 text-[10px] text-brand-muted">Build with purpose</p>
      </div>

      <div className="absolute bottom-[12%] right-[2%] rounded-xl border border-brand-primary/10 bg-white/90 px-4 py-3 shadow-lg shadow-brand-primary/5 backdrop-blur-md">
        <p className="text-xs font-bold text-brand-dark">Refine.</p>
        <p className="mt-1 text-[10px] text-brand-muted">
          Improve continuously
        </p>
      </div>
    </div>
  );
}

export default function ApproachPage() {
  return (
    <>
      <Header />

      <main className="relative flex-1 overflow-hidden bg-[#F5FAFA]">
        {/* =========================================
            01. INTRODUCTION
        ========================================= */}
        <section className="relative isolate overflow-hidden px-6 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-12 lg:pb-32 lg:pt-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-48 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-brand-accent/10 blur-[110px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-52 -left-40 -z-10 h-[460px] w-[460px] rounded-full bg-brand-primary/10 blur-[110px]"
          />

          <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="relative z-10">
              <RevealOnScroll direction="up">
                <SectionEyebrow>Our Approach</SectionEyebrow>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delay={100}>
                <h1 className="max-w-3xl font-heading text-4xl font-bold leading-[1.12] tracking-tight text-brand-dark sm:text-5xl lg:text-6xl xl:text-[68px]">
                  Thoughtfully{" "}
                  <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
                    Approached.
                  </span>
                  <span className="mt-2 block">Purposefully Created.</span>
                </h1>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delay={200}>
                <p className="mt-8 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
                  Meaningful solutions don&apos;t happen by accident. They begin
                  with understanding, take shape through thoughtful planning and
                  become better through careful execution.
                </p>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delay={300}>
                <p className="mt-5 max-w-2xl text-sm leading-8 text-brand-muted sm:text-base">
                  At Sagacious Digital, our approach is centred on asking the
                  right questions, exploring possibilities and keeping the
                  intended outcome in focus throughout the journey.
                </p>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delay={400}>
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 rounded-xl bg-brand-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(8,127,140,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-[0_14px_30px_rgba(8,127,140,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
                  >
                    Discuss Your Idea
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                  <a
                    href="#our-process"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-brand-primary"
                  >
                    Explore Our Process
                    <span className="transition-transform duration-300 group-hover:translate-y-1">
                      ↓
                    </span>
                  </a>
                </div>
              </RevealOnScroll>
            </div>

            <RevealOnScroll direction="right" delay={150}>
              <div className="relative mx-auto w-full max-w-[540px]">
                <ApproachNetwork />

                <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-brand-primary/15 bg-white/90 px-5 py-3 shadow-[0_12px_35px_rgba(8,127,140,0.10)] backdrop-blur-xl">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">
                    Our Guiding Principle
                  </p>
                  <p className="mt-1 text-center font-heading text-base font-bold text-brand-dark sm:text-lg">
                    Think Before We Build.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* =========================================
            02. PROCESS INTRODUCTION
        ========================================= */}
        <section
          id="our-process"
          className="relative scroll-mt-24 overflow-hidden border-y border-brand-primary/10 bg-white/75 px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-brand-accent/10 blur-[110px]"
          />

          <div className="relative mx-auto max-w-[1200px]">
            <RevealOnScroll direction="up">
              <div className="mx-auto max-w-3xl text-center">
                <div className="flex justify-center">
                  <SectionEyebrow>A Connected Process</SectionEyebrow>
                </div>

                <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                  From the First Question{" "}
                  <span className="text-brand-primary">
                    to the Way Forward.
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-brand-muted sm:text-base">
                  Every challenge is different, but a thoughtful process
                  provides direction. These five stages represent the way we
                  intend to approach each opportunity.
                </p>
              </div>
            </RevealOnScroll>

            {/* Process overview */}
            <div className="relative mt-16 lg:mt-24">
              {/* Connecting line */}
              <div
                aria-hidden="true"
                className="absolute left-[10%] right-[10%] top-[35px] hidden h-[2px] bg-gradient-to-r from-brand-primary/20 via-brand-accent to-brand-primary/20 lg:block"
              />

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
                {APPROACH_STAGES.map((stage, index) => (
                  <RevealOnScroll
                    key={stage.number}
                    direction="up"
                    delay={index * 110}
                    className="h-full"
                  >
                    <a
                      href={`#stage-${stage.number}`}
                      style={{
                        backgroundImage: `
                        radial-gradient(circle at 90% 5%, rgba(19,184,197,0.15), transparent 38%),
                        radial-gradient(circle at 10% 100%, rgba(8,127,140,0.08), transparent 42%),
                        linear-gradient(145deg, #FFFFFF 0%, #F3FAFA 55%, #E8F6F6 100%)
                        `,
                      }}
                      className="group relative flex h-full min-h-[285px] flex-col items-center overflow-hidden rounded-2xl border border-brand-primary/15 px-5 pb-7 pt-5 text-center shadow-[0_8px_28px_rgba(8,127,140,0.045)] transition-all duration-500 hover:-translate-y-2 hover:border-brand-accent/50 hover:shadow-[0_20px_45px_rgba(8,127,140,0.13)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
                    >
                      {/* Top accent */}
                      <div
                        aria-hidden="true"
                        className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-brand-primary/20 via-brand-accent to-brand-primary/20 opacity-70 transition-all duration-500 group-hover:h-1 group-hover:opacity-100"
                      />

                      {/* Decorative background glow */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-brand-accent/5 blur-2xl transition-all duration-500 group-hover:bg-brand-accent/15"
                      />

                      {/* Stage number */}
                      <div className="relative z-10">
                        <div className="absolute -inset-2 rounded-full border border-brand-accent/15 transition-all duration-500 group-hover:scale-125 group-hover:border-brand-accent/35" />

                        <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full border-[4px] border-white bg-gradient-to-br from-brand-primary to-brand-accent font-heading text-lg font-bold text-white shadow-[0_5px_20px_rgba(8,127,140,0.22)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_8px_28px_rgba(8,127,140,0.3)]">
                          {stage.number}
                        </div>
                      </div>

                      {/* Stage label */}
                      <span className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">
                        {stage.label}
                      </span>

                      {/* Heading */}
                      <h3 className="mt-3 min-h-[52px] font-heading text-base font-bold leading-6 text-brand-dark transition-colors duration-300 group-hover:text-brand-primary">
                        {stage.title}
                      </h3>

                      {/* Bottom action */}
                      <div className="mt-auto flex w-full items-center justify-center gap-2 border-t border-brand-primary/10 pt-5 text-xs font-semibold text-brand-muted transition-colors duration-300 group-hover:text-brand-primary">
                        Explore stage
                        <span
                          aria-hidden="true"
                          className="inline-block text-brand-accent transition-transform duration-300 group-hover:translate-x-1.5"
                        >
                          →
                        </span>
                      </div>
                    </a>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            03. THE FIVE STAGES
        ========================================= */}
        <section className="relative px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-[1250px]">
            <div className="mb-16 lg:mb-24">
              <RevealOnScroll direction="up">
                <SectionEyebrow>The Journey</SectionEyebrow>

                <h2 className="max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                  A Clearer Way to{" "}
                  <span className="text-brand-primary">
                    Move From Idea to Action.
                  </span>
                </h2>
              </RevealOnScroll>
            </div>

            <div className="relative">
              {/* Vertical connecting line */}
              <div
                aria-hidden="true"
                className="absolute bottom-12 left-[23px] top-12 w-[2px] bg-gradient-to-b from-brand-accent via-brand-primary/35 to-brand-accent/20 sm:left-[31px] lg:left-[39px]"
              />

              <div className="space-y-10 sm:space-y-14 lg:space-y-16">
                {APPROACH_STAGES.map((stage, index) => (
                  <div
                    key={stage.number}
                    id={`stage-${stage.number}`}
                    className="relative scroll-mt-32"
                  >
                    <div className="grid gap-6 sm:grid-cols-[64px_1fr] sm:gap-8 lg:grid-cols-[80px_1fr] lg:gap-12">
                      {/* Timeline node */}
                      <RevealOnScroll direction="up">
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-[#F5FAFA] bg-gradient-to-br from-brand-primary to-brand-accent font-heading text-xs font-bold text-white shadow-[0_0_0_1px_rgba(8,127,140,0.2),0_6px_18px_rgba(8,127,140,0.16)] sm:mx-auto sm:h-16 sm:w-16 sm:text-sm lg:h-[78px] lg:w-[78px]">
                          {stage.number}
                        </div>
                      </RevealOnScroll>

                      {/* Stage content */}
                      <RevealOnScroll
                        direction={index % 2 === 0 ? "right" : "left"}
                        delay={100}
                      >
                        <article
                          style={{
                            backgroundImage: `
                                radial-gradient(circle at 95% 5%, rgba(19,184,197,0.13), transparent 35%),
                                radial-gradient(circle at 5% 95%, rgba(8,127,140,0.09), transparent 38%),
                                linear-gradient(135deg, #FFFFFF 0%, #F5FBFB 48%, #EAF7F7 100%)
                                `,
                          }}
                          className="group relative overflow-hidden rounded-2xl border border-brand-primary/15 p-6 shadow-[0_10px_35px_rgba(39,55,70,0.045)] transition-all duration-500 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-[0_20px_45px_rgba(8,127,140,0.12)] sm:p-8 lg:p-10"
                        >
                          <div
                            aria-hidden="true"
                            className={`absolute left-0 top-0 h-1 w-0 bg-gradient-to-r ${stage.accent} transition-all duration-500 group-hover:w-full`}
                          />

                          <div className="grid gap-7 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-12">
                            <div>
                              <div className="mb-4 flex flex-wrap items-center gap-3">
                                <span className="rounded-full bg-brand-primary/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-brand-primary">
                                  STAGE {stage.number}
                                </span>

                                <span className="text-xs font-bold uppercase tracking-[0.17em] text-brand-accent">
                                  {stage.label}
                                </span>
                              </div>

                              <h3 className="font-heading text-2xl font-bold leading-tight text-brand-dark transition-colors duration-300 group-hover:text-brand-primary sm:text-3xl lg:text-4xl">
                                {stage.title}
                              </h3>

                              <p className="mt-3 font-semibold text-brand-primary">
                                {stage.subtitle}
                              </p>

                              <p className="mt-5 text-sm leading-8 text-brand-muted sm:text-base">
                                {stage.description}
                              </p>
                            </div>

                            <div className="rounded-xl border border-brand-primary/10 bg-[#F2F9F9] p-5 sm:p-6">
                              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-primary">
                                What This Involves
                              </p>

                              <ul className="space-y-4">
                                {stage.points.map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-3"
                                  >
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-xs font-bold text-brand-primary">
                                      ✓
                                    </span>

                                    <span className="text-sm leading-6 text-brand-dark/80">
                                      {point}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-8 flex items-center justify-between border-t border-brand-primary/10 pt-5">
                            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-muted">
                              {stage.label}
                            </span>

                            <span className="font-heading text-2xl font-bold text-brand-primary/15 transition-colors duration-300 group-hover:text-brand-primary/40">
                              {stage.symbol}
                            </span>
                          </div>
                        </article>
                      </RevealOnScroll>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            04. A FLEXIBLE APPROACH
        ========================================= */}
        <section className="relative overflow-hidden border-y border-brand-primary/10 bg-[#EAF5F5] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-32 h-[430px] w-[430px] rounded-full bg-brand-accent/10 blur-[110px]"
          />

          <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <RevealOnScroll direction="left">
              <div>
                <SectionEyebrow>Built Around the Challenge</SectionEyebrow>

                <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                  A Process With Direction.{" "}
                  <span className="text-brand-primary">Room to Adapt.</span>
                </h2>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={120}>
              <div className="space-y-5 text-sm leading-8 text-brand-muted sm:text-base">
                <p>
                  Not every project follows the exact same path. Some challenges
                  need more discovery, while others may already have clear
                  requirements and a defined direction.
                </p>

                <p>
                  The stages outlined here provide a guiding framework, not a
                  rigid formula. The depth and sequence of activities can adapt
                  to the nature of the project, its complexity and the
                  requirements agreed upon.
                </p>

                <div className="relative inline-block max-w-2xl overflow-hidden rounded-xl bg-gradient-to-r from-[#087F8C] via-[#0B9BA5] to-[#35C4C5] px-5 py-4 shadow-[0_8px_22px_rgba(8,127,140,0.16)] sm:px-6 sm:py-5">
                  <p className="relative font-heading text-base font-semibold leading-7 text-white sm:text-lg sm:leading-8">
                    The process should serve the solution — not the other way
                    around.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* =========================================
            05. CLOSING CTA
        ========================================= */}
        <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1080px]">
            <RevealOnScroll direction="up">
              <div className="relative isolate overflow-hidden rounded-[28px] bg-[#073D49] px-6 py-10 text-center shadow-[0_22px_60px_rgba(8,127,140,0.15)] sm:px-10 sm:py-12 lg:px-16 lg:py-14">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 opacity-30"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 15% 20%, #13b8c5 1px, transparent 2px), radial-gradient(circle at 80% 30%, #13b8c5 1px, transparent 2px), radial-gradient(circle at 65% 80%, #13b8c5 1px, transparent 2px)",
                    backgroundSize: "65px 65px",
                  }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-32 -top-40 -z-10 h-80 w-80 rounded-full bg-brand-accent/20 blur-[100px]"
                />

                <div className="mx-auto max-w-3xl">
                  <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#70E0E1] sm:text-sm">
                    <span className="h-[2px] w-7 rounded-full bg-[#70E0E1]" />
                    Let&apos;s Start With an Idea
                    <span className="h-[2px] w-7 rounded-full bg-[#70E0E1]" />
                  </span>

                  <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                    Have a challenge worth solving?
                  </h2>

                  <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                    Tell us what you have in mind. Every meaningful solution
                    starts with understanding the right problem.
                  </p>

                  <Link
                    href="/contact"
                    className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Start a Conversation
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                  <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                    Sagacious Digital · Insightful Thinking. Intelligent
                    Innovation.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
