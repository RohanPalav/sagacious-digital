import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(110deg,rgba(19,184,197,0.10)_0%,#f8fcfc_25%,#ffffff_58%,rgba(8,127,140,0.08)_100%)] py-24 sm:py-28 lg:py-32"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-brand-accent/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-brand-primary/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-12">
        {/* Main About Content */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left Brand Identity Card */}
          <RevealOnScroll direction="left" delay={350}>
            <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-brand-primary/15 bg-[linear-gradient(145deg,#e4f5f6_0%,#f8fcfc_55%,#dff1f3_100%)] p-8 shadow-[0_20px_55px_rgba(8,127,140,0.14)] transition-shadow duration-500 hover:shadow-[0_25px_65px_rgba(8,127,140,0.20)] sm:p-10 lg:min-h-[420px]">
              {/* Decorative Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-brand-primary/15"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-brand-accent/20"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-accent/10 blur-3xl"
              />

              <div className="relative flex h-full min-h-[300px] flex-col justify-between sm:min-h-[340px]">
                {/* Panel Heading */}
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-[3px] w-9 rounded-full bg-brand-accent" />

                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                      The Meaning Behind Our Name
                    </span>
                  </div>

                  {/* Brand Symbol and Name */}
                  <div className="mt-10 flex items-center gap-4 sm:gap-5">
                    <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center">
                      <Image
                        src="/assets/logo/sagacious-symbol.png"
                        alt="Sagacious Digital symbol"
                        width={76}
                        height={76}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <h3 className="font-heading text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                      Sagacious<span className="text-brand-accent">.</span>
                    </h3>
                  </div>

                  <p className="mt-5 max-w-sm text-base leading-8 text-brand-muted">
                    Wisdom to understand. Insight to envision. Intelligence to
                    innovate.
                  </p>
                </div>

                {/* Brand Attributes */}
                <div className="mt-10 border-t border-brand-primary/15 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {["WISDOM", "DISCERNMENT", "INSIGHT"].map((value) => (
                      <span
                        key={value}
                        className="rounded-full border border-brand-primary/20 bg-white/60 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-brand-primary transition-all duration-300 hover:border-brand-accent hover:bg-brand-primary hover:text-white sm:text-xs"
                      >
                        {value}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 text-xs font-medium tracking-wide text-brand-dark/60">
                    Insightful Thinking. Intelligent Innovation.
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Company Introduction */}
          <RevealOnScroll direction="up" delay={0}>
            <div>
              {/* Section Label */}
              <div className="mb-7 flex items-center gap-3">
                <span className="h-[3px] w-10 rounded-full bg-brand-accent" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                  About Sagacious Digital
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="max-w-3xl font-heading text-4xl font-bold leading-[1.15] tracking-tight text-brand-dark sm:text-5xl lg:text-6xl">
                Thinking Beyond Technology.
                <span className="mt-2 block text-brand-primary">
                  Building What is Next.
                </span>
              </h2>

              {/* Company Description */}
              <div className="mt-7 max-w-2xl space-y-4 text-base leading-8 text-brand-muted sm:text-lg">
                <p>
                  The word{" "}
                  <strong className="font-semibold text-brand-dark">
                    Sagacious
                  </strong>{" "}
                  describes someone who possesses keen insight, sound judgement
                  and the wisdom to make thoughtful decisions. It represents the
                  thinking behind our approach to technology and innovation.
                </p>

                <p>
                  Sagacious Digital brings together technology and thoughtful
                  problem-solving to explore solutions across software,
                  hardware, artificial intelligence, cloud computing, mobile
                  applications and digital marketing.
                </p>

                <p>
                  Our focus is on understanding individual needs, embracing
                  emerging technologies and creating possibilities that help
                  people and businesses move forward.
                </p>
              </div>

              {/* CTA */}
              <Link
                href="/approach"
                className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-brand-primary transition-colors duration-300 hover:text-brand-accent"
              >
                Discover Our Approach
                <span
                  aria-hidden="true"
                  className="text-lg transition-transform duration-300 group-hover:translate-x-2"
                >
                  →
                </span>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
