"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";

const ENQUIRY_AREAS = [
  "AI & Machine Learning",
  "Custom Software Development",
  "AI-Powered Automation",
  "AI-Powered Analytics",
  "Cloud Solutions",
  "Cybersecurity Services",
  "Privacy Technology & DPDP Support",
];

export function BusinessEnquiryCta() {
  const [prepared, setPrepared] = useState(false);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState(ENQUIRY_AREAS[0]);
  const [notes, setNotes] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setPrepared(true);
  }

  return (
    <section id="enquiry" className="bg-offwhite py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 overflow-hidden rounded-sm border border-border bg-white lg:grid-cols-12">
          {/* Visual left panel */}
          <Reveal className="flex flex-col justify-between bg-offwhite/60 lg:col-span-5 lg:border-r lg:border-border">
            <div className="p-7 sm:p-10">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-institutional">
                07 / Business Enquiry
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.015em] text-navy sm:text-3xl">
                Start a conversation with Azentrix.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                Share your goals across AI, software engineering, automation,
                analytics, cloud, cybersecurity, or DPDP-aligned privacy
                technology.
              </p>
            </div>

            <div className="relative aspect-16/9 w-full overflow-hidden border-t border-border">
              <Image
                src="/images/editorial/digital-architecture.jpg"
                alt="Minimalist architectural studio"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Clean uncluttered form */}
          <Reveal delay={0.05} className="p-7 sm:p-10 lg:col-span-7">
            {prepared ? (
              <div
                role="status"
                className="flex h-full flex-col justify-center rounded-sm border border-border bg-offwhite p-8"
              >
                <div className="flex items-center gap-3 text-navy">
                  <CheckCircle2 className="h-5 w-5 text-institutional" />
                  <h3 className="text-lg font-semibold">Enquiry draft ready</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  Thank you, <span className="font-medium">{name}</span>. Your
                  enquiry regarding{" "}
                  <span className="font-medium text-navy">{scope}</span> has
                  been captured in this preview. Live delivery is not yet wired
                  to a backend email service—please configure your verified
                  contact endpoint before publishing.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setPrepared(false);
                      setName("");
                      setOrganization("");
                      setEmail("");
                      setNotes("");
                    }}
                    className="rounded-sm border border-border bg-white px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-offwhite"
                  >
                    Clear draft
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-medium text-navy"
                    >
                      Full Name <span className="text-institutional">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xs border border-border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-blue/70 focus:border-institutional focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-org"
                      className="block text-xs font-medium text-navy"
                    >
                      Organization
                    </label>
                    <input
                      id="enquiry-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company name"
                      className="mt-1.5 w-full rounded-xs border border-border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-blue/70 focus:border-institutional focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-medium text-navy"
                    >
                      Work Email <span className="text-institutional">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-xs border border-border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-blue/70 focus:border-institutional focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-scope"
                      className="block text-xs font-medium text-navy"
                    >
                      Area of Interest
                    </label>
                    <select
                      id="enquiry-scope"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className="mt-1.5 w-full rounded-xs border border-border bg-white px-3.5 py-2.5 text-sm text-navy focus:border-institutional focus:outline-none"
                    >
                      {ENQUIRY_AREAS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-xs font-medium text-navy"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe what you are building or exploring."
                    className="mt-1.5 w-full rounded-xs border border-border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-blue/70 focus:border-institutional focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-blue">
                    Preview form — connect backend email service before launch.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-institutional focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-institutional"
                  >
                    <span>Prepare enquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
