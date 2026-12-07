import Link from "next/link";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hello Sagacious Digital! I would like to discuss your services.",
    )}`
  : "/contact";

const exploreLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Approach", href: "/approach" },
  { label: "Our Services", href: "/services" },
  { label: "Technology", href: "/technology" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "FAQs", href: "/#faq" },
];

const serviceLinks = [
  {
    label: "Software Solutions",
    href: "/services/software-solutions",
  },
  {
    label: "Hardware & IT",
    href: "/services/hardware-it",
  },
  {
    label: "Artificial Intelligence",
    href: "/services/artificial-intelligence",
  },
  {
    label: "Cloud Solutions",
    href: "/services/cloud-solutions",
  },
  {
    label: "Mobile Applications",
    href: "/services/mobile-applications",
  },
  {
    label: "Digital Marketing",
    href: "/services/digital-marketing",
  },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#04151d] text-white">
      {/* Footer Background Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-2] bg-[url('/assets/images/footer-network-bg.png')] bg-cover bg-[position:65%_center] bg-no-repeat opacity-65 mix-blend-screen"
      />

      {/* Background Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-1] bg-[linear-gradient(105deg,rgba(2,13,22,0.83)_0%,rgba(3,19,29,0.67)_48%,rgba(3,17,29,0.48)_100%)]"
      />

      {/* Bottom Shading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[-1] h-48 bg-gradient-to-t from-[#020d16]/55 to-transparent"
      />

      <div className="relative mx-auto max-w-[1500px] px-6 pb-8 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        {/* Main Footer Content */}
        <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.15fr_1fr] lg:gap-12 lg:pb-16">
          {/* Brand Column */}
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Sagacious Digital home"
              className="group inline-flex flex-col"
            >
              <span className="font-heading text-3xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#54d4d9] sm:text-4xl">
                Sagacious<span className="text-[#25bac5]">.</span>
                <span className="ml-2 font-medium text-white/90">Digital</span>
              </span>

              <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#55cbd1] sm:text-xs">
                Insightful Thinking. Intelligent Innovation.
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300/85 sm:text-[15px]">
              We bring ideas and technology together to create thoughtful
              digital solutions that help businesses move forward.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-[2px] w-10 rounded-full bg-[#20b9c4]" />

              <span className="text-xs font-semibold tracking-[0.16em] text-slate-300">
                THINK. CREATE. INNOVATE.
              </span>
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <h2 className="mb-6 font-heading text-sm font-bold uppercase tracking-[0.16em] text-white">
              Explore
            </h2>

            <ul className="space-y-4">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-300/85 transition-all duration-300 hover:translate-x-1 hover:text-[#55d0d5]"
                  >
                    <span className="text-[#28b9c4] transition-transform duration-300 group-hover:translate-x-1">
                      ›
                    </span>

                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h2 className="mb-6 font-heading text-sm font-bold uppercase tracking-[0.16em] text-white">
              Our Services
            </h2>

            <ul className="space-y-4">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-300/85 transition-all duration-300 hover:translate-x-1 hover:text-[#55d0d5]"
                  >
                    <span className="text-[#28b9c4] transition-transform duration-300 group-hover:translate-x-1">
                      ›
                    </span>

                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Closing Column */}
          <div className="max-w-xs">
            <h2 className="mb-6 font-heading text-sm font-bold uppercase tracking-[0.16em] text-white">
              Let&apos;s Connect
            </h2>

            <p className="text-sm leading-7 text-slate-300/85">
              Have an idea, a challenge or a project in mind? Let&apos;s explore
              how the right technology can bring it to life.
            </p>

            <Link
              href={WHATSAPP_URL}
              target={WHATSAPP_NUMBER ? "_blank" : undefined}
              rel={WHATSAPP_NUMBER ? "noopener noreferrer" : undefined}
              className="group mt-7 inline-flex items-center gap-3 rounded-full border border-[#24b9c4]/60 bg-[#0c6872]/30 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[#42d0d7] hover:bg-[#0c6872]/50 hover:shadow-[0_0_24px_rgba(37,186,197,0.2)]"
            >
              Start a Conversation
              <span className="text-lg text-[#55d0d5] transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <p className="mt-5 text-xs leading-6 text-slate-300/75">
              Insightful ideas deserve intelligent execution.
            </p>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="flex flex-col items-center justify-center gap-4 pt-7 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-slate-300/75 sm:text-sm">
            © 2026 Sagacious Digital. All rights reserved.
          </p>

          <span className="text-xs font-medium tracking-wide text-slate-400/75">
            Insightful Thinking. Intelligent Innovation.
          </span>
        </div>
      </div>
    </footer>
  );
}
