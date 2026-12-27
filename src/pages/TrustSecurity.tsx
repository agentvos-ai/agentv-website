import React, { useState, useCallback, useEffect } from 'react';

interface TrustSecurityAnalyticsParams {
  readonly action: string;
  readonly tabId?: string;
}

const TrustSecurityAnalytics = {
  trackInteraction: (params: TrustSecurityAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'trust_security_page_interaction', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'trust_security_page_interaction', payload: params },
        })
      );
    }
  },
};

interface TrustCategoryCard {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly capabilities: readonly string[];
}

const TRUST_CATEGORIES: readonly TrustCategoryCard[] = [
  {
    id: 'cryptographic-assurance',
    category: 'Tamper-Proof & Post-Quantum Evidence',
    title: 'Quantum-Resistant Audit Sealing',
    summary:
      'Every verification run and release approval is sealed against tampering today and protected against future quantum-computing threats for long-term regulatory retention.',
    capabilities: [
      'NIST-standardized post-quantum signatures (ML-DSA-65) for future-proof audit archives',
      'Tamper-evident digital sealing and integrity hashing (Ed25519 and SHA3-256)',
      'Independently verifiable evidence bundles for internal audit and external examiners',
    ],
  },
  {
    id: 'evidence-integrity',
    category: 'Evidence Integrity',
    title: 'WORM Storage, Custody & Offline Verification',
    summary:
      'Verification artifacts are persisted with immutable custody controls so internal audit and external examiners can verify evidence independently.',
    capabilities: [
      'Write-Once-Read-Many (WORM) object lock compatibility (AWS S3 & MinIO)',
      'Chain-of-custody metadata binding agent version, scenario hash, and approver identity',
      'Offline CLI/verifier tooling to validate signed bundles without Control Plane access',
    ],
  },
  {
    id: 'identity',
    category: 'Identity & Access',
    title: 'Enterprise SSO (SAML 2.0 / OIDC), SCIM 2.0 & RBAC',
    summary:
      'Enterprise identity federation and fine-grained role-based access controls govern who can author policies, run campaigns, and approve releases.',
    capabilities: [
      'SAML 2.0 and OIDC single sign-on (Okta, Microsoft Entra ID, Ping Identity)',
      'Automated user and group lifecycle provisioning via SCIM 2.0',
      'Role-Based Access Control (RBAC) enforcing separation of duties across engineering, security, and audit',
    ],
  },
  {
    id: 'data-isolation',
    category: 'Data Isolation',
    title: 'Multi-Tenancy, Scoped Access & Tenant Isolation',
    summary:
      'Strict tenant boundaries isolate verification traces, scenario definitions, and compliance artifacts at both the application and database layers.',
    capabilities: [
      'Database-level tenant isolation separating verification traces and compliance artifacts per organization',
      'Scoped API tokens and short-lived execution credentials per environment',
      'Tenant-specific encryption keys with customer-managed key (CMK) architecture',
    ],
  },
  {
    id: 'deployment',
    category: 'Deployment Architecture',
    title: 'Private Infrastructure, Kubernetes & Air-Gapped',
    summary:
      'Deploy AgentV inside your own cloud VPC, private Kubernetes cluster, or air-gapped enclave with zero external data egress.',
    capabilities: [
      'Helm and Terraform deployment for AWS EKS, GCP GKE, Azure AKS, and OpenShift',
      'Air-gapped private cluster support with local artifact registries and MinIO WORM',
      'TLS 1.3 and mutual TLS (mTLS) across internal control-plane services',
    ],
  },
  {
    id: 'procurement',
    category: 'Procurement & Governance',
    title: 'Security Architecture, Audit Exports & Documentation',
    summary:
      'Structured procurement documentation, compliance mappings, and exportable evidence packs designed to support enterprise security reviews.',
    capabilities: [
      'Security architecture briefs and data-flow diagrams for CISO review',
      'Exportable JSON/PDF verification bundles and GRC control mappings',
      'SOC 2 readiness controls and NIST AI RMF 100-1 alignment documentation',
    ],
  },
];

interface QualificationRow {
  readonly area: string;
  readonly status: 'Available Now' | 'In Progress';
  readonly details: string;
}

