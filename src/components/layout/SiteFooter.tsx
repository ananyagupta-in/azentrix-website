import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS } from "@/data/homepage";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-white p-0.5">
                <Image
                  src="/brand/azentrix-logo.png"
                  alt="Azentrix logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-base font-semibold tracking-[0.06em] text-white">
                  A-ZENTRIX
                </p>
                <p className="mt-0.5 text-[11px] font-medium tracking-[0.12em] text-slate-blue">
                  ENGINEERING TOMORROW&apos;S TECHNOLOGY TODAY
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Intelligence, Engineered. We don&apos;t just build platforms; we
              design digital ecosystems.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-blue">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    Home
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-white/80 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-blue">
                Services
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/services" className="hover:text-white">
                    AI &amp; Machine Learning
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Custom Software
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    AI-Powered Automation
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    AI-Powered Analytics
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Cloud &amp; Cybersecurity
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Privacy &amp; DPDP Support
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-blue">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Business Enquiry Form
                  </Link>
                </li>
                <li className="text-xs text-white/55">
                  Official email pending confirmation
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; 2026 A-Zentrix. All rights reserved.</p>
          <p className="font-mono text-[11px] tracking-[0.08em]">
            ENGINEERING TOMORROW&apos;S TECHNOLOGY TODAY
          </p>
        </div>
      </div>
    </footer>
  );
}
