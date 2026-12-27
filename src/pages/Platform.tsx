import React, { useState, useEffect } from 'react';
import { CAPABILITY_PILLARS } from '../components/marketing/ControlPlaneOverview';
import { ConnectorGrid } from '../components/enterprise/ConnectorGrid';
import { VerificationCertificate } from '../components/enterprise/VerificationCertificate';

interface PlatformAnalyticsParams {
  readonly action: string;
  readonly category?: string;
  readonly label?: string;
}

const PlatformAnalytics = {
  trackInteraction: (params: PlatformAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'platform_page_interaction', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'platform_page_interaction', payload: params },
        })
      );
    }
  },
};

interface ArchitectureNode {
  readonly id: string;
  readonly stepNumber: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly technicalSpecification: string;
  readonly protocolTag: string;
}

const ARCHITECTURE_NODES: readonly ArchitectureNode[] = [
  {
    id: 'agent',
    stepNumber: '01',
    title: 'Agent workflow & version registry',
    category: 'Ingress & Versioning',
    summary: 'AI agents (LangGraph, AutoGen, CrewAI, Claude, Gemini, OpenAI) register versioned workflows, prompts, and tool schemas.',
    technicalSpecification: 'Binds verification runs and release approvals to immutable agent version identifiers and scenario hashes.',
    protocolTag: 'Version Bound',
  },
  {
    id: 'interceptor',
    stepNumber: '02',
    title: 'Pre-deployment execution harness',
    category: 'Verification Boundary',
    summary: 'AgentV captures proposed tool calls and state transitions during pre-deployment test runs before code reaches production.',
    technicalSpecification: 'Integrates across CI/CD pipelines, staging environments, and enterprise VPCs via standard API and SDK adapters.',
    protocolTag: 'Pre-Release Capture',
  },
  {
    id: 'shims',
    stepNumber: '03',
    title: 'Isolated enterprise sandboxes',
    category: 'State Virtualization',
    summary: '27 isolated enterprise system sandboxes evaluate proposed agent actions without touching live production records.',
    technicalSpecification: 'Ephemeral state containers simulating CRM, ERP, EHR, billing, and vector database APIs without mutating live production records.',
    protocolTag: '27 Sandboxes',
  },
  {
    id: 'engine',
    stepNumber: '04',
    title: 'Outcome parity & stress-testing engine',
    category: 'Stress Testing',
    summary: '70+ adversarial, operational, and regulatory stress-test scenarios validate business logic and policy invariants before release.',
    technicalSpecification: 'Verifies actual downstream state parity against scenario assertions, regulatory compliance packs, and operational edge cases.',
    protocolTag: '70+ Stress Tests',
  },
  {
    id: 'verdict',
    stepNumber: '05',
    title: 'Enforceable release gate',
    category: 'Release Assurance',
    summary: 'Blocks agent releases that fail configured verification criteria and routes exceptions to structured human-in-the-loop approvals.',
    technicalSpecification: 'Deterministic policy decision point integrated with CI/CD pipelines, PagerDuty, Slack, and Jira authorization workflows.',
    protocolTag: 'Release Gate',
  },
  {
    id: 'audit',
    stepNumber: '06',
    title: 'Cryptographic audit vault',
    category: 'Evidentiary Custody',
    summary: 'Produces signed, replayable verification bundles for internal audit, GRC platforms, and regulatory examination.',
    technicalSpecification: 'Generates Ed25519, SHA3-256, and post-quantum ML-DSA-65 signed artifacts with WORM-ready custody and offline verification.',
    protocolTag: 'Ed25519 / ML-DSA-65',
  },
];

interface DeploymentOption {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly isolationLevel: string;
  readonly dataSovereignty: string;
  readonly connectivityProfile: string;
  readonly complianceBadge: string;
  readonly summary: string;
  readonly technicalSpecification: string;
  readonly infrastructurePrerequisites: readonly string[];
}

