import Image from "next/image";
import Link from "next/link";

const SERVICE_AREAS = [
  "Software",
  "Hardware",
  "AI",
  "Cloud",
  "Mobile",
  "Digital Marketing",
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[calc(100svh-6rem)] overflow-hidden bg-[linear-gradient(110deg,#f6fbfc_0%,#edf7f8_55%,#e3f3f5_100%)]"
    >
      {/* Background Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-brand-accent/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-brand-primary/10 blur-[120px]"
      />

      {/* Subtle Background Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(19,184,197,0.10),transparent_55%)]"
      />

      {/* Hero Content */}
      <div className="relative mx-auto flex min-h-[calc(100svh-6rem)] max-w-[1600px] flex-col justify-between px-6 pb-7 pt-10 sm:px-8 lg:px-12 lg:pt-14">
        <div className="grid flex-1 items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4">
          {/* Left Content */}
          <div className="relative z-10 flex flex-col items-start">
            {/* Eyebrow */}
            <div className="mb-7 flex items-center gap-4">
              <span className="h-[3px] w-12 rounded-full bg-brand-accent" />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
                Thoughtful Technology
              </p>
            </div>

            {/* Main Heading */}
            <h1 className="max-w-[650px] font-heading text-[clamp(3.2rem,5.5vw,5.6rem)] font-bold leading-[1.02] tracking-[-0.045em] text-brand-dark">
              <span className="block">Ideas Into</span>

              <span className="block text-brand-primary">Intelligent</span>

              <span className="block">
                Innovation<span className="text-brand-accent">.</span>
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-[540px] text-base leading-8 text-brand-muted sm:text-lg">
              Technology solutions designed around people, possibilities and
              progress.
            </p>

            {/* Call To Action */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#services"
                className="group inline-flex min-h-[56px] items-center gap-3 rounded-xl bg-brand-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl hover:shadow-brand-primary/25"
              >
                Explore Our Solutions
                <span
                  aria-hidden="true"
                  className="text-lg transition-transform duration-300 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[56px] items-center justify-center rounded-xl border-2 border-brand-primary bg-white/40 px-7 py-4 text-sm font-semibold text-brand-primary transition-all duration-300 hover:-translate-y-1 hover:bg-brand-primary hover:text-white hover:shadow-lg"
              >
                Lets Connect
              </Link>
            </div>
          </div>

          {/* Right Neural Artwork */}
          <div className="relative mx-auto flex w-full max-w-[850px] items-center justify-center lg:-mr-8">
            {/* Soft Teal Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/20 blur-[100px]"
            />

            {/* Vertical Fade - Removes Visible Image Boundaries */}
            <div
              className="relative w-full"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.15) 4%, black 14%, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.15) 4%, black 14%, black 100%)",
              }}
            >
              {/* Radial Fade */}
              <div
                className="relative w-full"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 68% 65% at center, black 48%, rgba(0,0,0,0.85) 72%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 68% 65% at center, black 48%, rgba(0,0,0,0.85) 72%, transparent 100%)",
                }}
              >
                <Image
                  src="/assets/illustrations/neural-orb.png"
                  alt="Abstract interconnected neural network with flowing digital particles"
                  width={1035}
                  height={670}
                  priority
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Service Strip */}
        <div className="relative mt-8 border-y border-brand-primary/15 py-5 lg:mt-4">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-7 lg:gap-x-8">
            {SERVICE_AREAS.map((service, index) => (
              <div
                key={service}
                className="flex items-center gap-5 sm:gap-7 lg:gap-8"
              >
                <Link
                  href="/#services"
                  className="text-[11px] font-bold uppercase tracking-[0.13em] text-brand-primary transition-all duration-300 hover:text-brand-accent sm:text-sm sm:tracking-[0.15em]"
                >
                  {service}
                </Link>

                {index !== SERVICE_AREAS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-brand-accent"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
