import RevealOnScroll from "@/components/ui/RevealOnScroll";

const CORE_PRINCIPLES = [
  {
    number: "01",
    title: "Insightful Thinking",
    description:
      "We begin by understanding challenges, exploring possibilities and identifying the right direction before building solutions.",
    keyword: "UNDERSTAND",
  },
  {
    number: "02",
    title: "Intelligent Innovation",
    description:
      "We embrace modern technologies and innovative approaches to create solutions that address real-world needs.",
    keyword: "INNOVATE",
  },
  {
    number: "03",
    title: "Technology with Purpose",
    description:
      "We believe technology should make a meaningful difference by simplifying processes and creating new opportunities.",
    keyword: "TRANSFORM",
  },
];

export default function CorePrinciplesSection() {
  return (
    <section
      id="principles"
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
        {/* Core Principles */}
        <div>
          {/* Principles Heading */}
          <RevealOnScroll direction="up">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[3px] w-9 rounded-full bg-brand-accent" />

                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                    What Guides Us
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                  The Principles Behind Our Thinking.
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-brand-muted">
                The ideas and values that shape how we approach technology and
                the solutions we create.
              </p>
            </div>
          </RevealOnScroll>

          {/* Principle Cards */}
          <div className="grid gap-6 md:grid-cols-3">
            {CORE_PRINCIPLES.map((principle, index) => (
              <RevealOnScroll
                key={principle.number}
                direction="up"
                delay={index * 180}
                className="h-full"
              >
                <article className="group relative h-full overflow-hidden rounded-2xl border border-brand-primary/15 bg-white/75 p-7 shadow-[0_8px_30px_rgba(39,55,70,0.05)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:border-brand-accent/40 hover:bg-white hover:shadow-[0_22px_45px_rgba(8,127,140,0.13)] motion-reduce:transition-none sm:p-8">
                  {/* Animated Top Accent */}
                  <div className="absolute left-0 top-0 h-1 w-0 rounded-r-full bg-brand-accent transition-all duration-500 group-hover:w-full" />

                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tracking-[0.15em] text-brand-accent">
                      {principle.number}
                    </span>

                    <span className="text-xs font-bold tracking-[0.16em] text-brand-primary/50 transition-colors duration-300 group-hover:text-brand-accent">
                      {principle.keyword}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="mt-9 font-heading text-xl font-bold leading-snug text-brand-dark transition-colors duration-300 group-hover:text-brand-primary sm:text-2xl">
                    {principle.title}
                  </h3>

                  {/* Card Description */}
                  <p className="mt-4 text-sm leading-7 text-brand-muted sm:text-base">
                    {principle.description}
                  </p>

                  {/* Card Footer */}
                  <div className="mt-9 flex items-center justify-between border-t border-brand-dark/10 pt-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark/50 transition-colors duration-300 group-hover:text-brand-primary">
                      Our Philosophy
                    </span>

                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-primary/20 text-lg text-brand-primary transition-all duration-300 group-hover:translate-x-1 group-hover:border-brand-accent group-hover:bg-brand-primary group-hover:text-white"
                    >
                      ↗
                    </span>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
