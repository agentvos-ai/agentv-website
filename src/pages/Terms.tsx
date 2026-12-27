import React, { useEffect } from 'react';

export const Terms: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | Terms of Service';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="font-mono text-xs font-semibold text-brand-emerald uppercase tracking-wider">
          Legal &amp; Governance
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink-primary">Terms of Service</h1>
        <p className="text-sm text-ink-muted font-mono">Last updated: December 27, 2026</p>
        <p className="text-base text-ink-secondary leading-relaxed">
          AgentV provides independent technical verification and release assurance infrastructure for autonomous AI systems. Open-source components in the AgentV Runtime are licensed under the Apache 2.0 License; Enterprise Control Plane deployments are governed by executed Master Services Agreements (MSA).
        </p>
        <p className="text-base text-ink-secondary leading-relaxed">
          Technical verification reports, compliance control mappings, and cryptographic evidence bundles are designed to support internal audit, security, and risk governance reviews and do not constitute formal legal advice or accredited regulatory certification.
        </p>
      </div>
    </div>
  );
};

export default Terms;
