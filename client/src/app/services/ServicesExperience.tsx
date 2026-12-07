"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

type Service = {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  accent: string;
  highlights: string[];
};

const SERVICES: Service[] = [
  {
    number: "01",
    id: "software-solutions",
    title: "Software Solutions",
    subtitle: "Building Digital Experiences",
    description:
      "Thoughtfully designed websites, applications and custom software that help turn ideas into useful, reliable digital experiences.",
    image: "/assets/images/services/software-solutions.png",
    accent: "from-[#087F8C] to-[#13B8C5]",
    highlights: [
      "Website & Web Application Development",
      "Custom Software Solutions",
      "CRM, ERP & E-commerce",
      "API Development & Integration",
    ],
  },
  {
    number: "02",
    id: "hardware-it",
    title: "Hardware & IT",
    subtitle: "Powering Your Infrastructure",
    description:
      "Practical hardware, networking and IT support to help create and maintain a dependable technology environment.",
    image: "/assets/images/services/hardware-it.png",
    accent: "from-[#086B78] to-[#20AEB8]",
    highlights: [
      "Computer Hardware Solutions",
      "Networking & Infrastructure",
      "Installation & Configuration",
      "Maintenance & Troubleshooting",
    ],
  },
  {
    number: "03",
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    subtitle: "Making Intelligence Work for You",
    description:
      "Intelligent integrations and automation that can simplify workflows, support better decisions and create smarter experiences.",
    image: "/assets/images/services/artificial-intelligence.png",
    accent: "from-[#087F8C] to-[#38C3C8]",
    highlights: [
      "AI Integration",
      "Chatbots & Virtual Assistants",
      "Business Process Automation",
      "AI-Powered Applications & Analytics",
    ],
  },
  {
    number: "04",
    id: "cloud-solutions",
    title: "Cloud Solutions",
    subtitle: "Infrastructure Without Boundaries",
    description:
      "Flexible cloud environments and deployment solutions designed to support accessibility, continuity and future growth.",
    image: "/assets/images/services/cloud-solutions.png",
    accent: "from-[#075D70] to-[#18A7B5]",
    highlights: [
      "Cloud Infrastructure",
      "Cloud Deployment & Migration",
      "Hosting & Configuration",
      "Cloud Management & Support",
    ],
  },
  {
    number: "05",
    id: "mobile-applications",
    title: "Mobile Applications",
    subtitle: "Ideas Made Mobile",
    description:
      "Mobile experiences that bring services closer to people through intuitive interfaces and purposeful functionality.",
    image: "/assets/images/services/mobile-applications.png",
    accent: "from-[#087F8C] to-[#29B6C2]",
    highlights: [
      "Android Application Development",
      "iOS Application Development",
      "Cross-Platform Applications",
      "Mobile UI & Experience Design",
    ],
  },
  {
    number: "06",
    id: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "Creating Meaningful Connections",
    description:
      "Digital strategies that help businesses strengthen their online presence, reach relevant audiences and build visibility.",
    image: "/assets/images/services/digital-marketing.png",
    accent: "from-[#086B78] to-[#13B8C5]",
    highlights: [
      "Search Engine Optimisation",
      "Social Media Marketing",
      "Content & Campaign Strategy",
      "Digital Presence & Analytics",
    ],
  },
];

