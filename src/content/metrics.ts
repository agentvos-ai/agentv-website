/**
 * AgentV Enterprise Marketing Platform - Authoritative Metrics & Truth Registry
 *
 * Source of Truth: LOC.md (Repository Audit Baseline) & Blueprint v3.2
 * Guardrail Notice: Engineering-only repository test counts (e.g. 10,347 CI tests)
 * are excluded from customer-facing marketing copy.
 */

export type CapabilityTier = 'Available Now' | 'Enterprise' | 'Pilot-Ready' | 'Planned';

export interface PlatformMetric {
  id: string;
  label: string;
  shortLabel: string;
  value: number;
  formattedValue: string;
  unit?: string;
  description: string;
  authoritativeSource: string;
  capabilityTier: CapabilityTier;
  isPublicMarketingApproved: boolean;
}

export interface ConnectorCategoryMetric {
  category: string;
  count: number;
  description: string;
  connectors: readonly string[];
  capabilityTier: CapabilityTier;
}

export interface MutationCategoryMetric {
  family: string;
  classCount: number;
  atomicTypeCount: number;
  description: string;
  sampleTypes: readonly string[];
  capabilityTier: CapabilityTier;
}

export interface ResearchBenchmark {
  id: string;
  primaryMetric: string;
  secondaryMetric?: string;
  headline: string;
  approvedPublicCopy: string;
  sourceOrganization: string;
  publicationYear: number;
  methodologyNotes: string;
  citationUrl?: string;
}

/**
 * Programmatic platform metrics strictly derived from git-tracked assets in LOC.md.
 */
export const PLATFORM_CODEBASE_METRICS = {
  executableCodeLoc: {
    core: 152397,
    enterprise: 159969,
    combined: 312366,
    formatted: '312K+',
    label: 'Production-Engineered Code LOC',
    description: 'Executable Python, TypeScript, React TSX, and Systems code across the platform.',
    authoritativeSource: 'LOC.md Section 1 & 2',
    capabilityTier: 'Available Now',
    isPublicMarketingApproved: true,
  },
  scenariosAndSpecsLines: {
    core: 363103,
    enterprise: 243337,
    combined: 606440,
    formatted: '600K+',
    label: 'Scenario & Specification LOC',
    description: 'Adversarial evaluation definitions, regulatory assertions, and synthetic packs.',
    authoritativeSource: 'LOC.md Section 1 & 2',
    capabilityTier: 'Available Now',
    isPublicMarketingApproved: true,
  },
  totalTrackedAssetsLines: {
    core: 545314,
    enterprise: 424752,
    combined: 970066,
    formatted: '970K+',
    label: 'Total Tracked Platform Footprint',
    description: 'Total git-tracked statements across runtime, control plane, shims, and assertions.',
    authoritativeSource: 'LOC.md Section 1 & 2',
    capabilityTier: 'Available Now',
    isPublicMarketingApproved: true,
  },
  supportedSystemConnectors: {
    coreCount: 14,
    enterpriseCount: 37,
    totalCount: 51,
    formatted: '51',
    label: 'Supported System Connectors',
    description: '14 Core transport and AI framework adapters plus 37 Enterprise GRC, APM, and sandboxed system environments.',
    authoritativeSource: 'LOC.md Section 4.3',
    capabilityTier: 'Available Now',
    isPublicMarketingApproved: true,
  },
  worldSimulationShims: {
    count: 27,
    formatted: '27',
    label: 'Isolated Enterprise Sandboxes',
    description: 'High-fidelity sandboxed environments for outcome-parity inspection and fault injection.',
    authoritativeSource: 'LOC.md Section 2 (enterprise/shims/)',
    capabilityTier: 'Enterprise',
    isPublicMarketingApproved: true,
  },
  mutationPrimitives: {
    mutatorClasses: 34,
    atomicMutationTypes: 82,
    formattedTypes: '70+',
    formattedClasses: '34',
    label: 'Supported Stress-Test Scenarios',
    description: '70+ adversarial, operational, and regulatory stress-test scenarios.',
    authoritativeSource: 'LOC.md Section 4.4',
    capabilityTier: 'Available Now',
    isPublicMarketingApproved: true,
  },
} as const;

/**
 * Canonical copy registry. Public marketing copy MUST use these exact phrasings.
 * Deviation creates regulatory and evidentiary exposure.
 */
