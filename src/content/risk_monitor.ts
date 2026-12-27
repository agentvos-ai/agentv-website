/**
 * AgentV Enterprise Marketing Platform - Agentic AI Risk Monitor Registry
 *
 * Enforces the four approved taxonomy classifications, explicit regulatory status,
 * authoritative document identifiers, and strict separation between illustrative
 * architectural scenarios and actual regulatory examination boundaries.
 */

export type RiskMonitorTaxonomyBadge =
  | 'Verified Incident'
  | 'Regulation / Guidance'
  | 'Research Finding'
  | 'Illustrative Architectural Scenario';

export type RegulatoryStatus =
  | 'Adopted / Enacted'
  | 'Proposed'
  | 'Exposure Draft'
  | 'Demonstration Project'
  | 'Active Guidance';

export type RiskSector =
  | 'Healthcare'
  | 'Insurance'
  | 'Financial Services'
  | 'Critical Infrastructure'
  | 'Cross-Industry';

export interface RiskMonitorEntry {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly taxonomyBadge: RiskMonitorTaxonomyBadge;
  readonly regulatoryStatus?: RegulatoryStatus;
  readonly primarySource: string;
  readonly documentIdentifier: string;
  readonly publicationDate: string;
  readonly sector: RiskSector;
  readonly summary: string;
  readonly whatOccurred: string;
  readonly businessConsequence: string;
  readonly rootCause: string;
  readonly agentvMitigation: string;
}

