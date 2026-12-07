"use client";

import { useEffect, useRef, useState } from "react";
import * as SimpleIcons from "simple-icons";
import Image from "next/image";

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
  name: string;
  description: string;
  technologies: Technology[];
}

const ICON_LIBRARY = SimpleIcons as unknown as Record<string, BrandIcon>;

const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    name: "Frontend Development",
    description:
      "Building responsive, intuitive and engaging digital experiences.",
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
    name: "Backend Development",
    description:
      "Powering applications with reliable server-side technologies.",
    technologies: [
      { name: "Node.js", icon: "siNodedotjs", abbreviation: "N" },
      { name: "Express.js", icon: "siExpress", abbreviation: "EX" },
      { name: "PHP", icon: "siPhp", abbreviation: "PHP" },
      { name: "Python", icon: "siPython", abbreviation: "PY" },
      { name: "Django", icon: "siDjango", abbreviation: "DJ" },
      { name: "FastAPI", icon: "siFastapi", abbreviation: "FA" },
      { name: "Java", icon: "siJava", abbreviation: "J" },
      { name: "Spring Boot", icon: "siSpring", abbreviation: "SB" },
    ],
  },
  {
    name: "Database Management",
    description: "Organising, managing and securing application data.",
    technologies: [
      { name: "MySQL", icon: "siMysql", abbreviation: "SQL" },
      { name: "PostgreSQL", icon: "siPostgresql", abbreviation: "PG" },
      { name: "SQLite", icon: "siSqlite", abbreviation: "SQ" },
      { name: "Redis", icon: "siRedis", abbreviation: "R" },
      { name: "Firebase", icon: "siFirebase", abbreviation: "FB" },
    ],
  },
  {
    name: "Cloud Computing & Hosting",
    description:
      "Enabling scalable infrastructure and modern hosting solutions.",
    technologies: [
      { name: "Amazon Web Services", icon: "siAmazonaws", abbreviation: "AWS" },
      { name: "Cloudflare", icon: "siCloudflare", abbreviation: "CF" },
      { name: "Vercel", icon: "siVercel", abbreviation: "V" },
      { name: "Netlify", icon: "siNetlify", abbreviation: "N" },
    ],
  },
  {
    name: "Mobile Development",
    description: "Creating applications for mobile platforms and devices.",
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
    name: "DevOps & Infrastructure",
    description:
      "Streamlining development, deployment and infrastructure management.",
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
    name: "Artificial Intelligence & Machine Learning",
    description:
      "Exploring intelligent systems, machine learning and AI-powered applications.",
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

function TechnologyLogo({ technology }: { technology: Technology }) {
  const icon = technology.icon ? ICON_LIBRARY[technology.icon] : undefined;

  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-background transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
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
  );
}

