import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import MobileApplicationsExperience from "./MobileApplicationsExperience";

export const metadata: Metadata = {
  title: "Mobile Application Development | Sagacious Digital",
  description:
    "Explore Sagacious Digital's mobile application services, including mobile strategy, UI/UX design, Android, iOS, cross-platform development and ongoing support.",
};

export default function MobileApplicationsPage() {
  return (
    <>
      <Header />

      <main className="flex-1 overflow-hidden bg-[#EEF4F6]">
        <MobileApplicationsExperience />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
