"use client";

import { useState } from "react";

type Pillar = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  shortTitle: string;
  artwork: "capability" | "experience" | "standards";
  points: {
    title: string;
    description: string;
  }[];
};

const PILLARS: Pillar[] = [
  {
    id: "capability",
    number: "01",
    title: "What Makes Us Capable",
    shortTitle: "Our Capabilities",
    subtitle:
      "The knowledge, judgement and problem-solving abilities behind our work.",
    artwork: "capability",
    points: [
      {
        title: "Technical Understanding",
        description:
          "We believe that delivering a useful solution requires more than familiarity with programming languages or tools. It requires understanding how systems work, how their components interact and what is needed to achieve the intended outcome. We aim to look beyond the surface-level requirements and consider the technical aspects that influence the solution.",
      },
      {
        title: "Problem Analysis",
        description:
          "Every requirement comes with its own challenges, limitations and dependencies. We approach problems by breaking them into smaller, understandable parts, identifying what needs attention and examining the factors that could influence the outcome. This helps establish a clearer direction before implementation begins.",
      },
      {
        title: "Solution Planning",
        description:
          "A good idea needs a practical implementation plan. We aim to evaluate different possibilities, consider technical feasibility, identify priorities and establish a suitable structure for the proposed solution. The objective is to move forward with a clear understanding of what needs to be built and why.",
      },
      {
        title: "Adaptability",
        description:
          "No two requirements are exactly alike, and technology continues to evolve. We value the ability to learn, adapt and consider alternative approaches when circumstances change. Whether a requirement involves an existing system or a new idea, we aim to evaluate the available options instead of forcing every problem into the same solution.",
      },
      {
        title: "Attention to Detail",
        description:
          "The quality of a solution is often influenced by details that are easy to overlook. Functionality, usability, consistency, performance and maintainability all contribute to the final result. We aim to give these aspects appropriate consideration throughout the development process rather than treating completion as the only measure of success.",
      },
    ],
  },
  {
    id: "experience",
    number: "02",
    title: "What You Can Expect From Us",
    shortTitle: "Customer Experience",
    subtitle:
      "The experience and working relationship we want every customer to have.",
    artwork: "experience",
    points: [
      {
        title: "Clear Communication",
        description:
          "We believe that customers should understand what is happening with their requirements and why particular decisions are being made. We aim to maintain clear and understandable communication throughout an engagement, making it easier to discuss expectations, clarify doubts and address changes when they arise.",
      },
      {
        title: "Transparent Engagement",
        description:
          "Clarity around project scope, timelines, expectations and limitations is important from the beginning. We aim to establish a shared understanding of what is included, what is achievable and what may require additional consideration. We believe transparency helps prevent misunderstandings and builds a healthier working relationship.",
      },
      {
        title: "Practical Recommendations",
        description:
          "Not every requirement needs an elaborate or complicated solution. We aim to recommend approaches that make sense for the actual problem, taking factors such as budget, functionality, resources and future requirements into account. Our focus is on finding an appropriate solution rather than adding complexity without a meaningful reason.",
      },
      {
        title: "Flexible Collaboration",
        description:
          "Different customers have different expectations, working styles and project requirements. We aim to maintain a collaborative approach that allows discussions, feedback and reasonable adjustments within the agreed scope. This helps ensure that the solution remains aligned with the customer's needs as the work progresses.",
      },
      {
        title: "Continued Support",
        description:
          "Our interest in a solution should not end simply because its initial development is complete. Depending on the agreed engagement, we aim to assist with relevant support, maintenance, troubleshooting and future improvements. We also recognise that requirements can change, and solutions may need attention as they evolve.",
      },
    ],
  },
  {
    id: "standards",
    number: "03",
    title: "Our Delivery Standards",
    shortTitle: "Delivery Standards",
    subtitle:
      "The quality considerations that guide how we develop and deliver solutions.",
    artwork: "standards",
    points: [
      {
        title: "Structured Development",
        description:
          "We aim to approach development through an organised process, with attention to planning, implementation and review. Breaking work into manageable components helps maintain direction, makes progress easier to evaluate and reduces the likelihood of overlooking important requirements.",
      },
      {
        title: "Functional Reliability",
        description:
          "A solution should perform the functions it is intended to perform consistently. We place importance on validating core functionality, identifying issues and checking how different components interact. Testing and review are important parts of ensuring that the delivered solution meets its agreed requirements.",
      },
      {
        title: "Responsive Experiences",
        description:
          "Digital solutions should account for the environments in which people use them. For applicable applications and websites, we consider different screen sizes, devices and user interactions. The objective is to create experiences that remain accessible, understandable and practical across supported environments.",
      },
      {
        title: "Maintainable Solutions",
        description:
          "Development should consider more than immediate functionality. We aim to use organised structures, understandable implementations and appropriate documentation so that solutions can be reviewed, modified and extended when future requirements arise.",
      },
      {
        title: "Quality Checks",
        description:
          "Before a solution is considered ready for handover, it should undergo appropriate checks based on its scope and complexity. This includes reviewing functionality, identifying inconsistencies, addressing known issues and checking whether the agreed requirements have been fulfilled.",
      },
    ],
  },
];

