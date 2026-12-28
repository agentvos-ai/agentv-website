import React, { useState, useCallback } from 'react';
import { Analytics } from '../../analytics/events';
import { subscribeToNewsletter } from '../../lib/submissions';

interface FooterLink {
  readonly label: string;
  readonly href: string;
  readonly badge?: string;
  readonly isExternal?: boolean;
}

interface FooterColumn {
  readonly title: string;
  readonly description?: string;
  readonly links: readonly FooterLink[];
}

const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: 'Platform',
    description: 'Runtime & Control Plane',
    links: [
      { label: 'Platform overview', href: '/platform' },
      { label: 'Verification Runtime (OSS)', href: '/platform#packaging', badge: 'Apache 2.0' },
      { label: 'Enterprise Control Plane', href: '/platform#capabilities' },
      { label: 'Integrations catalog', href: '/platform#connectors' },
      { label: 'How verification works', href: '/how-verification-works' },
      { label: 'Open-source GitHub', href: 'https://github.com/najeed/ai-agent-eval-harness', isExternal: true },
    ],
  },
  {
    title: 'Solutions',
    description: 'Release & Governance',
    links: [
      { label: 'Pre-deployment verification', href: '/solutions/production-readiness' },
      { label: 'Agent stress testing', href: '/solutions/continuous-assurance' },
      { label: 'CI/CD release gating', href: '/solutions/production-readiness#release-gating' },
      { label: 'Compliance assurance', href: '/solutions/risk-compliance' },
      { label: 'Human oversight', href: '/solutions/risk-compliance#human-oversight' },
    ],
  },
  {
    title: 'Industries',
    description: 'Regulated Workflows',
    links: [
      { label: 'Healthcare: Providers & Payers', href: '/industries/healthcare' },
      { label: 'Insurance', href: '/industries/insurance' },
      { label: 'Banking & financial services', href: '/industries/financial-services' },
      { label: 'Telecom', href: '/industries/telecom' },
      { label: 'Critical infrastructure', href: '/industries/critical-infrastructure' },
      { label: 'Public sector', href: '/industries/public-sector' },
    ],
  },
  {
    title: 'Trust Center',
    description: 'Security & Evidence',
    links: [
      { label: 'Enterprise Trust Center', href: '/trust-security' },
      { label: 'Cryptographic assurance', href: '/trust-security#security' },
      { label: 'Compliance & controls', href: '/trust-security#compliance' },
      { label: 'Architecture readiness', href: '/trust-security#qualification' },
      { label: 'Sample verification report', href: '/resources#sample-certificate' },
    ],
  },
  {
    title: 'Resources & Company',
    description: 'Research & Advisory',
    links: [
      { label: 'Research & insights', href: '/insights' },
      { label: 'Collateral & briefs', href: '/resources' },
      { label: 'Documentation', href: '/docs' },
      { label: 'Partner ecosystem', href: '/partners' },
      { label: 'About AgentV', href: '/company' },
      { label: 'Book enterprise demo', href: '/book-demo' },
    ],
  },
];

