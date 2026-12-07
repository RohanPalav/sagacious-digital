"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const HARDWARE_SERVICES = [
  {
    number: "01",
    title: "Hardware Procurement & Setup",
    subtitle: "The Right Technology for Your Needs",
    description:
      "Choosing the right hardware is an important part of building a dependable technology environment. We help identify suitable hardware solutions based on your requirements, intended usage and operational needs.",
    points: [
      "Desktop and laptop systems",
      "Computer peripherals and accessories",
      "Printers and office equipment",
      "Hardware selection and recommendations",
      "Initial hardware setup and preparation",
    ],
    visual: "hardware",
  },
  {
    number: "02",
    title: "Networking Solutions",
    subtitle: "Keeping Your Systems Connected",
    description:
      "A reliable network helps people, devices and systems communicate effectively. We help establish and configure network environments that support connectivity across offices and working spaces.",
    points: [
      "Wired and wireless network setup",
      "Router and switch configuration",
      "LAN and Wi-Fi connectivity",
      "Network device installation",
      "Network troubleshooting",
    ],
    visual: "network",
  },
  {
    number: "03",
    title: "IT Infrastructure",
    subtitle: "Building a Reliable Technology Foundation",
    description:
      "Your IT infrastructure brings together the hardware, network equipment and supporting systems that keep your organisation connected. We help establish and organise the technology foundation your operations depend on.",
    points: [
      "Office IT infrastructure planning",
      "Workstation and device environments",
      "Network infrastructure setup",
      "Server and storage environment support",
      "Infrastructure organisation and optimisation",
    ],
    visual: "infrastructure",
  },
  {
    number: "04",
    title: "Installation & Configuration",
    subtitle: "Getting Your Technology Ready",
    description:
      "New equipment and systems need to be installed and configured correctly before they can become part of everyday operations. We help prepare devices and IT environments so they are ready for their intended use.",
    points: [
      "Hardware installation",
      "Operating system setup",
      "Device and peripheral configuration",
      "Network connectivity configuration",
      "Initial system setup and testing",
    ],
    visual: "installation",
  },
  {
    number: "05",
    title: "Maintenance & Troubleshooting",
    subtitle: "Keeping Things Running Smoothly",
    description:
      "Technology needs regular attention to remain dependable. We help identify technical issues, investigate hardware and connectivity problems, and support the maintenance of your IT environment.",
    points: [
      "Hardware diagnostics",
      "System health checks",
      "Performance and connectivity issues",
      "Device maintenance and troubleshooting",
      "Technical issue resolution",
    ],
    visual: "maintenance",
  },
  {
    number: "06",
    title: "Technical Support",
    subtitle: "Help When Technology Gets Complicated",
    description:
      "Technical difficulties can interrupt everyday work. We provide assistance with common hardware, software and connectivity concerns to help users get their systems working as intended.",
    points: [
      "Hardware and device assistance",
      "Software and system support",
      "Network connectivity assistance",
      "Basic system troubleshooting",
      "User guidance and technical assistance",
    ],
    visual: "support",
  },
];

const IT_CAPABILITIES = [
  {
    number: "01",
    title: "Hardware Solutions",
    description:
      "Selecting and setting up computers, peripherals and equipment suited to your requirements.",
  },
  {
    number: "02",
    title: "Network Setup",
    description:
      "Establishing wired and wireless connectivity between devices and working environments.",
  },
  {
    number: "03",
    title: "Infrastructure Planning",
    description:
      "Organising the hardware and supporting systems that form your IT environment.",
  },
  {
    number: "04",
    title: "System Configuration",
    description:
      "Preparing devices, operating systems and connected equipment for everyday use.",
  },
  {
    number: "05",
    title: "Maintenance & Diagnostics",
    description:
      "Identifying technical issues and helping maintain the reliability of your equipment.",
  },
  {
    number: "06",
    title: "Technical Assistance",
    description:
      "Helping users resolve common hardware, software and connectivity-related difficulties.",
  },
];

