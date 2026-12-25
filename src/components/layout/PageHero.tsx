import { Reveal } from "@/components/motion/Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-border bg-offwhite py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-navy sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
