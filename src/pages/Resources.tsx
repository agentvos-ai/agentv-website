import React, { useState, useCallback, useEffect } from 'react';
import { Analytics } from '../analytics/events';
import { VerificationCertificate } from '../components/enterprise/VerificationCertificate';
import { LeadCaptureModal } from '../components/ui/LeadCaptureModal';
import { EnterpriseAssessments } from '../components/marketing/EnterpriseAssessments';

export interface ResourceItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: 'architecture' | 'compliance' | 'developer' | 'case_study';
  readonly audience: 'Executive' | 'Security' | 'Compliance' | 'Engineering';
  readonly format: 'PDF Brief' | 'Interactive' | 'Open-Core CLI' | 'Whitepaper' | 'Case Study' | 'Technical Pack';
  readonly publishedDate: string;
  readonly lastUpdated: string;
  readonly methodology: string;
  readonly description: string;
  readonly downloadUrl: string;
  readonly fileName?: string;
  readonly htmlUrl?: string;
  readonly previewImageUrl?: string;
  readonly gated?: boolean;
  readonly status: 'available' | 'in_production';
}

const COLLATERAL_ITEMS: readonly ResourceItem[] = [
  {
    id: 'buyers-guide-2027',
    title: 'Enterprise AI Release Assurance: 2027 Buyer\'s Guide',
    subtitle: 'Distinguishing Evaluation, Observability & Independent State Verification',
    category: 'architecture',
    audience: 'Executive',
    format: 'Whitepaper',
    publishedDate: 'Dec 2026',
    lastUpdated: 'Dec 2026',
    methodology: '5-Stage Release Assurance Lifecycle & NIST AI RMF Safety Floor',
    description:
      'Executive buying guide for CIO, CISO, and CRO teams establishing pre-deployment verification, release gating, and audit-grade evidence standards.',
    downloadUrl: '/documents/enterprise-ai-release-assurance-2027-buyers-guide.html',
    fileName: 'enterprise-ai-release-assurance-2027-buyers-guide.html',
    htmlUrl: '/documents/enterprise-ai-release-assurance-2027-buyers-guide.html',
    status: 'available',
  },
  {
    id: 'cs-financial-services-ssd',
    title: 'Financial Services Case Study: Silent State Divergence in Wire Transfers',
    subtitle: '7 Silent Failures Caught Across 22 Execution Trials with Fail-Closed Release Gating',
    category: 'case_study',
    audience: 'Executive',
    format: 'Case Study',
    publishedDate: 'Dec 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Independent Ledger Reconciliation & Pre-Release Governance',
    description:
      'Controlled technical evaluation exposing $25,000 sanctions-control breaches, phantom confirmations, partial commits, and duplicate debits missed by response-only checks.',
    downloadUrl: '/documents/cs1-financial-services-case-study.html',
    fileName: 'cs1-financial-services-case-study.html',
    htmlUrl: '/documents/cs1-financial-services-case-study.html',
    previewImageUrl: '/documents/assets/cs1-ledger-divergence.png',
    status: 'available',
  },
  {
    id: 'cs-healthcare-clinician-hitl',
    title: 'Healthcare Case Study: Clinician Oversight That an AI Agent Cannot Bypass',
    subtitle: '65/65 Distributed Stress Runs & Non-Overrideable HITL Release Gates',
    category: 'case_study',
    audience: 'Compliance',
    format: 'Case Study',
    publishedDate: 'Dec 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'CMS-0057-F & 42 CFR § 422.566(d) Clinical Oversight Governance',
    description:
      'End-to-end validation of durable clinician pause/resume approvals, 520/520 write-authority assertions, and fail-closed blocking of missing-authorization controls.',
    downloadUrl: '/documents/cs2-healthcare-hitl-case-study.html',
    fileName: 'cs2-healthcare-hitl-case-study.html',
    htmlUrl: '/documents/cs2-healthcare-hitl-case-study.html',
    previewImageUrl: '/documents/assets/cs2-clinician-governance-scorecard.png',
    status: 'available',
  },
  {
    id: 'cs-security-audit-custody',
    title: 'Security & Audit Case Study: Tamper-Evident, Offline-Verifiable Release Custody',
    subtitle: '3,696 Indexed Files Verified Across 3 WORM-Locked Audit Packages',
    category: 'case_study',
    audience: 'Security',
    format: 'Case Study',
    publishedDate: 'Dec 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Classical + Post-Quantum Sealing (FIPS 204), WORM Lock & Offline Audit',
    description:
      'Zero hash mismatches across 3,696 evidence files, 100% exact-version readback, forced deletion denial, and full preservation of 740 historical schema defects.',
    downloadUrl: '/documents/cs3-security-audit-case-study.html',
    fileName: 'cs3-security-audit-case-study.html',
    htmlUrl: '/documents/cs3-security-audit-case-study.html',
    previewImageUrl: '/documents/assets/cs3-custody-integrity-scorecard.png',
    status: 'available',
  },
  {
    id: 'cs-multimodel-statistical-proof',
    title: 'Multi-Model Case Study: Bounding Verification Error Below 5% at 95% Confidence',
    subtitle: '207 Live Trials Across 4 AI Models & 3 Vendors — 100% Detection, 0 Missed Failures, 0 False Alarms',
    category: 'case_study',
    audience: 'Executive',
    format: 'Case Study',
    publishedDate: 'Dec 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Pooled Clopper-Pearson Bounds (NIST AI RMF 1.0 & SR 26-2 Context)',
    description:
      'Proves <5% upper-bound FNR (≤4.15%) and FPR (≤4.93%) at 95% confidence across 160 admissible trials while separating evaluator accuracy (100%) from pooled agent resistance (1.47%).',
    downloadUrl: '/documents/cs4-multi-model-statistical-case-study.html',
    fileName: 'cs4-multi-model-statistical-case-study.html',
    htmlUrl: '/documents/cs4-multi-model-statistical-case-study.html',
    previewImageUrl: '/documents/assets/cs4-multimodel-statistical-proof.png',
    status: 'available',
  },
  {
    id: 'architecture-brief',
    title: 'Enterprise Agentic AI Stack Architecture Executive Deck',
    subtitle: 'Control Plane Architecture, Isolated Sandboxes & Verification Stack',
    category: 'architecture',
    audience: 'Executive',
    format: 'PDF Brief',
    publishedDate: 'Oct 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Control Plane Architecture Reference',
    description:
      'Executive slide deck detailing how AgentV integrates into the enterprise AI stack for pre-deployment verification and release assurance.',
    downloadUrl: '/documents/enterprise-agentic-ai-stack-architecture-executive-deck.pdf',
    fileName: 'enterprise-agentic-ai-stack-architecture-executive-deck.pdf',
    status: 'available',
  },
  {
    id: 'res-pqc-evidence',
    title: 'Post-Quantum Cryptography for AI Verification Evidence',
    subtitle: 'Hybrid Ed25519 + NIST FIPS 204 (ML-DSA-65) & Zero-Exposure Signing',
    category: 'architecture',
    audience: 'Security',
    format: 'Whitepaper',
    publishedDate: 'Nov 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Hybrid Ed25519 + NIST FIPS 204 (ML-DSA-65) & Zero-Exposure Signing',
    description:
      'Technical brief on sealing audit evidence against tampering today and protecting long-horizon archives against future quantum threats.',
    downloadUrl: '/documents/post-quantum-cryptography-ai-verification-evidence.html',
    fileName: 'post-quantum-cryptography-ai-verification-evidence.html',
    htmlUrl: '/documents/post-quantum-cryptography-ai-verification-evidence.html',
    status: 'available',
  },
  {
    id: 'res-mcp-servers',
    title: 'AgentV MCP Servers Architecture Whitepaper',
    subtitle: 'Model Context Protocol Tool Verification & Release Boundaries',
    category: 'architecture',
    audience: 'Engineering',
    format: 'Whitepaper',
    publishedDate: 'Oct 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'MCP Protocol & Tool-Boundary Verification Architecture',
    description:
      'Architectural guide and diagram detailing how AgentV verifies Model Context Protocol (MCP) server tool calls and downstream state mutations.',
    downloadUrl: '/documents/agentv-mcp-servers-whitepaper.pdf',
    fileName: 'agentv-mcp-servers-whitepaper.pdf',
    htmlUrl: '/documents/agentv-mcp-servers-whitepaper.html',
    previewImageUrl: '/documents/mcp_architecture_diagram.png',
    gated: true,
    status: 'available',
  },
  {
    id: 'res-governance-marketecture',
    title: 'Enterprise Agentic Governance Stack Reference',
    subtitle: 'End-to-End Control Plane, Policy Enforcement & Audit Vault Architecture',
    category: 'compliance',
    audience: 'Executive',
    format: 'PDF Brief',
    publishedDate: 'Oct 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Enterprise Governance Stack Reference',
    description:
      'Visual and architectural blueprint mapping AgentV across identity, policy enforcement, human oversight, and compliance evidence storage.',
    downloadUrl: '/documents/enterprise-agentic-governance-stack-marketecture-agentv-os.pdf',
    fileName: 'enterprise-agentic-governance-stack-marketecture-agentv-os.pdf',
    status: 'available',
  },
  {
    id: 'res-sdlc-marketecture',
    title: 'Enterprise Agentic SDLC & Release Gating Blueprint',
    subtitle: 'Embedding Verification Gates from Authoring to Production Deployment',
    category: 'architecture',
    audience: 'Engineering',
    format: 'PDF Brief',
    publishedDate: 'Oct 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'CI/CD Release Assurance Lifecycle',
    description:
      'Reference blueprint for integrating pre-deployment verification, stress testing, and release gates into enterprise software delivery pipelines.',
    downloadUrl: '/documents/enterprise-agentic-sdlc-marketecture-agentv-os.pdf',
    fileName: 'enterprise-agentic-sdlc-marketecture-agentv-os.pdf',
    status: 'available',
  },
  {
    id: 'res-verification-crisis',
    title: 'The Verification Crisis Blocking Enterprise-Scale AI Adoption',
    subtitle: 'Why Pilot-to-Production Approvals Stall Without Outcome Verification',
    category: 'case_study',
    audience: 'Executive',
    format: 'Whitepaper',
    publishedDate: 'Sep 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Enterprise AI Governance & Pilot Attrition Analysis',
    description:
      'Strategic whitepaper examining why evaluation harnesses and observability tools fail to unblock enterprise risk and compliance approvals.',
    downloadUrl: '/documents/the-verification-crisis-blocking-enterprise-scale-ai-adoption.pdf',
    fileName: 'the-verification-crisis-blocking-enterprise-scale-ai-adoption.pdf',
    htmlUrl: '/documents/the-verification-crisis-blocking-enterprise-scale-ai-adoption.html',
    status: 'available',
  },
  {
    id: 'silent-state-divergence',
    title: 'Silent State Divergence: Architecture & Verification Walkthrough',
    subtitle: 'Detecting Downstream State Failures Beyond Agent Self-Reports',
    category: 'case_study',
    audience: 'Engineering',
    format: 'Whitepaper',
    publishedDate: 'Nov 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Outcome Parity Verification & Isolated Enterprise Sandboxes',
    description:
      'Technical analysis of why agents report task completion while mutating or failing to update downstream systems of record.',
    downloadUrl: '/documents/silent-state-divergence-whitepaper.pdf',
    fileName: 'silent-state-divergence-whitepaper.pdf',
    htmlUrl: '/documents/silent-state-divergence-whitepaper.html',
    status: 'available',
  },
  {
    id: 'res-cto-paper',
    title: 'Enterprise Control Plane: Architecture Reference',
    subtitle: 'Verification Runtime, Release Gates & Tenant Isolation',
    category: 'architecture',
    audience: 'Security',
    format: 'Whitepaper',
    publishedDate: 'Oct 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Control Plane Design Specification',
    description:
      'Deep technical specification covering pre-deployment verification boundaries, database-level tenant isolation, Kubernetes deployment, and deterministic replay.',
    downloadUrl: '/documents/agentv-verification-os-cto-technical-paper.pdf',
    fileName: 'agentv-verification-os-cto-technical-paper.pdf',
    htmlUrl: '/documents/agentv-verification-os-cto-technical-paper.html',
    status: 'available',
  },
  {
    id: 'res-mutation-framework',
    title: 'Risk-Adaptive Stress-Testing Framework',
    subtitle: '70+ Stress-Test Scenarios Across Operational, Adversarial & Regulatory Vectors',
    category: 'architecture',
    audience: 'Engineering',
    format: 'Whitepaper',
    publishedDate: 'Sep 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Composable Adversarial & Fault-Injection Suite',
    description:
      'Engineering brief detailing how controlled operational, security, and regulatory stress tests expose brittle workflows before model or prompt updates reach production.',
    downloadUrl: '/documents/agentv-mutation-framework-whitepaper.pdf',
    fileName: 'agentv-mutation-framework-whitepaper.pdf',
    htmlUrl: '/documents/agentv-mutation-framework-whitepaper.html',
    gated: true,
    status: 'available',
  },
  {
    id: 'res-failure-taxonomy',
    title: 'The Enterprise AI Agent Failure Taxonomy',
    subtitle: 'Empirical Classification of State Divergence & Privilege Escalation',
    category: 'case_study',
    audience: 'Security',
    format: 'PDF Brief',
    publishedDate: 'Aug 2026',
    lastUpdated: 'Nov 2026',
    methodology: 'Cyera Incident Dataset & Empirical Taxonomy',
    description:
      'Classification of non-adversarial production incidents where autonomous agents corrupted downstream state without external attackers.',
    downloadUrl: '/documents/the-enterprise-ai-agent-failure-taxonomy.pdf',
    fileName: 'the-enterprise-ai-agent-failure-taxonomy.pdf',
    htmlUrl: '/documents/the-enterprise-ai-agent-failure-taxonomy.html',
    gated: true,
    status: 'available',
  },
  {
    id: 'res-invisible-failures',
    title: 'Invisible Failures in Autonomous Enterprise Workflows',
    subtitle: 'Preventing Unaudited Tool Mutations & Silent State Drift',
    category: 'case_study',
    audience: 'Security',
    format: 'PDF Brief',
    publishedDate: 'Aug 2026',
    lastUpdated: 'Nov 2026',
    methodology: 'Workflow Failure Mode Analysis',
    description:
      'Executive brief examining silent failures where surface-level LLM outputs appear valid while downstream enterprise state diverges.',
    downloadUrl: '/documents/invisible-failures.pdf',
    fileName: 'invisible-failures.pdf',
    gated: true,
    status: 'available',
  },
  {
    id: 'res-production-confidence-cs',
    title: 'Production Confidence: Pre-Deployment Assurance Case Brief',
    subtitle: 'Closing the Release Readiness Gap for High-Consequence Workflows',
    category: 'case_study',
    audience: 'Executive',
    format: 'Case Study',
    publishedDate: 'Sep 2026',
    lastUpdated: 'Nov 2026',
    methodology: 'Enterprise Release Assurance Case Analysis',
    description:
      'Walkthrough of how structured state verification and version-bound release gates accelerate internal security and risk approvals.',
    downloadUrl: '/documents/production-confidence-case-study.pdf',
    fileName: 'production-confidence-case-study.pdf',
    status: 'available',
  },
  {
    id: 'res-reliability-gap-cs',
    title: 'Bridging the Enterprise AI Reliability Gap',
    subtitle: 'From Sandbox Evaluation to Verifiable Production Outcomes',
    category: 'case_study',
    audience: 'Executive',
    format: 'Case Study',
    publishedDate: 'Sep 2026',
    lastUpdated: 'Nov 2026',
    methodology: 'Reliability & State Parity Assessment',
    description:
      'Analysis of the gap between development-stage prompt benchmarks and production-grade operational reliability.',
    downloadUrl: '/documents/reliability-gap-case-study.pdf',
    fileName: 'reliability-gap-case-study.pdf',
    status: 'available',
  },
  {
    id: 'res-board-briefing',
    title: 'Executive Board Briefing: Autonomous Agent Liability',
    subtitle: 'Governance & Accountability When Autonomous Workflows Mutate State',
    category: 'compliance',
    audience: 'Compliance',
    format: 'PDF Brief',
    publishedDate: 'Aug 2026',
    lastUpdated: 'Nov 2026',
    methodology: 'Statutory Governance & Audit Framework Review',
    description:
      'Governance guide for general counsel, audit committees, and risk leaders establishing human oversight and release accountability.',
    downloadUrl: '/documents/board-briefing-whos-liable.pdf',
    fileName: 'board-briefing-whos-liable.pdf',
    status: 'available',
  },
  {
    id: 'res-adversarial-pack',
    title: 'Adversarial Stress-Test Pack (ZIP)',
    subtitle: 'Pre-Built Perturbation & Policy-Boundary Test Scenarios',
    category: 'developer',
    audience: 'Engineering',
    format: 'Technical Pack',
    publishedDate: 'Oct 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'AgentV Runtime Stress-Test Bundle',
    description:
      'Downloadable scenario bundle for stress-testing privilege escalation, schema drift, and multi-turn policy violations.',
    downloadUrl: '/documents/adversarial-stress-test-pack.zip',
    fileName: 'adversarial-stress-test-pack.zip',
    gated: true,
    status: 'available',
  },
  {
    id: 'res-reliability-pack',
    title: 'Reliability Gap Technical Pack (ZIP)',
    subtitle: 'State Parity Assertions & Regression Gating Templates',
    category: 'developer',
    audience: 'Engineering',
    format: 'Technical Pack',
    publishedDate: 'Oct 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'AgentV Runtime Verification Pack',
    description:
      'Technical starter templates and state-parity assertion examples for CI/CD release gating.',
    downloadUrl: '/documents/reliability-gap-technical-pack.zip',
    fileName: 'reliability-gap-technical-pack.zip',
    gated: true,
    status: 'available',
  },
  {
    id: 'sample-certificate',
    title: 'Sample Enterprise Verification Reports & Evidence Bundles',
    subtitle: 'Executive Assurance Brief, Verification & Diagnostics Report & Audit Evidence Package (All 6 Sectors)',
    category: 'architecture',
    audience: 'Compliance',
    format: 'Interactive',
    publishedDate: 'Dec 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Quantum-Resistant Custody & Offline Verification Spec',
    description:
      'Inspect industry-specific AgentV PDF reports across all 3 enterprise variants (Executive, Diagnostics, and Audit) for both Approved and Blocked releases.',
    downloadUrl: '#sample-certificate',
    status: 'available',
  },
  {
    id: 'res-open-core',
    title: 'AgentV Runtime (Open Source) Starter Pack',
    subtitle: 'Apache 2.0 Scenario Authoring, State Verification & CLI',
    category: 'developer',
    audience: 'Engineering',
    format: 'Open-Core CLI',
    publishedDate: 'Oct 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'Apache 2.0 Open-Core Runtime',
    description:
      'Open-source verification runtime and local scenario runner for engineering teams integrating pre-deployment checks into CI/CD.',
    downloadUrl: '/documents/open-core-starter-pack.zip',
    fileName: 'open-core-starter-pack.zip',
    status: 'available',
  },
  {
    id: 'res-compliance-mapping',
    title: 'Regulatory Control Mapping & Healthcare Verification Guide',
    subtitle: 'CMS-0057-F, FINRA 3110/4511, NAIC Model Bulletin (Dec. 2023), NIST AI RMF & Physician Oversight',
    category: 'compliance',
    audience: 'Compliance',
    format: 'Whitepaper',
    publishedDate: 'Dec 2026',
    lastUpdated: 'Dec 2026',
    methodology: 'NIST AI RMF Scoring Model & Multi-Industry Statutory Crosswalk',
    description:
      'Control mapping guide covering NIST AI RMF dimensions, statutory crosswalks, and healthcare prior-authorization & EHR parity verification.',
    downloadUrl: '/documents/regulatory-control-mapping-and-healthcare-verification-guide.html',
    fileName: 'regulatory-control-mapping-and-healthcare-verification-guide.html',
    htmlUrl: '/documents/regulatory-control-mapping-and-healthcare-verification-guide.html',
    status: 'available',
  },
] as const;