function PillarArtwork({
  type,
  active,
}: {
  type: Pillar["artwork"];
  active: boolean;
}) {
  const stroke = active ? "#087F8C" : "#8ED8C6";
  const secondary = active ? "#13B8C5" : "#6ABBAA";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {type === "capability" && (
        <>
          <circle
            cx="60"
            cy="60"
            r="43"
            stroke={stroke}
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
          <circle
            cx="60"
            cy="60"
            r="28"
            stroke={stroke}
            strokeWidth="1.5"
            opacity=".55"
          />
          <path
            d="M60 25V43M60 77V95M25 60H43M77 60H95M35 35L48 48M72 72L85 85M85 35L72 48M48 72L35 85"
            stroke={secondary}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy="60"
            r="10"
            fill={secondary}
            fillOpacity=".18"
            stroke={stroke}
            strokeWidth="2"
          />
          <circle cx="60" cy="25" r="4" fill={secondary} />
          <circle cx="95" cy="60" r="4" fill={secondary} />
          <circle cx="60" cy="95" r="4" fill={secondary} />
          <circle cx="25" cy="60" r="4" fill={secondary} />
          <circle cx="60" cy="60" r="3" fill={stroke} />
        </>
      )}

      {type === "experience" && (
        <>
          <circle
            cx="60"
            cy="60"
            r="43"
            stroke={stroke}
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
          <circle cx="42" cy="43" r="11" stroke={stroke} strokeWidth="2" />
          <circle cx="78" cy="43" r="11" stroke={stroke} strokeWidth="2" />
          <circle cx="60" cy="77" r="11" stroke={stroke} strokeWidth="2" />
          <path
            d="M33 70C34 59 39 55 48 55M87 70C86 59 81 55 72 55M48 83H72"
            stroke={secondary}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M49 43H71M60 32V54"
            stroke={secondary}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity=".7"
          />
          <circle cx="42" cy="43" r="3" fill={secondary} />
          <circle cx="78" cy="43" r="3" fill={secondary} />
          <circle cx="60" cy="77" r="3" fill={secondary} />
        </>
      )}

      {type === "standards" && (
        <>
          <path
            d="M60 17L94 30V56C94 78 80 94 60 104C40 94 26 78 26 56V30L60 17Z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M60 29L83 38V56C83 72 74 83 60 91C46 83 37 72 37 56V38L60 29Z"
            stroke={secondary}
            strokeWidth="1.5"
            strokeLinejoin="round"
            opacity=".75"
          />
          <path
            d="M46 59L56 69L76 48"
            stroke={stroke}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="17" r="3" fill={secondary} />
        </>
      )}
    </svg>
  );
}

