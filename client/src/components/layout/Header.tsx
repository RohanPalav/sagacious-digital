"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const NAVIGATION_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Our Approach", href: "/approach" },
  { label: "Our Expertise", href: "/expertise" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Software Solutions", href: "/services/software-solutions" },
  { label: "Hardware & IT", href: "/services/hardware-it" },
  {
    label: "Artificial Intelligence",
    href: "/services/artificial-intelligence",
  },
  { label: "Cloud Solutions", href: "/services/cloud-solutions" },
  { label: "Mobile Applications", href: "/services/mobile-applications" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
];

const TECHNOLOGY_LINKS = [
  { label: "Frontend Development", href: "/technology#frontend-development" },
  { label: "Backend Development", href: "/technology#backend-development" },
  { label: "Database Management", href: "/technology#database-management" },
  {
    label: "Cloud Computing & Hosting",
    href: "/technology#cloud-computing-hosting",
  },
  { label: "Mobile Development", href: "/technology#mobile-development" },
  {
    label: "DevOps & Infrastructure",
    href: "/technology#devops-infrastructure",
  },
  {
    label: "Artificial Intelligence & Machine Learning",
    href: "/technology#artificial-intelligence-machine-learning",
  },
];

const HEADER_BACKGROUND =
  "bg-[linear-gradient(90deg,rgba(19,184,197,0.19)_0%,rgba(255,255,255,0.40)_18%,rgba(255,255,255,0.40)_82%,rgba(8,127,140,0.17)_100%)]";

interface DropdownProps {
  label: string;
  href: string;
  items: { label: string; href: string }[];
  isOpen: boolean;
  isActive: boolean;
  onOpen: () => void;
  onClose: () => void;
  onNavigate: () => void;
}

function NavigationDropdown({
  label,
  href,
  items,
  isOpen,
  isActive,
  onOpen,
  onClose,
  onNavigate,
}: DropdownProps) {
  const highlighted = isActive || isOpen;

  return (
    <div
      className="group relative flex h-full items-center"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onFocus={onOpen}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onClose();
        }
      }}
    >
      <div className="flex items-center">
        <Link
          href={href}
          onClick={onNavigate}
          aria-current={isActive ? "page" : undefined}
          className={`relative inline-flex items-center whitespace-nowrap py-3 text-base font-semibold transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_2px_5px_rgba(19,184,197,0.35)] ${
            highlighted
              ? "text-brand-primary drop-shadow-[0_2px_5px_rgba(19,184,197,0.35)]"
              : "text-brand-dark hover:text-brand-accent"
          }`}
        >
          {label}

          <span
            className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-brand-accent transition-all duration-300 ${
              highlighted ? "w-full" : "w-0 group-hover:w-full"
            }`}
          />
        </Link>
      </div>

      {/* Dropdown menu */}
      <div
        className={`absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 rounded-xl border border-brand-primary/15 bg-white/95 p-2 shadow-[0_15px_40px_rgba(39,55,70,0.16)] backdrop-blur-xl transition-all duration-200 ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col gap-1">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              tabIndex={isOpen ? 0 : -1}
              onClick={onNavigate}
              className="group/item flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-brand-dark transition-all duration-200 hover:translate-x-1 hover:bg-brand-background hover:text-brand-primary focus-visible:bg-brand-background focus-visible:text-brand-primary focus-visible:outline-none"
            >
              <span>{item.label}</span>

              <span className="text-brand-accent opacity-0 transition-all duration-200 group-hover/item:translate-x-1 group-hover/item:opacity-100">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  function handleMenuToggle() {
    setIsMenuOpen((previousState) => !previousState);
    setMobileDropdown(null);
  }

  function handleMenuClose() {
    setIsMenuOpen(false);
    setMobileDropdown(null);
  }

  function handleNavigationClick() {
    setOpenDropdown(null);
    handleMenuClose();
  }

  function handleMobileDropdown(label: string) {
    setMobileDropdown((previousState) =>
      previousState === label ? null : label,
    );
  }

  const isAboutActive = pathname === "/about";
  const isServicesActive = pathname.startsWith("/services");
  const isTechnologyActive = pathname.startsWith("/technology");

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-white/60 ${HEADER_BACKGROUND} shadow-[0_5px_25px_rgba(39,55,70,0.12)] backdrop-blur-2xl`}
    >
      <div className="mx-auto flex h-24 max-w-[1600px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          onClick={handleMenuClose}
          aria-label="Sagacious Digital - Home"
          className="group flex shrink-0 items-center gap-3"
        >
          <Image
            src="/assets/logo/sagacious-symbol.png"
            alt="Sagacious Digital"
            width={76}
            height={76}
            priority
            className="h-[76px] w-[76px] shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
          />

          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 font-heading text-[19px] font-bold tracking-tight">
              <span className="text-brand-dark">SAGACIOUS</span>
              <span className="text-brand-primary">DIGITAL</span>
            </div>

            <span className="whitespace-nowrap text-xs font-medium tracking-wide text-brand-dark/75">
              Insightful Thinking. Intelligent Innovation.
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden h-24 items-center gap-6 lg:flex xl:gap-8"
        >
          <Link
            href="/about"
            onClick={handleNavigationClick}
            aria-current={isAboutActive ? "page" : undefined}
            className={`group relative whitespace-nowrap py-3 text-base font-semibold transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_2px_5px_rgba(19,184,197,0.35)] ${
              isAboutActive
                ? "text-brand-primary drop-shadow-[0_2px_5px_rgba(19,184,197,0.35)]"
                : "text-brand-dark hover:text-brand-accent"
            }`}
          >
            About Us
            <span
              className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-brand-accent transition-all duration-300 ${
                isAboutActive ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </Link>

          <NavigationDropdown
            label="Services"
            href="/services"
            items={SERVICE_LINKS}
            isOpen={openDropdown === "Services"}
            isActive={isServicesActive}
            onOpen={() => setOpenDropdown("Services")}
            onClose={() => setOpenDropdown(null)}
            onNavigate={handleNavigationClick}
          />

          <NavigationDropdown
            label="Technology"
            href="/technology"
            items={TECHNOLOGY_LINKS}
            isOpen={openDropdown === "Technology"}
            isActive={isTechnologyActive}
            onOpen={() => setOpenDropdown("Technology")}
            onClose={() => setOpenDropdown(null)}
            onNavigate={handleNavigationClick}
          />

          {NAVIGATION_LINKS.slice(1).map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={handleNavigationClick}
                aria-current={isActive ? "page" : undefined}
                className={`group relative whitespace-nowrap py-3 text-base font-semibold transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_2px_5px_rgba(19,184,197,0.35)] ${
                  isActive
                    ? "text-brand-primary drop-shadow-[0_2px_5px_rgba(19,184,197,0.35)]"
                    : "text-brand-dark hover:text-brand-accent"
                }`}
              >
                {link.label}

                <span
                  className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-brand-accent transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Contact Button */}
        <Link
          href="/contact"
          onClick={handleNavigationClick}
          className="hidden shrink-0 items-center gap-2 rounded-lg bg-brand-primary px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand-primary/25 lg:inline-flex"
        >
          Get in Touch
          <span aria-hidden="true" className="text-base">
            ↗
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={handleMenuToggle}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-lg border border-brand-primary/20 bg-white/70 text-brand-dark transition-colors hover:border-brand-primary hover:text-brand-primary lg:hidden"
        >
          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              isMenuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />

          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />

          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              isMenuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/50 bg-transparent px-6 py-5 sm:px-8 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <Link
              href="/about"
              onClick={handleNavigationClick}
              aria-current={isAboutActive ? "page" : undefined}
              className={`group flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold transition-all duration-300 hover:translate-x-1 hover:bg-brand-background/70 hover:text-brand-accent ${
                isAboutActive
                  ? "bg-brand-background/70 text-brand-primary drop-shadow-[0_2px_5px_rgba(19,184,197,0.35)]"
                  : "text-brand-dark"
              }`}
            >
              About Us
              <span
                className={`h-0.5 rounded-full bg-brand-accent transition-all duration-300 ${
                  isAboutActive ? "w-6" : "w-0 group-hover:w-6"
                }`}
              />
            </Link>

            {/* Services accordion */}
            <div>
              <div className="flex items-center">
                <Link
                  href="/services"
                  onClick={handleNavigationClick}
                  aria-current={isServicesActive ? "page" : undefined}
                  className={`flex-1 rounded-lg px-4 py-3 text-base font-semibold transition-all duration-300 ${
                    isServicesActive
                      ? "text-brand-primary"
                      : "text-brand-dark hover:text-brand-accent"
                  }`}
                >
                  Services
                </Link>

                <button
                  type="button"
                  onClick={() => handleMobileDropdown("Services")}
                  aria-label="Expand Services menu"
                  aria-expanded={mobileDropdown === "Services"}
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-brand-dark hover:bg-brand-background hover:text-brand-primary"
                />
              </div>

              <div
                className={`grid transition-all duration-300 ${
                  mobileDropdown === "Services"
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-4 flex flex-col border-l-2 border-brand-primary/20 py-1 pl-3">
                    {SERVICE_LINKS.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={handleNavigationClick}
                        tabIndex={mobileDropdown === "Services" ? 0 : -1}
                        className="rounded-lg px-4 py-3 text-sm font-medium text-brand-dark/80 transition-all duration-200 hover:bg-brand-background hover:text-brand-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Technology accordion */}
            <div>
              <div className="flex items-center">
                <Link
                  href="/technology"
                  onClick={handleNavigationClick}
                  aria-current={isTechnologyActive ? "page" : undefined}
                  className={`flex-1 rounded-lg px-4 py-3 text-base font-semibold transition-all duration-300 ${
                    isTechnologyActive
                      ? "text-brand-primary"
                      : "text-brand-dark hover:text-brand-accent"
                  }`}
                >
                  Technology
                </Link>

                <button
                  type="button"
                  onClick={() => handleMobileDropdown("Technology")}
                  aria-label="Expand Technology menu"
                  aria-expanded={mobileDropdown === "Technology"}
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-brand-dark hover:bg-brand-background hover:text-brand-primary"
                />
              </div>

              <div
                className={`grid transition-all duration-300 ${
                  mobileDropdown === "Technology"
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-4 flex flex-col border-l-2 border-brand-primary/20 py-1 pl-3">
                    {TECHNOLOGY_LINKS.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={handleNavigationClick}
                        tabIndex={mobileDropdown === "Technology" ? 0 : -1}
                        className="rounded-lg px-4 py-3 text-sm font-medium text-brand-dark/80 transition-all duration-200 hover:bg-brand-background hover:text-brand-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Remaining mobile links */}
            {NAVIGATION_LINKS.slice(1).map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={handleNavigationClick}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold transition-all duration-300 hover:translate-x-1 hover:bg-brand-background/70 hover:text-brand-accent ${
                    isActive
                      ? "bg-brand-background/70 text-brand-primary"
                      : "text-brand-dark"
                  }`}
                >
                  {link.label}

                  <span
                    className={`h-0.5 rounded-full bg-brand-accent transition-all duration-300 ${
                      isActive ? "w-6" : "w-0 group-hover:w-6"
                    }`}
                  />
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={handleNavigationClick}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-dark"
            >
              Get in Touch
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