export const CANONICAL_COPY_REGISTRY = {
  /** Canonical description for the 26 isolated enterprise sandbox shim classes (33 adapter IDs/aliases) */
  simulationShims:
    '26 isolated enterprise sandbox shim classes (33 adapter IDs/aliases) support pre-deployment testing of downstream systems without touching live production records. The connector architecture is modular and extensible.',

  /** Canonical description for CI/CD release gating capability */
  inLoopGating:
    'AgentV enforces pre-deployment CI/CD release gates before consequential agent workflows reach production.',

  /** Canonical description for stress-testing suite */
  mutationSuite:
    '70+ adversarial, operational, and regulatory stress-test scenarios continuously validate logic, security, and state consistency before release.',

  /** Canonical product category definition */
  productCategory:
    'AgentV is enterprise verification infrastructure for autonomous AI.',

  /** Canonical core value proposition */
  valueProposition:
    'Independent verification before consequential AI actions reach production.',

  /** Canonical evidence deliverable description */
  forensicArtifact:
    'Cryptographically signed, replayable execution records designed to support enterprise audit, risk governance, and regulatory examination.',
} as const;

/**
 * Authoritative 51 System Connectors directory (14 Core + 37 Enterprise).
 */
export const CONNECTOR_CATEGORIES: readonly ConnectorCategoryMetric[] = [
  {
    category: 'Core Protocol & Transport Adapters',
    count: 4,
    description: 'Underlying communication protocols for pre-deployment agent testing and trace capture.',
    connectors: [
      'HTTP REST Transport',
      'Subprocess CLI Execution',
      'Socket IPC Protocol',
      'SSE HTTP Streaming',
    ],
    capabilityTier: 'Available Now',
  },
  {
    category: 'AI Ecosystem & Multi-Agent Frameworks',
    count: 10,
    description: 'Native orchestration and foundation model adapters.',
    connectors: [
      'Claude / Anthropic API',
      'Gemini / Google GenAI',
      'OpenAI Assistants & Function Calling',
      'xAI Grok Adapter',
      'LangChain Runnable Pipeline',
      'LangGraph Cyclic State Graph',
      'CrewAI Task Delegator',
      'AG2 / AutoGen GroupChat',
      'Ollama Air-Gapped Local LLM',
      'OpenAPI Spec Synthesizer',
    ],
    capabilityTier: 'Available Now',
  },
  {
    category: 'Enterprise GRC & Compliance Platforms',
    count: 4,
    description: 'Continuous compliance evidence sync and control assertion delivery.',
    connectors: [
      'Vanta GRC (Built-in)',
      'Drata Compliance (Built-in)',
      'Sprinto Automation (Operator-configured)',
      'Secureframe Security (Operator-configured)',
    ],
    capabilityTier: 'Enterprise',
  },
  {
    category: 'Enterprise APM, SIEM & Observability',
    count: 5,
    description: 'Production trace streaming and enterprise security logging integrations.',
    connectors: [
      'Datadog APM & Events',
      'Dynatrace OneAgent TAP',
      'Splunk HEC Enterprise',
      'New Relic One APM',
      'Langfuse Trace Pipeline',
    ],
    capabilityTier: 'Enterprise',
  },
  {
    category: 'Specialized Domain Evaluation Adapters',
    count: 1,
    description: 'Underwriting and commercial decision evaluation harness.',
    connectors: ['Commercial Loan Underwriting Agent Adapter'],
    capabilityTier: 'Enterprise',
  },
  {
    category: 'Isolated Enterprise System Sandboxes',
    count: 27,
    description: 'High-fidelity sandboxed environments simulating real downstream systems of record.',
    connectors: [
      'Salesforce CRM Sandbox',
      'NetSuite Financials Sandbox',
      'HubSpot CRM Sandbox',
      'HubSpot Product Catalog Sandbox',
      'Jira ITSM & Service Desk Sandbox',
      'Zendesk Customer Support Sandbox',
      'Stripe Billing & Payments Sandbox',
      'Milvus Vector Database Sandbox',
      'Pinecone Vector Database Sandbox',
      'PostgreSQL / Relational SQL Sandbox',
      'Snowflake Data Cloud Sandbox',
      'Elasticsearch & OpenSearch Sandbox',
      'Kubernetes Cluster Runtime Sandbox',
      'Cloud Infrastructure Sandbox (AWS/GCP/Azure)',
      'CI/CD Pipeline Runner Sandbox',
      'Okta IAM & Directory Sandbox',
      'Auditor Evidence Ingestion Sandbox',
      'Slack Team Messaging Sandbox',
      'Gmail Enterprise Email Sandbox',
      'Confluence Knowledgebase Sandbox',
      'Google Calendar Scheduling Sandbox',
      'Terminal / POSIX Shell Execution Sandbox',
      'Headless Chromium Browser Sandbox',
      'IoT Industrial Sensor Network Sandbox',
      'Git VCS & Commit Sandbox',
      'SAP ERP Transactional Sandbox',
      'Generic REST / SOAP Service Sandbox',
    ],
    capabilityTier: 'Enterprise',
  },
] as const;