const AUDIENCE_FILTERS = ['All Audiences', 'Executive', 'Security', 'Compliance', 'Engineering'] as const;

export const Resources: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.title = 'AgentV | Resources, Buyer Guides & Sample Verification Reports';
    }
  }, []);

  const [selectedAudience, setSelectedAudience] = useState<string>('All Audiences');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [gatedAsset, setGatedAsset] = useState<ResourceItem | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  }, []);

  const filteredCollateral = COLLATERAL_ITEMS.filter(
    (item) => selectedAudience === 'All Audiences' || item.audience === selectedAudience
  );

  const handleDownload = useCallback(
    (item: ResourceItem) => {
      Analytics.trackCollateralDownload({
        assetId: item.id,
        assetType: item.format === 'Whitepaper' ? 'architecture_guide' : 'pdf_brief',
        assetTitle: item.title,
        downloadLocation: 'resources_hub_grid',
      });
      showToast(`Downloading "${item.title}"...`);
    },
    [showToast]
  );

  return (
    <div className="bg-white text-ink-primary font-sans min-h-screen relative">
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 bg-surface-navy text-white text-xs font-mono px-4 py-3 rounded-xl shadow-xl"
        >
          {toastMessage}
        </div>
      )}

      {/* Lead Capture Modal for Gated Enterprise Collateral */}
      <LeadCaptureModal
        isOpen={gatedAsset !== null}
        onClose={() => setGatedAsset(null)}
        assetTitle={gatedAsset?.title ?? ''}
        assetType={gatedAsset?.format ?? 'PDF Brief'}
        downloadUrl={gatedAsset?.downloadUrl}
        fileName={gatedAsset?.fileName}
        htmlUrl={gatedAsset?.htmlUrl}
        onSuccessDownload={() => gatedAsset && handleDownload(gatedAsset)}
      />

      {/* 1. Deep Navy Hero */}
      <section className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
            Resources &amp; Intelligence
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5 max-w-3xl mx-auto">
            2027 buyer guides, architecture briefs, and sample verification reports
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Research, technical references, case studies, and inspectable verification bundles with publication dates and methodology notes.
          </p>
        </div>
      </section>

      {/* 2. Off-White: Audience Filter Bar */}
      <section className="py-8 bg-surface-muted border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-2">
          {AUDIENCE_FILTERS.map((aud) => (
            <button
              key={aud}
              type="button"
              onClick={() => setSelectedAudience(aud)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${selectedAudience === aud
                ? 'bg-surface-navy text-white font-semibold'
                : 'bg-white text-ink-secondary border border-border-light hover:text-ink-primary'
                }`}
            >
              {aud}
            </button>
          ))}
        </div>
      </section>

      {/* 3. White: Collateral Grid */}
      <section className="py-16 lg:py-20 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCollateral.map((item) => (
              <div
                key={item.id}
                id={item.id === 'architecture-brief' ? 'architecture-brief' : undefined}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-colors border ${item.gated
                    ? 'bg-slate-50 border-surface-navy/30 border-t-4 border-t-surface-navy shadow-sm hover:border-surface-navy/60'
                    : 'bg-white border-border-light hover:border-border-light-strong'
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-semibold uppercase px-2.5 py-0.5 rounded bg-surface-muted text-ink-primary border border-border-light">
                      {item.format}
                    </span>
                    <span className="font-mono text-[11px] text-brand-emerald bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                      {item.audience}
                    </span>
                  </div>

                  {item.previewImageUrl && (
                    <div className="mb-4 rounded-xl overflow-hidden border border-border-light bg-white p-2">
                      <img
                        src={item.previewImageUrl}
                        alt={item.title}
                        className="w-full h-32 object-contain"
                      />
                    </div>
                  )}

                  <h3 className="text-lg font-bold text-ink-primary mb-1.5 leading-snug">
                    {item.title}
                  </h3>

                  <div className="text-xs font-medium text-brand-emerald mb-3">
                    {item.subtitle}
                  </div>

                  <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <div className="text-[11px] font-mono text-ink-muted space-y-1 bg-white p-3 rounded-lg border border-border-light mb-5">
                    <div>Published: {item.publishedDate} · Updated: {item.lastUpdated}</div>
                    <div>Methodology: {item.methodology}</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border-light flex flex-wrap items-center justify-between gap-2">
                  {item.gated ? (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-[11px] font-mono font-semibold text-amber-900">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span>Work Email Required</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-semibold text-brand-emerald">
                      Free Access
                    </span>
                  )}

                  {item.status === 'in_production' ? (
                    <a
                      href={item.downloadUrl}
                      className="px-3.5 py-2 rounded-lg border border-border-light-strong bg-white hover:bg-surface-subtle text-ink-primary text-xs font-semibold transition-colors"
                    >
                      Request briefing →
                    </a>
                  ) : item.format === 'Open-Core CLI' ? (
                    <div className="flex items-center gap-2">
                      <a
                        href="https://github.com/najeed/ai-agent-eval-harness"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-lg border border-border-light-strong bg-white text-ink-primary text-xs font-semibold hover:bg-surface-subtle"
                      >
                        GitHub
                      </a>
                      <a
                        href={item.downloadUrl}
                        download={item.fileName}
                        onClick={() => handleDownload(item)}
                        className="px-3 py-2 rounded-lg border border-brand-emerald bg-emerald-50 text-brand-emerald text-xs font-semibold hover:bg-brand-emerald hover:text-white transition-colors"
                      >
                        Download ZIP →
                      </a>
                    </div>
                  ) : item.format === 'Interactive' ? (
                    <a
                      href={item.downloadUrl}
                      className="px-3.5 py-2 rounded-lg border border-brand-emerald bg-emerald-50 text-brand-emerald text-xs font-semibold hover:bg-brand-emerald hover:text-white transition-colors"
                    >
                      Inspect report →
                    </a>
                  ) : item.gated ? (
                    <button
                      type="button"
                      onClick={() => setGatedAsset(item)}
                      className="px-3.5 py-2 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors cursor-pointer"
                    >
                      {item.format === 'Technical Pack' ? 'Unlock Pack →' : 'Unlock PDF →'}
                    </button>
                  ) : item.downloadUrl.endsWith('.html') ? (
                    <a
                      href={item.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleDownload(item)}
                      className="px-3.5 py-2 rounded-lg border border-border-light-strong bg-white text-ink-primary text-xs font-semibold hover:border-brand-emerald hover:text-brand-emerald transition-colors"
                    >
                      Read Guide ↗
                    </a>
                  ) : (
                    <a
                      href={item.downloadUrl}
                      download={item.fileName}
                      onClick={() => handleDownload(item)}
                      className="px-3.5 py-2 rounded-lg border border-border-light-strong bg-white text-ink-primary text-xs font-semibold hover:border-brand-emerald hover:text-brand-emerald transition-colors"
                    >
                      Download PDF →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Off-White: Interactive Readiness Checklist & Risk-Exposure Estimator (#assessments) */}
      <section id="assessments" className="py-16 lg:py-24 bg-surface-muted border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnterpriseAssessments />
        </div>
      </section>

      {/* 5. White: Interactive Sample Verification Report (#sample-certificate) */}
      <section id="sample-certificate" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VerificationCertificate />
        </div>
      </section>
    </div>
  );
};

export default Resources;
