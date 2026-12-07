"use client";

import { useState } from "react";
import Link from "next/link";

const FAQS = [
  {
    question: "How do you approach a project from idea to implementation?",
    answer:
      "Every project begins with understanding the problem, objectives and expected outcomes. From there, we identify the requirements, explore suitable technologies, plan the solution and move towards development and implementation.",
  },
  {
    question: "Can you build solutions tailored to my business requirements?",
    answer:
      "Yes. We aim to understand your business objectives, challenges and requirements before proposing a solution. Our approach focuses on creating solutions that align with your specific needs.",
  },
  {
    question: "Can you integrate new solutions with my existing systems?",
    answer:
      "Where technically feasible, we can explore integrating new solutions with existing software, platforms and workflows. The approach depends on the systems involved, their compatibility and the integration requirements.",
  },
  {
    question: "Do you work with startups and small businesses?",
    answer:
      "Yes. Our services are intended to support individuals, startups and businesses looking to establish, improve or expand their digital capabilities.",
  },
  {
    question:
      "Will I be able to request changes or enhancements after a project is completed?",
    answer:
      "Yes. Additional changes, enhancements and maintenance requirements can be discussed based on the project's scope and the support arrangements agreed upon.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[linear-gradient(110deg,#f0f8f8_0%,#f9fcfc_50%,#eaf6f5_100%)] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-brand-primary/5 blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-brand-accent/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1100px]">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-[3px] w-9 rounded-full bg-brand-accent" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
              Frequently Asked Questions
            </span>

            <span className="h-[3px] w-9 rounded-full bg-brand-accent" />
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
            Got Questions?
            <span className="block text-brand-primary">
              We&apos;ve Got Answers.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-brand-muted sm:text-lg">
            A few things you might want to know before getting started with us.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-brand-primary/30 bg-white shadow-[0_10px_30px_rgba(13,146,158,0.08)]"
                    : "border-brand-primary/10 bg-white/70 hover:border-brand-primary/25 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                >
                  <span
                    className={`font-heading text-base font-semibold leading-relaxed transition-colors duration-300 sm:text-lg ${
                      isOpen ? "text-brand-primary" : "text-brand-dark"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-brand-primary text-white"
                        : "bg-brand-primary/10 text-brand-primary"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-brand-primary/10 px-5 pb-6 pt-4 sm:px-7">
                      <p className="max-w-4xl text-sm leading-7 text-brand-muted sm:text-base sm:leading-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Help */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:mt-14">
          <p className="text-sm text-brand-muted sm:text-base">
            Still have questions? We&apos;d be happy to hear from you.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-semibold text-brand-primary transition-colors duration-300 hover:text-brand-accent"
          >
            Get in Touch
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
