import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider, Reveal } from "@/components/motion/Reveal";
import { BRAND_THEMES } from "@/data/homepage";

export const metadata: Metadata = {
  title: "About Us | A-Zentrix",
  description:
    "Intelligence, Engineered. Learn about A-Zentrix's focus on digital architecture, software ecosystems, AI, cloud, cybersecurity, and privacy technology.",
};

export default function AboutPage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">
          <PageHero
            eyebrow="About A-Zentrix"
            title="Intelligence, Engineered."
            description="We don't just build platforms; we design digital ecosystems—complexity distilled into clarity."
          />

          <section className="border-b border-border bg-white py-16 sm:py-20">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
              <Reveal className="lg:col-span-6">
                <div className="relative aspect-16/10 w-full overflow-hidden rounded-sm border border-border bg-offwhite">
                  <Image
                    src="/images/editorial/digital-architecture.jpg"
                    alt="Sunlit architectural engineering space"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.05} className="lg:col-span-6">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
                  Brand Focus
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-navy">
                  Cohesive technology across core digital disciplines.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink">
                  A-Zentrix works across AI &amp; Machine Learning, Custom
                  Software Development, AI-Powered Automation, AI-Powered
                  Analytics, Cloud Solutions, and Cybersecurity Services—alongside
                  an expanding direction in privacy-focused DPDP compliance
                  technology.
                </p>
              </Reveal>
            </div>
          </section>

          <section className="border-b border-border bg-offwhite py-16 sm:py-20">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:px-8 md:grid-cols-3 lg:px-10">
              {BRAND_THEMES.map((theme, idx) => (
                <Reveal key={theme.number} delay={idx * 0.05}>
                  <div className="h-full rounded-sm border border-border bg-white p-7">
                    <span className="font-mono text-xs font-medium text-institutional">
                      {theme.number}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-navy">
                      {theme.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {theme.caption}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="bg-white py-14">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
              <div>
                <h2 className="text-lg font-semibold text-navy">
                  Company History &amp; Leadership
                </h2>
                <p className="mt-1 text-sm text-slate-blue">
                  Verified company milestones and leadership profiles are
                  pending confirmation and will be added once supplied.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-institutional"
              >
                <span>Contact us</span>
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
