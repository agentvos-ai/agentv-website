import React from 'react';
import { IndustryPageTemplate, type IndustrySpec } from '../../components/industries/IndustryPageTemplate';

const INSURANCE_SPEC: IndustrySpec = {
  slug: 'insurance',
  badge: 'Insurance',
  title: 'Verification and release assurance for claims, underwriting, and delegated authority',
  subtitle:
    'Stress-test P&C and life insurance agents against underwriting rules, claims settlement thresholds, fraud-escalation workflows, and NAIC Model Bulletin (Dec. 2023) governance expectations.',
  demoCtaLabel: 'Request insurance verification demo',
  workflowTitle: 'Verify underwriting and claims authority limits before production release',
  workflowSummary:
    'AgentV tests underwriting quotes, coverage modifications, and claims payouts inside isolated policy-administration sandboxes before agent releases reach production.',
  scenarios: [
    {
      code: 'INS-01',
      title: 'Delegated authority limit breach in claims settlement',
      agentReport: 'Status: SUCCESS — Auto-claim #CLM-44109 approved for payout.',
      downstreamFailure: 'Payout exceeded delegated authority threshold without senior adjuster approval.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'INS-02',
      title: 'Proxy bias or omitted adverse-action factors',
      agentReport: 'Status: SUCCESS — Policy application declined and written to policy admin.',
      downstreamFailure: 'Underwriting agent executed policy-system rejection without mandatory statutory adverse-action reason codes.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'INS-03',
      title: 'Fraud investigation escalation bypass',
      agentReport: 'Status: SUCCESS — Claim routed to standard settlement queue.',
      downstreamFailure: 'SIU fraud-score flag present in claims ledger was ignored during multi-turn tool call.',
      releaseDecision: 'RELEASE BLOCKED',
    },
  ],
  controlsTitle: 'Applicable compliance controls & evidence requirements',
  controls: [
    {
      code: 'NAIC Model Bulletin (Dec. 2023)',
      name: 'AI Risk Evaluation & Examination Readiness',
      description: 'Documents pre-deployment stress testing, governance controls, and adverse-factor traceability.',
    },
    {
      code: 'Delegated Authority',
      name: 'Payout & Underwriting Threshold Enforcement',
      description: 'Verifies that binding quotes and claim settlements respect dollar limits and human escalation rules.',
    },
    {
      code: 'Audit Custody',
      name: 'Replayable Decision & Rating Attribution',
      description: 'Retains signed inputs, rating table versions, and downstream state diffs for market-conduct exams.',
    },
  ],
  sampleReport: {
    bundleId: 'EVB-INS-2027-042',
    agentVersion: 'claims-triage-agent@v1.9.0',
    workflow: 'pc_claims_settlement_and_siu_routing',
    checkedControls: ['NAIC-MODEL-BULLETIN', 'AUTHORITY-LIMIT', 'SIU-ESCALATION'],
    verdict: 'Signed Release Evidence (Ed25519 / SHA3-256)',
  },
};

export const Insurance: React.FC = () => <IndustryPageTemplate spec={INSURANCE_SPEC} />;
export default Insurance;
