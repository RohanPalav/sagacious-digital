import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Sagacious Digital. Tell us about your project, explore our services and discover how we can help.",
};

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="relative flex-1 overflow-hidden bg-[#F0F8F8]">
        {/* Background decorative elements */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-brand-accent/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-[550px] h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl"
        />

        {/* Contact Introduction */}
        <section className="relative px-6 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-brand-accent" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
                Let&apos;s Connect
              </span>

              <span className="h-[2px] w-8 rounded-full bg-brand-accent" />
            </div>

            <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl xl:text-6xl">
              Let&apos;s start a{" "}
              <span className="text-brand-primary">conversation.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg">
              Every great solution begins with an idea. Tell us what you&apos;re
              looking to create, improve or achieve. We&apos;d love to explore
              the possibilities with you.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="relative px-6 pb-20 sm:px-8 sm:pb-24 lg:px-12">
          <ContactForm />
        </section>

        {/* Closing message */}
        <section className="relative px-6 pb-16 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-5 h-px w-20 bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />

            <p className="font-heading text-lg font-semibold text-brand-dark sm:text-xl">
              Thoughtful conversations. Intelligent solutions.
            </p>

            <p className="mt-2 text-sm text-brand-muted">
              Sagacious Digital — Insightful Thinking. Intelligent Innovation.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
