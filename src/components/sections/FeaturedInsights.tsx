"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { INSIGHTS } from "@/data/homepage";

export function FeaturedInsights() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="insights"
      className="border-b border-border bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
              06 / Insights
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.015em] text-navy sm:text-3xl">
              Perspectives on architecture, data, and privacy.
            </h2>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy underline-offset-4 hover:text-institutional hover:underline"
          >
            <span>View all insights</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {INSIGHTS.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="flex h-full flex-col overflow-hidden rounded-sm border border-border bg-white">
                  <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border-subtle bg-offwhite">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-institutional">
                        {item.category}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold leading-snug text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink">
                        {item.summary}
                      </p>

                      {isExpanded && (
                        <motion.ul
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-4 space-y-2 border-t border-border-subtle pt-4"
                        >
                          {item.keyPoints.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-xs leading-relaxed text-ink"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-institutional" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </div>

                    <div className="mt-5 border-t border-border-subtle pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((curr) =>
                            curr === item.id ? null : item.id,
                          )
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-institutional"
                      >
                        <span>
                          {isExpanded ? "Hide takeaways" : "Read key takeaways"}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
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
