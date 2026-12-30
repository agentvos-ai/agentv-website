import React, { useState } from 'react';

interface BuyerPersona {
  readonly id: string;
  readonly role: string;
  readonly outcome: string;
  readonly focus: string;
  readonly ctaLabel: string;
  readonly href: string;
}

const BUYER_PERSONAS: readonly BuyerPersona[] = [
  {
    id: 'cio',
    role: 'CIO / CTO / CAIO',
    outcome: 'Accelerate pilot-to-production approvals without compromising operational integrity.',
    focus: 'Standardized release readiness across business units with clear executive visibility into workflow reliability.',
    ctaLabel: 'Explore production readiness',
    href: '/solutions/production-readiness',
  },
  {
    id: 'ciso',
    role: 'CISO',
    outcome: 'Validate policy boundaries, identity, tool access, and adversarial resilience.',
    focus: 'Enforce policy-based access control, test privilege escalation paths, and isolate execution inside customer VPCs.',
    ctaLabel: 'Visit Trust Center',
    href: '/trust-security',
  },
  {
    id: 'cro',
    role: 'CRO / Compliance',
    outcome: 'Obtain traceable evidence of control effectiveness and human oversight.',
    focus: 'Configurable compliance packs, human-in-the-loop approval trails, and automated GRC evidence delivery.',
    ctaLabel: 'Explore compliance assurance',
    href: '/solutions/risk-compliance',
  },
  {
    id: 'platform',
    role: 'Head of AI / Platform Engineering',
    outcome: 'Standardize verification across agents, frameworks, and environments.',
    focus: 'Unified runtime and control plane supporting LangGraph, CrewAI, AutoGen, Claude, Gemini, and OpenAI workflows.',
    ctaLabel: 'Explore platform architecture',
    href: '/platform',
  },
  {
    id: 'devsecops',
    role: 'DevSecOps / QA',
    outcome: 'Convert workflow verification into enforceable CI/CD release gates.',
    focus: 'Bind release approvals to specific agent versions and automatically block regressions before deployment.',
    ctaLabel: 'See CI/CD release gating',
    href: '/solutions/production-readiness#release-gating',
  },
  {
    id: 'coo',
    role: 'COO / Process Owner',
    outcome: 'Protect business outcomes and prevent costly operational remediation.',
    focus: 'Verify that autonomous workflows update ERP, CRM, EHR, and billing records accurately before customer or partner impact.',
    ctaLabel: 'See workflow verification',
    href: '/how-verification-works',
  },
  {
    id: 'cfo',
    role: 'CFO / Finance',
    outcome: 'Protect ROI on agentic AI investments and prevent financial exposure.',
    focus: 'Move stalled pilots into production with measurable validation efficiency, avoiding duplicate disbursements and unbudgeted remediation.',
    ctaLabel: 'Explore ROI & risk model',
    href: '/resources#assessments',
  },
  {
    id: 'audit',
    role: 'Internal Audit',
    outcome: 'Independently inspect signed evidence, approval history, and artifact custody.',
    focus: 'Deterministic replay, WORM-ready storage under configured retention controls, and offline verification of Ed25519 / SHA3-256 / configurable ML-DSA-65 bundles.',
    ctaLabel: 'Inspect sample report',
    href: '/resources#sample-certificate',
  },
];

export const BuyerPersonaMatrix: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(BUYER_PERSONAS[0].id);
  const activePersona = BUYER_PERSONAS.find((p) => p.id === selectedId) ?? BUYER_PERSONAS[0];

  return (
    <section
      aria-label="Enterprise Buyer Outcomes by Role"
      className="bg-surface-muted text-ink-primary py-14 lg:py-16 border-b border-border-light font-sans"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-border-light text-brand-blue font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            Enterprise Stakeholders
          </span>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary leading-tight mb-3">
            Built for every enterprise release and risk stakeholder
          </h2>

          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            AgentV aligns technology, security, risk, and audit teams around a single verifiable release decision.
          </p>
        </div>

        {/* Compact Stakeholder Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select enterprise stakeholder role"
          className="flex flex-wrap items-center justify-center gap-2 mb-6"
        >
          {BUYER_PERSONAS.map((persona) => {
            const isSelected = persona.id === activePersona.id;
            return (
              <button
                key={persona.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedId(persona.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors border ${
                  isSelected
                    ? 'bg-surface-navy text-white border-surface-navy shadow-sm'
                    : 'bg-white text-ink-secondary border-border-light hover:border-border-light-strong hover:text-ink-primary'
                }`}
              >
                {persona.role}
              </button>
            );
          })}
        </div>

        {/* Single Focused Stakeholder Outcome Card */}
        <div
          role="tabpanel"
          className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center px-2.5 py-1 rounded bg-surface-subtle border border-border-light text-xs font-mono font-semibold text-ink-primary">
              {activePersona.role}
            </span>
            <h3 className="text-xl font-bold text-ink-primary leading-snug">
              {activePersona.outcome}
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {activePersona.focus}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 shrink-0">
            <a
              href={activePersona.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
            >
              <span>{activePersona.ctaLabel}</span>
              <span>→</span>
            </a>
            <a
              href="/how-verification-works"
              className="text-xs font-medium text-brand-emerald hover:underline"
            >
              Explore the 5-stage assurance lifecycle →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuyerPersonaMatrix;
