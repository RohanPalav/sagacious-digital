"use client";

import Image from "next/image";
import Link from "next/link";
import * as SimpleIcons from "simple-icons";
import type { ReactNode } from "react";

interface BrandIcon {
  title: string;
  hex: string;
  path: string;
}

interface Technology {
  name: string;
  icon: string;
  abbreviation: string;
}

interface TechnologyCategory {
  id: string;
  name: string;
  description: string;
  technologies: Technology[];
  subtitle: string;
  introduction: string;
  points: string[];
}

const ICON_LIBRARY = SimpleIcons as unknown as Record<string, BrandIcon>;

const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: "frontend-development",
    name: "Frontend Development",
    subtitle: "Creating the experiences people interact with",
    description:
      "Building responsive, intuitive and engaging digital experiences.",
    introduction:
      "The frontend is where people interact with a digital product. It shapes how information is presented, how users navigate an application and how smoothly they complete their tasks. We bring together modern web technologies to create interfaces that are accessible, responsive and easy to use.",
    points: [
      "Responsive and mobile-friendly interfaces",
      "Interactive and component-based experiences",
      "Consistent layouts and reusable UI elements",
    ],
    technologies: [
      { name: "HTML5", icon: "siHtml5", abbreviation: "HTML" },
      { name: "CSS3", icon: "siCss3", abbreviation: "CSS" },
      { name: "JavaScript", icon: "siJavascript", abbreviation: "JS" },
      { name: "TypeScript", icon: "siTypescript", abbreviation: "TS" },
      { name: "React.js", icon: "siReact", abbreviation: "R" },
      { name: "Next.js", icon: "siNextdotjs", abbreviation: "N" },
      { name: "Angular", icon: "siAngular", abbreviation: "A" },
      { name: "Tailwind CSS", icon: "siTailwindcss", abbreviation: "TW" },
      { name: "Bootstrap", icon: "siBootstrap", abbreviation: "B" },
      { name: "Sass / SCSS", icon: "siSass", abbreviation: "S" },
      { name: "Vite", icon: "siVite", abbreviation: "V" },
    ],
  },
  {
    id: "backend-development",
    name: "Backend Development",
    subtitle: "The logic and systems powering applications",
    description:
      "Powering applications with reliable server-side technologies.",
    introduction:
      "Behind every interactive application is a backend responsible for processing information, managing application logic and connecting different services. Our backend technology stack supports the development of structured applications, APIs and systems designed around business requirements.",
    points: [
      "Server-side application development",
      "API creation and third-party integrations",
      "Application logic and business workflows",
    ],
    technologies: [
      { name: "Node.js", icon: "siNodedotjs", abbreviation: "N" },
      { name: "Express.js", icon: "siExpress", abbreviation: "EX" },
      { name: "PHP", icon: "siPhp", abbreviation: "PHP" },
      { name: "Python", icon: "siPython", abbreviation: "PY" },
      { name: "Django", icon: "siDjango", abbreviation: "DJ" },
      { name: "FastAPI", icon: "siFastapi", abbreviation: "FA" },
      { name: "Java", icon: "siOpenjdk", abbreviation: "J" },
      { name: "Spring Boot", icon: "siSpring", abbreviation: "SB" },
    ],
  },
  {
    id: "database-management",
    name: "Database Management",
    subtitle: "Organising and managing information",
    description: "Organising, managing and securing application data.",
    introduction:
      "Data is an important part of almost every digital solution. Databases provide the structure needed to store, retrieve and manage information efficiently. Different applications require different approaches to data management, which is why the choice of database depends on the nature and requirements of each project.",
    points: [
      "Structured and organised data storage",
      "Efficient data retrieval and management",
      "Database solutions suited to application requirements",
    ],
    technologies: [
      { name: "MySQL", icon: "siMysql", abbreviation: "SQL" },
      { name: "PostgreSQL", icon: "siPostgresql", abbreviation: "PG" },
      { name: "SQLite", icon: "siSqlite", abbreviation: "SQ" },
      { name: "Redis", icon: "siRedis", abbreviation: "R" },
      { name: "Firebase", icon: "siFirebase", abbreviation: "FB" },
    ],
  },
  {
    id: "cloud-computing-hosting",
    name: "Cloud Computing & Hosting",
    subtitle: "Infrastructure for modern digital solutions",
    description:
      "Enabling scalable infrastructure and modern hosting solutions.",
    introduction:
      "Cloud platforms and hosting services provide the infrastructure needed to make digital applications accessible. They support application deployment, hosting and the resources required to run services. The right platform depends on the application's requirements, expected usage and infrastructure needs.",
    points: [
      "Application hosting and deployment",
      "Flexible infrastructure for different workloads",
      "Reliable access to digital applications",
    ],
    technologies: [
      { name: "Amazon Web Services", icon: "siAmazonaws", abbreviation: "AWS" },
      { name: "Cloudflare", icon: "siCloudflare", abbreviation: "CF" },
      { name: "Vercel", icon: "siVercel", abbreviation: "V" },
      { name: "Netlify", icon: "siNetlify", abbreviation: "N" },
    ],
  },
  {
    id: "mobile-development",
    name: "Mobile Development",
    subtitle: "Digital experiences beyond the desktop",
    description: "Creating applications for mobile platforms and devices.",
    introduction:
      "Mobile applications bring digital services directly to the devices people use every day. Different development technologies support different platforms and application requirements, from native mobile experiences to cross-platform development.",
    points: [
      "Android and iOS application development",
      "Native and cross-platform approaches",
      "Mobile experiences designed around usability",
    ],
    technologies: [
      { name: "Android", icon: "siAndroid", abbreviation: "A" },
      { name: "iOS", icon: "siApple", abbreviation: "iOS" },
      { name: "Flutter", icon: "siFlutter", abbreviation: "F" },
      { name: "React Native", icon: "siReact", abbreviation: "RN" },
      { name: "Kotlin", icon: "siKotlin", abbreviation: "K" },
      { name: "Swift", icon: "siSwift", abbreviation: "SW" },
    ],
  },
  {
    id: "devops-infrastructure",
    name: "DevOps & Infrastructure",
    subtitle: "Supporting development and deployment",
    description:
      "Streamlining development, deployment and infrastructure management.",
    introduction:
      "Developing an application is only one part of delivering a digital solution. Development and infrastructure tools help organise source code, manage environments, automate workflows and support the deployment and maintenance of applications.",
    points: [
      "Source control and collaborative development",
      "Containerisation and infrastructure management",
      "Deployment workflows and system administration",
    ],
    technologies: [
      { name: "Git", icon: "siGit", abbreviation: "G" },
      { name: "GitHub", icon: "siGithub", abbreviation: "GH" },
      { name: "Docker", icon: "siDocker", abbreviation: "D" },
      { name: "Kubernetes", icon: "siKubernetes", abbreviation: "K8" },
      { name: "Jenkins", icon: "siJenkins", abbreviation: "J" },
      { name: "Terraform", icon: "siTerraform", abbreviation: "TF" },
      { name: "Linux", icon: "siLinux", abbreviation: "L" },
      { name: "CI/CD", icon: "", abbreviation: "CI" },
      { name: "Ansible", icon: "siAnsible", abbreviation: "A" },
    ],
  },
  {
    id: "artificial-intelligence-machine-learning",
    name: "Artificial Intelligence & Machine Learning",
    subtitle: "Building intelligent digital capabilities",
    description:
      "Exploring intelligent systems, machine learning and AI-powered applications.",
    introduction:
      "Artificial intelligence and machine learning introduce capabilities that allow applications to process information, identify patterns and support intelligent tasks. The technologies in this domain cover machine learning frameworks, computer vision, language-based applications and AI integrations.",
    points: [
      "Machine learning and intelligent applications",
      "Data analysis and pattern recognition",
      "AI-powered integrations and automation",
    ],
    technologies: [
      { name: "Python", icon: "siPython", abbreviation: "PY" },
      { name: "TensorFlow", icon: "siTensorflow", abbreviation: "TF" },
      { name: "PyTorch", icon: "siPytorch", abbreviation: "PT" },
      { name: "Scikit-learn", icon: "siScikitlearn", abbreviation: "SK" },
      { name: "OpenAI API", icon: "siOpenai", abbreviation: "AI" },
      { name: "Hugging Face", icon: "siHuggingface", abbreviation: "HF" },
      { name: "LangChain", icon: "siLangchain", abbreviation: "LC" },
      { name: "OpenCV", icon: "siOpencv", abbreviation: "CV" },
    ],
  },
];

