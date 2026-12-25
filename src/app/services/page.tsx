import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/Reveal";
import { ServicesCapabilities } from "@/components/sections/ServicesCapabilities";

export const metadata: Metadata = {
  title: "Services & Solutions | A-Zentrix",
  description:
    "AI & Machine Learning, Custom Software Development, AI-Powered Automation, AI-Powered Analytics, Cloud Solutions, Cybersecurity Services, and Privacy Technology & DPDP Support.",
};

export default function ServicesPage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">
          <PageHero
            eyebrow="Services & Solutions"
            title="Core technology services & expanded privacy direction."
            description="Six core capabilities drawn from azentrix.app alongside high-level privacy technology and DPDP readiness support."
          />
          <ServicesCapabilities />
          <section className="bg-offwhite py-14">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-navy">
                  Scope Note on Privacy Technology &amp; DPDP Support
                </p>
                <p className="mt-1 text-sm text-slate-blue">
                  DPDP compliance technology is an expanded business direction
                  offered as high-level technical support—not legal advice,
                  certifications, or regulatory guarantees.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-institutional"
              >
                <span>Start a conversation</span>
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