function PillarSelector({
  pillar,
  active,
  onSelect,
}: {
  pillar: Pillar;
  active: boolean;
  onSelect: () => void;
}) {
  const isDark = pillar.id === "experience";

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`group relative w-full overflow-hidden rounded-2xl border text-left transition-all duration-500 ease-out motion-reduce:transition-none ${
        isDark
          ? "border-[#0B4652] bg-[#073746] text-white"
          : "border-[#B9E2D5] bg-[#DDF5EC] text-[#073746]"
      } ${
        active
          ? "min-h-[190px] scale-[1.015] p-5 shadow-[0_18px_38px_rgba(8,127,140,0.16)] sm:min-h-[205px] sm:p-6"
          : "min-h-[104px] p-4 shadow-[0_7px_20px_rgba(39,55,70,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(8,127,140,0.10)] sm:min-h-[112px] sm:p-5"
      }`}
    >
      <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full border border-current opacity-[0.07]" />
      <div className="absolute -right-5 -top-9 h-28 w-28 rounded-full border border-current opacity-[0.07]" />

      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`text-[10px] font-bold tracking-[0.2em] ${
            isDark ? "text-[#A8EBD5]" : "text-brand-primary"
          }`}
        >
          PILLAR {pillar.number}
        </span>

        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm transition-all duration-300 ${
            isDark
              ? "border-white/25 text-[#A8EBD5]"
              : "border-brand-primary/25 text-brand-primary"
          } ${active ? "rotate-45 bg-white/10" : "group-hover:translate-x-1"}`}
        >
          ↗
        </span>
      </div>

      <div className="relative z-10 mt-3 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h3
            className={`font-heading font-bold leading-snug transition-all duration-300 ${
              active ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
            }`}
          >
            {pillar.title}
          </h3>

          <div
            className={`grid transition-all duration-500 ${
              active
                ? "mt-3 grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <p
                className={`max-w-md text-xs italic leading-6 sm:text-sm ${
                  isDark ? "text-white/75" : "text-[#376D6A]"
                }`}
              >
                {pillar.subtitle}
              </p>
            </div>
          </div>
        </div>

        <div
          className={`shrink-0 transition-all duration-500 ${
            active ? "h-[76px] w-[76px] sm:h-[88px] sm:w-[88px]" : "h-12 w-12"
          }`}
        >
          <PillarArtwork type={pillar.artwork} active={active} />
        </div>
      </div>

      {active && (
        <div
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-1 w-full ${
            isDark ? "bg-[#13B8C5]" : "bg-brand-primary"
          }`}
        />
      )}
    </button>
  );
}

export default function ExpertiseExperience() {
  const [activePillar, setActivePillar] = useState("capability");

  const selectedPillar =
    PILLARS.find((pillar) => pillar.id === activePillar) ?? PILLARS[0];

  return (
    <>
      {/* Page Introduction */}
      <section className="relative px-6 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:pb-20 lg:pt-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-brand-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
              Our Expertise
            </span>
            <span className="h-[2px] w-8 rounded-full bg-brand-accent" />
          </div>

          <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl xl:text-6xl">
            Why should you trust{" "}
            <span className="text-brand-primary">Sagacious Digital</span> with
            your requirements?
          </h1>

          <div className="mx-auto mt-7 max-w-3xl space-y-4 text-base leading-8 text-brand-muted sm:text-lg">
            <p>
              Choosing a technology partner is an important decision. You need
              more than someone who can simply implement an idea. You need
              someone who understands the problem, considers the right solutions
              and approaches the work with responsibility.
            </p>

            <p>
              At Sagacious Digital, we aim to build that confidence through
              three things: the way we understand and approach challenges, the
              experience we strive to provide when working with customers, and
              the standards we bring to the solutions we create.
            </p>

            <p>
              Our commitment is simple: understand the requirement, approach it
              thoughtfully and work towards a solution that serves its purpose.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Expertise Section */}
      <section className="relative px-4 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 flex items-center gap-3 lg:mb-10">
            <span className="h-[3px] w-10 rounded-full bg-brand-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              The Three Pillars of Our Expertise
            </span>
          </div>

          <div className="grid items-start gap-7 lg:grid-cols-[minmax(280px,0.82fr)_minmax(0,1.65fr)] lg:gap-10 xl:gap-14">
            {/* Left: Sticky Pillar Selectors */}
            <aside className="relative lg:sticky lg:top-32">
              <div className="mb-5 hidden lg:block">
                <p className="text-sm leading-7 text-brand-muted">
                  Explore the three areas that shape how we understand
                  requirements, work with customers and deliver solutions.
                </p>
              </div>

              {/* Desktop selectors */}
              <div className="hidden flex-col gap-4 lg:flex">
                {PILLARS.map((pillar) => (
                  <PillarSelector
                    key={pillar.id}
                    pillar={pillar}
                    active={activePillar === pillar.id}
                    onSelect={() => setActivePillar(pillar.id)}
                  />
                ))}
              </div>

              {/* Mobile selectors */}
              <div className="grid grid-cols-3 gap-2 lg:hidden">
                {PILLARS.map((pillar) => {
                  const active = activePillar === pillar.id;
                  const isDark = pillar.id === "experience";

                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      aria-pressed={active}
                      className={`min-h-[86px] rounded-xl border px-2 py-3 text-center transition-all duration-300 ${
                        isDark
                          ? "border-[#0B4652] bg-[#073746] text-white"
                          : "border-[#B9E2D5] bg-[#DDF5EC] text-[#073746]"
                      } ${
                        active
                          ? "scale-[1.03] shadow-[0_8px_22px_rgba(8,127,140,0.16)]"
                          : "opacity-75"
                      }`}
                    >
                      <span className="block text-[9px] font-bold tracking-widest opacity-70">
                        PILLAR {pillar.number}
                      </span>
                      <span className="mt-2 block font-heading text-xs font-bold leading-snug">
                        {pillar.shortTitle}
                      </span>
                      {active && (
                        <span className="mx-auto mt-2 block h-1 w-7 rounded-full bg-brand-accent" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Mobile active pillar description */}
              <div className="mt-3 rounded-xl border border-brand-primary/10 bg-white/75 px-4 py-3 lg:hidden">
                <p className="text-center text-xs italic leading-6 text-brand-muted">
                  {selectedPillar.subtitle}
                </p>
              </div>
            </aside>

            {/* Right: Dynamic Pillar Content */}
            <div className="min-w-0">
              <div
                key={selectedPillar.id}
                className="expertise-content-enter overflow-hidden rounded-3xl border border-brand-primary/10 bg-white/70 shadow-[0_15px_50px_rgba(39,55,70,0.07)] backdrop-blur-sm"
              >
                {/* Content Header */}
                <div className="relative overflow-hidden bg-gradient-to-r from-[#073746] via-[#075563] to-[#087F8C] px-6 py-8 text-white sm:px-9 sm:py-10 lg:px-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 -top-14 h-52 w-52 rounded-full border border-white/10"
                  />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.17em] text-[#A8EBD5]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#70E0C0]" />
                      Pillar {selectedPillar.number}
                    </span>

                    <span className="text-xs font-semibold tracking-widest text-white/60">
                      {selectedPillar.number} / 03
                    </span>
                  </div>

                  <h2 className="relative z-10 mt-5 max-w-2xl font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                    {selectedPillar.title}
                  </h2>

                  <p className="relative z-10 mt-3 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                    {selectedPillar.subtitle}
                  </p>
                </div>

                {/* Five Expertise Points */}
                <div className="px-6 py-3 sm:px-9 lg:px-10">
                  {selectedPillar.points.map((point, index) => (
                    <article
                      key={`${selectedPillar.id}-${point.title}`}
                      className="group relative grid gap-3 border-b border-brand-primary/10 py-7 last:border-b-0 sm:grid-cols-[54px_1fr] sm:gap-5 sm:py-8"
                    >
                      <div className="flex items-start">
                        <span className="font-heading text-2xl font-bold tracking-tight text-brand-accent/80 sm:text-3xl">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-heading text-lg font-bold leading-snug text-brand-dark transition-colors duration-300 group-hover:text-brand-primary sm:text-xl">
                          {point.title}
                        </h3>

                        <p className="mt-3 max-w-3xl text-sm leading-7 text-brand-muted sm:text-[15px] sm:leading-8">
                          {point.description}
                        </p>
                      </div>

                      <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-px w-0 bg-brand-accent transition-all duration-500 group-hover:w-full"
                      />
                    </article>
                  ))}
                </div>

                {/* Content Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-primary/10 bg-[#EAF7F2]/70 px-6 py-4 sm:px-9 lg:px-10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-brand-primary">
                    Sagacious Digital
                  </span>
                  <span className="text-xs font-medium text-brand-dark/50">
                    Insightful Thinking. Intelligent Innovation.
                  </span>
                </div>
              </div>

              {/* Pillar Navigation */}
              <div className="mt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const currentIndex = PILLARS.findIndex(
                      (pillar) => pillar.id === activePillar,
                    );
                    const previousIndex =
                      (currentIndex - 1 + PILLARS.length) % PILLARS.length;
                    setActivePillar(PILLARS[previousIndex].id);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-brand-primary/15 bg-white/70 px-4 py-2.5 text-xs font-semibold text-brand-primary transition-all duration-300 hover:border-brand-primary/40 hover:bg-white"
                >
                  <span aria-hidden="true">←</span>
                  Previous pillar
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const currentIndex = PILLARS.findIndex(
                      (pillar) => pillar.id === activePillar,
                    );
                    const nextIndex = (currentIndex + 1) % PILLARS.length;
                    setActivePillar(PILLARS[nextIndex].id);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark"
                >
                  Next pillar
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-[#073746] px-6 py-16 text-center text-white sm:px-8 sm:py-20 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-40 h-80 w-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -right-24 h-96 w-96 rounded-full bg-brand-accent/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#70E0C0]">
            Let&apos;s Move Forward
          </span>

          <h2 className="mt-5 font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Have a requirement in mind?
            <span className="mt-2 block text-[#70E0C0]">
              Let&apos;s explore it together.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
            Every meaningful solution starts with understanding the requirement.
            Tell us what you have in mind and let&apos;s discuss how thoughtful
            technology can help.
          </p>

          <a
            href="/contact"
            className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl"
          >
            Discuss Your Requirements
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </section>

      <style jsx>{`
        .expertise-content-enter {
          animation: expertiseFadeIn 420ms ease-out both;
        }

        @keyframes expertiseFadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .expertise-content-enter {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
