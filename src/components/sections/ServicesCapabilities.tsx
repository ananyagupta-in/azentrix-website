import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import {
  AiModelWorkbenchMockup,
  CybersecurityPostureMockup,
} from "@/components/visuals/ProductMockups";
import { SERVICES } from "@/data/homepage";

export function ServicesCapabilities() {
  return (
    <section
      id="capabilities"
      className="border-b border-border bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
              02 / Services &amp; Capabilities
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.015em] text-navy sm:text-3xl">
              Core engineering capabilities &amp; privacy direction.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy underline-offset-4 hover:text-institutional hover:underline"
          >
            <span>View full services overview</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        {/* Alternating editorial image/mockup rows — avoids repetitive card grids */}
        <div className="divide-y divide-border">
          {SERVICES.map((service, idx) => {
            const visualFirst = idx % 2 === 1;

            return (
              <Reveal key={service.id} delay={0.04}>
                <article className="grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12">
                  {/* Text column */}
                  <div
                    className={`lg:col-span-5 ${
                      visualFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                      <span className="text-institutional">{service.number}</span>
                      <span className="text-border">/</span>
                      <span
                        className={
                          service.isExpandedDirection
                            ? "rounded-xs bg-offwhite px-2 py-0.5 text-navy"
                            : "text-slate-blue"
                        }
                      >
                        {service.category}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.01em] text-navy sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                      {service.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-xs border border-border-subtle bg-offwhite px-2.5 py-1 text-xs text-navy"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Visual column: bespoke photography or custom UI mockup */}
                  <div
                    className={`lg:col-span-7 ${
                      visualFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {service.mockup === "ai" && (
                      <AiModelWorkbenchMockup />
                    )}
                    {service.mockup === "cybersecurity" && (
                      <CybersecurityPostureMockup />
                    )}
                    {service.image && (
                      <div className="overflow-hidden rounded-sm border border-border bg-offwhite">
                        <div className="relative aspect-16/10 w-full overflow-hidden">
                          <Image
                            src={service.image}
                            alt={service.imageAlt ?? service.title}
                            fill
                            sizes="(min-width: 1024px) 58vw, 100vw"
                            className="object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                          />
                        </div>
                      </div>
                    )}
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
