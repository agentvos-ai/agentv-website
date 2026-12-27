import React, { useEffect } from 'react';

export const ProductionReadiness: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.title = 'AgentV | Pre-Deployment Verification & CI/CD Release Gating';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      {/* Deep Navy Hero */}
      <section className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
            Pre-Deployment Verification &amp; Release Gating
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5 max-w-3xl mx-auto">
            Accelerate pilot-to-production approvals with verifiable release gates
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8">
            Give CIO, CISO, and platform engineering teams a deterministic pre-deployment gate that verifies downstream business outcomes before autonomous agents reach production.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/book-demo"
              className="px-6 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
            >
              Request enterprise demo
            </a>
            <a
              href="/resources#sample-certificate"
              className="px-6 py-3.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay text-sm font-medium transition-colors"
            >
              View sample release report
            </a>
            <a
              href="/resources#assessments"
              className="px-6 py-3.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright hover:bg-surface-navy-overlay text-sm font-medium transition-colors"
            >
              Run readiness assessment
            </a>
          </div>
        </div>
      </section>

      {/* White: Why Pilots Stall */}
      <section className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-muted border border-border-light rounded-xl p-6">
              <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">01 · Outcome Parity</span>
              <h2 className="text-xl font-bold text-ink-primary mb-2">Verify actual business state</h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Confirm that CRM, ERP, EHR, or ledger records match policy expectations—rather than trusting agent-reported success.
              </p>
            </div>
            <div className="bg-surface-muted border border-border-light rounded-xl p-6">
              <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">02 · Version Binding</span>
              <h2 className="text-xl font-bold text-ink-primary mb-2">Bind evidence to releases</h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Every release approval is cryptographically bound to the exact agent version, prompt, and tool schema under test.
              </p>
            </div>
            <div className="bg-surface-muted border border-border-light rounded-xl p-6">
              <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">03 · Governance Alignment</span>
              <h2 className="text-xl font-bold text-ink-primary mb-2">Unblock security &amp; risk boards</h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Replace ad-hoc manual review meetings with repeatable, signed pre-deployment verification bundles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Off-White: CI/CD Release Gating (#release-gating) */}
      <section id="release-gating" className="bg-surface-muted py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-border-light rounded-2xl p-8 shadow-sm">
            <span className="font-mono text-xs font-semibold text-brand-blue uppercase tracking-wider block mb-2">
              CI/CD Release Gating
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink-primary mb-4">
              Enforceable release criteria in your deployment pipeline
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-6">
              Convert business workflow verification into automated pass/fail release gates. When a model update, prompt edit, or tool schema change introduces silent state divergence or policy violations, AgentV blocks deployment and produces a signed diagnostic bundle.
            </p>
            <div className="p-4 rounded-xl bg-surface-navy text-slate-200 font-mono text-xs overflow-x-auto">
              <pre>{`CI/CD Release Gate · Agent v2.4.1-rc3 · Suite: Enterprise Release Pack
[PASS] Downstream State Parity (24/24 scenarios)
[FAIL] Policy Boundary: Clinician sign-off token missing on adverse determination
VERDICT: RELEASE BLOCKED · Signed Evidence Bundle: evb-98143.json`}</pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductionReadiness;
