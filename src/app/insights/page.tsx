import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/Reveal";
import { FeaturedInsights } from "@/components/sections/FeaturedInsights";

export const metadata: Metadata = {
  title: "Insights | Azentrix",
  description:
    "Technical briefings and engineering perspectives on DPDP readiness, applied AI workflows, and maintainable data pipelines.",
};

export default function InsightsPage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">
          <PageHero
            eyebrow="Insights & Briefings"
            title="Engineering perspectives on AI, data, software, and privacy."
            description="Concise technical notes and architectural briefings from our practice."
          />
          <FeaturedInsights />
        </main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
