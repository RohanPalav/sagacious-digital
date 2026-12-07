import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

interface ServiceData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  services: string[];
  image: string;
  visualLabel: string;
  visualTitle: string;
  visualDescription: string;
  visualItems: string[];
}

const SERVICES: ServiceData[] = [
  {
    id: "software-solutions",
    number: "01",
    title: "Software Solutions",
    subtitle: "Building Digital Experiences",
    description:
      "We design and develop digital solutions that help businesses establish their online presence, streamline operations and bring their ideas to life. From websites to complex business applications, we focus on creating reliable and scalable software.",
    services: [
      "Website Development",
      "Web Application Development",
      "Custom Software Development",
      "CRM & ERP Solutions",
      "E-commerce Development",
      "API Development & Integration",
    ],
    image: "/assets/images/services/software-solutions.png",
    visualLabel: "DIGITAL DEVELOPMENT",
    visualTitle: "Ideas into Reality.",
    visualDescription: "Design. Develop. Deliver.",
    visualItems: ["WEB", "SOFTWARE", "API"],
  },
  {
    id: "hardware-it",
    number: "02",
    title: "Hardware & IT",
    subtitle: "Powering Your Infrastructure",
    description:
      "A reliable technology environment starts with the right infrastructure. We bring together hardware, networking and IT support services to help individuals and businesses maintain efficient and dependable technology systems.",
    services: [
      "Computer Hardware Solutions",
      "Networking & Infrastructure",
      "Installation & Configuration",
      "Maintenance & Troubleshooting",
      "IT Equipment Procurement",
    ],
    image: "/assets/images/services/hardware-it.png",
    visualLabel: "IT INFRASTRUCTURE",
    visualTitle: "Built to Connect.",
    visualDescription: "Hardware. Networks. Support.",
    visualItems: ["SYSTEMS", "NETWORKS", "SUPPORT"],
  },
  {
    id: "artificial-intelligence",
    number: "03",
    title: "Artificial Intelligence",
    subtitle: "Making Intelligence Work for You",
    description:
      "Artificial intelligence opens new possibilities for the way businesses operate. We explore intelligent technologies and automation to help simplify workflows, improve decision-making and create smarter digital experiences.",
    services: [
      "AI Integration",
      "Chatbots & Virtual Assistants",
      "Business Process Automation",
      "AI-Powered Applications",
      "Data Analytics & Intelligent Reporting",
    ],
    image: "/assets/images/services/artificial-intelligence.png",
    visualLabel: "INTELLIGENT TECHNOLOGY",
    visualTitle: "Think Smarter.",
    visualDescription: "Intelligence. Automation. Insight.",
    visualItems: ["AI", "AUTOMATION", "ANALYTICS"],
  },
  {
    id: "cloud-solutions",
    number: "04",
    title: "Cloud Solutions",
    subtitle: "Infrastructure Without Boundaries",
    description:
      "Modern businesses need technology that can adapt and grow. Our cloud services focus on infrastructure, deployment and management to support flexible, accessible and dependable digital environments.",
    services: [
      "Cloud Deployment & Hosting",
      "Cloud Migration",
      "Infrastructure Management",
      "DevOps & CI/CD",
      "Backup & Recovery",
      "Server Management",
    ],
    image: "/assets/images/services/cloud-solutions.png",
    visualLabel: "CLOUD ECOSYSTEM",
    visualTitle: "Beyond Limits.",
    visualDescription: "Deploy. Scale. Manage.",
    visualItems: ["CLOUD", "DEVOPS", "SERVERS"],
  },
  {
    id: "mobile-applications",
    number: "05",
    title: "Mobile Applications",
    subtitle: "Technology in Every Hand",
    description:
      "Mobile applications bring services and experiences closer to people. We focus on developing applications for different platforms, creating accessible digital experiences that work across devices and meet evolving user needs.",
    services: [
      "Android Application Development",
      "iOS Application Development",
      "Cross-Platform Development",
      "Flutter Development",
      "Application Maintenance",
    ],
    image: "/assets/images/services/mobile-applications.png",
    visualLabel: "MOBILE EXPERIENCES",
    visualTitle: "Ideas on the Move.",
    visualDescription: "Connect. Experience. Interact.",
    visualItems: ["ANDROID", "iOS", "FLUTTER"],
  },
  {
    id: "digital-marketing",
    number: "06",
    title: "Digital Marketing",
    subtitle: "Growing Your Digital Presence",
    description:
      "Having a digital presence is only the beginning. We bring together digital marketing strategies and creative approaches to help businesses improve their visibility, connect with their audiences and build meaningful online engagement.",
    services: [
      "AV, Animation & Photography",
      "Event BTL, Exhibitions, Communication Activities & Execution",
      "Multimedia",
      "Print & Static Design",
      "Social, Web, Digital, Influencers, Marketing Interactive Media & Emerging Technology AI",
    ],
    image: "/assets/images/services/digital-marketing.png",
    visualLabel: "DIGITAL GROWTH",
    visualTitle: "Make an Impact.",
    visualDescription: "Reach. Engage. Grow.",
    visualItems: ["CREATIVE", "MEDIA", "GROWTH"],
  },
];

interface ServiceIllustrationProps {
  service: ServiceData;
}

