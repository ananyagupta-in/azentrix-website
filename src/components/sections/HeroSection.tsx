"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ConceptualDashboard } from "./ConceptualDashboard";

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-border bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
            Intelligence, Engineered.
          </p>

          <h1 className="mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-navy sm:text-4xl lg:text-[2.75rem]">
            We don&apos;t just build platforms; we design digital ecosystems.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-ink">
            AI, custom software, automation, analytics, cloud, cybersecurity,
            and privacy-focused technology—complexity distilled into clarity.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#capabilities"
              className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-institutional focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-institutional"
            >
              <span>Explore Our Capabilities</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#portfolio"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-navy underline-offset-4 transition-colors hover:text-institutional hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-institutional"
            >
              <span>View Conceptual Work</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <ConceptualDashboard />
        </motion.div>
      </div>
    </section>
  );
}
