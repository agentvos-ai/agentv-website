import React, { useState, useCallback } from 'react';
import { Analytics } from '../../analytics/events';
import { STANDARDS_AFFILIATIONS, type StandardsAffiliation } from '../../content/partners';

export const TrustStrip: React.FC = () => {
  const [selectedAffiliation, setSelectedAffiliation] = useState<StandardsAffiliation | null>(null);

  const handleInspect = useCallback((item: StandardsAffiliation) => {
    setSelectedAffiliation(item);
    Analytics.trackCustom('navigation_interaction', {
      action: 'trust_credential_inspected',
      credentialId: item.id,
      credentialType: 'institutional_signatory',
      credentialName: item.name,
    });
  }, []);

  return (
    <div
      aria-label="Open Standards and Institutional Commitments"
      className="bg-white text-ink-primary border-b border-border-light py-10 sm:py-12 font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border-light">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-emerald block mb-1">
              Open Standards &amp; Institutional Commitments
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-ink-primary tracking-tight">
              Standards contributions and policy commitments
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-ink-muted max-w-xl leading-relaxed">
            Public contributions and policy commitments advancing independent AI verification and auditability.
          </p>
        </div>

        {/* 3-Card Affiliations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6">
          {STANDARDS_AFFILIATIONS.map((item) => (
            <div
              key={item.id}
              className="bg-surface-muted border border-border-light hover:border-border-light-strong rounded-xl p-5 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-semibold text-brand-emerald bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                    {item.role}
                  </span>
                </div>

                <h3 className="text-base font-bold text-ink-primary mb-1">
                  {item.name}
                </h3>

                <div className="text-xs font-mono text-ink-muted mb-3">
                  {item.authority}
                </div>

                <p className="text-xs text-ink-secondary leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-border-light flex flex-wrap items-center justify-between gap-3">
                {item.href ? (
                  <>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-brand-emerald hover:underline inline-flex items-center gap-1"
                    >
                      <span>{item.linkLabel ?? 'Verify'}</span>
                      <span>↗</span>
                    </a>
                    {item.secondaryHref && (
                      <a
                        href={item.secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-ink-secondary hover:text-ink-primary hover:underline inline-flex items-center gap-1"
                      >
                        <span>{item.secondaryLabel}</span>
                        <span>↗</span>
                      </a>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleInspect(item)}
                    className="text-xs font-semibold text-brand-emerald hover:underline inline-flex items-center gap-1"
                  >
                    <span>View commitment</span>
                    <span>→</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Commitment Inspection Modal */}
        {selectedAffiliation && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-navy/70 backdrop-blur-sm"
            onClick={() => setSelectedAffiliation(null)}
          >
            <div
              className="bg-white border border-border-light rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between pb-3.5 border-b border-border-light">
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-emerald">
                    {selectedAffiliation.role} · {selectedAffiliation.authority}
                  </span>
                  <h3 id="credential-dialog-title" className="text-xl font-bold text-ink-primary mt-1">
                    {selectedAffiliation.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedAffiliation(null)}
                  aria-label="Close detail view"
                  className="p-1.5 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-muted transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="text-sm text-ink-secondary leading-relaxed">
                {selectedAffiliation.description}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAffiliation(null)}
                  className="px-4 py-2 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrustStrip;