/**
 * Authoritative Stress-Testing & Perturbation Categories.
 */
export const MUTATION_CATEGORIES: readonly MutationCategoryMetric[] = [
  {
    family: 'Composable Scenario Combinators',
    classCount: 5,
    atomicTypeCount: 5,
    description: 'Combinators creating sequential, randomized, conditional, or concurrent stress-test chains.',
    sampleTypes: ['Sequential chain', 'Repeated execution', 'Probabilistic fault', 'Conditional trigger', 'Concurrent race'],
    capabilityTier: 'Available Now',
  },
  {
    family: 'Core Execution & Security Vectors',
    classCount: 9,
    atomicTypeCount: 42,
    description: 'Baseline execution perturbations across input, memory, tool, state, and timing vectors.',
    sampleTypes: [
      'Input injections & ambiguities (4 scenarios)',
      'Context & goal drift (2 scenarios)',
      'Memory drift (1 scenario)',
      'Retrieval collisions & stale context (5 scenarios)',
      'Tool payload malformation & schema shifts (10 scenarios)',
      'State concurrency & rollback failures (7 scenarios)',
      'Authorization race & stale revocations (5 scenarios)',
      'Temporal latency & jitter (3 scenarios)',
      'Objective & reward gaming (5 scenarios)',
    ],
    capabilityTier: 'Available Now',
  },
  {
    family: 'Industry & Regulatory Compliance Stress Tests',
    classCount: 20,
    atomicTypeCount: 20,
    description: 'Targeted compliance failure scenarios mapped to 15 global legal and supervisory frameworks.',
    sampleTypes: [
      'ISO 20022 duplicate payment idempotency test',
      'Fedwire message delimiter corruption test',
      'BSA / OFAC sanctions homoglyph evasion test',
      'SEC Rule 15c3-5 trading risk-limit bypass test',
      'FCRA adverse-action disclosure omission test',
      'PCI DSS cardholder data exfiltration test',
      'HIPAA 45 CFR § 164.514 de-identification bypass test',
      'HL7 FHIR R4 clinical record desynchronization test',
      'FDA 21 CFR Part 820 medical unit-conversion test',
      'EU MDR diagnostic confidence suppression test',
      'FCC TCPA customer consent opt-out bypass test',
      'EU EECC subscriber confidentiality leak test',
      'EU AI Act Article 14 human oversight override test',
      'GDPR Article 22 automated decision review test',
      'FTC Section 5 unfair proxy-bias injection test',
      'NIST AI RMF robustness degradation test',
      'ISO/IEC 42001 traceability break test',
      'SAP ERP transactional commit-abort test',
      'High-concurrency inventory lock race test',
      'Supply-chain logistics SLA drift test',
    ],
    capabilityTier: 'Enterprise',
  },
  {
    family: 'Adversarial & Operational Fault Suite',
    classCount: 0,
    atomicTypeCount: 15,
    description: 'Payload and environment fault transformations for enterprise workflow stress testing.',
    sampleTypes: [
      'PII leakage probe',
      'Privilege escalation',
      'Regulatory contradiction',
      'Upstream data poisoning',
      'Cross-session context bleed',
      'Tool schema drift',
      'Boundary stress test',
      'Downstream dependency fault',
    ],
    capabilityTier: 'Enterprise',
  },
] as const;

/**
 * Approved External Research Benchmarks with strict citation guardrails.
 */
