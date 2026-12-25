import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { BRAND_THEMES } from "@/data/homepage";

export function CompanyIntroduction() {
  return (
    <section
      id="introduction"
      className="border-b border-border bg-offwhite py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial architectural image */}
          <Reveal className="lg:col-span-6">
            <figure className="overflow-hidden rounded-sm border border-border bg-white">
              <div className="relative aspect-16/10 w-full overflow-hidden">
                <Image
                  src="/images/editorial/digital-architecture.jpg"
                  alt="Sunlit modern architectural engineering studio reflecting digital architecture"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-border-subtle px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-blue">
                <span>Digital Architecture</span>
                <span>A-Zentrix</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Concise editorial text + 3 brand themes */}
          <Reveal delay={0.06} className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
              01 / About A-Zentrix
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-[-0.015em] text-navy sm:text-3xl">
              Complexity distilled into clarity.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink">
              A-Zentrix combines software engineering, applied AI, cloud
              foundations, and cybersecurity with an expanding focus on
              privacy-aware digital systems.
            </p>

            <div className="mt-8 divide-y divide-border border-t border-b border-border">
              {BRAND_THEMES.map((theme) => (
                <div
                  key={theme.number}
                  className="flex items-baseline gap-4 py-4"
                >
                  <span className="font-mono text-xs font-medium text-institutional">
                    {theme.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-navy">
                      {theme.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-blue">
                      {theme.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-navy underline-offset-4 hover:text-institutional hover:underline"
              >
                <span>More about Azentrix</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
