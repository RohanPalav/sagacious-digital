import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import ExpertiseExperience from "./ExpertiseExperience";

export const metadata: Metadata = {
  title: "Our Expertise",
  description:
    "Discover the capabilities, customer experience and delivery standards that guide Sagacious Digital in developing thoughtful technology solutions.",
};

export default function ExpertisePage() {
  return (
    <>
      <Header />

      <main className="relative flex-1 overflow-hidden bg-[#F0F8F8]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-brand-accent/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-[850px] h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl"
        />

        <ExpertiseExperience />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
