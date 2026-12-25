import { Reveal } from "@/components/motion/Reveal";
import { WHY_ITEMS } from "@/data/homepage";

export function WhyAzentrix() {
  return (
    <section
      id="why-azentrix"
      className="bg-navy py-16 text-white sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-slate-blue">
              05 / Why A-Zentrix
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
              Intelligence, Engineered.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/75">
            Four core principles guiding every platform and digital ecosystem we
            design.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_ITEMS.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.05}>
              <div
                className={`border-b border-white/15 py-8 sm:px-6 lg:border-b-0 ${
                  idx === 0 ? "sm:pl-0" : ""
                } ${idx < WHY_ITEMS.length - 1 ? "lg:border-r lg:border-white/15" : ""}`}
              >
                <span className="font-mono text-xs text-slate-blue">
                  {item.index}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.statement}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
