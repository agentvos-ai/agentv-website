import React, { useEffect } from 'react';

export const RiskCompliance: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.title = 'AgentV | Compliance Assurance & Human Oversight';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      <section className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
            Compliance Assurance &amp; Human Oversight
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5 max-w-3xl mx-auto">
            Traceable evidence of control effectiveness and human oversight
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8">
            Apply configurable compliance packs, enforce human-in-the-loop approvals for consequential decisions, and deliver signed evidence to GRC systems.
          </p>
          <a
            href="/book-demo"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
          >
            Request compliance walkthrough
          </a>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-muted border border-border-light rounded-xl p-6">
            <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">Compliance Packs</span>
            <h2 className="text-xl font-bold text-ink-primary mb-2">Configurable statutory controls</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Pre-built compliance packs aligned with CMS-0057-F, FINRA 3110/4511, NAIC Model Bulletin (Dec. 2023), HIPAA, and NIST AI RMF.
            </p>
          </div>
          <div className="bg-surface-muted border border-border-light rounded-xl p-6">
            <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">GRC Automation</span>
            <h2 className="text-xl font-bold text-ink-primary mb-2">Evidence delivery to GRC</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Deliver control verification artifacts directly to Vanta, Drata, Sprinto, and Secureframe with clear audit attribution.
            </p>
          </div>
          <div className="bg-surface-muted border border-border-light rounded-xl p-6">
            <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">Audit Vault</span>
            <h2 className="text-xl font-bold text-ink-primary mb-2">Offline-verifiable custody</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Ed25519, SHA3-256, and ML-DSA-65 signed bundles stored in WORM-compatible object storage for independent audit inspection.
            </p>
          </div>
        </div>
      </section>

      <section id="human-oversight" className="bg-surface-muted py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-border-light rounded-2xl p-8 shadow-sm">
            <span className="font-mono text-xs font-semibold text-brand-blue uppercase tracking-wider block mb-2">
              Human Oversight
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink-primary mb-4">
              Structured human-in-the-loop approvals bound to evidence
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-6">
              When pre-deployment verification flags high-consequence boundary conditions—such as healthcare adverse determinations, delegated claims authority limits, or privilege escalations—AgentV routes release sign-off to designated reviewers in Slack, PagerDuty, or Jira and binds their approval to the immutable audit record.
            </p>
            <a
              href="/trust-security"
              className="text-sm font-semibold text-brand-emerald hover:underline"
            >
              Inspect governance &amp; RBAC architecture in Trust Center →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RiskCompliance;
