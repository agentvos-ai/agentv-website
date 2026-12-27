import React, { useEffect } from 'react';

export const Company: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | About AgentV & Independent Verification';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      <section className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
            About AgentV
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5 max-w-3xl mx-auto">
            Independent verification and release assurance for enterprise AI
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            AgentV builds the independent verification infrastructure that lets enterprise technology, security, risk, and audit leaders move autonomous AI from pilot to production with evidence.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-surface-muted border border-border-light rounded-xl p-7">
            <h2 className="text-xl font-bold text-ink-primary mb-3">Our Core Thesis</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Enterprises cannot rely on AI agents to grade their own work. AgentV verifies what an AI agent actually accomplished in downstream systems of record—independently of what the agent reported accomplishing.
            </p>
          </div>
          <div className="bg-surface-muted border border-border-light rounded-xl p-7">
            <h2 className="text-xl font-bold text-ink-primary mb-3">Open-Core Commitment</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              The AgentV Runtime is open source under Apache 2.0 so engineering teams can author scenarios and verify state locally, while the Enterprise Control Plane delivers release gating, compliance automation, and cryptographic audit custody at scale.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;
