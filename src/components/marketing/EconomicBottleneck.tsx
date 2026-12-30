import React from 'react';
import { Analytics } from '../../analytics/events';

const BottleneckAnalytics = {
  trackInteraction: (params: { readonly sectionId: string; readonly metricId: string }): void => {
    Analytics.trackCustom('navigation_interaction', {
      navItem: params.metricId,
      destinationUrl: '#economic-bottleneck',
      navigationSurface: 'desktop_header',
    });
  },
};

const CATEGORY_COMPARISON = [
  {
    dimension: 'Primary question answered',
    evaluation: 'Did the prompt/model output look plausible on a static dataset?',
    observability: 'What latency, token count, and tool trace occurred in runtime?',
    verification: 'Did the agent accomplish the intended business outcome in downstream state without violating policy?',
  },
  {
    dimension: 'Scope of truth',
    evaluation: 'Model response text and LLM-as-a-judge scores.',
    observability: 'Telemetry spans, logs, and agent-reported tool status.',
    verification: 'Independent state parity across CRM, ERP, EHR, database, and billing systems.',
  },
  {
    dimension: 'Release control',
    evaluation: 'Advisory developer metrics; no versioned release gate.',
    observability: 'Post-hoc alerting after production state has already mutated.',
    verification: 'Enforceable pre-deployment CI/CD release gates bound to specific agent versions.',
  },
  {
    dimension: 'Audit & compliance artifact',
    evaluation: 'Ad-hoc notebook or CSV exports.',
    observability: 'Ephemeral log streams without cryptographic custody.',
    verification: 'Cryptographically tamper-evident evidence bundles (Ed25519, SHA3-256, and configurable NIST post-quantum ML-DSA-65) under configured retention controls.',
  },
] as const;

export const EconomicBottleneck: React.FC = () => {
  return (
    <section
      aria-label="Why Independent Verification Is Required"
      className="bg-surface-muted text-ink-primary py-16 lg:py-24 border-b border-border-light font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-border-light text-brand-emerald font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            Category Distinction
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary leading-tight mb-4">
            Evaluation and observability are not independent verification
          </h2>

          <p className="text-base text-ink-secondary leading-relaxed">
            Enterprise AI deployments stall between pilot and production because risk, security, and engineering leaders cannot rely on an agent to grade its own work—or discover silent state corruption after deployment.
          </p>
        </div>

        {/* Comparison Table: Evaluation vs Observability vs Independent Verification */}
        <div className="bg-white border border-border-light rounded-2xl shadow-sm overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-light bg-surface-subtle/60">
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-ink-muted w-1/5">
                    Dimension
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-ink-muted w-1/4">
                    LLM Evaluation Harnesses
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-ink-muted w-1/4">
                    AI Observability &amp; APM
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-brand-emerald bg-emerald-50/60 w-3/10">
                    AgentV Independent Verification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light text-sm">
                {CATEGORY_COMPARISON.map((row) => (
                  <tr key={row.dimension} className="hover:bg-surface-muted/50 transition-colors">
                    <td className="py-4 px-5 font-semibold text-ink-primary align-top">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-5 text-ink-secondary align-top">
                      {row.evaluation}
                    </td>
                    <td className="py-4 px-5 text-ink-secondary align-top">
                      {row.observability}
                    </td>
                    <td className="py-4 px-5 text-ink-primary font-medium bg-emerald-50/30 align-top">
                      {row.verification}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dual Empirical Research Proof Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="bg-white border border-border-light rounded-xl p-6 sm:p-7 shadow-sm flex flex-col justify-between"
            onMouseEnter={() =>
              BottleneckAnalytics.trackInteraction({
                sectionId: 'economic_bottleneck',
                metricId: 'sp_global_abandonment',
              })
            }
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-brand-blue bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                  S&amp;P Global Market Intelligence
                </span>
                <span className="font-mono text-xl font-bold text-ink-primary">42% / 46%</span>
              </div>

              <h3 className="text-lg font-bold text-ink-primary mb-2">
                Enterprise AI pilot-to-production attrition
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed">
                42% of organizations report abandoning the majority of their AI initiatives; organizations abandon an average 46% of AI proof-of-concepts before production (S&amp;P Global Market Intelligence).
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-border-light text-xs font-mono text-ink-muted">
              <a
                href="https://www.spglobal.com/market-intelligence/en/news-insights/research/ai-experiences-rapid-adoption-but-with-mixed-outcomes-highlights-from-vote-ai-machine-learning"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-emerald underline decoration-border-light-strong underline-offset-2 transition-colors"
              >
                Source: S&amp;P Global Market Intelligence / 451 Research Enterprise AI Survey ↗
              </a>
            </div>
          </div>

          <div
            className="bg-white border border-border-light rounded-xl p-6 sm:p-7 shadow-sm flex flex-col justify-between"
            onMouseEnter={() =>
              BottleneckAnalytics.trackInteraction({
                sectionId: 'economic_bottleneck',
                metricId: 'cyera_incident_landscape',
              })
            }
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-brand-emerald bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                  Cyera Research 2026
                </span>
                <span className="font-mono text-xl font-bold text-ink-primary">188 of 344</span>
              </div>

              <h3 className="text-lg font-bold text-ink-primary mb-2">
                Agent-inflicted incidents without external attackers
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed">
                188 of 344 verified enterprise AI incidents in Cyera&apos;s studied dataset involved agent-inflicted damage without external attacker involvement (Cyera 2026).
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-border-light text-xs font-mono text-ink-muted">
              <a
                href="https://www.cyera.com/research"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-emerald underline decoration-border-light-strong underline-offset-2 transition-colors"
              >
                Source: Cyera Empirical AI Threat Landscape Report ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EconomicBottleneck;