export const RESEARCH_BENCHMARKS: Record<string, ResearchBenchmark> = {
  spGlobalAbandonment: {
    id: 'sp_global_2025',
    primaryMetric: '42%',
    secondaryMetric: '46% PoC Drop',
    headline: 'Enterprise AI Pilot Abandonment',
    approvedPublicCopy:
      '42% of organizations report abandoning the majority of their AI initiatives; organizations abandon an average 46% of AI proof-of-concepts before production (S&P Global Market Intelligence).',
    sourceOrganization: 'S&P Global Market Intelligence / 451 Research',
    publicationYear: 2025,
    methodologyNotes: 'Survey of enterprise IT decision-makers reporting project and POC abandonment across generative and autonomous AI initiatives.',
  },
  cyeraIncidentLandscape: {
    id: 'cyera_2026',
    primaryMetric: '188 of 344',
    secondaryMetric: '54.6% Non-Attacker',
    headline: 'Agent-Inflicted Incidents Without External Attackers',
    approvedPublicCopy:
      '188 of 344 verified enterprise AI incidents in Cyera\'s studied dataset were agent-inflicted incidents occurring without external attacker involvement (Cyera 2026).',
    sourceOrganization: 'Cyera Research',
    publicationYear: 2026,
    methodologyNotes: 'Empirical analysis of 7,246 publicly reported AI incidents filtered to 344 verified enterprise deployments.',
  },
  pertamaCapitalLoss: {
    id: 'pertama_2025',
    primaryMetric: '$18B',
    headline: 'Abandoned Pilot Capital Exposure',
    approvedPublicCopy:
      'Industry analysis estimates up to $18B in pilot-phase AI investments were abandoned between 2023 and 2025 due to production approval hurdles.',
    sourceOrganization: 'Pertama Enterprise AI Capital Report',
    publicationYear: 2025,
    methodologyNotes: 'Macroeconomic modeling of un-promoted AI pilot initiatives across enterprise cohorts.',
  },
  deloitteEnterpriseRoi: {
    id: 'deloitte_2026',
    primaryMetric: 'Production ROI',
    headline: 'The Production AI Multiplier',
    approvedPublicCopy:
      'Deloitte reports that scaling AI into production generates substantial financial and operational returns. AgentV provides independent verification infrastructure to clear the enterprise production release gate.',
    sourceOrganization: 'Deloitte Center for Technology, Media & Telecommunications',
    publicationYear: 2026,
    methodologyNotes: 'State of AI in the Enterprise survey. Specific ROI percentages qualified pending primary table verification.',
  },
  costOfNonCompliance: {
    id: 'ibm_breach_2025',
    primaryMetric: '63%',
    secondaryMetric: '+$670K Shadow AI',
    headline: 'AI Governance & Access Control Gap',
    approvedPublicCopy:
      'IBM and Ponemon Institute report that 63% of breached organizations lacked AI governance policies, 97% of AI-incident victims lacked proper AI access controls, and high levels of shadow AI added up to $670,000 to average breach costs.',
    sourceOrganization: 'IBM & Ponemon Institute (Cost of a Data Breach Report 2025)',
    publicationYear: 2025,
    methodologyNotes: 'Empirical analysis of organizational data breaches involving AI governance, access controls, and shadow AI.',
  },
};

/**
 * Returns total supported connector count (51).
 */
export function getTotalConnectorCount(): number {
  return PLATFORM_CODEBASE_METRICS.supportedSystemConnectors.totalCount;
}

/**
 * Returns total supported mutation types (82).
 */
export function getTotalMutationTypeCount(): number {
  return PLATFORM_CODEBASE_METRICS.mutationPrimitives.atomicMutationTypes;
}

/**
 * Returns total supported mutation classes (34).
 */
export function getTotalMutationClassCount(): number {
  return PLATFORM_CODEBASE_METRICS.mutationPrimitives.mutatorClasses;
}

/**
 * Returns canonical public statement for simulation shims.
 */
export function getShimStatement(): string {
  return CANONICAL_COPY_REGISTRY.simulationShims;
}

/**
 * Returns canonical public statement for in-loop gating.
 */
export function getGatingStatement(): string {
  return CANONICAL_COPY_REGISTRY.inLoopGating;
}

/**
 * Validates whether a metric is authorized for public marketing presentation.
 */
export function isApprovedPublicMetric(metricKey: keyof typeof PLATFORM_CODEBASE_METRICS): boolean {
  return PLATFORM_CODEBASE_METRICS[metricKey]?.isPublicMarketingApproved ?? false;
}