"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NAV_ITEMS } from "@/data/homepage";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-institutional"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-border-subtle bg-white">
            <Image
              src="/brand/azentrix-logo.png"
              alt="Azentrix logo"
              width={44}
              height={44}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-semibold tracking-[0.06em] text-navy">
              AZENTRIX
            </span>
            <span className="hidden text-[10px] font-medium tracking-[0.14em] text-slate-blue sm:block">
              ENGINEERING TOMORROW&apos;S TECHNOLOGY TODAY
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink transition-colors hover:text-institutional focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-institutional"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-navy px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-institutional focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-institutional"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-navy transition-colors hover:bg-offwhite lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-white px-5 py-5 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-sm px-2 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-offwhite hover:text-institutional"
            >
              Home
            </Link>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-2 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-offwhite hover:text-institutional"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-sm bg-navy px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-institutional"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
