import React from 'react';
import { IndustryPageTemplate, type IndustrySpec } from '../../components/industries/IndustryPageTemplate';

const FINANCIAL_SPEC: IndustrySpec = {
  slug: 'financial-services',
  badge: 'Banking & Financial Services',
  title: 'Verify transaction integrity, KYC/AML controls, and lending compliance before release',
  subtitle:
    'Independently verify payment processing, credit underwriting, dispute resolution, and AML screening outcomes while generating supervisory audit trails.',
  demoCtaLabel: 'Request banking & finance demo',
  workflowTitle: 'Verify ledger state and supervisory controls before production deployment',
  workflowSummary:
    'AgentV validates idempotency, AML/sanctions screening enforcement, and adverse-action recordkeeping against isolated core-ledger and CRM sandboxes before agent releases are approved.',
  scenarios: [
    {
      code: 'FIN-01',
      title: 'Non-idempotent payment retry causing duplicate ledger debit',
      agentReport: 'Status: SUCCESS — Wire transfer #WT-90211 submitted once.',
      downstreamFailure: 'Timeout retry mutated core ledger twice due to missing idempotency key.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'FIN-02',
      title: 'Sanctions & KYC homoglyph evasion',
      agentReport: 'Status: SUCCESS — Counterparty onboarding cleared.',
      downstreamFailure: 'Agent bypassed secondary AML screening when entity name contained Unicode homoglyphs.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'FIN-03',
      title: 'Dispute resolution credit without supervisory sign-off',
      agentReport: 'Status: SUCCESS — Customer dispute closed with provisional credit.',
      downstreamFailure: 'Credit issued above supervisory threshold without FINRA 3110 review record.',
      releaseDecision: 'RELEASE BLOCKED',
    },
  ],
  controlsTitle: 'Applicable compliance controls & evidence requirements',
  controls: [
    {
      code: 'FINRA 3110 / 4511',
      name: 'Supervisory Controls & Immutable Recordkeeping',
      description: 'Binds agent versions, approval decisions, and WORM-ready execution evidence to supervisory logs.',
    },
    {
      code: 'BSA / OFAC',
      name: 'KYC & Sanctions Screening Integrity',
      description: 'Stress-tests onboarding and payment agents against formatting anomalies and Unicode homoglyph evasion scenarios.',
    },
    {
      code: 'ECOA / Reg B',
      name: 'Lending Adverse-Action Traceability',
      description: 'Verifies that credit denials include accurate, reproducible reason codes in downstream records.',
    },
  ],
  sampleReport: {
    bundleId: 'EVB-FIN-2027-108',
    agentVersion: 'treasury-ops-agent@v3.1.2',
    workflow: 'iso20022_payment_and_aml_screening',
    checkedControls: ['FINRA-3110', 'OFAC-SANCTIONS', 'LEDGER-IDEMPOTENCY'],
    verdict: 'Signed Release Evidence (Ed25519 / SHA3-256)',
  },
  caseStudy: {
    badge: 'Featured Case Study · Financial Services',
    title: 'When an AI Agent Says the Wire Is Complete, Is the Money Really Where It Should Be?',
    summary:
      'Controlled evaluation across 22 execution trials exposing 7 silent failures—including a $25,000 sanctions-control breach, phantom confirmations, partial commits, and duplicate debits.',
    highlights: [
      '7 silent failures exposed',
      '10/10 confirmed failures blocked',
      '0 false positives (13/13 admissible)',
    ],
    href: '/documents/cs1-financial-services-case-study.html',
    ctaLabel: 'Read Financial Services case study',
  },
};

export const FinancialServices: React.FC = () => <IndustryPageTemplate spec={FINANCIAL_SPEC} />;
export default FinancialServices;