export default function TechnologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const animationTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeCategory, setActiveCategory] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(true);

  const selectedCategory = TECHNOLOGY_CATEGORIES[activeCategory];

  // Scroll-triggered entrance animation
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Clear pending animations when the component unmounts
  useEffect(() => {
    return () => {
      if (animationTimeout.current) {
        clearTimeout(animationTimeout.current);
      }
    };
  }, []);

  // Category switching animation
  function handleCategoryChange(index: number) {
    if (index === activeCategory) return;

    if (animationTimeout.current) {
      clearTimeout(animationTimeout.current);
    }

    setIsContentVisible(false);

    animationTimeout.current = setTimeout(() => {
      setActiveCategory(index);
      setIsContentVisible(true);
      animationTimeout.current = null;
    }, 180);
  }

  return (
    <section
      ref={sectionRef}
      id="technology"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[linear-gradient(110deg,#eaf7f7_0%,#f5fbfb_42%,#edf8f7_72%,#e5f4f3_100%)] py-20 sm:py-24 lg:py-28"
    >
      {/* Neural network artwork: preserve its complete aspect ratio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden"
      >
        <Image
          src="/assets/images/technology-network-bg.png"
          alt=""
          width={1920}
          height={1080}
          sizes="100vw"
          priority={false}
          className="block h-auto w-full object-contain object-top opacity-45"
        />
      </div>

      {/* Soft wash blends the artwork into the page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgba(234,247,247,0.42)_0%,rgba(245,251,251,0.58)_48%,rgba(229,244,243,0.46)_100%)]"
      />

      {/* Section Content */}
      <div className="relative mx-auto max-w-[1500px] px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div
          className={`mx-auto mb-16 max-w-3xl text-center transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-[3px] w-9 rounded-full bg-brand-accent" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
              Our Technology Ecosystem
            </span>

            <span className="h-[3px] w-9 rounded-full bg-brand-accent" />
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
            Technology That Drives{" "}
            <span className="text-brand-primary">Innovation.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg">
            The tools, platforms and technologies that help transform
            possibilities into intelligent digital solutions.
          </p>
        </div>

        {/* Technology Showcase */}
        <div
          className={`grid items-start gap-8 transition-all duration-1000 delay-200 lg:grid-cols-[0.85fr_2fr] lg:gap-12 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          {/* Category Navigation */}
          <div className="flex flex-col gap-3">
            <div className="mb-3">
              <h3 className="font-heading text-lg font-bold text-brand-dark">
                Technology Domains
              </h3>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-3 lg:flex-col lg:overflow-visible lg:pb-0">
              {TECHNOLOGY_CATEGORIES.map((category, index) => {
                const isActive = activeCategory === index;

                return (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => handleCategoryChange(index)}
                    aria-pressed={isActive}
                    className={`group relative flex min-w-max items-center gap-4 overflow-hidden rounded-xl border px-5 py-5 text-left transition-[background-color,border-color,box-shadow,transform,color] duration-300 lg:w-full ${
                      isActive
                        ? "border-brand-primary/30 bg-brand-primary text-white shadow-lg shadow-brand-primary/20"
                        : "border-white/70 bg-white/65 text-brand-dark hover:-translate-y-0.5 hover:border-brand-primary/30 hover:bg-white hover:shadow-lg hover:shadow-brand-primary/10"
                    }`}
                  >
                    {/* Category Name */}
                    <span className="flex-1 whitespace-nowrap text-sm font-semibold transition-colors duration-300 sm:text-base">
                      {category.name}
                    </span>

                    {/* Active / Hover Arrow */}
                    <span
                      className={`hidden text-xl transition-all duration-300 lg:block ${
                        isActive
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>

                    {/* Stable Right-Side Active Indicator */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-0 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-l-full bg-brand-accent transition-all duration-300 ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technology Display Panel */}
          <div className="relative min-h-[430px] overflow-hidden rounded-3xl border border-white/75 bg-white/68 p-6 shadow-[0_20px_60px_rgba(39,55,70,0.10)] backdrop-blur-xl sm:p-9 lg:p-10">
            {/* Panel Decoration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-brand-accent/15"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-brand-primary/10"
            />

            <div
              className={`relative transition-all duration-300 ${
                isContentVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
            >
              {/* Panel Heading */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-brand-dark/10 pb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                    Technology Overview
                  </span>

                  <h3 className="mt-2 font-heading text-xl font-bold text-brand-dark sm:text-2xl">
                    {selectedCategory.name}
                  </h3>

                  <p className="mt-2 max-w-lg text-sm leading-6 text-brand-muted">
                    {selectedCategory.description}
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-primary/15 bg-brand-background">
                  <span className="font-heading text-xl font-bold text-brand-primary">
                    S.
                  </span>
                </div>
              </div>

              {/* Technology Grid */}
              <div
                key={selectedCategory.name}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4"
              >
                {selectedCategory.technologies.map((technology, index) => (
                  <div
                    key={technology.name}
                    style={{
                      transitionDelay: `${index * 55}ms`,
                    }}
                    className={`group flex min-h-[130px] flex-col items-center justify-center gap-3 rounded-xl border border-brand-primary/10 bg-white/85 p-4 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-accent/50 hover:shadow-xl hover:shadow-brand-primary/10 ${
                      isContentVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-5 opacity-0"
                    }`}
                  >
                    <TechnologyLogo technology={technology} />

                    <span className="text-xs font-semibold text-brand-dark transition-colors duration-300 group-hover:text-brand-primary sm:text-sm">
                      {technology.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Panel Footer */}
              <div className="mt-8 border-t border-brand-dark/10 pt-5">
                <span className="text-xs font-medium text-brand-muted">
                  Technology. Intelligence. Innovation.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div
          className={`mt-16 flex flex-col items-center gap-5 text-center transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-base font-medium text-brand-muted">
            Looking for the right technology for your next project?
          </p>

          <a
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-lg bg-brand-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl"
          >
            Let&apos;s Discuss Your Project
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
