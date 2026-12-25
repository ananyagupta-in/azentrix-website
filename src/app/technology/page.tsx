import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/Reveal";
import { TechnologyExpertise } from "@/components/sections/TechnologyExpertise";

export const metadata: Metadata = {
  title: "Technology & Expertise | A-Zentrix",
  description:
    "Structured capability domains spanning AI, automation, analytics, custom software, cloud infrastructure, cybersecurity, and privacy direction.",
};

export default function TechnologyPage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">
          <PageHero
            eyebrow="Technology & Expertise"
            title="Structured capability domains."
            description="Visual overview of the technical pillars spanning A-Zentrix's services—kept concise until specific stack certifications are confirmed."
          />
          <TechnologyExpertise />
        </main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
