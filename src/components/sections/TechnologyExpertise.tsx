import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { EXPERTISE_DOMAINS } from "@/data/homepage";

export function TechnologyExpertise() {
  return (
    <section
      id="technology"
      className="border-b border-border bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
              04 / Technology &amp; Expertise
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.015em] text-navy sm:text-3xl">
              Structured domains, built to work together.
            </h2>
          </div>
          <Link
            href="/technology"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy underline-offset-4 hover:text-institutional hover:underline"
          >
            <span>Explore expertise</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {EXPERTISE_DOMAINS.map((domain, idx) => (
            <Reveal key={domain.number} delay={idx * 0.05}>
              <article className="flex h-full flex-col">
                {domain.image && (
                  <div className="relative aspect-16/10 w-full overflow-hidden rounded-sm border border-border bg-offwhite">
                    <Image
                      src={domain.image}
                      alt={domain.imageAlt ?? domain.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="mt-5 flex-1">
                  <span className="font-mono text-[11px] font-medium text-institutional">
                    {domain.number}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-navy">
                    {domain.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-blue">
                    {domain.caption}
                  </p>
                </div>

                <ul className="mt-5 divide-y divide-border-subtle border-t border-border">
                  {domain.focus.map((item) => (
                    <li
                      key={item}
                      className="py-2 text-xs font-medium text-navy"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
