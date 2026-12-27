import React, { useState, useEffect } from 'react';
import {
  isConsentPending,
  getStoredConsent,
  acceptAllConsent,
  declineAllConsent,
  setConsentPreferences,
  type ConsentPreferences,
  DEFAULT_CONSENT_PREFERENCES,
} from '../../analytics/consent';

export const ConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(() => isConsentPending());
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState<ConsentPreferences>(
    () => getStoredConsent() ?? DEFAULT_CONSENT_PREFERENCES
  );

  useEffect(() => {
    const handleReopen = () => {
      const current = getStoredConsent() ?? DEFAULT_CONSENT_PREFERENCES;
      setPreferences(current);
      setShowPreferences(true);
      setIsVisible(true);
    };
    window.addEventListener('agentv:open-consent-modal', handleReopen);
    return () => window.removeEventListener('agentv:open-consent-modal', handleReopen);
  }, []);

  const handleAcceptAll = () => {
    acceptAllConsent();
    setIsVisible(false);
    setShowPreferences(false);
  };

  const handleDeclineAll = () => {
    declineAllConsent();
    setIsVisible(false);
    setShowPreferences(false);
  };

  const handleSavePreferences = () => {
    setConsentPreferences(preferences);
    setIsVisible(false);
    setShowPreferences(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Privacy & Cookie Preferences"
      role="region"
      className="fixed bottom-0 inset-x-0 z-50 p-3 sm:p-4 bg-white/95 backdrop-blur-lg border-t border-border-light shadow-2xl font-sans text-ink-primary"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="max-w-3xl space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-emerald" />
            <span className="font-mono text-xs font-semibold tracking-wider uppercase text-ink-primary">
              Enterprise Privacy &amp; Telemetry Control
            </span>
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
            We use strictly necessary cookies to operate this site. With your consent, we use privacy-respecting analytics to improve enterprise journeys. We never sell personal data or train models on your interactions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto shrink-0 justify-end">
          <button
            type="button"
            onClick={() => setShowPreferences(true)}
            className="px-3 py-2 rounded-lg border border-border-light text-xs font-medium text-ink-secondary hover:text-ink-primary hover:bg-surface-muted transition-colors"
          >
            Preferences
          </button>
          <button
            type="button"
            onClick={handleDeclineAll}
            className="px-3.5 py-2 rounded-lg border border-border-light text-xs font-medium text-ink-secondary hover:bg-surface-muted transition-colors"
          >
            Decline non-essential
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="px-4 py-2 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
          >
            Accept all
          </button>
        </div>
      </div>

      {showPreferences && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-navy/70 backdrop-blur-sm"
        >
          <div className="bg-white border border-border-light rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-light pb-3">
              <h3 id="consent-modal-title" className="text-lg font-bold text-ink-primary">
                Privacy &amp; Telemetry Settings
              </h3>
              <button
                type="button"
                onClick={() => setShowPreferences(false)}
                aria-label="Close preferences dialog"
                className="text-ink-muted hover:text-ink-primary p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-start justify-between gap-4 p-3 rounded-lg bg-surface-muted border border-border-light">
                <div>
                  <span className="font-semibold text-ink-primary block">Strictly Necessary / Functional</span>
                  <p className="text-ink-muted mt-0.5">
                    Essential for navigation, security headers, form routing, and session state.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-brand-emerald bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 shrink-0">
                  Always Active
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 p-3 rounded-lg bg-surface-muted border border-border-light">
                <div>
                  <span className="font-semibold text-ink-primary block">Analytics &amp; Performance</span>
                  <p className="text-ink-muted mt-0.5">
                    Measures user journey paths and performance telemetry. Input fields are masked.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-emerald"></div>
                </label>
              </div>

              <div className="flex items-start justify-between gap-4 p-3 rounded-lg bg-surface-muted border border-border-light">
                <div>
                  <span className="font-semibold text-ink-primary block">Marketing &amp; Attribution</span>
                  <p className="text-ink-muted mt-0.5">
                    Helps evaluate the effectiveness of enterprise briefs and documentation.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-emerald"></div>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-border-light">
              <button
                type="button"
                onClick={handleDeclineAll}
                className="px-3.5 py-2 rounded-lg border border-border-light text-xs font-medium text-ink-secondary hover:bg-surface-muted"
              >
                Decline all
              </button>
              <button
                type="button"
                onClick={handleSavePreferences}
                className="px-4 py-2 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
              >
                Save preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default ConsentBanner;