function ServiceIllustration({ service }: ServiceIllustrationProps) {
  return (
    <div className="group relative isolate flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl border border-brand-primary/20 shadow-[0_12px_40px_rgba(8,127,140,0.12)] transition-all duration-500 hover:shadow-[0_22px_55px_rgba(8,127,140,0.22)] sm:min-h-[380px] lg:min-h-[410px]">
      {/* Full-Container Service Image */}
      <Image
        src={service.image}
        alt={`${service.title} illustration`}
        fill
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        draggable={false}
        priority={false}
      />

      {/* Overall Image Contrast */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#032D35]/25" />

      {/* Top Gradient - Header Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#032D35]/75 via-transparent to-transparent"
      />

      {/* Bottom Gradient - Text Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#032D35]/95 via-[#032D35]/65 to-transparent"
      />

      {/* Subtle Teal Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary/15 via-transparent to-brand-accent/15"
      />

      {/* Card Content */}
      <div className="relative z-10 flex min-h-[340px] w-full flex-col justify-between p-6 sm:min-h-[380px] sm:p-8 lg:min-h-[410px]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/30 bg-white/90 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-brand-primary shadow-lg backdrop-blur-md sm:text-xs">
            {service.visualLabel}
          </span>

          <span className="font-heading text-sm font-bold tracking-widest text-white drop-shadow-lg">
            {service.number}
          </span>
        </div>

        {/* Footer Content */}
        <div className="mt-auto pt-20">
          <h3 className="font-heading text-2xl font-bold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] sm:text-3xl lg:text-4xl">
            {service.visualTitle}
          </h3>

          <p className="mt-2 text-sm font-medium leading-relaxed text-white/95 drop-shadow-[0_2px_5px_rgba(0,0,0,0.65)] sm:text-base">
            {service.visualDescription}
          </p>

          {/* Service Labels */}
          <div className="mt-5 flex flex-wrap gap-2">
            {service.visualItems.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/30 bg-white/90 px-3 py-2 text-[10px] font-bold tracking-wider text-brand-primary shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:text-xs"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(110deg,#eaf7f7_0%,#f5fbfb_42%,#edf8f7_72%,#e5f4f3_100%)] pt-20 pb-16 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-40 h-[500px] w-[500px] rounded-full bg-brand-accent/10 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-40 h-[500px] w-[500px] rounded-full bg-brand-primary/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-12">
        {/* Section Introduction */}
        <RevealOnScroll direction="up">
          <div className="mx-auto mb-16 max-w-3xl text-center lg:mb-20">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-brand-accent" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                What We Do
              </span>

              <span className="h-[3px] w-9 rounded-full bg-brand-accent" />
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-brand-dark sm:text-5xl lg:text-6xl">
              Technology for Every{" "}
              <span className="text-brand-primary">Possibility.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg">
              From developing digital solutions to building intelligent
              technology ecosystems, we bring together the expertise and
              capabilities to turn ideas into meaningful outcomes.
            </p>
          </div>
        </RevealOnScroll>

        {/* Service Categories */}
        <div className="space-y-14 lg:space-y-20">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={service.number}
                id={service.id}
                className="scroll-mt-32"
              >
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">
                  {/* Service Illustration */}
                  <RevealOnScroll
                    direction={isReversed ? "right" : "left"}
                    delay={100}
                    className={isReversed ? "lg:order-2" : "lg:order-1"}
                  >
                    <ServiceIllustration service={service} />
                  </RevealOnScroll>

                  {/* Service Description */}
                  <RevealOnScroll
                    direction="up"
                    delay={150}
                    className={isReversed ? "lg:order-1" : "lg:order-2"}
                  >
                    <div className="py-3 lg:py-6">
                      <div className="mb-5 flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-sm font-bold text-brand-primary">
                          {service.number}
                        </span>

                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
                          Our Services
                        </span>
                      </div>

                      <h3 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-base font-semibold text-brand-primary">
                        {service.subtitle}
                      </p>

                      <p className="mt-5 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg">
                        {service.description}
                      </p>

                      <div className="mt-7">
                        <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-dark">
                          What We Offer
                        </h4>

                        <div className="grid gap-3 sm:grid-cols-2">
                          {service.services.map((item) => (
                            <div
                              key={item}
                              className="group flex items-start gap-3 rounded-xl border border-brand-primary/10 bg-white/65 px-4 py-3 shadow-[0_3px_12px_rgba(39,55,70,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/40 hover:bg-white hover:shadow-[0_8px_20px_rgba(8,127,140,0.09)]"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-xs font-bold text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                                ✓
                              </span>

                              <span className="text-sm font-medium leading-6 text-brand-dark/85">
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </RevealOnScroll>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <RevealOnScroll direction="up">
          <div className="relative mt-16 overflow-hidden rounded-3xl border border-brand-primary/15 bg-[linear-gradient(110deg,rgba(227,245,246,0.88)_0%,rgba(248,252,252,0.92)_50%,rgba(217,239,241,0.88)_100%)] px-6 py-9 text-center shadow-[0_15px_45px_rgba(8,127,140,0.08)] sm:px-12 sm:py-11 lg:mt-20">
            {/* Decorative Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-brand-primary/15"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-brand-accent/20"
            />

            <div className="relative">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                Have Something in Mind?
              </span>

              <h3 className="mx-auto mt-4 max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                Lets Turn Your Ideas Into{" "}
                <span className="text-brand-primary">Reality.</span>
              </h3>

              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-brand-muted sm:text-lg">
                Have a project, a challenge or an idea worth exploring? Lets
                connect and discover what is possible together.
              </p>

              <Link
                href="/contact"
                className="group mt-7 inline-flex items-center gap-3 rounded-lg bg-brand-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
              >
                Contact Us
                <span
                  aria-hidden="true"
                  className="text-lg transition-transform duration-300 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
