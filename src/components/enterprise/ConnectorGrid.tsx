import React, { useState, useMemo, useCallback } from 'react';

interface ConnectorAnalyticsParams {
  readonly action: 'search' | 'filter_category' | 'inspect_connector';
  readonly categoryFilter?: string;
  readonly searchQuery?: string;
  readonly connectorName?: string;
}

const ConnectorAnalytics = {
  trackInteraction: (params: ConnectorAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'connector_directory_interaction', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'connector_directory_interaction', payload: params },
        })
      );
    }
  },
};

export type IntegrationCategory =
  | 'GRC'
  | 'Observability'
  | 'Identity'
  | 'Infrastructure'
  | 'Incident Management'
  | 'AI Frameworks'
  | 'Enterprise Sandboxes';

export type IntegrationStatus = 'Native Integration' | 'Gated Integration' | 'Sandboxed Environment';

export interface ConnectorItem {
  readonly id: string;
  readonly name: string;
  readonly category: IntegrationCategory;
  readonly status: IntegrationStatus;
  readonly description: string;
}

const AUTHORITATIVE_INTEGRATIONS: readonly ConnectorItem[] = [
  // GRC
  { id: 'grc-1', name: 'Drata', category: 'GRC', status: 'Gated Integration', description: 'Automated control evidence delivery and continuous compliance monitoring sync.' },
  { id: 'grc-2', name: 'Vanta', category: 'GRC', status: 'Gated Integration', description: 'Control assertion mapping and signed verification bundle synchronization.' },
  { id: 'grc-3', name: 'Sprinto', category: 'GRC', status: 'Gated Integration', description: 'Automated workflow security and audit evidence artifact delivery.' },
  { id: 'grc-4', name: 'Secureframe', category: 'GRC', status: 'Gated Integration', description: 'Compliance automation and release-gate evidence synchronization.' },

  // Observability
  { id: 'obs-1', name: 'Datadog', category: 'Observability', status: 'Native Integration', description: 'Production trace correlation, verification verdict events, and APM telemetry export.' },
  { id: 'obs-2', name: 'Dynatrace', category: 'Observability', status: 'Native Integration', description: 'OneAgent TAP telemetry interoperability and verification trace streaming.' },
  { id: 'obs-3', name: 'Langfuse', category: 'Observability', status: 'Native Integration', description: 'LLM execution trace ingestion and verification assertion linking.' },
  { id: 'obs-4', name: 'New Relic', category: 'Observability', status: 'Native Integration', description: 'Application performance monitoring and verification event telemetry.' },
  { id: 'obs-5', name: 'Splunk', category: 'Observability', status: 'Native Integration', description: 'HTTP Event Collector (HEC) streaming for SIEM and security audit logs.' },

  // Identity
  { id: 'id-1', name: 'Okta', category: 'Identity', status: 'Native Integration', description: 'SAML 2.0, OIDC, and SCIM 2.0 enterprise identity federation and role mapping.' },
  { id: 'id-2', name: 'Microsoft Entra ID', category: 'Identity', status: 'Native Integration', description: 'Enterprise SSO, SCIM provisioning, and directory-scoped policy access.' },

  // Infrastructure
  { id: 'inf-1', name: 'Kubernetes', category: 'Infrastructure', status: 'Native Integration', description: 'Helm/Kubernetes deployment for in-VPC verification workers and isolated sandboxes.' },
  { id: 'inf-2', name: 'AWS S3', category: 'Infrastructure', status: 'Native Integration', description: 'Immutable Object Lock (WORM) evidence bundle storage and artifact custody.' },
  { id: 'inf-3', name: 'MinIO', category: 'Infrastructure', status: 'Native Integration', description: 'Self-hosted S3-compatible WORM object storage for private and air-gapped clusters.' },
  { id: 'inf-4', name: 'Temporal', category: 'Infrastructure', status: 'Gated Integration', description: 'Durable workflow execution orchestration for long-running verification campaigns.' },
  { id: 'inf-5', name: 'Ray', category: 'Infrastructure', status: 'Gated Integration', description: 'Distributed compute orchestration for large-scale adversarial stress-testing.' },

  // Incident Management
  { id: 'inc-1', name: 'PagerDuty', category: 'Incident Management', status: 'Gated Integration', description: 'Escalation routing when release gates fail or critical state divergence occurs.' },
  { id: 'inc-2', name: 'Slack', category: 'Incident Management', status: 'Native Integration', description: 'Human-in-the-loop approval routing and release gate notifications.' },
  { id: 'inc-3', name: 'Salesforce', category: 'Incident Management', status: 'Sandboxed Environment', description: 'Isolated CRM sandbox for case-escalation and state-parity verification.' },

  // AI Frameworks
  { id: 'ai-1', name: 'LangGraph', category: 'AI Frameworks', status: 'Native Integration', description: 'Stateful multi-agent graph verification and pre-deployment transition checks.' },
  { id: 'ai-2', name: 'LangChain', category: 'AI Frameworks', status: 'Native Integration', description: 'Runnable pipeline and tool-invocation state verification.' },
  { id: 'ai-3', name: 'CrewAI', category: 'AI Frameworks', status: 'Native Integration', description: 'Multi-agent task delegation and outcome verification.' },
  { id: 'ai-4', name: 'AG2 / AutoGen', category: 'AI Frameworks', status: 'Native Integration', description: 'Multi-agent conversation governance and tool-call verification.' },
  { id: 'ai-5', name: 'Claude / Gemini / OpenAI', category: 'AI Frameworks', status: 'Native Integration', description: 'Model-agnostic verification across major foundation model APIs and local Ollama.' },

  // Enterprise Sandboxes (Representative selection of the 27 sandboxes)
  { id: 'shim-1', name: 'NetSuite Financials Sandbox', category: 'Enterprise Sandboxes', status: 'Sandboxed Environment', description: 'Sandboxed ERP ledger simulation for financial state parity testing.' },
  { id: 'shim-2', name: 'SAP ERP Sandbox', category: 'Enterprise Sandboxes', status: 'Sandboxed Environment', description: 'Transactional ERP simulation for enterprise resource planning workflows.' },
  { id: 'shim-3', name: 'Stripe Billing Sandbox', category: 'Enterprise Sandboxes', status: 'Sandboxed Environment', description: 'Isolated payment, invoice, and subscription state simulator.' },
  { id: 'shim-4', name: 'Snowflake Data Cloud Sandbox', category: 'Enterprise Sandboxes', status: 'Sandboxed Environment', description: 'Sandboxed warehouse state inspection and schema-drift testing.' },
  { id: 'shim-5', name: 'PostgreSQL / SQL Sandbox', category: 'Enterprise Sandboxes', status: 'Sandboxed Environment', description: 'Transactional relational state container for rollback and parity verification.' },
  { id: 'shim-6', name: 'Jira ITSM Sandbox', category: 'Enterprise Sandboxes', status: 'Sandboxed Environment', description: 'Sandboxed ticketing and incident workflow simulator.' },
] as const;