const DEPLOYMENT_OPTIONS: readonly DeploymentOption[] = [
  {
    id: 'vpc',
    code: 'MODEL-01',
    title: 'Customer-Managed VPC & Air-Gapped',
    subtitle: 'Deployed inside your AWS, GCP, Azure, or private Kubernetes perimeter',
    isolationLevel: 'Customer-controlled network & compute perimeter',
    dataSovereignty: 'In-perimeter execution; data remains within customer network',
    connectivityProfile: 'Private VPC endpoints & internal service mesh routing',
    complianceBadge: 'Private Infrastructure',
    summary: 'AgentV verification workers and isolated enterprise sandboxes deploy into your Kubernetes cluster or VPC via Terraform and Helm, keeping execution traces and business state inside your perimeter.',
    technicalSpecification: 'Orchestrated via Kubernetes (EKS, GKE, AKS) or air-gapped private clusters. Uses database-level tenant isolation and immutable (WORM) audit storage.',
    infrastructurePrerequisites: [
      'Kubernetes 1.28+ cluster or private container runtime',
      'Helm 3.x deployment permissions',
      'Managed relational database with strict tenant isolation',
      'Private VPC endpoints or air-gapped artifact registry',
    ],
  },
  {
    id: 'enclave',
    code: 'MODEL-02',
    title: 'Single-Tenant Isolated Enclave',
    subtitle: 'Dedicated encrypted tenancy managed by AgentV',
    isolationLevel: 'Dedicated tenant compute & cryptographic key partitioning',
    dataSovereignty: 'Single-tenant encrypted partition with customer-managed keys',
    connectivityProfile: 'Dedicated regional interconnect over TLS 1.3 / mTLS',
    complianceBadge: 'Dedicated Tenancy',
    summary: 'Hosted in dedicated single-tenant cloud enclaves managed by AgentV, providing tenant separation from other organizations while offloading operational maintenance.',
    technicalSpecification: 'Isolated container instances backed by cloud KMS/HSM key partitioning for Ed25519, SHA3-256, and ML-DSA-65 signing.',
    infrastructurePrerequisites: [
      'Outbound TLS 1.3 / mTLS connectivity',
      'SAML 2.0 / OIDC identity provider integration',
      'Regional cloud residency selection',
    ],
  },
  {
    id: 'cloud',
    code: 'MODEL-03',
    title: 'Managed Enterprise Control Plane',
    subtitle: 'Multi-tenant control plane with logical isolation and regional pinning',
    isolationLevel: 'Logical multi-tenant isolation with database-level enforcement',
    dataSovereignty: 'Encrypted multi-tenant storage with regional pinning',
    connectivityProfile: 'Standard HTTPS REST & regional VPC peering',
    complianceBadge: 'Rapid Onboarding',
    summary: 'Managed enterprise control plane for rapid onboarding with strict logical tenant isolation, RBAC governance, and automated compliance pack updates.',
    technicalSpecification: 'Multi-tenant architecture enforcing scoped access tokens, database-level tenant boundaries, and optional VPC peering.',
    infrastructurePrerequisites: [
      'HTTPS REST API connectivity',
      'Enterprise SSO (Okta / Microsoft Entra ID / SCIM 2.0)',
      'CI/CD webhook configuration',
    ],
  },
];

