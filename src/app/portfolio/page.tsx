import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/Reveal";
import { FeaturedPortfolio } from "@/components/sections/FeaturedPortfolio";

export const metadata: Metadata = {
  title: "Portfolio | A-Zentrix",
  description:
    "Conceptual visual demonstrations across analytics, DPDP consent interfaces, and custom digital ecosystem architectures.",
};

export default function PortfolioPage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">
          <PageHero
            eyebrow="Portfolio"
            title="Conceptual visual demonstrations."
            description="Every interface and architectural preview on this page is a conceptual demonstration—no fictional clients or unverified completed projects."
          />
          <FeaturedPortfolio />
          <section className="bg-white py-14">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
              <div>
                <h2 className="text-lg font-semibold text-navy">
                  Verified Case Studies
                </h2>
                <p className="mt-1 text-sm text-slate-blue">
                  Approved client project summaries can be added here once
                  confirmed for publication.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-institutional"
              >
                <span>Discuss an initiative</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