const CATEGORIES: readonly ('All Integrations' | IntegrationCategory)[] = [
  'All Integrations',
  'GRC',
  'Observability',
  'Identity',
  'Infrastructure',
  'Incident Management',
  'AI Frameworks',
  'Enterprise Sandboxes',
];

export const ConnectorGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Integrations');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredConnectors = useMemo(() => {
    return AUTHORITATIVE_INTEGRATIONS.filter((connector) => {
      const matchesCategory =
        selectedCategory === 'All Integrations' || connector.category === selectedCategory;
      const matchesSearch =
        connector.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        connector.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        connector.status.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCategorySelect = useCallback((cat: string) => {
    setSelectedCategory(cat);
    ConnectorAnalytics.trackInteraction({
      action: 'filter_category',
      categoryFilter: cat,
    });
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.length > 2) {
      ConnectorAnalytics.trackInteraction({
        action: 'search',
        searchQuery: val,
      });
    }
  }, []);

  return (
    <section
      aria-label="AgentV Integrations Catalog"
      className="bg-white text-ink-primary py-16 lg:py-24 border-b border-border-light font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-muted border border-border-light text-brand-emerald font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            Integrations &amp; Sandboxes
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary leading-tight mb-4">
            Enterprise integrations and isolated verification sandboxes
          </h2>

          <p className="text-base text-ink-secondary leading-relaxed">
            Distinguishing native integrations, enterprise-gated integrations, and isolated sandbox environments across your stack.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="space-y-4 mb-10">
          <div className="max-w-xl mx-auto relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-muted">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              data-clarity-mask="true"
              placeholder="Search integrations (e.g. Drata, Datadog, Okta, Kubernetes, PagerDuty)..."
              className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-xs sm:text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-emerald/20"
            />
          </div>

          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 px-2">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategorySelect(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-surface-navy text-white font-semibold'
                      : 'bg-surface-muted text-ink-secondary hover:text-ink-primary border border-border-light'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredConnectors.map((connector) => (
            <div
              key={connector.id}
              onClick={() =>
                ConnectorAnalytics.trackInteraction({
                  action: 'inspect_connector',
                  connectorName: connector.name,
                })
              }
              className="bg-surface-muted border border-border-light hover:border-border-light-strong rounded-xl p-5 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-semibold text-ink-secondary bg-white px-2.5 py-0.5 rounded border border-border-light">
                    {connector.category}
                  </span>

                  <span
                    className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded border ${
                      connector.status === 'Native Integration'
                        ? 'bg-emerald-50 text-brand-emerald border-emerald-200'
                        : connector.status === 'Gated Integration'
                        ? 'bg-blue-50 text-brand-blue border-blue-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    {connector.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-ink-primary mb-1.5">
                  {connector.name}
                </h3>

                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {connector.description}
                </p>
              </div>
            </div>
          ))}

          {filteredConnectors.length === 0 && (
            <div className="col-span-full py-12 text-center bg-surface-muted border border-border-light rounded-xl">
              <p className="text-sm text-ink-muted">
                No matching integrations found for &ldquo;{searchQuery}&rdquo;.
              </p>
            </div>
          )}
        </div>

        {/* Classification Disclosure */}
        <div className="mt-10 p-4 rounded-xl bg-surface-muted border border-border-light text-xs text-ink-secondary leading-relaxed text-center">
          <strong className="text-ink-primary">Integration Classification Notice:</strong>{' '}
          <strong>Native Integrations</strong> are included in the core runtime or standard connectors; <strong>Gated Integrations</strong> require Enterprise Control Plane configuration; <strong>Sandboxed Environments</strong> provide isolated simulation of downstream APIs for pre-deployment testing and do not imply live SaaS connections or commercial partnerships.
        </div>
      </div>
    </section>
  );
};

export default ConnectorGrid;
