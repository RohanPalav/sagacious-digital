import Link from "next/link";

export default function ContactCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#F0F8F8] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#DCECEC] bg-white px-7 py-12 shadow-[0_15px_55px_rgba(30,90,95,0.06)] sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          {/* Decorative Neural Network */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-20 h-[420px] w-[420px] opacity-40 sm:right-0"
          >
            <svg viewBox="0 0 420 420" className="h-full w-full" fill="none">
              <path
                d="M420 35 C330 35 350 120 270 120 S200 190 130 190 S80 270 0 270"
                stroke="#159E9B"
                strokeWidth="1.2"
                strokeOpacity="0.35"
              />
              <path
                d="M420 115 C340 115 330 185 260 185 S190 260 110 260"
                stroke="#159E9B"
                strokeWidth="1.2"
                strokeOpacity="0.3"
              />
              <path
                d="M420 210 C350 210 330 280 260 280 S190 350 110 350"
                stroke="#159E9B"
                strokeWidth="1.2"
                strokeOpacity="0.25"
              />
              <path
                d="M270 120 L270 185 M130 190 L110 260 M260 280 L260 350"
                stroke="#159E9B"
                strokeWidth="1"
                strokeOpacity="0.3"
              />

              {[
                [270, 120],
                [130, 190],
                [260, 185],
                [110, 260],
                [260, 280],
                [110, 350],
              ].map(([cx, cy], index) => (
                <circle
                  key={index}
                  cx={cx}
                  cy={cy}
                  r="4"
                  fill="#159E9B"
                  fillOpacity="0.55"
                />
              ))}
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
            {/* Left Content */}
            <div>
              <div className="mb-7 inline-flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-brand-accent" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
                  Let&apos;s Connect
                </span>
              </div>

              <h2 className="max-w-3xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl xl:text-[3.5rem]">
                Every great solution starts with a{" "}
                <span className="text-brand-primary">conversation.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg">
                Have an idea, a business challenge or something you&apos;d like
                to build? Let&apos;s explore what&apos;s possible together.
              </p>
            </div>

            {/* Right CTA */}
            <div className="relative flex flex-col items-start gap-6 lg:items-start lg:pl-8">
              <div className="h-px w-full bg-gradient-to-r from-brand-primary/30 via-brand-primary/10 to-transparent lg:hidden" />

              <div>
                <p className="font-heading text-xl font-semibold text-brand-dark">
                  Ready to take the next step?
                </p>

                <p className="mt-2 text-sm leading-6 text-brand-muted">
                  Tell us what you&apos;re thinking. We&apos;ll take it from
                  there.
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-brand-primary px-7 py-4 font-semibold text-white shadow-[0_8px_22px_rgba(13,146,158,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand-primary/90 hover:shadow-[0_12px_28px_rgba(13,146,158,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
              >
                Let us Talk
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-muted">
                Think. Create. Innovate.
              </p>
            </div>
          </div>

          {/* Bottom Accent */}
          <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-brand-primary/0 via-brand-primary/40 to-brand-accent/0" />
        </div>
      </div>
    </section>
  );
}
