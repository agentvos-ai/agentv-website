import React, { useEffect } from 'react';

export const ContinuousAssurance: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.title = 'AgentV | Agent Stress Testing & Continuous Assurance';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      <section className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
            Risk-Adaptive Stress Testing
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5 max-w-3xl mx-auto">
            Expose silent workflow failures before model or prompt changes ship
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8">
            Comprehensive adversarial, operational, and regulatory stress-test suites expose silent workflow regressions before model or prompt updates ship.
          </p>
          <a
            href="/book-demo"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
          >
            Schedule stress-testing demo
          </a>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-muted border border-border-light rounded-xl p-6">
            <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">Operational Perturbations</span>
            <h2 className="text-xl font-bold text-ink-primary mb-2">Schema drift &amp; partial failures</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Simulate API timeouts, malformed tool payloads, stale retrieval data, and concurrency races inside isolated sandbox environments.
            </p>
          </div>
          <div className="bg-surface-muted border border-border-light rounded-xl p-6">
            <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">Adversarial Vectors</span>
            <h2 className="text-xl font-bold text-ink-primary mb-2">Privilege &amp; injection resilience</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Stress-test multi-turn context shifts, tool-argument injection, and unauthorized privilege escalation attempts.
            </p>
          </div>
          <div className="bg-surface-muted border border-border-light rounded-xl p-6">
            <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">Regulatory Stress Tests</span>
            <h2 className="text-xl font-bold text-ink-primary mb-2">Statutory edge-case testing</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Domain-specific compliance scenarios targeting ISO 20022 duplicate payments, HIPAA de-identification boundaries, FHIR synchronization drift, and TCPA consent bypass.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContinuousAssurance;
