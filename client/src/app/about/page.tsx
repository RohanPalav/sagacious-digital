import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Sagacious Digital, our perspective on technology, the philosophy behind our work and our commitment to thoughtful digital solutions.",
};

const PHILOSOPHY = [
  {
    number: "01",
    keyword: "CLARITY",
    title: "Think Before We Build",
    description:
      "Good solutions begin with understanding. We believe in taking the time to understand the problem, identify the objective and think through the possibilities before moving towards execution.",
  },
  {
    number: "02",
    keyword: "PURPOSE",
    title: "Technology With Intention",
    description:
      "Technology should serve a purpose. Our focus is on exploring solutions that address real requirements, create value and make a meaningful difference.",
  },
  {
    number: "03",
    keyword: "EVOLUTION",
    title: "Always Moving Forward",
    description:
      "The digital landscape never stands still. We value curiosity, continuous learning and the willingness to adapt as technologies, expectations and opportunities evolve.",
  },
];

const REASONS = [
  {
    number: "01",
    title: "A Thoughtful Approach",
    description:
      "We start by understanding your requirements instead of rushing towards a predefined solution. Every idea deserves careful consideration.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Solutions With Purpose",
    description:
      "Our aim is to connect technology with practical needs, keeping the intended outcome at the centre of every solution.",
    icon: "⌘",
  },
  {
    number: "03",
    title: "Open Communication",
    description:
      "Clear conversations and transparency matter. We believe you should understand the direction, decisions and progress of your project.",
    icon: "↔",
  },
  {
    number: "04",
    title: "Adaptability",
    description:
      "Different challenges call for different approaches. We remain open to exploring suitable technologies and adapting to changing requirements.",
    icon: "◇",
  },
  {
    number: "05",
    title: "Attention to Detail",
    description:
      "From the bigger picture to the finer details, we value thoughtful execution and the small decisions that contribute to a better result.",
    icon: "✳",
  },
  {
    number: "06",
    title: "A Long-Term Outlook",
    description:
      "We want to build relationships based on trust, consistency and continued collaboration, not just individual transactions.",
    icon: "∞",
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

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="relative flex-1 overflow-hidden bg-[#F0F8F8]">
        {/* =========================================
            01. INTRODUCTION
        ========================================= */}
        <section
          id="introduction"
          className="relative isolate overflow-hidden px-6 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-12 lg:pb-32 lg:pt-28"
        >
          {/* Background atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-48 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-brand-accent/10 blur-[110px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-56 -left-40 -z-10 h-[480px] w-[480px] rounded-full bg-brand-primary/10 blur-[110px]"
          />

          <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            {/* Introduction text */}
            <div className="relative z-10">
              <RevealOnScroll direction="up">
                <SectionEyebrow>Getting to Know Us</SectionEyebrow>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delay={100}>
                <h1 className="max-w-3xl font-heading text-4xl font-bold leading-[1.12] tracking-tight text-brand-dark sm:text-5xl lg:text-6xl xl:text-[68px]">
                  Thoughtful Thinking.
                  <span className="mt-2 block bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
                    Meaningful Technology.
                  </span>
                </h1>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delay={200}>
                <p className="mt-8 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
                  We are Sagacious Digital, an emerging IT solutions company
                  built around a simple belief: the best use of technology
                  begins with the right way of thinking.
                </p>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delay={300}>
                <p className="mt-5 max-w-2xl text-sm leading-8 text-brand-muted sm:text-base">
                  Our name reflects the way we want to approach every
                  opportunity — with insight, understanding and the intent to
                  create solutions that serve a meaningful purpose.
                </p>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delay={400}>
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 rounded-xl bg-brand-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(8,127,140,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-[0_14px_30px_rgba(8,127,140,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
                  >
                    Start a Conversation
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                  <a
                    href="#perspective"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-brand-primary"
                  >
                    Discover Our Perspective
                    <span className="transition-transform duration-300 group-hover:translate-y-1">
                      ↓
                    </span>
                  </a>
                </div>
              </RevealOnScroll>
            </div>

            {/* Neural network visual */}
            <RevealOnScroll direction="right" delay={200}>
              <div className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-[8%] rounded-full border border-brand-primary/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-[17%] rounded-full border border-dashed border-brand-primary/20"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-[27%] rounded-full border border-brand-accent/20"
                />

                <div className="absolute inset-0 animate-[spin_65s_linear_infinite] motion-reduce:animate-none">
                  <div className="absolute left-[16%] top-[24%] h-3 w-3 rounded-full bg-brand-accent shadow-[0_0_20px_rgba(19,184,197,0.7)]" />
                  <div className="absolute right-[14%] top-[38%] h-4 w-4 rounded-full bg-brand-primary shadow-[0_0_22px_rgba(8,127,140,0.45)]" />
                  <div className="absolute bottom-[17%] left-[31%] h-3 w-3 rounded-full bg-brand-accent shadow-[0_0_20px_rgba(19,184,197,0.7)]" />
                </div>

                <svg
                  viewBox="0 0 500 500"
                  fill="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="aboutNetworkGradient"
                      x1="70"
                      y1="70"
                      x2="430"
                      y2="430"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#13B8C5" />
                      <stop offset="1" stopColor="#087F8C" />
                    </linearGradient>

                    <radialGradient id="aboutCoreGradient">
                      <stop stopColor="#13B8C5" stopOpacity=".24" />
                      <stop offset="1" stopColor="#13B8C5" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle
                    cx="250"
                    cy="250"
                    r="130"
                    fill="url(#aboutCoreGradient)"
                  />

                  <g
                    stroke="url(#aboutNetworkGradient)"
                    strokeWidth="1.7"
                    strokeOpacity=".65"
                  >
                    <path d="M250 250 110 145 76 250 155 365 250 250Z" />
                    <path d="M250 250 390 145 424 250 345 365 250 250Z" />
                    <path d="M110 145 250 90 390 145" />
                    <path d="M76 250 250 410 424 250" />
                    <path d="M155 365 250 410 345 365" />
                    <path d="M110 145 390 145" strokeDasharray="5 9" />
                    <path d="M76 250 424 250" strokeDasharray="5 9" />
                  </g>

                  <g fill="#087F8C">
                    <circle cx="250" cy="90" r="7" />
                    <circle cx="110" cy="145" r="8" />
                    <circle cx="390" cy="145" r="8" />
                    <circle cx="76" cy="250" r="7" />
                    <circle cx="424" cy="250" r="7" />
                    <circle cx="155" cy="365" r="8" />
                    <circle cx="345" cy="365" r="8" />
                    <circle cx="250" cy="410" r="7" />
                  </g>

                  <circle
                    cx="250"
                    cy="250"
                    r="52"
                    fill="#087F8C"
                    fillOpacity=".08"
                    stroke="#13B8C5"
                    strokeWidth="2"
                  />
                  <circle
                    cx="250"
                    cy="250"
                    r="35"
                    fill="#087F8C"
                    fillOpacity=".12"
                    stroke="#087F8C"
                    strokeOpacity=".4"
                  />
                  <circle cx="250" cy="250" r="13" fill="#087F8C" />
                  <circle cx="250" cy="250" r="5" fill="#FFFFFF" />
                </svg>

                {/* Centre label */}
                <div className="absolute bottom-[8%] right-[1%] rounded-2xl border border-brand-primary/15 bg-white/85 px-5 py-4 shadow-[0_12px_35px_rgba(8,127,140,0.10)] backdrop-blur-xl sm:right-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">
                    Our Identity
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-brand-dark">
                    Insight in Action.
                  </p>
                </div>

                <div className="absolute left-[1%] top-[12%] rounded-xl border border-brand-primary/10 bg-white/80 px-4 py-3 shadow-lg shadow-brand-primary/5 backdrop-blur-md">
                  <p className="text-xs font-semibold text-brand-dark">
                    Think.
                  </p>
                  <p className="mt-1 text-[10px] text-brand-muted">
                    Understand
                  </p>
                </div>

                <div className="absolute bottom-[13%] left-[4%] rounded-xl border border-brand-primary/10 bg-white/80 px-4 py-3 shadow-lg shadow-brand-primary/5 backdrop-blur-md">
                  <p className="text-xs font-semibold text-brand-dark">
                    Create.
                  </p>
                  <p className="mt-1 text-[10px] text-brand-muted">
                    Build with purpose
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="mx-auto mt-20 max-w-[1400px] border-t border-brand-primary/10 pt-7 sm:mt-24">
            <RevealOnScroll direction="up">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
                  Insightful Thinking. Intelligent Innovation.
                </p>
                <p className="text-sm text-brand-muted">
                  A perspective shaped by curiosity and purpose.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* =========================================
            02. OUR PERSPECTIVE
        ========================================= */}
        <section
          id="perspective"
          className="relative isolate scroll-mt-24 overflow-hidden border-y border-brand-primary/10 bg-[#F9FDFD] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
        >
          {/* Neural Network Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[url('/assets/images/about-neural-network-bg.png')] bg-cover bg-right bg-no-repeat opacity-75"
          />

          {/* Soft overlay for text readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-white/65 via-white/25 to-transparent"
          />
          <div className="relative z-10 mx-auto grid max-w-[1250px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <RevealOnScroll direction="left">
              <div>
                <SectionEyebrow>Our Perspective</SectionEyebrow>

                <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                  Technology is only as powerful as the thinking behind it.
                </h2>

                <div className="mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent" />
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={150}>
              <div className="space-y-6 text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
                <p>
                  We see technology as an enabler — a way to turn ideas into
                  practical possibilities, simplify complex challenges and
                  create better ways of doing things.
                </p>

                <p>
                  But choosing a technology is never the starting point.
                  Understanding the need, the people involved and the outcome
                  that matters should come first.
                </p>

                <p>
                  This perspective shapes how we think about software, hardware,
                  artificial intelligence, cloud platforms, mobile applications
                  and digital experiences. Different tools may be involved, but
                  the intention remains the same: find an approach that makes
                  sense for the challenge.
                </p>

                <p className="border-l-[3px] border-brand-accent py-2 pl-6 font-heading text-lg font-semibold leading-8 text-brand-dark sm:text-xl">
                  We don&apos;t believe in technology for its own sake. We
                  believe in technology that has a reason to exist.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* =========================================
            03. OUR PHILOSOPHY
        ========================================= */}
        <section
          id="philosophy"
          className="relative scroll-mt-24 px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <RevealOnScroll direction="up">
              <div className="mx-auto max-w-3xl text-center">
                <div className="flex items-center justify-center">
                  <SectionEyebrow>Our Philosophy</SectionEyebrow>
                </div>

                <h2 className="font-heading text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                  The Thinking Behind{" "}
                  <span className="text-brand-primary">What We Do.</span>
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-brand-muted sm:text-base">
                  Our philosophy is built around the way we approach challenges,
                  evaluate possibilities and work towards meaningful outcomes.
                </p>
              </div>
            </RevealOnScroll>

            <div className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-20">
              {PHILOSOPHY.map((item, index) => (
                <RevealOnScroll
                  key={item.number}
                  direction="up"
                  delay={index * 150}
                  className="h-full"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-primary/15 bg-white/80 p-7 shadow-[0_8px_30px_rgba(39,55,70,0.05)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-accent/40 hover:shadow-[0_22px_45px_rgba(8,127,140,0.13)] sm:p-9">
                    <div className="absolute left-0 top-0 h-1 w-0 rounded-r-full bg-brand-accent transition-all duration-500 group-hover:w-full" />

                    <div className="flex items-center justify-between">
                      <span className="font-heading text-4xl font-bold text-brand-primary/15 transition-colors duration-300 group-hover:text-brand-primary/35">
                        {item.number}
                      </span>

                      <span className="rounded-full border border-brand-primary/15 bg-brand-background px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-brand-primary">
                        {item.keyword}
                      </span>
                    </div>

                    <h3 className="mt-10 font-heading text-xl font-bold leading-snug text-brand-dark transition-colors duration-300 group-hover:text-brand-primary sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-5 flex-1 text-sm leading-8 text-brand-muted sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-9 flex items-center justify-between border-t border-brand-dark/10 pt-5">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                        The Way We Think
                      </span>

                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-primary/20 text-lg text-brand-primary transition-all duration-300 group-hover:translate-x-1 group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-white"
                      >
                        ↗
                      </span>
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================
            04. REASONS TO STAY WITH US
        ========================================= */}
        <section
          id="reasons"
          className="relative scroll-mt-24 overflow-hidden bg-[#E8F3F4] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-brand-accent/10 blur-[100px]"
          />

          <div className="relative mx-auto max-w-[1400px]">
            <RevealOnScroll direction="up">
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                  <SectionEyebrow>Why Build With Us</SectionEyebrow>

                  <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                    More Than a Solution.
                    <span className="block text-brand-primary">
                      A Relationship Built on Trust.
                    </span>
                  </h2>
                </div>

                <p className="max-w-xl text-sm leading-8 text-brand-muted sm:text-base lg:justify-self-end">
                  Choosing a technology partner is about more than selecting
                  someone to complete a task. It is about finding people who
                  listen, communicate and care about the outcome. Here are the
                  principles we want every working relationship to reflect.
                </p>
              </div>
            </RevealOnScroll>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
              {REASONS.map((reason, index) => (
                <RevealOnScroll
                  key={reason.number}
                  direction="up"
                  delay={(index % 3) * 120}
                  className="h-full"
                >
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-brand-primary/10 bg-white/85 p-7 shadow-[0_8px_28px_rgba(39,55,70,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-brand-accent/40 hover:bg-white hover:shadow-[0_20px_40px_rgba(8,127,140,0.12)] sm:p-8">
                    <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-brand-accent/5 transition-all duration-500 group-hover:h-36 group-hover:w-36 group-hover:bg-brand-accent/10" />

                    <div className="relative flex items-center justify-between">
                      <span className="font-heading text-sm font-bold tracking-[0.16em] text-brand-accent">
                        {reason.number}
                      </span>

                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-primary/15 bg-brand-background font-heading text-2xl text-brand-primary transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white">
                        {reason.icon}
                      </span>
                    </div>

                    <h3 className="relative mt-8 font-heading text-xl font-bold text-brand-dark transition-colors duration-300 group-hover:text-brand-primary">
                      {reason.title}
                    </h3>

                    <p className="relative mt-4 text-sm leading-8 text-brand-muted sm:text-base">
                      {reason.description}
                    </p>

                    <div className="mt-7 h-[2px] w-10 rounded-full bg-brand-accent/50 transition-all duration-500 group-hover:w-20" />
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================
            05. CLOSING CTA
        ========================================= */}
        <section
          id="about-cta"
          className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
        >
          <div className="relative mx-auto max-w-[1080px]">
            <RevealOnScroll direction="up">
              <div className="relative isolate overflow-hidden rounded-[28px] bg-[#073D49] px-6 py-11 text-center shadow-[0_25px_70px_rgba(8,127,140,0.17)] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
                {/* Decorative network background */}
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
                  className="pointer-events-none absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-brand-accent/20 blur-[100px]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-96 w-96 rounded-full bg-brand-primary/30 blur-[100px]"
                />

                <div className="mx-auto max-w-3xl">
                  <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#70E0E1] sm:text-sm">
                    <span className="h-[2px] w-7 rounded-full bg-[#70E0E1]" />
                    Let&apos;s Create Something Meaningful
                    <span className="h-[2px] w-7 rounded-full bg-[#70E0E1]" />
                  </span>

                  <h2 className="mt-6 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                    Every great idea begins with a conversation.
                  </h2>

                  <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                    Have an idea, a challenge or something you would like to
                    explore? Let&apos;s start with a conversation and discover
                    what thoughtful technology can make possible.
                  </p>

                  <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Let&apos;s Talk
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>

                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white/60 hover:bg-white/10"
                    >
                      Back to Home
                    </Link>
                  </div>

                  <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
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
