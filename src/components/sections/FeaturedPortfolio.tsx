import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ConsentGovernanceMockup } from "@/components/visuals/ProductMockups";
import { PORTFOLIO_PREVIEWS } from "@/data/homepage";

export function FeaturedPortfolio() {
  return (
    <section
      id="portfolio"
      className="border-b border-border bg-offwhite py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
              03 / Conceptual Portfolio
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.015em] text-navy sm:text-3xl">
              Visual demonstrations &amp; system concepts.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="text-xs font-medium text-slate-blue">
              All items below are conceptual demonstrations—not completed client projects.
            </p>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy underline-offset-4 hover:text-institutional hover:underline"
            >
              <span>Explore portfolio showcase</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {PORTFOLIO_PREVIEWS.map((item, idx) => {
            const isLead = idx === 1;
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className={isLead ? "lg:col-span-12" : "lg:col-span-6"}
              >
                <article
                  className={`overflow-hidden rounded-sm border border-border bg-white ${
                    isLead ? "grid grid-cols-1 items-center lg:grid-cols-12" : "flex h-full flex-col"
                  }`}
                >
                  <div className={isLead ? "p-6 sm:p-8 lg:col-span-7" : "p-4 pb-0"}>
                    {item.mockup === "consent" ? (
                      <ConsentGovernanceMockup />
                    ) : (
                      item.image && (
                        <div className="relative aspect-16/10 w-full overflow-hidden rounded-xs border border-border-subtle bg-offwhite">
                          <Image
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            fill
                            sizes={isLead ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 48vw, 100vw"}
                            className="object-cover"
                          />
                        </div>
                      )
                    )}
                  </div>

                  <div className={isLead ? "p-6 sm:p-8 lg:col-span-5 lg:pl-0" : "flex flex-1 flex-col justify-between p-6"}>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                        <span className="text-institutional">{item.category}</span>
                        <span className="text-border">/</span>
                        <span className="rounded-xs bg-offwhite px-2 py-0.5 text-navy">
                          {item.label}
                        </span>
                      </div>
                      <h3 className="mt-3 text-xl font-semibold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-xs font-medium text-slate-blue"
                        >
                          · {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
