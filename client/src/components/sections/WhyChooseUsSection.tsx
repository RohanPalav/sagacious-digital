"use client";

import { useState } from "react";

type Quality = {
  id: string;
  title: string;
  description: string;
  icon: "lightbulb" | "sliders" | "layers" | "growth" | "shield" | "users";
  side: "left" | "right";
  path: string;
};

const QUALITIES: Quality[] = [
  {
    id: "problem-solving",
    title: "Thoughtful Problem Solving",
    description:
      "We take time to understand challenges before exploring the right technology solutions.",
    icon: "lightbulb",
    side: "left",
    path: "M 390 260 C 355 260 380 220 345 195 C 315 175 350 135 315 112 C 300 102 285 96 270 90",
  },
  {
    id: "tailored-solutions",
    title: "Tailored Solutions",
    description:
      "We shape our solutions around your goals, requirements and expectations.",
    icon: "sliders",
    side: "left",
    path: "M 390 260 C 365 260 350 235 325 245 C 300 255 290 260 270 260",
  },
  {
    id: "integrated-technology",
    title: "Integrated Technology",
    description:
      "We bring different technologies together to create cohesive digital experiences.",
    icon: "layers",
    side: "left",
    path: "M 390 260 C 355 260 380 300 345 325 C 315 345 350 385 315 408 C 300 418 285 424 270 430",
  },
  {
    id: "built-for-growth",
    title: "Built for Growth",
    description:
      "We create solutions designed to adapt as your business and its needs evolve.",
    icon: "growth",
    side: "right",
    path: "M 610 260 C 645 260 620 220 655 195 C 685 175 650 135 685 112 C 700 102 715 96 730 90",
  },
  {
    id: "quality-focused",
    title: "Quality Focused",
    description:
      "We value reliability, usability and attention to detail throughout the process.",
    icon: "shield",
    side: "right",
    path: "M 610 260 C 635 260 650 235 675 245 C 700 255 710 260 730 260",
  },
  {
    id: "collaborative-approach",
    title: "Collaborative Approach",
    description:
      "We believe in clear communication, shared understanding and working together.",
    icon: "users",
    side: "right",
    path: "M 610 260 C 645 260 620 300 655 325 C 685 345 650 385 685 408 C 700 418 715 424 730 430",
  },
];

function QualityIcon({ name }: { name: Quality["icon"] }) {
  const commonProps = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      aria-hidden="true"
      {...commonProps}
    >
      {name === "lightbulb" && (
        <>
          <path d="M9 18h6M10 22h4M8.5 14.5a7 7 0 1 1 7 0c-.8.6-1.2 1.4-1.3 2.5h-4.4c-.1-1.1-.5-1.9-1.3-2.5Z" />
          <path d="M12 2v2M4.9 4.9l1.4 1.4M19.1 4.9l-1.4 1.4" />
        </>
      )}

      {name === "sliders" && (
        <>
          <path d="M4 6h16M4 12h16M4 18h16" />
          <circle cx="8" cy="6" r="2" fill="white" />
          <circle cx="15" cy="12" r="2" fill="white" />
          <circle cx="10" cy="18" r="2" fill="white" />
        </>
      )}

      {name === "layers" && (
        <>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </>
      )}

      {name === "growth" && (
        <>
          <path d="M3 17 9 11l4 4 8-9" />
          <path d="M15 6h6v6" />
          <path d="M3 21h18" />
        </>
      )}

      {name === "shield" && (
        <>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}

      {name === "users" && (
        <>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </>
      )}
    </svg>
  );
}