function ServiceCard({
  service,
  isActive,
  onActivate,
  onDeactivate,
}: {
  service: Service;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const touchHasRevealed = useRef(false);
  const lastPointerWasTouch = useRef(false);

  return (
    <Link
      href={`/services/${service.id}`}
      onPointerDown={(event) => {
        lastPointerWasTouch.current = event.pointerType === "touch";
      }}
      onMouseEnter={() => {
        if (!lastPointerWasTouch.current) {
          onActivate();
        }
      }}
      onMouseLeave={() => {
        if (!lastPointerWasTouch.current) {
          onDeactivate();
        }
      }}
      onFocus={onActivate}
      onBlur={onDeactivate}
      onClick={(event) => {
        if (lastPointerWasTouch.current && !touchHasRevealed.current) {
          event.preventDefault();
          touchHasRevealed.current = true;
          onActivate();
          return;
        }

        if (!lastPointerWasTouch.current && !isActive) {
          event.preventDefault();
          onActivate();
        }
      }}
      aria-label={`Explore ${service.title}`}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[26px] border bg-white p-7 outline-none sm:p-8
        ${
          isActive
            ? "z-20 h-[500px] -translate-y-[45px] scale-[1.015] border-brand-accent/60 shadow-[0_24px_55px_rgba(8,127,140,0.20)]"
            : "z-0 h-[410px] translate-y-0 scale-100 border-brand-primary/10 shadow-[0_12px_35px_rgba(8,77,88,0.07)]"
        }
        transition-[height,transform,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none
        focus-visible:ring-4 focus-visible:ring-brand-accent/30`}
    >
      {/* Gradient foundation */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 bg-gradient-to-br ${service.accent} transition-opacity duration-700 ${
          isActive ? "opacity-20" : "opacity-[0.10]"
        }`}
      />

      {/* Optimised service artwork */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
          draggable={false}
          className={`object-cover object-center transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isActive ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
          }`}
        />
      </div>

      {/* Image overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#052F3B]/65 via-[#064D59]/45 to-[#087F8C]/35 transition-opacity duration-800 ease-in-out motion-reduce:transition-none ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-20 -top-24 z-0 h-64 w-64 rounded-full bg-[#70E0E1]/25 blur-[75px] transition-opacity duration-1000 ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Card number and arrow */}
      <div className="relative z-10 flex shrink-0 items-start justify-between gap-4">
        <span
          className={`font-heading text-sm font-bold tracking-[0.18em] transition-colors duration-500 ${
            isActive ? "text-[#8CE9E8]" : "text-brand-primary/65"
          }`}
        >
          {service.number}
        </span>

        <span
          aria-hidden="true"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-500 ${
            isActive
              ? "rotate-45 border-white/40 bg-white/15 text-white"
              : "border-brand-primary/20 bg-white/70 text-brand-primary"
          }`}
        >
          ↗
        </span>
      </div>

      {/* Card content */}
      <div className="relative z-10 mt-auto">
        <p
          className={`mb-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-500 sm:text-xs ${
            isActive ? "text-[#8CE9E8]" : "text-brand-primary"
          }`}
        >
          {service.subtitle}
        </p>

        <h2
          className={`max-w-[19rem] font-heading text-2xl font-bold leading-tight tracking-tight transition-colors duration-500 sm:text-[28px] ${
            isActive ? "text-white" : "text-brand-dark"
          }`}
        >
          {service.title}
        </h2>

        <p
          className={`mt-4 line-clamp-3 text-sm leading-7 transition-colors duration-500 ${
            isActive ? "text-white/80" : "text-brand-muted"
          }`}
        >
          {service.description}
        </p>

        {/* Highlights */}
        <div
          className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-in-out ${
            isActive
              ? "mt-4 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <ul className="overflow-hidden border-t border-white/20 pt-3">
            {service.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 py-1 text-xs leading-5 text-white/85 sm:text-[13px]"
              >
                <span aria-hidden="true" className="mt-0.5 text-[#8CE9E8]">
                  +
                </span>

                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Explore link */}
      <span
        className={`relative z-10 mt-5 inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-500 ${
          isActive ? "text-[#8CE9E8]" : "text-brand-primary"
        }`}
      >
        Explore service
        <span
          aria-hidden="true"
          className={`text-base transition-transform duration-500 ${
            isActive ? "translate-x-1" : ""
          }`}
        >
          →
        </span>
      </span>
    </Link>
  );
}

export default function ServicesExperience() {
  const [activeService, setActiveService] = useState<string | null>(null);

  return (
    <>
      {/* Opening message */}
      <section className="relative isolate overflow-hidden px-6 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24 lg:px-12 lg:pb-24 lg:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-36 -z-10 h-[480px] w-[480px] rounded-full bg-brand-accent/15 blur-[120px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-40 -z-10 h-[420px] w-[420px] rounded-full bg-brand-primary/10 blur-[110px]"
        />

        <div className="mx-auto max-w-[1400px]">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-brand-accent" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
                What We Bring to the Table
              </span>

              <span className="h-[3px] w-9 rounded-full bg-brand-accent" />
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-brand-dark sm:text-5xl lg:text-6xl xl:text-[68px]">
              What if technology could make your{" "}
              <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
                next big idea possible?
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
              From building digital experiences and strengthening IT
              infrastructure to exploring intelligent technologies, we bring
              together a range of solutions designed around your needs. Whether
              you&apos;re looking to establish your digital presence, streamline
              operations or explore new possibilities, discover how Sagacious
              Digital can help you move forward.
            </p>
          </div>
        </div>
      </section>

      {/* Service cards */}
      <section
        aria-label="Explore our services"
        className="relative px-6 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="grid items-start gap-x-5 gap-y-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-8 xl:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                isActive={activeService === service.id}
                onActivate={() => setActiveService(service.id)}
                onDeactivate={() =>
                  setActiveService((current) =>
                    current === service.id ? null : current,
                  )
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative overflow-hidden px-6 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-[1080px]">
          <div className="relative isolate overflow-hidden rounded-[28px] bg-[#073D49] px-6 py-12 text-center shadow-[0_25px_70px_rgba(8,127,140,0.17)] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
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
                Let&apos;s Build What&apos;s Next
                <span className="h-[2px] w-7 rounded-full bg-[#70E0E1]" />
              </span>

              <h2 className="mt-6 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                Have an idea in mind? Let&apos;s make it happen.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                Tell us what you&apos;re looking to achieve. We&apos;ll work
                with you to understand the requirement, explore the
                possibilities and identify a practical way forward.
              </p>

              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Discuss Your Requirements
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>

              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                Sagacious Digital · Insightful Thinking. Intelligent Innovation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
