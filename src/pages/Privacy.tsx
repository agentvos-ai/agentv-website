import React, { useEffect } from 'react';

export const Privacy: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | Privacy Policy';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="font-mono text-xs font-semibold text-brand-emerald uppercase tracking-wider">
          Legal &amp; Privacy
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink-primary">Privacy Policy</h1>
        <p className="text-sm text-ink-muted font-mono">Last updated: December 27, 2026</p>
        <p className="text-base text-ink-secondary leading-relaxed">
          AgentV, Inc. respects enterprise data sovereignty and individual privacy. We collect only the contact details voluntarily submitted through demo and briefing request forms, along with strictly necessary session cookies and consent-gated telemetry.
        </p>
        <p className="text-base text-ink-secondary leading-relaxed">
          We never sell personal data or use customer verification traces to train third-party foundation models. For privacy inquiries or cookie preference updates, use the Cookie Preferences control in the site footer.
        </p>
      </div>
    </div>
  );
};

export default Privacy;
