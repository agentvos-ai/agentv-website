import React, { useState, useEffect } from 'react';
import { RiskMonitorFeed } from '../components/marketing/RiskMonitorFeed';

export const RiskMonitor: React.FC = () => {
  const [selectedAudience, setSelectedAudience] = useState<string>('All');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | Intelligence Hub & Enterprise AI Risk Monitor';
    }
  }, []);

  const featuredGuides = [
    {
      title: 'Enterprise AI Release Assurance: 2027 Buyer\'s Guide',
      audience: 'Executive',
      published: 'Dec 2026',
      updated: 'Dec 27, 2026',
      methodology: 'End-to-End Evidence Chain & Safety Floor',
      href: '/documents/enterprise-ai-release-assurance-2027-buyers-guide.html',
    },
    {
      title: 'Post-Quantum Cryptography for AI Verification Evidence',
      audience: 'Security',
      published: 'Nov 2026',
      updated: 'Dec 27, 2026',
      methodology: 'Ed25519 + NIST FIPS 204 (ML-DSA-65) & ZES',
      href: '/documents/post-quantum-cryptography-ai-verification-evidence.html',
    },
    {
      title: 'Regulatory Control Mapping & Healthcare Agent Verification',
      audience: 'Compliance',
      published: 'Dec 2026',
      updated: 'Dec 27, 2026',
      methodology: 'NIST AI 100-1 WSM & CMS-0057-F Crosswalk',
      href: '/documents/regulatory-control-mapping-and-healthcare-verification-guide.html',
    },
  ].filter((g) => selectedAudience === 'All' || g.audience === selectedAudience);

  return (
    <div className="bg-white text-ink-primary font-sans">
      <section className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
            Intelligence Hub · 2027 Edition
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5 max-w-3xl mx-auto">
            Research, regulatory guidance, and agent failure intelligence
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Strategic and technical research with explicit publication dates, update timestamps, and methodology references.
          </p>
        </div>
      </section>

      <section className="bg-surface-muted py-12 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-ink-primary">Featured 2027 Research &amp; Guides</h2>
            <div className="flex flex-wrap gap-2">
              {['All', 'Executive', 'Security', 'Compliance'].map((aud) => (
                <button
                  key={aud}
                  type="button"
                  onClick={() => setSelectedAudience(aud)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedAudience === aud
                      ? 'bg-surface-navy text-white'
                      : 'bg-white text-ink-secondary border border-border-light'
                  }`}
                >
                  {aud}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGuides.map((guide) => (
              <a
                key={guide.title}
                href={guide.href}
                className="bg-white border border-border-light hover:border-border-light-strong rounded-xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-brand-emerald bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 inline-block mb-3">
                    {guide.audience}
                  </span>
                  <h3 className="text-lg font-bold text-ink-primary mb-3">{guide.title}</h3>
                </div>
                <div className="text-[11px] font-mono text-ink-muted space-y-1 pt-3 border-t border-border-light">
                  <div>Published: {guide.published} · Updated: {guide.updated}</div>
                  <div>Methodology: {guide.methodology}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <RiskMonitorFeed />
    </div>
  );
};

export default RiskMonitor;