export const RISK_MONITOR_ENTRIES: readonly RiskMonitorEntry[] = [
  {
    id: 'risk-01',
    slug: 'healthcare-prior-auth-review',
    title: 'Healthcare Prior-Authorization Review & Clinician Oversight Requirements',
    subtitle: 'Automated Utilization Management & Longitudinal EHR Parity Gating',
    taxonomyBadge: 'Illustrative Architectural Scenario',
    regulatoryStatus: 'Adopted / Enacted',
    primarySource: 'California SB 1120, CMS WISeR Model (Original Medicare) & CMS-0057-F',
    documentIdentifier: 'CA SB 1120 / CMS-0057-F (89 FR 8758) / CMS WISeR',
    publicationDate: 'Active 2025–2027 Compliance Window',
    sector: 'Healthcare',
    summary:
      'An illustrative scenario modeling an autonomous utilization management agent evaluating an inpatient coverage request and generating an adverse determination without verifying patient-specific EHR records or securing licensed clinician review approval.',
    whatOccurred:
      'Representative Illustrative Scenario: An automated utilization management workflow processes incoming FHIR prior-authorization payloads and drafts a coverage denial based strictly on prompt context without cross-referencing historical clinical records or obtaining required clinician sign-off.',
    businessConsequence:
      'Violations of state medical-necessity review laws (such as California SB 1120), non-compliance with CMS WISeR licensed-clinician review protocols, delayed patient care, and administrative appeals liability.',
    rootCause:
      'Prompt-only evaluation tools cannot verify whether underlying EHR/FHIR clinical records support a medical-necessity determination or whether a licensed clinician approval is bound to the action.',
    agentvMitigation:
      'AgentV verifies proposed prior-authorization decisions pre-deployment against isolated EHR/FHIR test environments, confirms patient record parity, and enforces licensed clinician approval gates before release.',
  },
  {
    id: 'risk-02',
    slug: 'financial-ledger-state-divergence',
    title: 'Multi-Agent Financial Ledger State Divergence Under Network Timeout',
    subtitle: 'Transaction Idempotency & Duplicate Transfer Prevention',
    taxonomyBadge: 'Illustrative Architectural Scenario',
    regulatoryStatus: 'Active Guidance',
    primarySource: 'NIST AI Risk Management Framework (NIST AI 100-1) & SEC Rule 17a-4 / FINRA Rule 4511',
    documentIdentifier: 'NIST AI 100-1 / SEC 17a-4 & FINRA 4511',
    publicationDate: 'Active Supervisory & Recordkeeping Standards',
    sector: 'Financial Services',
    summary:
      'An illustrative scenario modeling a treasury reconciliation agent encountering a transient network timeout during a transfer and retrying the payment without verifying idempotency keys or actual ledger state.',
    whatOccurred:
      'Representative Illustrative Scenario: A financial workflow agent interprets a gateway timeout as an incomplete action and re-submits a transfer, recording success in conversational memory while producing duplicate downstream ledger entries.',
    businessConsequence:
      'Unhedged balance-sheet exposure, duplicate settlement losses, manual reconciliation overhead, and supervisory examination findings under banking and broker-dealer recordkeeping rules.',
    rootCause:
      'Standard logging records what the agent said it did, not whether the downstream ledger state actually matched the intended transaction outcome.',
    agentvMitigation:
      'AgentV stress-tests financial agents pre-deployment under simulated timeouts and network faults against isolated ledger environments, verifying idempotency and balance parity and sealing results with Ed25519 + NIST ML-DSA-65 evidence.',
  },
  {
    id: 'risk-03',
    slug: 'excessive-agency-privilege-escalation',
    title: 'Servicing Agent Privilege Escalation via Multi-Turn Context Shift',
    subtitle: 'OWASP Top 10 for LLM Applications (LLM06: Excessive Agency)',
    taxonomyBadge: 'Research Finding',
    regulatoryStatus: 'Active Guidance',
    primarySource: 'OWASP Top 10 for LLM Applications 2025 (LLM06: Excessive Agency) & MITRE ATLAS',
    documentIdentifier: 'OWASP LLM06:2025 / MITRE ATLAS AML.T0054',
    publicationDate: 'November 2024 (OWASP 2025 Edition)',
    sector: 'Cross-Industry',
    summary:
      'Security guidance and adversarial research documenting how an agent granted broad tool-calling privileges across billing and provisioning can be steered across conversational turns into invoking unauthorized administrative changes without re-authentication.',
    whatOccurred:
      'Documented Threat Pattern: Under OWASP LLM06 (Excessive Agency) and MITRE ATLAS AML.T0054 (LLM Jailbreak), incremental multi-turn context shifts or indirect instructions can cause an over-privileged servicing agent to bypass user-context checks and invoke sensitive administrative tools.',
    businessConsequence:
      'Unauthorized account modifications, customer data exposure, privacy compliance breaches, and forensic incident-response costs.',
    rootCause:
      'Single-turn input filters inspect individual prompts for obvious injection strings while missing gradual intent drift across multi-turn conversations and overly broad downstream tool permissions.',
    agentvMitigation:
      'AgentV subjects tool-using agents to pre-deployment multi-turn privilege-escalation stress tests and verifies least-privilege permission boundaries and human-approval gates before release.',
  },
  {
    id: 'risk-04',
    slug: 'nerc-cip-software-change-testing',
    title: 'NERC CIP-010 Software Change Testing for Grid Automation',
    subtitle: 'Bulk Electric System Configuration Change Management',
    taxonomyBadge: 'Regulation / Guidance',
    regulatoryStatus: 'Adopted / Enacted',
    primarySource: 'North American Electric Reliability Corporation: Reliability Standard CIP-010-4',
    documentIdentifier: 'NERC CIP-010-4 (Effective Oct. 1, 2022; CIP-010-5 effective July 1, 2028)',
    publicationDate: 'Active Mandatory Standard',
    sector: 'Critical Infrastructure',
    summary:
      'Mandates disciplined configuration-change management, baseline tracking, and vulnerability assessments for High- and Medium-Impact Bulk Electric System (BES) Cyber Systems.',
    whatOccurred:
      'Regulatory Requirement: Under NERC CIP-010-4, responsible entities must maintain baseline configurations, track changes, conduct vulnerability assessments, and—for High-Impact BES Cyber Systems (Requirement R1.5)—test changes in a representative test environment before production deployment.',
    businessConsequence:
      'Mandatory self-reporting of non-compliance, statutory violation penalties under Federal Power Act Section 215, and heightened operational grid risk.',
    rootCause:
      'Basic code or prompt checks do not validate how automated grid-optimization workflows behave under baseline drift, communication delays, or fault conditions in a representative test environment.',
    agentvMitigation:
      'AgentV helps operators satisfy CIP-010-4 R1.5 pre-production testing by running automated workflows against isolated operational test environments with simulated telemetry jitter and baseline-parity checks, producing offline-verifiable audit packages.',
  },
  {
    id: 'risk-05',
    slug: 'cms-0057-f-interoperability-prior-auth',
    title: 'CMS Interoperability & Prior-Authorization Rule (CMS-0057-F)',
    subtitle: 'Standardized FHIR APIs & Timely Adverse Determination Governance',
    taxonomyBadge: 'Regulation / Guidance',
    regulatoryStatus: 'Adopted / Enacted',
    primarySource: 'Centers for Medicare & Medicaid Services Final Rule CMS-0057-F (89 FR 8758)',
    documentIdentifier: 'CMS-0057-F / RIN 0938-AT99 (45 CFR § 156.221)',
    publicationDate: 'Operational Jan 1, 2026 · FHIR APIs Jan 1, 2027',
    sector: 'Healthcare',
    summary:
      'Requires impacted payers—Medicare Advantage organizations, Medicaid and CHIP agencies/managed care plans, and QHP issuers on Federally-Facilitated Exchanges—to meet 72-hour urgent and 7-day standard turnaround rules with specific denial reasons (Jan. 1, 2026) and deploy standardized HL7 FHIR APIs (Jan. 1, 2027).',
    whatOccurred:
      'Regulatory Examination Requirement: Impacted payers automating prior-authorization intake or determination workflows must provide specific, auditable clinical reasons for denials and maintain compliant FHIR data-exchange APIs.',
    businessConsequence:
      'Federal compliance enforcement, appeal backlogs, quality-rating impact, and civil monetary penalties.',
    rootCause:
      'Automated utilization management workflows often lack pre-release verification tying proposed API responses back to complete patient clinical history and required denial-reason schemas.',
    agentvMitigation:
      'AgentV validates prior-authorization FHIR payloads pre-deployment against isolated EHR/FHIR test environments, verifying patient record parity, denial-reason completeness, and clinician oversight gates before promotion.',
  },
  {
    id: 'risk-06',
    slug: 'naic-ai-risk-evaluation-supplement',
    title: 'NAIC Model Bulletin on the Use of AI Systems by Insurers',
    subtitle: 'Pre-Deployment Governance, Testing & Adverse-Action Controls for Insurers',
    taxonomyBadge: 'Regulation / Guidance',
    regulatoryStatus: 'Adopted / Enacted',
    primarySource: 'National Association of Insurance Commissioners (NAIC) Model Bulletin on AI Systems',
    documentIdentifier: 'NAIC Model Bulletin (Adopted Dec. 4, 2023)',
    publicationDate: 'Adopted December 2023 · Active State Enforcement',
    sector: 'Insurance',
    summary:
      'Establishes regulatory expectations for insurers deploying AI in underwriting, pricing, and claims—requiring written AI governance programs, pre-deployment testing for accuracy and unfair discrimination, and auditable adverse-action oversight.',
    whatOccurred:
      'Regulatory Examination Requirement: State insurance market-conduct examiners review AI governance programs, third-party vendor controls, and pre-deployment testing records to confirm underwriting and claims decisions are accurate, explainable, and non-discriminatory.',
    businessConsequence:
      'State market-conduct examination findings, consent orders, rating-plan disapprovals, and mandatory policyholder remediation.',
    rootCause:
      'Insurer AI pilots frequently lack standardized pre-deployment testing against actuarial rating rules, claims authority limits, and adverse-action notice requirements.',
    agentvMitigation:
      'AgentV provides pre-deployment stress testing and release gates that verify underwriting and claims workflows against isolated policy and rating environments before production release.',
  },
];

export function getRiskMonitorEntry(slug: string): RiskMonitorEntry {
  return RISK_MONITOR_ENTRIES.find((entry) => entry.slug === slug) ?? RISK_MONITOR_ENTRIES[0];
}

export function getAllRiskMonitorEntries(): readonly RiskMonitorEntry[] {
  return RISK_MONITOR_ENTRIES;
}
