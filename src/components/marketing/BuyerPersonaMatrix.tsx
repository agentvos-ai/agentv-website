import React from 'react';

interface BuyerPersona {
  readonly role: string;
  readonly outcome: string;
  readonly focus: string;
  readonly ctaLabel: string;
  readonly href: string;
}

const BUYER_PERSONAS: readonly BuyerPersona[] = [
  {
    role: 'CIO / CTO / CAIO',
    outcome: 'Accelerate pilot-to-production approvals without compromising operational integrity.',
    focus: 'Standardized release readiness across business units with clear executive visibility into workflow reliability.',
    ctaLabel: 'Explore production readiness',
    href: '/solutions/production-readiness',
  },
  {
    role: 'CISO',
    outcome: 'Validate policy boundaries, identity, tool access, and adversarial resilience.',
    focus: 'Enforce policy-based access control, test privilege escalation paths, and isolate execution inside customer VPCs.',
    ctaLabel: 'Visit Trust Center',
    href: '/trust-security',
  },
  {
    role: 'CRO / Compliance',
    outcome: 'Obtain traceable evidence of control effectiveness and human oversight.',
    focus: 'Configurable compliance packs, human-in-the-loop approval trails, and automated GRC evidence delivery.',
    ctaLabel: 'Explore compliance assurance',
    href: '/solutions/risk-compliance',
  },
  {
    role: 'Head of AI / Platform Engineering',
    outcome: 'Standardize verification across agents, frameworks, and environments.',
    focus: 'Unified runtime and control plane supporting LangGraph, CrewAI, AutoGen, Claude, Gemini, and OpenAI workflows.',
    ctaLabel: 'Explore platform architecture',
    href: '/platform',
  },
  {
    role: 'DevSecOps / QA',
    outcome: 'Convert workflow verification into enforceable CI/CD release gates.',
    focus: 'Bind release approvals to specific agent versions and automatically block regressions before deployment.',
    ctaLabel: 'See CI/CD release gating',
    href: '/solutions/production-readiness#release-gating',
  },
  {
    role: 'Internal Audit',
    outcome: 'Independently inspect signed evidence, approval history, and artifact custody.',
    focus: 'Deterministic replay, WORM-ready storage, and offline verification of Ed25519 / SHA3-256 / ML-DSA-65 bundles.',
    ctaLabel: 'Inspect sample report',
    href: '/resources#sample-certificate',
  },
];

export const BuyerPersonaMatrix: React.FC = () => {
  return (
    <section
      aria-label="Enterprise Buyer Outcomes by Role"
      className="bg-surface-muted text-ink-primary py-16 lg:py-24 border-b border-border-light font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-border-light text-brand-blue font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            Enterprise Stakeholders
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary leading-tight mb-4">
            Built for every enterprise release and risk stakeholder
          </h2>

          <p className="text-base text-ink-secondary leading-relaxed">
            AgentV aligns technology, security, risk, and audit teams around a single verifiable release decision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUYER_PERSONAS.map((persona) => (
            <div
              key={persona.role}
              className="bg-white border border-border-light rounded-xl p-6 shadow-sm flex flex-col justify-between hover:border-border-light-strong transition-colors"
            >
              <div>
                <div className="inline-flex items-center px-2.5 py-1 rounded bg-surface-subtle border border-border-light text-xs font-mono font-semibold text-ink-primary mb-4">
                  {persona.role}
                </div>
                <h3 className="text-lg font-bold text-ink-primary leading-snug mb-2.5">
                  {persona.outcome}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mb-6">
                  {persona.focus}
                </p>
              </div>

              <div className="pt-4 border-t border-border-light">
                <a
                  href={persona.href}
                  className="text-xs font-semibold text-brand-emerald hover:text-ink-primary transition-colors inline-flex items-center gap-1"
                >
                  <span>{persona.ctaLabel}</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuyerPersonaMatrix;
