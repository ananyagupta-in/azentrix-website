"use client";

import {
  CheckCircle2,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

type WorkspaceTab = "architecture" | "governance" | "pipelines";

interface ServiceModule {
  name: string;
  layer: string;
  environment: string;
  state: "Verified" | "Active" | "Staged";
}

const SERVICE_MODULES: ServiceModule[] = [
  {
    name: "Core API Gateway",
    layer: "Edge Routing",
    environment: "Production",
    state: "Active",
  },
  {
    name: "Identity & Policy Engine",
    layer: "Access Control",
    environment: "Production",
    state: "Verified",
  },
  {
    name: "Event Ingestion Bus",
    layer: "Data Pipeline",
    environment: "Staging",
    state: "Verified",
  },
  {
    name: "Audit & Ledger Store",
    layer: "Persistence",
    environment: "Production",
    state: "Active",
  },
];

const GOVERNANCE_CONTROLS = [
  {
    control: "Schema Contract Validation",
    scope: "Service Boundaries",
    status: "Enforced",
  },
  {
    control: "Role-Based Access Policy",
    scope: "Tenant Isolation",
    status: "Verified",
  },
  {
    control: "Immutable Change Audit",
    scope: "Configuration & Releases",
    status: "Enabled",
  },
];

const RELEASE_STAGES = [
  { stage: "Build & Static Analysis", detail: "Type-check & lint gate", done: true },
  { stage: "Integration Verification", detail: "API contract suite", done: true },
  { stage: "Infrastructure Plan", detail: "Immutable diff review", done: true },
  { stage: "Production Promotion", detail: "Controlled rollout", done: false },
];

export function ConceptualDashboard() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("architecture");

  const tabs: { id: WorkspaceTab; label: string; icon: typeof Layers }[] = [
    { id: "architecture", label: "System Topology", icon: Layers },
    { id: "governance", label: "Governance", icon: ShieldCheck },
    { id: "pipelines", label: "Release Gates", icon: GitBranch },
  ];

  return (
    <div
      className="overflow-hidden rounded-sm border border-border bg-white shadow-[0_18px_48px_rgba(20,45,78,0.08)]"
      aria-label="Conceptual enterprise software workbench interface preview"
    >
      {/* Top application chrome */}
      <div className="flex items-center justify-between border-b border-border bg-offwhite px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-xs bg-navy text-white">
            <Terminal className="h-3 w-3" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-wide text-navy">
            AZENTRIX WORKBENCH
          </span>
        </div>
        <span className="rounded-xs border border-border bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-blue">
          Conceptual Preview
        </span>
      </div>

      {/* Workspace sub-header & interactive view switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-white px-4 py-3">
        <div>
          <p className="text-xs font-semibold text-navy">
            Enterprise Platform Control Plane
          </p>
          <p className="text-[11px] text-slate-blue">
            Domain boundary, policy, and release readiness view
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Conceptual workbench views"
          className="inline-flex rounded-sm border border-border bg-offwhite p-0.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-1.5 rounded-xs px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                  isSelected
                    ? "bg-white text-navy shadow-2xs"
                    : "text-slate-blue hover:text-navy"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Workspace body */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left mini sidebar */}
        <aside className="border-b border-border-subtle bg-offwhite/60 p-4 md:col-span-4 md:border-r md:border-b-0">
          <p className="mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-blue">
            Environment Context
          </p>
          <div className="space-y-2.5">
            <div className="rounded-xs border border-border-subtle bg-white p-2.5">
              <p className="text-[11px] text-slate-blue">Target Architecture</p>
              <p className="mt-0.5 text-xs font-semibold text-navy">
                Multi-Region Core
              </p>
            </div>
            <div className="rounded-xs border border-border-subtle bg-white p-2.5">
              <p className="text-[11px] text-slate-blue">Access Model</p>
              <p className="mt-0.5 text-xs font-semibold text-navy">
                OIDC / Zero-Trust
              </p>
            </div>
            <div className="rounded-xs border border-border-subtle bg-white p-2.5">
              <p className="text-[11px] text-slate-blue">Deployment Mode</p>
              <p className="mt-0.5 text-xs font-semibold text-institutional">
                Blue-Green Verified
              </p>
            </div>
          </div>
        </aside>

        {/* Right main workspace panel */}
        <div className="p-4 md:col-span-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === "architecture" && (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-blue">
                    Registered Domain Services
                  </p>
                  <span className="font-mono text-[10px] text-institutional">
                    4 Modules
                  </span>
                </div>
                <div className="overflow-hidden rounded-xs border border-border-subtle">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border-subtle bg-offwhite text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-blue">
                      <tr>
                        <th className="px-3 py-2">Service</th>
                        <th className="hidden px-3 py-2 sm:table-cell">Layer</th>
                        <th className="px-3 py-2">Env</th>
                        <th className="px-3 py-2 text-right">State</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle bg-white">
                      {SERVICE_MODULES.map((mod) => (
                        <tr key={mod.name} className="hover:bg-offwhite/50">
                          <td className="px-3 py-2.5 font-medium text-navy">
                            {mod.name}
                          </td>
                          <td className="hidden px-3 py-2.5 text-slate-blue sm:table-cell">
                            {mod.layer}
                          </td>
                          <td className="px-3 py-2.5 font-mono text-[11px] text-ink">
                            {mod.environment}
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <span className="inline-flex items-center gap-1 rounded-xs bg-offwhite px-2 py-0.5 font-mono text-[10px] font-medium text-institutional">
                              <span className="h-1.5 w-1.5 rounded-full bg-institutional" />
                              {mod.state}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "governance" && (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-blue">
                    Architectural Policy Controls
                  </p>
                  <span className="font-mono text-[10px] text-institutional">
                    Policy Baseline
                  </span>
                </div>
                <div className="space-y-2.5">
                  {GOVERNANCE_CONTROLS.map((item) => (
                    <div
                      key={item.control}
                      className="flex items-center justify-between rounded-xs border border-border-subtle bg-white px-3 py-2.5"
                    >
                      <div>
                        <p className="text-xs font-medium text-navy">
                          {item.control}
                        </p>
                        <p className="text-[11px] text-slate-blue">
                          Scope: {item.scope}
                        </p>
                      </div>
                      <span className="rounded-xs border border-border bg-offwhite px-2 py-0.5 font-mono text-[10px] font-medium text-navy">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "pipelines" && (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-blue">
                    Release Verification Sequence
                  </p>
                  <span className="font-mono text-[10px] text-institutional">
                    Stage 3 of 4
                  </span>
                </div>
                <div className="space-y-2">
                  {RELEASE_STAGES.map((step) => (
                    <div
                      key={step.stage}
                      className="flex items-center justify-between rounded-xs border border-border-subtle bg-white px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            step.done ? "text-institutional" : "text-slate-blue/50"
                          }`}
                        />
                        <div>
                          <p className="text-xs font-medium text-navy">
                            {step.stage}
                          </p>
                          <p className="text-[11px] text-slate-blue">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-blue">
                        {step.done ? "Complete" : "Pending"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Bottom structural footer bar inside workbench */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 font-mono text-[10px] text-slate-blue">
            <span>SYS-SPEC · ENTERPRISE ARCHITECTURE VIEW</span>
            <span>NO LIVE TELEMETRY · CONCEPTUAL INTERFACE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