const IT_PROCESS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding your organisation, existing technology environment, requirements and technical challenges.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify suitable hardware and infrastructure requirements and outline a practical approach for implementation.",
  },
  {
    number: "03",
    title: "Implement",
    description:
      "We help set up, install and configure the required equipment, systems and network components.",
  },
  {
    number: "04",
    title: "Support",
    description:
      "We help address technical issues, maintain your IT environment and support your evolving requirements.",
  },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-[3px] w-8 rounded-full bg-brand-accent" />

      <span className="text-xs font-bold uppercase tracking-[0.19em] text-brand-primary sm:text-sm">
        {children}
      </span>
    </div>
  );
}

function HardwareVisual({ type, number }: { type: string; number: string }) {
  return (
    <div className="relative flex min-h-[310px] items-center justify-center overflow-hidden rounded-[26px] border border-brand-primary/10 bg-gradient-to-br from-[#E0F2F3] via-[#D5EAEC] to-[#C8E5E8] p-6 sm:min-h-[360px]">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-accent/20 blur-[70px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand-primary/15 blur-[70px]"
      />

      <span className="absolute left-7 top-6 font-heading text-sm font-bold tracking-[0.2em] text-brand-primary/55">
        {number}
      </span>

      {/* Hardware Procurement & Setup */}
      {type === "hardware" && (
        <div className="relative flex w-full max-w-[380px] items-end justify-center gap-5">
          {/* Monitor */}
          <div className="relative w-[65%]">
            <div className="rounded-xl border-[7px] border-[#254D59] bg-white p-2 shadow-[0_20px_45px_rgba(7,85,98,0.18)]">
              <div className="flex h-36 items-center justify-center rounded-md bg-gradient-to-br from-[#DDF3F3] to-[#A9DDE0] sm:h-40">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white/80 shadow-sm">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5]" />
                </div>
              </div>
            </div>

            <div className="mx-auto h-5 w-8 bg-[#254D59]" />
            <div className="mx-auto h-2 w-20 rounded-full bg-[#254D59]" />
          </div>

          {/* Desktop tower */}
          <div className="relative h-40 w-[25%] rounded-xl border border-[#4C7D87] bg-gradient-to-br from-[#477B85] to-[#1E5360] p-3 shadow-xl">
            <div className="mx-auto mt-2 h-20 w-1 rounded-full bg-[#8CE9E8]/60" />
            <div className="absolute bottom-5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#70E0E1] shadow-[0_0_12px_#70E0E1]" />
            <div className="absolute bottom-[-8px] left-2 h-2 w-12 rounded-full bg-[#254D59]" />
          </div>
        </div>
      )}

      {/* Networking Solutions */}
      {type === "network" && (
        <div className="relative flex w-full max-w-[360px] flex-col items-center gap-8">
          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-brand-primary shadow-md"
              >
                <span className="text-xl">⌁</span>
              </div>
            ))}
          </div>

          <div className="relative flex w-full items-center justify-center">
            <div className="absolute left-[17%] top-[-32px] h-8 w-px bg-brand-primary/40" />
            <div className="absolute left-1/2 top-[-32px] h-8 w-px bg-brand-primary/40" />
            <div className="absolute right-[17%] top-[-32px] h-8 w-px bg-brand-primary/40" />

            <div className="absolute top-[-32px] h-px w-[66%] bg-brand-primary/40" />

            <div className="relative z-10 flex h-28 w-36 flex-col items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-[#087F8C] to-[#13B8C5] shadow-[0_20px_40px_rgba(8,127,140,0.25)]">
              <span className="text-3xl text-white">⌁</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/80">
                Network
              </span>
              <div className="mt-3 flex gap-2">
                {[0, 1, 2, 3].map((item) => (
                  <span
                    key={item}
                    className="h-1.5 w-1.5 rounded-full bg-[#8CE9E8]"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-sm font-bold text-brand-primary shadow-md"
              >
                {item + 1}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* IT Infrastructure */}
      {type === "infrastructure" && (
        <div className="relative flex w-full max-w-[360px] items-end justify-center gap-4">
          {[0, 1, 2].map((server, index) => (
            <div
              key={server}
              className={`relative flex w-[28%] flex-col gap-3 rounded-xl border border-[#78AEB5] bg-gradient-to-b from-[#4D8790] to-[#1B5965] p-3 shadow-[0_20px_35px_rgba(7,85,98,0.18)] ${
                index === 1 ? "h-56" : "h-44"
              }`}
            >
              <div className="mb-1 h-2 w-10 rounded-full bg-white/30" />

              {[0, 1, 2].map((unit) => (
                <div
                  key={unit}
                  className="flex h-8 items-center justify-between rounded-md border border-white/10 bg-[#073D49]/60 px-2"
                >
                  <span className="h-1.5 w-6 rounded-full bg-white/30" />
                  <span className="h-2 w-2 rounded-full bg-[#70E0E1] shadow-[0_0_8px_#70E0E1]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Installation & Configuration */}
      {type === "installation" && (
        <div className="relative flex w-full max-w-[360px] items-center justify-center">
          <div className="absolute h-56 w-56 rounded-full border border-brand-primary/15" />
          <div className="absolute h-40 w-40 rounded-full border border-brand-primary/20" />

          <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-4xl text-white shadow-[0_20px_40px_rgba(8,127,140,0.25)]">
            ⚙
          </div>

          <div className="absolute left-5 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ✓
          </div>

          <div className="absolute right-5 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ⌁
          </div>

          <div className="absolute bottom-5 left-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ↔
          </div>

          <div className="absolute bottom-5 right-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            +
          </div>
        </div>
      )}

      {/* Maintenance & Troubleshooting */}
      {type === "maintenance" && (
        <div className="relative flex w-full max-w-[360px] items-center justify-center">
          <div className="absolute h-56 w-56 rounded-full border border-dashed border-brand-primary/25" />

          <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-5xl text-white shadow-[0_20px_40px_rgba(8,127,140,0.25)]">
            ⚙
          </div>

          <div className="absolute left-8 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ✓
          </div>

          <div className="absolute right-8 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            +
          </div>

          <div className="absolute bottom-8 left-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ↻
          </div>

          <div className="absolute bottom-8 right-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            ✓
          </div>
        </div>
      )}

      {/* Technical Support */}
      {type === "support" && (
        <div className="relative flex w-full max-w-[360px] items-center justify-center">
          <div className="absolute h-56 w-56 rounded-full border border-brand-primary/15" />

          <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#087F8C] to-[#13B8C5] text-5xl text-white shadow-[0_20px_40px_rgba(8,127,140,0.25)]">
            ?
          </div>

          <div className="absolute left-5 top-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            <span>⌘</span>
          </div>

          <div className="absolute right-5 top-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            <span>✓</span>
          </div>

          <div className="absolute bottom-7 left-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            <span>↗</span>
          </div>

          <div className="absolute bottom-7 right-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-white text-xl text-brand-primary shadow-lg">
            <span>+</span>
          </div>
        </div>
      )}

      <span className="absolute bottom-6 right-7 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/45">
        Hardware & IT
      </span>
    </div>
  );
}

function OfferingSection({
  service,
  index,
}: {
  service: (typeof HARDWARE_SERVICES)[number];
  index: number;
}) {
  const isReversed = index % 2 !== 0;

  return (
    <article
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
        isReversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="relative">
        <HardwareVisual type={service.visual} number={service.number} />
      </div>

      <div className="py-2">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-heading text-sm font-bold tracking-[0.16em] text-brand-accent">
            {service.number}
          </span>

          <span className="h-px w-10 bg-brand-accent/50" />

          <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
            {service.subtitle}
          </span>
        </div>

        <h3 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl">
          {service.title}
        </h3>

        <p className="mt-5 text-base leading-8 text-brand-muted">
          {service.description}
        </p>

        <div className="mt-7">
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
            What we can help you with
          </h4>

          <ul className="grid gap-3 sm:grid-cols-2">
            {service.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm leading-6 text-brand-dark/85"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-xs font-bold text-brand-primary">
                  ✓
                </span>

                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function HardwareITExperience() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-[#073D49] px-6 py-24 sm:px-8 lg:min-h-[650px] lg:px-12">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/assets/images/services/hardware-it.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#052F3B]/95 via-[#064D59]/85 to-[#087F8C]/55" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#052F3B]/45 via-transparent to-transparent" />

        <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-brand-accent/20 blur-[120px]" />

        <div className="mx-auto w-full max-w-[1400px]">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-[#70E0E1]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8CE9E8] sm:text-sm">
                Hardware & IT
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
              Technology That Keeps You Connected.
              <span className="mt-2 block bg-gradient-to-r from-[#70E0E1] to-[#B8F2F0] bg-clip-text text-transparent">
                Infrastructure That Keeps You Moving.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              From essential hardware and network connectivity to IT
              infrastructure, installation and technical support, we help create
              dependable technology environments that keep your operations
              moving.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl"
              >
                Discuss Your IT Requirements
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="#our-solutions"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/70 hover:bg-white/20"
              >
                Explore Solutions
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 lg:flex">
          <span className="h-px w-10 bg-white/40" />
          Reliable Technology
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionEyebrow>Technology That Works for You</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              A reliable technology foundation makes all the{" "}
              <span className="text-brand-primary">difference.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
            <p>
              Behind every connected workplace is a combination of hardware,
              network equipment and supporting IT systems. When these components
              work together effectively, everyday operations become easier to
              manage.
            </p>

            <p>
              At Sagacious Digital, we focus on understanding your technology
              requirements and helping you establish a suitable IT environment.
              Whether you are setting up a new workspace, upgrading existing
              equipment or addressing technical difficulties, we aim to make
              technology more dependable and accessible.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section
        id="our-solutions"
        className="relative isolate scroll-mt-28 overflow-hidden bg-[#EEF4F6] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        {/* Subtle teal ambient accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-[-100px] -z-10 h-[450px] w-[450px] rounded-full bg-[#13B8C5]/[0.09] blur-[120px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-[-120px] -z-10 h-[400px] w-[400px] rounded-full bg-[#087F8C]/[0.07] blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1300px]">
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <SectionEyebrow>What We Do</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              Complete IT support for{" "}
              <span className="text-brand-primary">
                your technology environment.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              Explore our hardware and IT services, covering the essential
              equipment, connectivity and technical support that help keep
              organisations running.
            </p>
          </div>

          <div className="space-y-24 lg:space-y-32">
            {HARDWARE_SERVICES.map((service, index) => (
              <OfferingSection
                key={service.number}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* IT CAPABILITIES */}
      <section className="relative isolate overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-accent/10 blur-[120px]" />

        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-3xl">
            <SectionEyebrow>Our Capabilities</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              The essentials behind a{" "}
              <span className="text-brand-primary">
                dependable IT environment.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              From choosing the right equipment to keeping connected systems
              running, our capabilities cover the key elements of a practical IT
              environment.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {IT_CAPABILITIES.map((capability) => (
              <div
                key={capability.number}
                className="group relative isolate flex min-h-[250px] flex-col overflow-hidden rounded-2xl border border-brand-primary/10 bg-white p-7 shadow-[0_8px_30px_rgba(8,77,88,0.04)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-brand-accent/40 hover:bg-[#FBFFFF] hover:shadow-[0_22px_50px_rgba(8,127,140,0.13)]"
              >
                {/* Top accent line */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-0 rounded-r-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-700 ease-out group-hover:w-full"
                />

                {/* Background glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 -z-10 h-56 w-56 rounded-full bg-[#13B8C5]/[0.08] opacity-0 blur-[65px] transition-opacity duration-700 group-hover:opacity-100"
                />

                {/* Background decoration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-12 -z-10 h-40 w-40 rounded-full border border-brand-primary/[0.06] transition-all duration-700 group-hover:scale-125 group-hover:border-brand-accent/20"
                />

                {/* Card header */}
                <div className="relative z-10 mb-8 flex items-center justify-between">
                  <span className="font-heading text-sm font-bold tracking-[0.18em] text-brand-primary/55 transition-all duration-500 group-hover:translate-x-1 group-hover:text-brand-primary">
                    {capability.number}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7F3F4] text-brand-primary transition-all duration-500 group-hover:rotate-45 group-hover:bg-brand-primary group-hover:text-white group-hover:shadow-[0_5px_18px_rgba(8,127,140,0.25)]">
                    <span aria-hidden="true" className="text-base">
                      ↗
                    </span>
                  </span>
                </div>

                {/* Card content */}
                <div className="relative z-10 mt-auto">
                  <h3 className="font-heading text-xl font-bold text-brand-dark transition-colors duration-300 group-hover:text-brand-primary">
                    {capability.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-brand-muted transition-colors duration-300 group-hover:text-brand-dark/75">
                    {capability.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div
                  aria-hidden="true"
                  className="relative z-10 mt-6 h-[2px] w-8 rounded-full bg-brand-accent/40 transition-all duration-500 group-hover:w-16 group-hover:bg-brand-accent"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IT SERVICE PROCESS */}
      <section className="relative overflow-hidden bg-[#073D49] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-brand-accent/15 blur-[120px]" />

        <div className="relative mx-auto max-w-[1300px]">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <SectionEyebrow>How We Approach IT Solutions</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              From understanding your needs to{" "}
              <span className="text-[#70E0E1]">keeping you connected.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-white/65">
              A practical approach helps ensure that your hardware and IT
              environment is planned, implemented and supported around your
              requirements.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {IT_PROCESS.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#70E0E1]/40 bg-[#70E0E1]/10 font-heading text-sm font-bold text-[#8CE9E8]">
                    {step.number}
                  </span>

                  {index !== IT_PROCESS.length - 1 && (
                    <div className="hidden h-px flex-1 bg-gradient-to-r from-[#70E0E1]/50 to-white/10 lg:block" />
                  )}
                </div>

                <h3 className="font-heading text-xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/65">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1100px]">
          <div className="relative isolate overflow-hidden rounded-[28px] bg-white px-6 py-14 text-center shadow-[0_20px_65px_rgba(8,127,140,0.10)] sm:px-12 sm:py-16 lg:px-20">
            <div className="pointer-events-none absolute -right-28 -top-36 -z-10 h-80 w-80 rounded-full bg-brand-accent/15 blur-[90px]" />

            <div className="pointer-events-none absolute -bottom-40 -left-28 -z-10 h-80 w-80 rounded-full bg-brand-primary/10 blur-[90px]" />

            <div className="mx-auto flex max-w-3xl flex-col items-center">
              <SectionEyebrow>Need Help With Your IT Setup?</SectionEyebrow>

              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                Let&apos;s build a technology environment that{" "}
                <span className="text-brand-primary">works for you.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-brand-muted">
                Whether you are planning a new setup, upgrading your existing
                infrastructure or looking for technical assistance, let&apos;s
                discuss how we can help.
              </p>

              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-brand-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
              >
                Discuss Your IT Requirements
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <div className="mt-10 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary/55">
                <span className="h-px w-8 bg-brand-accent/50" />
                Sagacious Digital
                <span className="h-px w-8 bg-brand-accent/50" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