const QUALIFICATION_MATRIX: readonly QualificationRow[] = [
  {
    area: 'AgentV Runtime (Open-Source CLI, State Verification, Stress-Testing Suite)',
    status: 'Available Now',
    details: 'Available in the Apache 2.0 open-source runtime for scenario authoring, state checks, and local/CI execution.',
  },
  {
    area: 'Tamper-Proof & Post-Quantum Evidence Sealing (NIST ML-DSA-65, Ed25519, SHA3-256)',
    status: 'Available Now',
    details: 'Implemented in the evidence pipeline for quantum-resistant, tamper-evident verification bundles and deterministic replay.',
  },
  {
    area: 'Identity & Isolation (SSO SAML/OIDC, SCIM 2.0, RBAC, Multi-Tenant Isolation)',
    status: 'Available Now',
    details: 'Architected in the Enterprise Control Plane for scoped access and multi-tenant isolation.',
  },
  {
    area: 'Multi-Region HA & Air-Gapped Native Platform Qualification',
    status: 'In Progress',
    details: 'Active qualification for expanded private-cluster, multi-region HA, and air-gapped enterprise targets.',
  },
  {
    area: 'Expanded Bi-Directional GRC & Incident Webhooks',
    status: 'In Progress',
    details: 'Extending automated evidence delivery and escalation integrations beyond core Vanta, Drata, Slack, and PagerDuty workflows.',
  },
];

export const TrustSecurity: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | Enterprise Trust Center & Security Architecture';
    }
  }, []);

  const [filterStatus, setFilterStatus] = useState<string>('All');

  const handleFilterChange = useCallback((status: string) => {
    setFilterStatus(status);
    TrustSecurityAnalytics.trackInteraction({ action: 'filter_qualification', tabId: status });
  }, []);

  const filteredRows = QUALIFICATION_MATRIX.filter(
    (row) => filterStatus === 'All' || row.status === filterStatus
  );

  return (
    <div className="bg-white text-ink-primary font-sans">
      {/* 1. Deep Navy Hero */}
      <section id="security" className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
              Enterprise Trust Center
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5">
              Security, cryptographic evidence, and deployment architecture
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              Designed for regulated enterprise procurement. Review our tamper-proof, post-quantum evidence sealing, immutable storage custody, identity federation, tenant isolation, and deployment readiness.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:agentvos@agentvos.ai?subject=AgentV%20Security%20%26%20Procurement%20Packet%20Request"
                className="px-6 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
              >
                Request security &amp; procurement packet
              </a>
              <a
                href="#qualification"
                className="px-6 py-3.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay text-sm font-medium transition-colors"
              >
                View deployment readiness
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. White: Six Trust Center Categories */}
      <section id="compliance" className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-muted border border-border-light text-brand-emerald font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              Security &amp; Assurance Controls
            </span>
            <h2 className="text-3xl font-bold text-ink-primary mb-3">
              Six pillars of enterprise trust
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Built to support CISO, risk, internal audit, and procurement due diligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRUST_CATEGORIES.map((card) => (
              <div
                key={card.id}
                className="bg-surface-muted border border-border-light rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-emerald uppercase tracking-wider block mb-2">
                    {card.category}
                  </span>
                  <h3 className="text-xl font-bold text-ink-primary mb-3">{card.title}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mb-5">{card.summary}</p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-border-light text-xs text-ink-secondary">
                  {card.capabilities.map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-brand-emerald font-bold mt-0.5">•</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Off-White: Architecture & Enterprise Rollout Readiness (#qualification) */}
      <section id="qualification" className="bg-surface-muted py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-border-light text-brand-blue font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              Deployment Readiness
            </span>
            <h2 className="text-3xl font-bold text-ink-primary mb-3">
              Architecture &amp; enterprise rollout readiness
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Review current platform availability and active enterprise qualification initiatives.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {['All', 'Available Now', 'In Progress'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => handleFilterChange(status)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filterStatus === status
                    ? 'bg-surface-navy text-white font-semibold'
                    : 'bg-white text-ink-secondary border border-border-light hover:text-ink-primary'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-light bg-surface-subtle/60">
                    <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-ink-muted">Capability Area</th>
                    <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-ink-muted">Status</th>
                    <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-ink-muted">Scope &amp; Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light text-sm">
                  {filteredRows.map((row) => (
                    <tr key={row.area}>
                      <td className="py-4 px-5 font-semibold text-ink-primary">{row.area}</td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <span
                          className={`font-mono text-xs font-semibold px-2.5 py-1 rounded border ${
                            row.status === 'Available Now'
                              ? 'bg-emerald-50 text-brand-emerald border-emerald-200'
                              : 'bg-blue-50 text-brand-blue border-blue-200'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-ink-secondary">{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Deep Navy: Security Review CTA */}
      <section id="disclosure" className="bg-surface-navy text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Support your security, risk, and procurement review
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mb-7">
            Request architecture diagrams, Kubernetes/Helm deployment guides, and sample signed verification bundles for your CISO and internal audit teams.
          </p>
          <a
            href="mailto:agentvos@agentvos.ai?subject=AgentV%20Security%20%26%20Procurement%20Package%20Request"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
          >
            Request security &amp; procurement package →
          </a>
        </div>
      </section>
    </div>
  );
};

export default TrustSecurity;
