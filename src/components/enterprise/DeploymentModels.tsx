import React, { useState, useCallback } from 'react';

interface DeploymentAnalyticsParams {
  readonly action: 'inspect_deployment_model';
  readonly modelId: string;
  readonly modelTitle: string;
}

const DeploymentAnalytics = {
  trackInteraction: (params: DeploymentAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'deployment_model_interaction', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'deployment_model_interaction', payload: params },
        })
      );
    }
  },
};

export interface DeploymentOption {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly isolationLevel: string;
  readonly dataSovereignty: string;
  readonly latencyImpact: string;
  readonly complianceBadge: string;
  readonly summary: string;
  readonly technicalSpecification: string;
  readonly infrastructurePrerequisites: readonly string[];
}

const DEPLOYMENT_OPTIONS: readonly DeploymentOption[] = [
  {
    id: 'vpc',
    code: 'MODEL-01',
    title: 'Customer-Managed VPC',
    subtitle: 'Deployed Directly Inside Your AWS, GCP, or Azure Perimeter',
    isolationLevel: 'Maximum Isolation (Client VPC)',
    dataSovereignty: '100% In-Perimeter (Never leaves customer network)',
    latencyImpact: 'In-VPC CI/CD execution (zero production runtime overhead)',
    complianceBadge: 'Zero Data Exfiltration Risk',
    summary:
      'AgentV verification workers and isolated enterprise sandboxes are deployed directly into your enterprise cloud VPC via Terraform and Helm charts, maintaining complete control over network ingress and egress.',
    technicalSpecification:
      'Orchestrated via Kubernetes (EKS, GKE, AKS) or ECS Fargate. Communicates with enterprise systems of record over private VPC endpoints and internal service meshes without traversing public internet gateways.',
    infrastructurePrerequisites: [
      'Kubernetes 1.28+ cluster or ECS Fargate environment',
      'Helm 3.x chart deployment permissions',
      'PostgreSQL 15+ database instance for trace storage',
      'Private VPC endpoints / service mesh integration',
    ],
  },
  {
    id: 'enclave',
    code: 'MODEL-02',
    title: 'Single-Tenant Isolated Enclave',
    subtitle: 'Dedicated Encrypted Tenancy Managed by AgentV',
    isolationLevel: 'Dedicated Hardware & Cryptographic Partitioning',
    dataSovereignty: 'Single-Tenant Encrypted Partition (AES-256)',
    latencyImpact: 'Dedicated regional compute (no production hot-path impact)',
    complianceBadge: 'SOC 2 Ready Architecture',
    summary:
      'Hosted in dedicated single-tenant cloud enclaves managed by AgentV. Provides complete hardware and memory separation from other tenants while offloading operational maintenance.',
    technicalSpecification:
      'Leverages isolated container instances backed by dedicated cloud HSMs for cryptographic key management (Ed25519 & ML-DSA-65). All data at rest is encrypted with tenant-specific keys.',
    infrastructurePrerequisites: [
      'Outbound TLS 1.3 webhook provisioning',
      'SAML 2.0 / OIDC enterprise identity provider integration',
      'Designated regional cloud availability zone selection',
      'Mutual TLS (mTLS) authentication certificates',
    ],
  },
  {
    id: 'cloud',
    code: 'MODEL-03',
    title: 'Managed Enterprise Cloud',
    subtitle: 'High-Assurance Multi-Tenant Control Plane with VPC Peering',
    isolationLevel: 'Multi-Tenant Logical Separation with Tenant Encryption',
    dataSovereignty: 'Encrypted Multi-Tenant Cloud with Regional Pinning',
    latencyImpact: 'Regional managed execution (no production hot-path impact)',
    complianceBadge: 'Rapid Cloud Provisioning',
    summary:
      'Our standard enterprise managed cloud option. Ideal for organizations seeking rapid time-to-value with robust logical multi-tenant isolation, automated updates, and regional data residency guarantees.',
    technicalSpecification:
      'Multi-tenant control plane featuring strict tenant data separation at the database and object storage layers. Supports optional VPC peering and dedicated IP allowlisting.',
    infrastructurePrerequisites: [
      'Standard HTTPS REST API integration',
      'Enterprise SSO (SAML 2.0 / OIDC / SCIM — Okta, Microsoft Entra ID)',
      'API key rotation and webhook secret configuration',
    ],
  },
] as const;

