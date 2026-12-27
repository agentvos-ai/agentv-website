import React, { useState } from 'react';
import { RISK_MONITOR_ENTRIES } from '../../content/risk_monitor';

interface RiskMonitorAnalyticsParams {
  readonly action: 'filter_sector' | 'inspect_entry';
  readonly entryId?: string;
  readonly sectorFilter?: string;
}

const RiskMonitorAnalytics = {
  trackInteraction: (params: RiskMonitorAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'risk_monitor_feed_interaction', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'risk_monitor_feed_interaction', payload: params },
        })
      );
    }
  },
};

const SECTOR_TABS = [
  'All Sectors',
  'Healthcare',
  'Financial Services',
  'Insurance',
  'Critical Infrastructure',
  'Cross-Industry',
] as const;

export const RiskMonitorFeed: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<string>('All Sectors');

  const filteredEntries = RISK_MONITOR_ENTRIES.filter((entry) => {
    if (selectedSector === 'All Sectors') return true;
    return entry.sector === selectedSector;
  });

  const handleSectorFilter = (sector: string) => {
    setSelectedSector(sector);
    RiskMonitorAnalytics.trackInteraction({
      action: 'filter_sector',
      sectorFilter: sector,
    });
  };

  return (
    <section
      aria-label="Intelligence Hub Preview"
      className="bg-white text-ink-primary py-16 lg:py-24 border-b border-border-light font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-muted border border-border-light text-brand-emerald font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            Intelligence Hub
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary leading-tight mb-4">
            Research on agent failure modes and regulatory controls
          </h2>

          <p className="text-base text-ink-secondary leading-relaxed">
            Ongoing analysis of state divergence, release governance, and statutory expectations classified by evidence type.
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 px-2">
          {SECTOR_TABS.map((tab) => {
            const isSelected = selectedSector === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleSectorFilter(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-surface-navy text-white font-semibold'
                    : 'bg-surface-muted text-ink-secondary hover:text-ink-primary border border-border-light'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              onClick={() =>
                RiskMonitorAnalytics.trackInteraction({
                  action: 'inspect_entry',
                  entryId: entry.id,
                })
              }
              className="bg-surface-muted border border-border-light hover:border-border-light-strong rounded-xl p-6 shadow-sm flex flex-col justify-between transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
                  <span
                    className={`font-mono text-[11px] font-semibold uppercase px-2.5 py-1 rounded border ${
                      entry.taxonomyBadge === 'Verified Incident'
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : entry.taxonomyBadge === 'Regulation / Guidance'
                        ? 'bg-blue-50 text-brand-blue border-blue-200'
                        : entry.taxonomyBadge === 'Research Finding'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-emerald-50 text-brand-emerald border-emerald-200'
                    }`}
                  >
                    {entry.taxonomyBadge}
                  </span>

                  <div className="flex items-center gap-2 text-xs text-ink-muted font-mono">
                    <span>{entry.sector}</span>
                    <span>·</span>
                    <span>{entry.publicationDate}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-ink-primary group-hover:text-brand-emerald transition-colors mb-1.5 leading-snug">
                  <a href={`/insights/${entry.slug}`} className="hover:underline">
                    {entry.title}
                  </a>
                </h3>

                <div className="text-xs font-medium text-brand-emerald mb-3">
                  {entry.subtitle}
                </div>

                <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                  {entry.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-border-light flex items-center justify-between text-xs">
                <span className="text-ink-muted truncate max-w-[280px] font-mono">
                  Source: {entry.primarySource}
                </span>
                <a
                  href={`/insights/${entry.slug}`}
                  className="text-brand-emerald font-semibold shrink-0 hover:underline"
                >
                  Read analysis →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <a
            href="/insights"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-navy text-white text-sm font-semibold hover:bg-surface-navy-overlay transition-colors"
          >
            <span>Explore Intelligence Hub</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default RiskMonitorFeed;