function QualityCard({
  quality,
  active,
  onActivate,
  onDeactivate,
}: {
  quality: Quality;
  active: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const isLeft = quality.side === "left";

  return (
    <button
      type="button"
      aria-label={`${quality.title}. ${quality.description}`}
      aria-pressed={active}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      onClick={onActivate}
      className={`group relative z-10 flex w-full items-start gap-4 rounded-2xl border px-5 py-6 text-left transition-all duration-500 motion-reduce:transition-none sm:px-6 ${
        isLeft ? "lg:flex-row-reverse lg:text-right" : "lg:flex-row"
      } ${
        active
          ? "scale-[1.025] border-brand-primary/40 bg-white shadow-[0_12px_38px_rgba(217,160,55,0.25),0_0_18px_rgba(245,190,75,0.12)]"
          : "scale-100 border-brand-primary/10 bg-white/65 shadow-[0_5px_20px_rgba(39,55,70,0.04)] hover:border-brand-primary/25 hover:bg-white"
      }`}
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-500 ${
          active
            ? "scale-110 bg-brand-primary text-white shadow-[0_0_22px_rgba(13,146,158,0.45)]"
            : "bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary/15"
        }`}
      >
        <QualityIcon name={quality.icon} />
      </span>

      <span className="min-w-0 flex-1">
        <span
          className={`block font-heading text-base font-bold leading-snug transition-colors duration-300 sm:text-lg ${
            active ? "text-brand-primary" : "text-brand-dark"
          }`}
        >
          {quality.title}
        </span>

        <span className="mt-2 block text-sm leading-6 text-brand-muted">
          {quality.description}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 rounded-2xl opacity-0 blur-2xl transition-opacity duration-700 ${
          active ? "opacity-100" : ""
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(19,184,197,0.17), transparent 72%)",
        }}
      />
    </button>
  );
}

function NeuralConnections({
  activeQuality,
}: {
  activeQuality: string | null;
}) {
  const active = QUALITIES.find((quality) => quality.id === activeQuality);

  if (!active) return null;

  return (
    <svg
      viewBox="0 0 1000 520"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full overflow-visible lg:block"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="neural-route-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#13B8C5" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#13B8C5" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#13B8C5" stopOpacity="0.12" />
        </linearGradient>

        <linearGradient id="shooting-star-tail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F5C76A" stopOpacity="0" />
          <stop offset="55%" stopColor="#F5C76A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>

        <filter
          id="shooting-star-glow"
          x="-300%"
          y="-300%"
          width="600%"
          height="600%"
        >
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter
          id="shooting-star-trail-glow"
          x="-300%"
          y="-300%"
          width="600%"
          height="600%"
        >
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {/* Single Activated Neural Route */}
      <path
        d={active.path}
        pathLength="1"
        stroke="url(#neural-route-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1"
        strokeDashoffset="1"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="1"
          to="0"
          dur="2.7s"
          fill="freeze"
        />
      </path>

      {/* Shooting Star */}
      <g filter="url(#shooting-star-glow)">
        <g>
          <animateMotion
            key={active.id}
            path={active.path}
            dur="2.7s"
            fill="freeze"
            rotate="auto"
            calcMode="spline"
            keyTimes="0;1"
            keySplines="0.42 0 0.25 1"
          />

          {/* Glowing Tail */}
          <path
            d="M -42 0 C -30 -4 -13 -2 0 0 C -13 2 -30 4 -42 0Z"
            fill="url(#shooting-star-tail)"
            filter="url(#shooting-star-trail-glow)"
          />

          {/* Bright Tail Core */}
          <path
            d="M -29 0 Q -13 -1.5 0 0"
            stroke="#F5C76A"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Spark Head */}
          <circle r="4.5" fill="#FFFFFF" />

          <circle r="2.5" fill="#F5C76A" />
        </g>
      </g>
    </svg>
  );
}

export default function WhyChooseUsSection() {
  const [activeQuality, setActiveQuality] = useState<string | null>(null);

  const leftQualities = QUALITIES.filter((quality) => quality.side === "left");

  const rightQualities = QUALITIES.filter(
    (quality) => quality.side === "right",
  );

  return (
    <section
      id="why-choose-us"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[linear-gradient(110deg,#eaf7f7_0%,#f8fcfc_48%,#e5f4f3_100%)] py-20 sm:py-24 lg:py-28"
    >
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-brand-primary/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-brand-accent/10 blur-[130px]"
      />

      <div className="mx-auto max-w-[1500px] px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-[3px] w-9 rounded-full bg-brand-accent" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
              The Sagacious Difference
            </span>

            <span className="h-[3px] w-9 rounded-full bg-brand-accent" />
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
            More Than Technology.
            <span className="block text-brand-primary">
              A Thoughtful Approach.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg">
            Every meaningful solution begins with the right thinking. Here is
            what shapes the way we approach every challenge.
          </p>
        </div>

        {/* Interactive Neural Network */}
        <div className="relative mx-auto max-w-[1300px]">
          <NeuralConnections activeQuality={activeQuality} />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_300px_1fr] lg:gap-12">
            {/* Left Qualities */}
            <div className="relative z-10 flex flex-col gap-8 lg:gap-10">
              {leftQualities.map((quality) => (
                <QualityCard
                  key={quality.id}
                  quality={quality}
                  active={activeQuality === quality.id}
                  onActivate={() => setActiveQuality(quality.id)}
                  onDeactivate={() => setActiveQuality(null)}
                />
              ))}
            </div>

            {/* Central Hub */}
            <div className="relative z-10 order-first flex items-center justify-center py-5 lg:order-none lg:py-0">
              <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72 lg:h-[280px] lg:w-[280px]">
                {/* Ambient Glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-brand-accent/10 blur-2xl"
                />

                {/* Outer Rings */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-brand-primary/20"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full border border-brand-primary/15"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-8 rounded-full border border-brand-accent/20"
                />

                {/* Central Circle */}
                <div className="relative flex h-48 w-48 flex-col items-center justify-center overflow-hidden rounded-full border border-brand-primary/25 bg-[radial-gradient(circle_at_35%_28%,rgba(255,255,255,0.98)_0%,rgba(232,248,247,0.96)_38%,rgba(203,235,235,0.92)_100%)] text-center shadow-[inset_0_0_35px_rgba(13,146,158,0.09),0_12px_45px_rgba(8,127,140,0.12)] sm:h-52 sm:w-52 lg:h-52 lg:w-52">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-full border border-white/80"
                  />

                  <div className="relative px-3">
                    <span className="block font-heading text-2xl font-bold leading-tight tracking-tight text-brand-dark sm:text-3xl">
                      Why Choose
                    </span>

                    <span className="mt-1 block font-heading text-3xl font-bold leading-tight text-brand-primary sm:text-4xl">
                      Us?
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute bottom-8 h-1 w-10 rounded-full bg-brand-accent/50"
                  />
                </div>
              </div>
            </div>

            {/* Right Qualities */}
            <div className="relative z-10 flex flex-col gap-8 lg:gap-10">
              {rightQualities.map((quality) => (
                <QualityCard
                  key={quality.id}
                  quality={quality}
                  active={activeQuality === quality.id}
                  onActivate={() => setActiveQuality(quality.id)}
                  onDeactivate={() => setActiveQuality(null)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mx-auto mt-14 max-w-2xl text-center lg:mt-20">
          <p className="text-sm leading-7 text-brand-muted sm:text-base">
            Thoughtful thinking. Connected expertise. Solutions that move ideas
            forward.
          </p>
        </div>
      </div>
    </section>
  );
}
