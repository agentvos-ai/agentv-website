export type IndustryVerticalId = 
  | 'healthcare' 
  | 'insurance' 
  | 'financial-services' 
  | 'critical-infrastructure'
  | 'public-sector';

export interface RegulatoryCitation {
  readonly code: string;
  readonly title: string;
  readonly authority: string;
  readonly status: 'Adopted / Enacted' | 'Exposure Draft' | 'Regulatory Guidance' | 'Demonstration Project';
  readonly effectiveDate: string;
}

export interface IndustryWorkflowRisk {
  readonly title: string;
  readonly description: string;
  readonly rootCause: string;
}

export interface IndustryBriefing {
  readonly id: IndustryVerticalId;
  readonly priorityRank: string;
  readonly title: string;
  readonly subtitle: string;
  readonly sector: string;
  readonly summary: string;
  readonly regulatoryContext: RegulatoryCitation;
  readonly workflowRisk: IndustryWorkflowRisk;
  readonly agentvSolution: {
    readonly overview: string;
    readonly keyCapabilities: readonly string[];
    readonly examinableArtifact: string;
  };
}

export const INDUSTRIES_REGISTRY: Record<IndustryVerticalId, IndustryBriefing> = {
  healthcare: {
    id: 'healthcare',
    priorityRank: 'Priority 01',
    title: 'Healthcare Insurance & Clinical Operations',
    subtitle: 'Pre-Deployment Prior-Authorization & Claims Adjudication Verification',
    sector: 'Healthcare',
    summary:
      'As standardized FHIR prior-authorization APIs mandated by CMS-0057-F take effect on January 1, 2027, healthcare payers face intense scrutiny over automated utilization management decisions. AgentV verifies longitudinal EHR record parity and secures clinician review clearance before autonomous workflows are approved for production.',
    regulatoryContext: {
      code: 'CMS-0057-F',
      title: 'CMS Interoperability & Prior-Authorization Rule',
      authority: 'Centers for Medicare & Medicaid Services (CMS)',
      status: 'Adopted / Enacted',
      effectiveDate: 'January 1, 2027 (FHIR APIs)',
    },
    workflowRisk: {
      title: 'Automated Denial Liabilities & EHR Desynchronization',
      description: 'Autonomous utilization management agents generating coverage denials without verifying longitudinal clinical history or securing clinician review authorization.',
      rootCause: 'Language evaluation tools grade prompt transcripts but cannot verify whether underlying FHIR clinical records support medical necessity determinations.',
    },
    agentvSolution: {
      overview: 'AgentV tests FHIR prior-authorization workflows inside isolated EHR sandboxes before deployment, verifying longitudinal clinical record parity and mandatory clinician review tokens.',
      keyCapabilities: [
        'Pre-deployment validation of FHIR prior-authorization API payloads',
        'Longitudinal EHR chart parity and clinical necessity verification',
        'Mandatory clinician review token and authorization check gating',
        'Simulated utilization management stress-testing aligned with CMS WISeR protocols',
      ],
      examinableArtifact: 'Cryptographically signed Ed25519 execution record containing EHR state hash and review clearance assertion.',
    },
  },
  insurance: {
    id: 'insurance',
    priorityRank: 'Priority 02',
    title: 'P&C and Life Insurance',
    subtitle: 'Underwriting & Claims Adjudication Verification',
    sector: 'Insurance',
    summary:
      'Insurance carriers deploying autonomous underwriting and claims handling agents must maintain pre-deployment test documentation and adverse-action governance aligned with supervisory expectations such as the NAIC Model Bulletin (Dec. 2023).',
    regulatoryContext: {
      code: 'NAIC Model Bulletin (Dec. 2023)',
      title: 'NAIC Model Bulletin on the Use of Artificial Intelligence Systems by Insurers',
      authority: 'National Association of Insurance Commissioners (NAIC)',
      status: 'Regulatory Guidance',
      effectiveDate: 'Adopted Dec. 2023 (State-by-State Adoption)',
    },
    workflowRisk: {
      title: 'Adverse-Action Hallucination & Risk Mispricing',
      description: 'Underwriting agents issuing policy rejections or pricing modifications based on inconsistent rating factors or hallucinated risk criteria.',
      rootCause: 'Lack of pre-execution testing against actuarial system-of-record parameters and state regulatory rating rules.',
    },
    agentvSolution: {
      overview: 'AgentV provides pre-deployment stress-test suites and CI/CD release gates that verify underwriting workflows against isolated rating-system sandboxes before production deployment.',
      keyCapabilities: [
        'Pre-deployment stress-testing aligned with NAIC Model Bulletin governance expectations',
        'Adverse-action notice factor attribution validation',
        'Actuarial rating model parity and state guideline verification',
        'Cryptographically signed scenario execution logs for state insurance department examinations',
      ],
      examinableArtifact: 'Insurer model risk evaluation package with cryptographically signed scenario test logs.',
    },
  },
  'financial-services': {
    id: 'financial-services',
    priorityRank: 'Priority 03',
    title: 'Financial Services & Banking',
    subtitle: 'Supervisory Audit Trails & Lending Verification',
    sector: 'Financial Services',
    summary:
      'Broker-dealers, banks, and lending institutions deploying autonomous agents must satisfy existing supervisory controls (FINRA Rule 3110), books and records obligations (Rule 4511), and fair lending adverse-action requirements (ECOA/Reg B).',
    regulatoryContext: {
      code: 'FINRA 3110 / 4511',
      title: 'FINRA Supervisory & Books/Records Rules for GenAI',
      authority: 'Financial Industry Regulatory Authority (FINRA)',
      status: 'Regulatory Guidance',
      effectiveDate: 'Active Supervisory Guidance',
    },
    workflowRisk: {
      title: 'Unsupervised Tool Execution & Recordkeeping Gaps',
      description: 'Autonomous trading, wealth management, and lending agents executing tool calls without immutable supervisory audit trails or required human-in-the-loop signoff.',
      rootCause: 'Orchestrator logging captures conversational transcripts but fails to record granular, timestamped supervisory approval markers required for broker-dealer books and records.',
    },
    agentvSolution: {
      overview: 'AgentV enforces pre-deployment CI/CD release gating on lending and financial workflows, recording verification runs, policy evaluations, and supervisory sign-offs in immutable audit vaults.',
      keyCapabilities: [
        'Supervisory audit trail and recordkeeping controls aligned with FINRA Rules 3110 and 4511',
        'ECOA / Reg B adverse-action factor attribution validation',
        'Idempotent transaction verification preventing duplicate ledger entries',
        'Structured release-approval routing for high-risk lending workflows via Slack and Jira',
      ],
      examinableArtifact: 'Supervisory audit trail with tamper-evident cryptographic timestamping and human review metadata.',
    },
  },
  'critical-infrastructure': {
    id: 'critical-infrastructure',
    priorityRank: 'Priority 04',
    title: 'Critical Infrastructure & Utilities',
    subtitle: 'Configuration Change & Grid Automation Testing',
    sector: 'Critical Infrastructure',
    summary:
      'Utilities and critical infrastructure operators deploying automated grid optimization and dispatch agents must adhere to rigorous configuration change management and vulnerability assessment requirements under NERC Reliability Standard CIP-010-4.',
    regulatoryContext: {
      code: 'NERC CIP-010-4',
      title: 'Configuration Change Management & Vulnerability Assessments',
      authority: 'North American Electric Reliability Corporation (NERC)',
      status: 'Adopted / Enacted',
      effectiveDate: 'Active Mandatory Standard',
    },
    workflowRisk: {
      title: 'Unverified Dispatch Commands & Telemetry Jitter',
      description: 'Automated dispatch and switching agents issuing unverified control commands during communication jitter, packet loss, or grid fault conditions.',
      rootCause: 'Testing environments fail to simulate realistic telemetry noise and boundary failure states prior to live operational deployment.',
    },
    agentvSolution: {
      overview: 'AgentV stress-tests automated dispatch workflows under fault-injection and simulated grid telemetry jitter, verifying safe state transitions before release approval.',
      keyCapabilities: [
        'Pre-release verification supporting NERC CIP-010-4 configuration change management',
        'Isolated industrial telemetry and SCADA sandbox environments',
        'Adversarial jitter and packet loss stress-testing for dispatch agents',
        'Fail-closed CI/CD release gates blocking unverified operational workflows from deployment',
      ],
      examinableArtifact: 'Configuration change simulation log and signed pre-deployment verification bundle.',
    },
  },
  'public-sector': {
    id: 'public-sector',
    priorityRank: 'Priority 05',
    title: 'Public Sector & Local Government',
    subtitle: 'Benefits Eligibility, Permitting & Resident Casework Verification',
    sector: 'Public Sector',
    summary:
      'Public agencies and local authorities deploying AI agents for benefits eligibility, housing, permitting, municipal billing, and public-records requests must ensure human-in-the-loop due process, resident data privacy, and transparent, audit-ready records.',
    regulatoryContext: {
      code: 'NIST AI RMF / UK ATRS',
      title: 'Public-Sector AI Transparency, Data Protection & Administrative Fairness',
      authority: 'US & UK Public-Sector Governance Frameworks',
      status: 'Regulatory Guidance',
      effectiveDate: 'Active Public-Sector Standards',
    },
    workflowRisk: {
      title: 'Unreviewed Eligibility Denials & Citizen Data Exposure',
      description: 'Automated casework agents issuing adverse benefit or housing decisions without caseworker approval, or disclosing unredacted personal data in public-records responses.',
      rootCause: 'Prompt-level checks cannot verify downstream case-database parity, mandatory caseworker sign-off, or sensitive-record redaction across linked attachments.',
    },
    agentvSolution: {
      overview: 'AgentV verifies public-sector workflows against isolated case-management and billing environments before release, enforcing caseworker sign-off and FOIA/FOI privacy redaction.',
      keyCapabilities: [
        'Mandatory caseworker approval gating for adverse eligibility, housing, or enforcement decisions',
        'Automated PII redaction verification for FOIA / FOI public-records workflows',
        'Case-management and municipal billing state parity checks prior to deployment',
        'Tamper-evident audit records supporting public-sector transparency and private-cloud custody',
      ],
      examinableArtifact: 'Signed pre-deployment verification record documenting caseworker oversight and privacy checks.',
    },
  },
};

export function getIndustryBriefing(id: IndustryVerticalId): IndustryBriefing {
  return INDUSTRIES_REGISTRY[id] ?? INDUSTRIES_REGISTRY.healthcare;
}

export function getAllIndustryBriefings(): readonly IndustryBriefing[] {
  return [
    INDUSTRIES_REGISTRY.healthcare,
    INDUSTRIES_REGISTRY.insurance,
    INDUSTRIES_REGISTRY['financial-services'],
    INDUSTRIES_REGISTRY['critical-infrastructure'],
    INDUSTRIES_REGISTRY['public-sector'],
  ];
}