export const Platform: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.title = 'AgentV | Platform Overview, Runtime & Enterprise Control Plane';
    }
  }, []);

  const [activeNodeId, setActiveNodeId] = useState<string>('interceptor');
  const [activeModelId, setActiveModelId] = useState<string>('vpc');

  const activeNode = ARCHITECTURE_NODES.find((n) => n.id === activeNodeId) ?? ARCHITECTURE_NODES[1];
  const activeModel = DEPLOYMENT_OPTIONS.find((m) => m.id === activeModelId) ?? DEPLOYMENT_OPTIONS[0];

  return (
    <div className="bg-white text-ink-primary font-sans">
      {/* 1. Deep Navy Hero */}
      <section className="relative overflow-hidden bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
              Platform Architecture
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5">
              Independent verification runtime and enterprise control plane
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              Verify what AI agents actually accomplish in downstream systems, stress-test failure modes before deployment, enforce CI/CD release gates, and retain cryptographically signed audit evidence.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/book-demo"
                className="px-6 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
              >
                Request enterprise demo
              </a>
              <a
                href="#packaging"
                className="px-6 py-3.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay text-sm font-medium transition-colors"
              >
                Compare Runtime vs. Control Plane
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. White: Six Capability Pillars */}
      <section id="capabilities" className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-muted border border-border-light text-brand-emerald font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              Control Plane Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink-primary mb-3">
              Six buyer-facing capability pillars
            </h2>
            <p className="text-base text-ink-secondary">
              Designed for enterprise AI, security, risk, and audit teams governing autonomous workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITY_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-surface-muted border border-border-light rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-brand-emerald bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                      {pillar.number} · {pillar.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-ink-primary mb-2">{pillar.title}</h3>
                  <p className="text-sm font-medium text-ink-primary mb-3">{pillar.proposition}</p>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{pillar.technicalDetail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Off-White: Open-Core Product Packaging (#packaging) */}
      <section id="packaging" className="bg-surface-muted py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-border-light text-brand-blue font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              Open-Core Packaging
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink-primary mb-3">
              AgentV Runtime vs. AgentV Control Plane
            </h2>
            <p className="text-base text-ink-secondary">
              Start with the open-source verification runtime for engineering teams, or deploy the enterprise control plane for organization-wide release assurance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Open Source: AgentV Runtime */}
            <div className="bg-white border border-border-light rounded-2xl p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-ink-secondary bg-surface-subtle px-3 py-1 rounded border border-border-light uppercase">
                    Open Source · Apache 2.0
                  </span>
                  <span className="text-xs font-mono text-ink-muted">Developers &amp; Engineering Teams</span>
                </div>
                <h3 className="text-2xl font-bold text-ink-primary mb-2">AgentV Runtime</h3>
                <p className="text-sm text-ink-secondary mb-6">
                  Verification execution foundation for authoring scenarios, verifying state, and running local or CI stress tests.
                </p>

                <ul className="space-y-3 text-sm text-ink-secondary mb-8 border-t border-border-light pt-6">
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald font-bold">✓</span>
                    <span><strong className="text-ink-primary">Scenario authoring:</strong> Declarative workflow and outcome specifications</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald font-bold">✓</span>
                    <span><strong className="text-ink-primary">Evaluation execution:</strong> Deterministic runner for multi-agent workflows</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald font-bold">✓</span>
                    <span><strong className="text-ink-primary">State verification:</strong> Independent downstream state assertions</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald font-bold">✓</span>
                    <span><strong className="text-ink-primary">Sandboxed stress testing:</strong> Core perturbation suites and isolated sandbox execution</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald font-bold">✓</span>
                    <span><strong className="text-ink-primary">Visual Console:</strong> Local trace and failure inspection</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://github.com/najeed/ai-agent-eval-harness"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-border-light-strong bg-white text-ink-primary text-sm font-semibold hover:bg-surface-muted transition-colors"
              >
                Explore GitHub →
              </a>
            </div>

            {/* Enterprise: AgentV Control Plane */}
            <div className="bg-surface-navy text-white border border-surface-navy rounded-2xl p-8 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-brand-emerald-bright bg-surface-navy-raised px-3 py-1 rounded border border-border-navy uppercase">
                    Enterprise
                  </span>
                  <span className="text-xs font-mono text-slate-300">Enterprise AI &amp; Risk Teams</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">AgentV Control Plane</h3>
                <p className="text-sm text-slate-300 mb-6">
                  Organization-wide release assurance, compliance automation, cryptographic audit custody, and enterprise governance.
                </p>

                <ul className="space-y-3 text-sm text-slate-200 mb-8 border-t border-border-navy pt-6">
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald-bright font-bold">✓</span>
                    <span><strong className="text-white">Agent version governance:</strong> Bind approvals to exact agent &amp; prompt versions</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald-bright font-bold">✓</span>
                    <span><strong className="text-white">Enterprise stress-testing campaigns:</strong> 70+ statutory &amp; operational test scenarios</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald-bright font-bold">✓</span>
                    <span><strong className="text-white">Release gates:</strong> Enforceable CI/CD blocking &amp; human oversight approvals</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald-bright font-bold">✓</span>
                    <span><strong className="text-white">Compliance automation:</strong> Statutory packs &amp; GRC evidence delivery</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-brand-emerald-bright font-bold">✓</span>
                    <span><strong className="text-white">Audit vault &amp; enterprise identity:</strong> Immutable audit vaults, SSO (SAML/OIDC), SCIM, RBAC, and multi-tenant isolation</span>
                  </li>
                </ul>
              </div>

              <a
                href="/book-demo"
                className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
              >
                Contact sales →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. White: Interactive Pipeline Architecture */}
      <section className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-ink-primary mb-3">
              End-to-end verification pipeline
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Select any stage below to inspect its architectural role and boundary guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {ARCHITECTURE_NODES.map((node) => {
              const isActive = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setActiveNodeId(node.id);
                    PlatformAnalytics.trackInteraction({ action: 'inspect_architecture_node', label: node.title });
                  }}
                  className={`text-left p-5 rounded-xl border transition-all flex flex-col justify-between ${
                    isActive
                      ? 'bg-surface-navy text-white border-surface-navy shadow-md'
                      : 'bg-surface-muted text-ink-primary border-border-light hover:border-border-light-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono text-xs font-semibold px-2.5 py-0.5 rounded ${
                          isActive
                            ? 'bg-brand-emerald-bright text-surface-navy'
                            : 'bg-white text-ink-primary border border-border-light'
                        }`}
                      >
                        Step {node.stepNumber}
                      </span>
                      <span
                        className={`font-mono text-xs px-2 py-0.5 rounded ${
                          isActive ? 'bg-surface-navy-raised text-slate-300' : 'bg-white text-ink-muted border border-border-light'
                        }`}
                      >
                        {node.protocolTag}
                      </span>
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${isActive ? 'text-white' : 'text-ink-primary'}`}>
                      {node.title}
                    </h3>
                    <p className={`text-xs leading-relaxed mb-4 ${isActive ? 'text-slate-300' : 'text-ink-secondary'}`}>
                      {node.summary}
                    </p>
                  </div>
                  <div className={`pt-3 border-t flex items-center justify-between text-xs font-mono ${isActive ? 'border-border-navy text-brand-emerald-bright' : 'border-border-light text-brand-emerald'}`}>
                    <span>{node.category}</span>
                    <span>{isActive ? 'Selected' : 'Inspect →'}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-surface-muted border border-border-light rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-light">
              <span className="font-mono text-xs font-semibold text-brand-emerald">
                Step {activeNode.stepNumber} · {activeNode.title}
              </span>
              <span className="font-mono text-xs text-ink-muted uppercase">{activeNode.category}</span>
            </div>
            <p className="text-sm sm:text-base text-ink-primary leading-relaxed mb-5">{activeNode.summary}</p>
            <div className="p-4 rounded-xl bg-white border border-border-light space-y-1.5">
              <div className="font-mono text-xs text-ink-muted uppercase font-semibold">Technical Implementation</div>
              <div className="text-sm text-ink-secondary leading-relaxed">{activeNode.technicalSpecification}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Off-White: Enterprise Deployment Models */}
      <section className="bg-surface-muted py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-ink-primary mb-3">
              Enterprise deployment architecture
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Deploy inside customer-managed VPCs, air-gapped Kubernetes clusters, single-tenant enclaves, or the managed control plane.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {DEPLOYMENT_OPTIONS.map((model) => {
              const isActive = model.id === activeModelId;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => {
                    setActiveModelId(model.id);
                    PlatformAnalytics.trackInteraction({ action: 'inspect_deployment_model', label: model.title });
                  }}
                  className={`text-left p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                    isActive
                      ? 'bg-surface-navy text-white border-surface-navy shadow-md'
                      : 'bg-white text-ink-primary border-border-light hover:border-border-light-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`font-mono text-xs font-semibold px-2.5 py-1 rounded ${
                          isActive ? 'bg-brand-emerald-bright text-surface-navy' : 'bg-surface-muted text-ink-primary border border-border-light'
                        }`}
                      >
                        {model.code}
                      </span>
                      <span
                        className={`font-mono text-xs px-2.5 py-0.5 rounded ${
                          isActive ? 'bg-surface-navy-raised text-slate-200' : 'bg-emerald-50 text-brand-emerald border border-emerald-200'
                        }`}
                      >
                        {model.complianceBadge}
                      </span>
                    </div>
                    <h3 className={`text-xl font-bold mb-2 ${isActive ? 'text-white' : 'text-ink-primary'}`}>{model.title}</h3>
                    <p className={`text-xs leading-relaxed mb-6 ${isActive ? 'text-slate-300' : 'text-ink-secondary'}`}>{model.subtitle}</p>
                  </div>
                  <div className={`pt-4 border-t flex items-center justify-between text-xs font-mono ${isActive ? 'border-border-navy text-brand-emerald-bright' : 'border-border-light text-brand-emerald'}`}>
                    <span>Isolation Spec</span>
                    <span>{isActive ? 'Selected' : 'Inspect →'}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-border-light rounded-2xl p-6 sm:p-10 shadow-sm">
            <h3 className="text-2xl font-bold text-ink-primary mb-1">{activeModel.title}</h3>
            <div className="font-mono text-xs text-brand-emerald mb-5">{activeModel.subtitle}</div>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-8">{activeModel.summary}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-5 rounded-xl bg-surface-muted border border-border-light space-y-2">
                <div className="font-mono text-xs text-ink-muted uppercase font-semibold">Technical Implementation</div>
                <div className="text-sm text-ink-secondary leading-relaxed">{activeModel.technicalSpecification}</div>
              </div>
              <div className="p-5 rounded-xl bg-surface-muted border border-border-light space-y-2.5">
                <div className="font-mono text-xs text-ink-muted uppercase font-semibold">Infrastructure Prerequisites</div>
                <ul className="space-y-1.5 text-sm text-ink-secondary">
                  {activeModel.infrastructurePrerequisites.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-brand-emerald font-bold mt-0.5">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border-light font-mono text-xs">
              <div>
                <span className="text-ink-muted block mb-1 uppercase">Data Sovereignty</span>
                <span className="text-ink-primary font-semibold">{activeModel.dataSovereignty}</span>
              </div>
              <div>
                <span className="text-ink-muted block mb-1 uppercase">Connectivity Profile</span>
                <span className="text-brand-emerald font-semibold">{activeModel.connectivityProfile}</span>
              </div>
              <div>
                <span className="text-ink-muted block mb-1 uppercase">Security Boundary</span>
                <span className="text-ink-primary font-semibold">{activeModel.isolationLevel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. White: Categorized Integration Catalog (#connectors) */}
      <div id="connectors">
        <ConnectorGrid />
      </div>

      {/* 7. Off-White: Inspectable Evidence Bundle (#evidence) */}
      <section id="evidence" className="bg-surface-muted py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VerificationCertificate />
        </div>
      </section>
    </div>
  );
};

export default Platform;
