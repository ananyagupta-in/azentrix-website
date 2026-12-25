"use client";

import { CheckCircle2, Lock, Shield, SlidersHorizontal, Sparkles } from "lucide-react";
import { useState } from "react";

/**
 * Conceptual AI & Machine Learning interface mockup.
 * No invented metrics, client names, or live product claims.
 */
export function AiModelWorkbenchMockup({ compact = false }: { compact?: boolean }) {
  const stages = [
    { name: "Data Ingestion", role: "Structured input validation", state: "Ready" },
    { name: "Model Pipeline", role: "Predictive evaluation stage", state: "Configured" },
    { name: "Review Layer", role: "Human-in-the-loop check", state: "Enabled" },
    { name: "Output API", role: "System integration boundary", state: "Active" },
  ];

  return (
    <div
      className="overflow-hidden rounded-sm border border-border bg-white shadow-[0_12px_32px_rgba(20,45,78,0.06)]"
      aria-label="Conceptual AI and machine learning interface preview"
    >
      <div className="flex items-center justify-between border-b border-border bg-offwhite px-3.5 py-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-institutional" />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-navy">
            AI Pipeline Interface
          </span>
        </div>
        <span className="rounded-xs border border-border bg-white px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-slate-blue">
          Conceptual Preview
        </span>
      </div>

      <div className={compact ? "p-4" : "p-5"}>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-navy">Workflow Stage Configuration</p>
          <span className="font-mono text-[10px] text-slate-blue">Template View</span>
        </div>

        <div className="space-y-2">
          {stages.map((stage, idx) => (
            <div
              key={stage.name}
              className="flex items-center justify-between rounded-xs border border-border-subtle bg-offwhite/45 px-3 py-2.5"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] font-medium text-institutional">
                  0{idx + 1}
                </span>
                <div>
                  <p className="text-xs font-medium text-navy">{stage.name}</p>
                  <p className="text-[11px] text-slate-blue">{stage.role}</p>
                </div>
              </div>
              <span className="rounded-xs border border-border bg-white px-2 py-0.5 font-mono text-[10px] text-navy">
                {stage.state}
              </span>
            </div>
          ))}
        </div>

        {/* Minimal visual signal bar */}
        <div className="mt-4 border-t border-border-subtle pt-3">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.08em] text-slate-blue">
            <span>Conceptual Architecture</span>
            <span>No live data</span>
          </div>
          <div className="mt-2 grid grid-cols-12 gap-1">
            {[40, 62, 50, 74, 60, 82, 58, 70, 88, 66, 78, 54].map((h, i) => (
              <div
                key={i}
                className="flex h-10 items-end rounded-[1px] bg-offwhite"
              >
                <div
                  className={`w-full rounded-[1px] ${
                    i % 3 === 0 ? "bg-navy" : i % 2 === 0 ? "bg-institutional" : "bg-slate-blue/50"
                  }`}
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Conceptual Cybersecurity posture interface mockup.
 * No invented metrics, threat counts, or client claims.
 */
export function CybersecurityPostureMockup() {
  const layers = [
    { layer: "Identity & Access", control: "Role-based permission review", status: "Protected" },
    { layer: "Network Perimeter", control: "Boundary traffic inspection", status: "Monitored" },
    { layer: "Application Layer", control: "Input & session verification", status: "Enabled" },
    { layer: "Audit & Logging", control: "Event history retention", status: "Active" },
  ];

  return (
    <div
      className="overflow-hidden rounded-sm border border-border bg-white shadow-[0_12px_32px_rgba(20,45,78,0.06)]"
      aria-label="Conceptual cybersecurity interface preview"
    >
      <div className="flex items-center justify-between border-b border-border bg-offwhite px-3.5 py-2">
        <div className="flex items-center gap-2">
          <Shield className="h-3.5 w-3.5 text-institutional" />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-navy">
            Security Posture View
          </span>
        </div>
        <span className="rounded-xs border border-border bg-white px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-slate-blue">
          Conceptual Preview
        </span>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Access", val: "Scoped" },
            { label: "Detection", val: "Continuous" },
            { label: "Audit Trail", val: "Structured" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xs border border-border-subtle bg-offwhite p-2.5"
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-slate-blue">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-navy">{item.val}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-xs border border-border-subtle">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border-subtle bg-offwhite text-[9px] font-semibold uppercase tracking-[0.1em] text-slate-blue">
              <tr>
                <th className="px-3 py-2">Control Layer</th>
                <th className="hidden px-3 py-2 sm:table-cell">Focus</th>
                <th className="px-3 py-2 text-right">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {layers.map((row) => (
                <tr key={row.layer}>
                  <td className="px-3 py-2.5 font-medium text-navy">{row.layer}</td>
                  <td className="hidden px-3 py-2.5 text-slate-blue sm:table-cell">
                    {row.control}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <span className="inline-flex items-center gap-1 rounded-xs bg-offwhite px-2 py-0.5 font-mono text-[10px] text-institutional">
                      <Lock className="h-2.5 w-2.5" />
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive conceptual Privacy & Consent management interface (DPDP-aligned concept).
 * Explicitly labeled as a conceptual demonstration — not legal advice or a certified product.
 */
export function ConsentGovernanceMockup() {
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    personalization: false,
  });

  function toggle(key: "analytics" | "personalization") {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div
      className="overflow-hidden rounded-sm border border-border bg-white shadow-[0_12px_32px_rgba(20,45,78,0.06)]"
      aria-label="Conceptual privacy and consent management interface preview"
    >
      <div className="flex items-center justify-between border-b border-border bg-offwhite px-4 py-2.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-institutional" />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-navy">
            Privacy &amp; Consent Interface
          </span>
        </div>
        <span className="rounded-xs border border-border bg-white px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-slate-blue">
          Conceptual Preview
        </span>
      </div>

      <div className="p-5">
        <p className="text-xs font-semibold text-navy">
          Data Transparency &amp; Preference Controls
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-blue">
          Illustrative interface concept showing clear notice states and optional
          preference toggles. Not legal advice or certification.
        </p>

        <div className="mt-4 divide-y divide-border-subtle rounded-xs border border-border-subtle">
          <div className="flex items-center justify-between gap-4 px-3.5 py-3">
            <div>
              <p className="text-xs font-medium text-navy">Essential Operations</p>
              <p className="text-[11px] text-slate-blue">
                Core session continuity and security
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-institutional">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Always on
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 px-3.5 py-3">
            <div>
              <p className="text-xs font-medium text-navy">Usage Analytics</p>
              <p className="text-[11px] text-slate-blue">
                Aggregated interface diagnostics
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.analytics}
              aria-label="Toggle conceptual usage analytics preference"
              onClick={() => toggle("analytics")}
              className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                preferences.analytics ? "bg-institutional" : "bg-border"
              }`}
            >
              <span
                className={`block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                  preferences.analytics ? "translate-x-4.5" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 px-3.5 py-3">
            <div>
              <p className="text-xs font-medium text-navy">Service Personalization</p>
              <p className="text-[11px] text-slate-blue">
                Optional tailored workflow settings
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.personalization}
              aria-label="Toggle conceptual personalization preference"
              onClick={() => toggle("personalization")}
              className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                preferences.personalization ? "bg-institutional" : "bg-border"
              }`}
            >
              <span
                className={`block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                  preferences.personalization ? "translate-x-4.5" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