export const Footer: React.FC = () => {
  const [emailInput, setEmailInput] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');
  const [subscriptionState, setSubscriptionState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [subscriptionError, setSubscriptionError] = useState<string | null>(null);

  const handleLinkClick = useCallback((navItem: string, destinationUrl: string) => {
    Analytics.trackNavigationClick({
      navItem,
      destinationUrl,
      navigationSurface: 'footer_directory',
    });
  }, []);

  const handleDemoClick = useCallback(() => {
    Analytics.trackDemoRequest({
      ctaLocation: 'footer',
      personaTier: 'general_enterprise',
    });
    handleLinkClick('footer_cta_book_demo', '/book-demo');
  }, [handleLinkClick]);

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) return;
    setSubscriptionError(null);
    setSubscriptionState('submitting');

    const result = await subscribeToNewsletter({
      email: emailInput,
      source: 'Website Footer',
      _hp: honeypot,
    });

    if (result.success) {
      setSubscriptionState('success');
      setEmailInput('');
    } else {
      setSubscriptionState('error');
      setSubscriptionError(result.error || 'Subscription failed.');
    }
  };

  return (
    <footer aria-labelledby="footer-heading" className="bg-surface-navy text-slate-300 border-t border-border-navy font-sans">
      <h2 id="footer-heading" className="sr-only">
        AgentV Enterprise Platform Directory and Institutional Information
      </h2>

      {/* Top Executive Summary & Briefing Subscription */}
      <div className="border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-surface-navy-raised border border-border-navy text-brand-emerald-bright font-mono text-xs font-medium">
                The Independent Verification OS
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                Verify what an AI agent actually accomplished before production release.
              </h3>

              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                AgentV independently verifies downstream business outcomes, enforces CI/CD release criteria, and generates cryptographically signed evidence for enterprise risk and audit teams.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="/book-demo"
                  onClick={handleDemoClick}
                  className="flex-1 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-brand-emerald-bright text-surface-navy font-sans text-sm font-semibold hover:bg-white transition-colors"
                >
                  <span>Request enterprise demo</span>
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>

                <a
                  href="/resources#sample-certificate"
                  onClick={() => handleLinkClick('footer_sample_report', '/resources#sample-certificate')}
                  className="inline-flex items-center justify-center px-4 py-3 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay font-sans text-sm font-medium transition-colors"
                >
                  View verification report
                </a>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="mt-1 relative">
                <input
                  type="text"
                  name="_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="sr-only"
                />
                <div className="flex rounded-lg border border-border-navy bg-surface-navy-raised p-1 focus-within:border-brand-emerald-bright">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    data-clarity-mask="true"
                    required
                    placeholder="Subscribe to Risk Monitor briefings..."
                    disabled={subscriptionState === 'submitting' || subscriptionState === 'success'}
                    className="flex-1 bg-transparent px-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={subscriptionState === 'submitting' || subscriptionState === 'success'}
                    className="shrink-0 px-3.5 py-1.5 rounded-md bg-surface-navy-overlay hover:bg-brand-emerald text-white text-xs font-medium transition-colors disabled:opacity-50"
                  >
                    {subscriptionState === 'success' ? 'Subscribed' : subscriptionState === 'submitting' ? '...' : 'Subscribe'}
                  </button>
                </div>
                {subscriptionError && (
                  <p className="text-[11px] text-red-300 mt-1.5">{subscriptionError}</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Column Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="space-y-3">
              <div>
                <h4 className="text-xs font-semibold text-white tracking-wide uppercase">
                  {column.title}
                </h4>
                {column.description && (
                  <p className="text-xs text-slate-400 mt-0.5">
                    {column.description}
                  </p>
                )}
              </div>

              <ul className="space-y-2 text-xs">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.isExternal ? '_blank' : undefined}
                      rel={link.isExternal ? 'noopener noreferrer' : undefined}
                      onClick={() => handleLinkClick(`footer_${column.title}_${link.label}`, link.href)}
                      className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                    >
                      <span>{link.label}</span>

                      {link.badge && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-surface-navy-raised text-brand-emerald-bright border border-border-navy">
                          {link.badge}
                        </span>
                      )}

                      {link.isExternal && (
                        <svg className="w-3 h-3 text-slate-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Institutional Commitments & Cryptographic Primitives */}
      <div className="border-t border-b border-border-navy bg-surface-navy-raised/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 flex flex-wrap items-center gap-3 text-xs">
              <a
                href="https://advancedaisociety.org/proof-of-control#founding-contributors"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border-navy bg-surface-navy hover:border-brand-emerald-bright/50 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-brand-emerald-bright" />
                <span className="text-white font-medium">Founding Contributor · Advanced AI Society</span>
              </a>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border-navy bg-surface-navy">
                <div className="w-2 h-2 rounded-full bg-brand-emerald-bright" />
                <span className="text-white font-medium">EU AI Pact Signatory</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border-navy bg-surface-navy">
                <div className="w-2 h-2 rounded-full bg-brand-emerald-bright" />
                <span className="text-white font-medium">Futurium Apply AI Alliance</span>
              </div>
            </div>

            <div className="md:col-span-4 flex md:justify-end items-center gap-3 text-xs text-slate-300">
              <div className="flex flex-col md:items-end">
                <span className="text-brand-emerald-bright font-semibold">Quantum-Resistant Audit Evidence</span>
                <span className="text-[11px] text-slate-400">Tamper-proof records · Post-quantum ready (NIST ML-DSA-65)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Disclaimer & Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-border-navy bg-surface-navy-raised/60 text-xs text-slate-300 leading-relaxed">
            <span className="text-white font-semibold">Statutory &amp; Evidentiary Notice:</span>{' '}
            AgentV provides independent technical verification and release assurance infrastructure for autonomous systems. Regulatory control mappings, industry governance frameworks (such as the NAIC Model Bulletin, Dec. 2023), and cryptographically signed replay records are designed to support enterprise audit, risk governance, and security reviews. Technical verification does not constitute legal advice or accredited regulatory certification.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs text-slate-400">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-border-navy bg-[#05080b] flex items-center justify-center shrink-0">
                <img src="/favicon.png" alt="AgentV" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-white tracking-tight text-sm">Agent<span className="text-brand-emerald-bright">V</span></span>
              <span>·</span>
              <span>&copy; {new Date().getFullYear()} AgentV, Inc. All rights reserved.</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <a
                href="/privacy"
                onClick={() => handleLinkClick('legal_privacy', '/privacy')}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <span>·</span>
              <a
                href="/terms"
                onClick={() => handleLinkClick('legal_terms', '/terms')}
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </a>
              <span>·</span>
              <a
                href="/trust-security"
                onClick={() => handleLinkClick('legal_trust', '/trust-security')}
                className="hover:text-white transition-colors"
              >
                Enterprise Trust Center
              </a>
              <span>·</span>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('agentv:open-consent-modal'));
                  }
                }}
                className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none"
              >
                Cookie Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