export const DeploymentModels: React.FC = () => {
  const [activeModelId, setActiveModelId] = useState<string>('vpc');

  const handleModelSelect = useCallback((model: DeploymentOption) => {
    setActiveModelId(model.id);
    DeploymentAnalytics.trackInteraction({
      action: 'inspect_deployment_model',
      modelId: model.id,
      modelTitle: model.title,
    });
  }, []);

  const activeModel =
    DEPLOYMENT_OPTIONS.find((m) => m.id === activeModelId) ?? DEPLOYMENT_OPTIONS[0];

  return (
    <section
      aria-label="AgentV Enterprise Deployment Models & Security Isolation"
      className="bg-surface-base text-secondary py-16 lg:py-24 border-b border-brand-dark/25 font-sans relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-accent/20 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-dark/50 bg-brand-dark/20 text-brand-accent font-mono text-xs font-semibold tracking-wider uppercase mb-4 shadow-[0_0_12px_rgba(93,255,168,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
            Enterprise Infrastructure · Flexible Deployment
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-snug mb-4">
            Designed for Strict Enterprise Perimeter Security
          </h2>

          <p className="text-sm sm:text-base text-secondary/75 leading-relaxed font-sans">
            Choose the deployment architecture that aligns with your security posture—from direct in-perimeter VPC execution to dedicated single-tenant enclaves.
          </p>
        </div>

        {/* Deployment Model Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {DEPLOYMENT_OPTIONS.map((model) => {
            const isActive = model.id === activeModelId;

            return (
              <button
                key={model.id}
                type="button"
                onClick={() => handleModelSelect(model)}
                className={`text-left p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between group touch-manipulation focus:outline-none ${
                  isActive
                    ? 'bg-surface-overlay border-brand-accent/60 shadow-[0_0_25px_rgba(93,255,168,0.15)] ring-1 ring-[#5dffa8]'
                    : 'bg-surface-raised border-brand-dark/40 hover:border-brand-accent/40 hover:bg-surface-raised'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-bold text-brand-accent bg-brand-dark/30 px-2.5 py-1 rounded border border-brand-dark/50">
                      {model.code}
                    </span>
                    <span className="font-mono text-xs text-brand-accent bg-white/5 px-2.5 py-0.5 rounded border border-brand-dark/30">
                      {model.complianceBadge}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-brand-accent transition-colors mb-2">
                    {model.title}
                  </h3>

                  <p className="text-xs text-secondary/75 leading-relaxed font-sans mb-6">
                    {model.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-dark/20 flex items-center justify-between text-xs font-mono">
                  <span className="text-secondary/50">Isolation Spec</span>
                  <span className={`text-brand-accent transition-transform ${isActive ? 'translate-x-1 font-bold' : 'group-hover:translate-x-0.5'}`}>
                    {isActive ? 'Inspecting &rarr;' : 'Inspect &rarr;'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Deployment Model Inspector Panel */}
        <div className="bg-surface-raised border border-brand-dark/50 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-brand-dark/30">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-accent bg-brand-dark/30 px-3 py-1 rounded border border-brand-dark/50">
                {activeModel.code} Specification
              </span>
              <span className="font-mono text-xs text-secondary/60 uppercase tracking-wider">
                {activeModel.complianceBadge}
              </span>
            </div>

            <span className="font-mono text-xs text-$1 bg-white/5 px-3 py-1 rounded border border-brand-dark/30">
              {activeModel.isolationLevel}
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
            {activeModel.title}
          </h3>

          <div className="font-mono text-xs text-brand-accent mb-6">
            {activeModel.subtitle}
          </div>

          <p className="text-sm sm:text-base text-secondary/90 leading-relaxed font-sans mb-8">
            {activeModel.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Technical Specification */}
            <div className="p-5 rounded-xl bg-surface-base border border-brand-dark/40 space-y-2">
              <div className="font-mono text-xs text-brand-accent uppercase font-bold tracking-wider">
                Technical Implementation:
              </div>
              <div className="text-xs sm:text-sm text-secondary/80 leading-relaxed font-sans">
                {activeModel.technicalSpecification}
              </div>
            </div>

            {/* Infrastructure Prerequisites */}
            <div className="p-5 rounded-xl bg-surface-base border border-brand-dark/40 space-y-2.5">
              <div className="font-mono text-xs text-brand-accent uppercase font-bold tracking-wider">
                Infrastructure Prerequisites &amp; Controls:
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-secondary/80 font-sans">
                {activeModel.infrastructurePrerequisites.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-brand-accent font-bold mt-0.5">&bull;</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-brand-dark/30 font-mono text-xs">
            <div>
              <span className="text-secondary/50 block mb-1 text-xs uppercase">Data Sovereignty:</span>
              <span className="text-white font-semibold">{activeModel.dataSovereignty}</span>
            </div>
            <div>
              <span className="text-secondary/50 block mb-1 text-xs uppercase">Latency Profile:</span>
              <span className="text-brand-accent font-semibold">{activeModel.latencyImpact}</span>
            </div>
            <div>
              <span className="text-secondary/50 block mb-1 text-xs uppercase">Security Boundary:</span>
              <span className="text-white font-semibold">{activeModel.isolationLevel}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default DeploymentModels;