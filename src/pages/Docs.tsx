import React, { useEffect } from 'react';

export const Docs: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | Documentation & Open-Source Runtime';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      <section className="bg-surface-navy text-white py-16 lg:py-20 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            Documentation · Open Source Runtime
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
            AgentV Runtime documentation
          </h1>
          <p className="text-base text-slate-300 max-w-2xl mx-auto mb-8">
            Author verification scenarios, assert downstream state parity, and run stress-testing suites locally or in CI/CD pipelines.
          </p>
          <a
            href="https://github.com/najeed/ai-agent-eval-harness"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
          >
            Explore GitHub Repository →
          </a>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 border-b border-border-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-surface-muted border border-border-light rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-ink-primary mb-3">Quickstart: Run State Verification</h2>
            <p className="text-sm text-ink-secondary mb-4">
              Install the open-source Apache 2.0 verification runtime and execute your first workflow state check:
            </p>
            <div className="p-4 rounded-xl bg-surface-navy text-slate-200 font-mono text-xs overflow-x-auto">
              <pre>{`pip install agentv
agentv init --template workflow-state-parity
agentv run scenarios/claims_adjudication.yaml --verify-state`}</pre>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-muted border border-border-light rounded-xl p-6">
              <h3 className="text-lg font-bold text-ink-primary mb-2">Scenario Authoring</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Define declarative preconditions, expected downstream database/API mutations, and policy invariants.
              </p>
            </div>
            <div className="bg-surface-muted border border-border-light rounded-xl p-6">
              <h3 className="text-lg font-bold text-ink-primary mb-2">Enterprise Control Plane</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Upgrade from local CLI runs to version-bound CI/CD release gates, compliance packs, and WORM audit custody.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Docs;
