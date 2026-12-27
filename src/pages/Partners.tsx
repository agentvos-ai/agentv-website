import React, { useEffect } from 'react';
import { TrustStrip } from '../components/marketing/TrustStrip';

export const Partners: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | Open Standards, Alliances & Institutional Commitments';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      <section className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
            Alliances &amp; Standards
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5 max-w-3xl mx-auto">
            Open standards, foundation memberships, and policy commitments
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Contributing to open verification standards, decentralized trust infrastructure, and AI governance initiatives.
          </p>
        </div>
      </section>

      <div id="affiliations">
        <TrustStrip />
      </div>

      <section className="bg-surface-muted py-16 border-b border-border-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink-primary mb-4">
            Interested in partnering on enterprise AI release assurance?
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary mb-6">
            Connect with our team for system-integrator, cloud, or GRC integration alliances.
          </p>
          <a
            href="mailto:agentvos@agentvos.ai?subject=AgentV%20Partner%20Inquiry"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-surface-navy text-white text-sm font-semibold hover:bg-surface-navy-overlay transition-colors"
          >
            Contact partner team →
          </a>
        </div>
      </section>
    </div>
  );
};

export default Partners;