const PRINCIPLES = [
  {
    number: "01",
    title: "Project Requirements",
    description:
      "We begin with the problem to be solved and choose technologies that suit the actual needs of the project.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Scalability",
    description:
      "The technology should support the solution as its features, usage and requirements evolve.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Integration",
    description:
      "Technologies should work together and fit into the wider application and business environment.",
    icon: "⌘",
  },
  {
    number: "04",
    title: "Maintainability",
    description:
      "We consider how practical the chosen stack will be to understand, maintain and improve over time.",
    icon: "◇",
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

function TechnologyLogo({ technology }: { technology: Technology }) {
  const icon = technology.icon ? ICON_LIBRARY[technology.icon] : undefined;

  return (
    <div className="group flex min-h-[104px] flex-col items-center justify-center gap-3 rounded-xl border border-brand-primary/[0.08] bg-white/90 p-3 text-center shadow-[0_4px_15px_rgba(8,77,88,0.035)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-accent/40 hover:shadow-[0_12px_25px_rgba(8,127,140,0.10)] sm:min-h-[112px]">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-background transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E1F3F4]">
        {icon ? (
          <svg
            viewBox="0 0 24 24"
            className="h-8 w-8"
            fill={`#${icon.hex}`}
            aria-hidden="true"
          >
            <path d={icon.path} />
          </svg>
        ) : (
          <span className="font-heading text-lg font-bold text-brand-primary">
            {technology.abbreviation}
          </span>
        )}
      </div>

      <span className="text-xs font-semibold leading-5 text-brand-dark transition-colors duration-300 group-hover:text-brand-primary sm:text-sm">
        {technology.name}
      </span>
    </div>
  );
}

function EcosystemDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-[650px]">
      <div className="absolute inset-8 rounded-full bg-[#13B8C5]/10 blur-[65px]" />

      <svg
        viewBox="0 0 640 500"
        className="relative z-10 w-full overflow-visible"
        fill="none"
        role="img"
        aria-label="Illustration showing seven technology domains connected to a central digital solution"
      >
        <defs>
          <linearGradient id="ecoLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#13B8C5" stopOpacity=".25" />
            <stop offset="50%" stopColor="#087F8C" stopOpacity=".85" />
            <stop offset="100%" stopColor="#13B8C5" stopOpacity=".25" />
          </linearGradient>

          <linearGradient id="ecoCore" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#13B8C5" />
            <stop offset="100%" stopColor="#087F8C" />
          </linearGradient>

          <filter id="ecoShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="10"
              stdDeviation="12"
              floodColor="#087F8C"
              floodOpacity=".15"
            />
          </filter>
        </defs>

        {/* Outer orbit */}
        <ellipse
          cx="320"
          cy="250"
          rx="270"
          ry="190"
          stroke="#087F8C"
          strokeOpacity=".12"
          strokeWidth="1.5"
          strokeDasharray="5 8"
        />

        <ellipse
          cx="320"
          cy="250"
          rx="205"
          ry="140"
          stroke="#13B8C5"
          strokeOpacity=".13"
          strokeWidth="1.5"
        />

        {/* Connections */}
        <g stroke="url(#ecoLine)" strokeWidth="2.2">
          <path d="M320 230 C250 155 175 115 105 95" />
          <path d="M320 230 C390 155 465 115 535 95" />
          <path d="M320 250 C205 220 125 220 70 235" />
          <path d="M320 250 C435 220 515 220 570 235" />
          <path d="M320 280 C220 335 155 365 115 405" />
          <path d="M320 280 C420 335 485 365 525 405" />
          <path
            d="M320 315 L320 425"
            stroke="#087F8C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Connection points */}
        {[
          [105, 95],
          [535, 95],
          [70, 235],
          [570, 235],
          [115, 405],
          [525, 405],
          [320, 421],
        ].map(([cx, cy], index) => (
          <g key={index}>
            <circle cx={cx} cy={cy} r="9" fill="#13B8C5" fillOpacity=".13" />
            <circle cx={cx} cy={cy} r="4" fill="#087F8C" />
          </g>
        ))}

        {/* Central digital solution */}
        <g filter="url(#ecoShadow)">
          <path d="M235 235 L320 190 L405 235 L320 280 Z" fill="#BCE7E9" />
          <path
            d="M235 250 L320 295 L405 250 L405 270 L320 315 L235 270 Z"
            fill="#8BD5D9"
          />
          <path
            d="M235 235 L320 280 L405 235 L405 250 L320 295 L235 250 Z"
            fill="url(#ecoCore)"
          />

          <rect
            x="270"
            y="135"
            width="100"
            height="105"
            rx="18"
            fill="#073D49"
            stroke="#70E0E1"
            strokeWidth="2"
          />

          <rect
            x="283"
            y="148"
            width="74"
            height="68"
            rx="11"
            fill="#0B5260"
            stroke="#70E0E1"
            strokeOpacity=".55"
          />

          <path
            d="M300 175 L311 164 M300 175 L311 186 M340 164 L329 175 M340 186 L329 175"
            stroke="#70E0E1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M311 196 L329 196"
            stroke="#70E0E1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <text
            x="320"
            y="258"
            fill="#FFFFFF"
            textAnchor="middle"
            fontSize="15"
            fontWeight="800"
            letterSpacing="0.5"
            paintOrder="stroke"
            stroke="#087F8C"
            strokeWidth="2"
          >
            DIGITAL
          </text>
          <text
            x="320"
            y="278"
            fill="#FFFFFF"
            textAnchor="middle"
            fontSize="15"
            fontWeight="800"
            letterSpacing="0.5"
            paintOrder="stroke"
            stroke="#087F8C"
            strokeWidth="2"
          >
            SOLUTION
          </text>
        </g>

        {/* Domain labels */}
        {[
          { x: 12, y: 36, w: 185, title: "Frontend", sub: "User Experience" },
          { x: 443, y: 36, w: 185, title: "Mobile", sub: "Applications" },
          {
            x: 0,
            y: 190,
            w: 160,
            title: "AI & ML",
            sub: "Intelligent Systems",
          },
          {
            x: 480,
            y: 190,
            w: 160,
            title: "Backend",
            sub: "Application Logic",
          },
          {
            x: 12,
            y: 365,
            w: 185,
            title: "DevOps",
            sub: "Development & Operations",
          },
          { x: 443, y: 365, w: 185, title: "Database", sub: "Data Management" },
          {
            x: 225,
            y: 430,
            w: 190,
            title: "Cloud & Hosting",
            sub: "Infrastructure",
          },
        ].map((item) => (
          <g key={item.title} filter="url(#ecoShadow)">
            <rect
              x={item.x}
              y={item.y}
              width={item.w}
              height="58"
              rx="13"
              fill="white"
              stroke="#087F8C"
              strokeOpacity=".18"
            />
            <rect
              x={item.x}
              y={item.y}
              width="4"
              height="58"
              rx="2"
              fill="#13B8C5"
            />
            <text
              x={item.x + 17}
              y={item.y + 25}
              fill="#073D49"
              fontSize="13"
              fontWeight="700"
            >
              {item.title}
            </text>
            <text
              x={item.x + 17}
              y={item.y + 42}
              fill="#55717A"
              fontSize="10"
              fontWeight="500"
            >
              {item.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function TechnologySection({
  category,
  index,
}: {
  category: TechnologyCategory;
  index: number;
}) {
  const isReversed = index % 2 !== 0;

  return (
    <article
      id={category.id}
      className={`grid scroll-mt-32 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
        isReversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Domain information */}
      <div className="py-2">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-heading text-sm font-bold tracking-[0.16em] text-brand-accent">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="h-px w-10 bg-brand-accent/50" />

          <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
            {category.subtitle}
          </span>
        </div>

        <h3 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl">
          {category.name}
        </h3>

        <p className="mt-5 text-base leading-8 text-brand-muted">
          {category.introduction}
        </p>

        <div className="mt-7">
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
            What this domain supports
          </h4>

          <ul className="grid gap-3">
            {category.points.map((point) => (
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

      {/* Technology logo display */}
      <div className="relative isolate overflow-hidden rounded-[26px] border border-brand-primary/10 bg-gradient-to-br from-[#E4F3F4] via-[#F4FAFA] to-[#DDEFF0] p-5 shadow-[0_15px_45px_rgba(8,77,88,0.07)] sm:p-7 lg:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 -z-10 h-64 w-64 rounded-full bg-brand-accent/15 blur-[85px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 -z-10 h-64 w-64 rounded-full bg-brand-primary/10 blur-[85px]"
        />

        <div className="relative mb-6 flex items-center justify-between gap-3 border-b border-brand-primary/10 pb-5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/70">
              Technology Stack
            </span>

            <h4 className="mt-1 font-heading text-lg font-bold text-brand-dark sm:text-xl">
              {category.name}
            </h4>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-primary/10 bg-white/80 font-heading text-sm font-bold text-brand-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3">
          {category.technologies.map((technology) => (
            <TechnologyLogo key={technology.name} technology={technology} />
          ))}
        </div>

        {/* <div className="relative mt-6 flex items-center justify-between border-t border-brand-primary/10 pt-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
            Technologies
          </span>

          <span className="font-heading text-sm font-bold text-brand-primary">
            {String(category.technologies.length).padStart(2, "0")}{" "}
            <span className="font-medium text-brand-muted">
              {category.technologies.length === 1
                ? "Technology"
                : "Technologies"}
            </span>
          </span>
        </div> */}
      </div>
    </article>
  );
}

export default function TechnologyExperience() {
  return (
    <>
      {/* =========================================
          01. HERO
      ========================================= */}
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#EAF6F6] px-6 py-24 sm:px-8 lg:min-h-[610px] lg:px-12">
        {/* Generated wave artwork */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/assets/images/technology-wave-bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Light overlay for readability */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#EDF8F8]/95 via-[#EDF8F8]/85 to-[#EDF8F8]/35" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#EAF6F6]/50 via-transparent to-white/15" />

        <div className="mx-auto w-full max-w-[1400px]">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-brand-accent" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
                Technology
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-brand-dark sm:text-5xl lg:text-6xl xl:text-[68px]">
              The Technology Behind
              <span className="mt-2 block bg-gradient-to-r from-brand-primary to-[#13B8C5] bg-clip-text text-transparent">
                What&apos;s Possible.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
              We bring together modern technologies, development frameworks and
              digital infrastructure to create solutions that are built around
              real-world requirements.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-brand-primary px-7 py-4 text-sm font-bold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
              >
                Discuss Your Project
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="#technology-ecosystem"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/25 bg-white/60 px-7 py-4 text-sm font-semibold text-brand-primary backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/50 hover:bg-white"
              >
                Explore Our Ecosystem
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary/45 lg:flex">
          <span className="h-px w-10 bg-brand-primary/35" />
          Thoughtful Technology
        </div>
      </section>

      {/* =========================================
          02. TECHNOLOGY ECOSYSTEM
      ========================================= */}
      <section
        id="technology-ecosystem"
        className="relative isolate scroll-mt-28 overflow-hidden bg-white px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-brand-accent/[0.08] blur-[130px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-primary/[0.06] blur-[120px]"
        />

        <div className="relative mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <SectionEyebrow>Our Technology Ecosystem</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              A connected
              <span className="block text-brand-primary">
                technology ecosystem.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted sm:text-lg sm:leading-9">
              A successful digital solution is built by bringing the right
              technologies together. From the user experience to the data,
              infrastructure and intelligent capabilities, each layer plays a
              role in creating a seamless, scalable and reliable solution.
            </p>

            <p className="mt-5 text-sm leading-7 text-brand-muted">
              The technologies shown here represent the different domains that
              can contribute to a digital product. Not every project requires
              every domain or technology.
            </p>

            <Link
              href="#technology-domains"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-bold text-brand-primary transition-colors hover:text-brand-dark"
            >
              Explore the technology domains
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <EcosystemDiagram />
        </div>
      </section>

      {/* =========================================
          03. TECHNOLOGY DOMAINS
      ========================================= */}
      <section
        id="technology-domains"
        className="relative isolate scroll-mt-28 overflow-hidden bg-[#EEF4F6] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-[-100px] -z-10 h-[450px] w-[450px] rounded-full bg-[#13B8C5]/[0.08] blur-[120px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-[-100px] -z-10 h-[450px] w-[450px] rounded-full bg-[#087F8C]/[0.06] blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1300px]">
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <SectionEyebrow>Technology Domains</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              The technologies behind
              <span className="block text-brand-primary">
                every digital layer.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              Different challenges call for different tools. Explore the
              technologies across our seven domains and understand how each
              contributes to building modern digital solutions.
            </p>
          </div>

          <div className="space-y-24 lg:space-y-32">
            {TECHNOLOGY_CATEGORIES.map((category, index) => (
              <TechnologySection
                key={category.name}
                category={category}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          04. TECHNOLOGY SELECTION PRINCIPLES
      ========================================= */}
      <section className="relative isolate overflow-hidden bg-white px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-brand-accent/10 blur-[120px]"
        />

        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-3xl">
            <SectionEyebrow>Our Approach</SectionEyebrow>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
              How We Choose the
              <span className="text-brand-primary"> Right Technology.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-brand-muted">
              We don&apos;t just follow trends. We select and combine
              technologies based on what works best for your goals, challenges
              and long-term plans.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((principle) => (
              <article
                key={principle.number}
                className="group relative isolate flex min-h-[225px] flex-col overflow-hidden rounded-2xl border border-brand-primary/10 bg-[#F8FBFB] p-6 shadow-[0_8px_30px_rgba(8,77,88,0.035)] transition-all duration-500 hover:-translate-y-2 hover:border-brand-accent/40 hover:bg-white hover:shadow-[0_20px_40px_rgba(8,127,140,0.10)] sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 -z-10 h-40 w-40 rounded-full bg-brand-accent/10 blur-[50px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-heading text-sm font-bold tracking-[0.16em] text-brand-accent">
                    {principle.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-primary/15 bg-brand-background font-heading text-2xl text-brand-primary transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white">
                    {principle.icon}
                  </span>
                </div>

                <h3 className="relative mt-8 font-heading text-xl font-bold text-brand-dark transition-colors duration-300 group-hover:text-brand-primary">
                  {principle.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-brand-muted">
                  {principle.description}
                </p>

                <div className="relative mt-7 h-[2px] w-10 rounded-full bg-brand-accent/50 transition-all duration-500 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          05. CLOSING CTA
      ========================================= */}
      <section className="relative overflow-hidden px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1100px]">
          <div className="relative isolate overflow-hidden rounded-[28px] bg-[#073D49] px-6 py-10 text-center shadow-[0_25px_70px_rgba(8,127,140,0.17)] sm:px-12 sm:py-11 lg:px-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-36 -z-10 h-80 w-80 rounded-full bg-brand-accent/20 blur-[90px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-28 -z-10 h-80 w-80 rounded-full bg-brand-primary/25 blur-[90px]"
            />

            {/* Subtle network pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 15% 20%, #13B8C5 1px, transparent 2px), radial-gradient(circle at 80% 30%, #13B8C5 1px, transparent 2px), radial-gradient(circle at 65% 80%, #13B8C5 1px, transparent 2px)",
                backgroundSize: "65px 65px",
              }}
            />

            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-[3px] w-8 rounded-full bg-[#70E0E1]" />
              <span className="text-xs font-bold uppercase tracking-[0.19em] text-[#8CE9E8] sm:text-sm">
                Have a Project in Mind?
              </span>
              <span className="h-[3px] w-8 rounded-full bg-[#70E0E1]" />
            </div>

            <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              The Right Technology Starts
              <span className="block text-[#70E0E1]">
                With the Right Approach.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70">
              Have a project in mind? Let&apos;s explore the right combination
              of technologies to build a solution that works for you.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-bold text-brand-primary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#DDF8F8] hover:shadow-xl"
            >
              Discuss Your Project
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <div className="mt-10 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              <span className="h-px w-8 bg-[#70E0E1]/50" />
              Sagacious Digital
              <span className="h-px w-8 bg-[#70E0E1]/50" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
