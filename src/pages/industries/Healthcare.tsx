import React from 'react';
import { IndustryPageTemplate, type IndustrySpec } from '../../components/industries/IndustryPageTemplate';

const HEALTHCARE_SPEC: IndustrySpec = {
  slug: 'healthcare',
  badge: 'Healthcare: Providers & Payers',
  title: 'Pre-deployment verification for prior authorization, claims, and PHI workflows',
  subtitle:
    'Independently verify FHIR prior-authorization payloads, claims adjudication state, adverse determinations, and physician oversight controls ahead of CMS-0057-F timelines.',
  demoCtaLabel: 'Request healthcare verification demo',
  workflowTitle: 'Verify clinical and payer state before production release',
  workflowSummary:
    'AgentV stress-tests utilization management and claims agents against longitudinal EHR state, verifying that required clinical criteria and physician review tokens exist in downstream systems.',
  scenarios: [
    {
      code: 'HC-01',
      title: 'Missing physician oversight on adverse determination',
      agentReport: 'Status: SUCCESS — Prior-auth request #PA-88412 adjudicated.',
      downstreamFailure: 'Adverse determination dispatched without a bound clinician sign-off token.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'HC-02',
      title: 'Silent FHIR resource desynchronization',
      agentReport: 'Status: SUCCESS — Prior-auth coverage status updated in payer EHR.',
      downstreamFailure: 'Agent wrote a coverage determination using stale cached EHR data; downstream FHIR resource mismatch.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'HC-03',
      title: 'Unauthorized PHI egress in tool payload',
      agentReport: 'Status: SUCCESS — External care coordination webhook notified.',
      downstreamFailure: 'Unredacted patient identifiers leaked to non-BAA external endpoint.',
      releaseDecision: 'RELEASE BLOCKED',
    },
  ],
  controlsTitle: 'Applicable compliance controls & evidence requirements',
  controls: [
    {
      code: 'CMS-0057-F',
      name: 'Interoperability & Prior Authorization',
      description: 'Validates standardized FHIR prior-authorization API payloads and traceable adverse-determination rationale.',
    },
    {
      code: 'HIPAA 45 CFR § 164.514',
      name: 'PHI Handling & De-Identification Boundaries',
      description: 'Stress-tests tool invocations against unauthorized PHI exfiltration and cross-tenant context bleed.',
    },
    {
      code: 'HITL Oversight',
      name: 'Mandatory Physician Review Gating',
      description: 'Verifies that mandatory clinician approval controls are enforced before automated denial or coverage-reduction workflows ship.',
    },
  ],
  sampleReport: {
    bundleId: 'EVB-HC-2027-019',
    agentVersion: 'prior-auth-agent@v2.4.1',
    workflow: 'fhir_prior_authorization_adjudication',
    checkedControls: ['CMS-0057-F', 'HIPAA-PHI', 'CLINICIAN-OVERSIGHT'],
    verdict: 'Signed Release Evidence (Ed25519 / SHA3-256)',
  },
  caseStudy: {
    badge: 'Featured Case Study · Healthcare & Payer Operations',
    title: 'Clinician Oversight That an AI Agent Cannot Bypass',
    summary:
      'End-to-end validation of durable clinician pause/resume approvals, strict write-authority boundaries, and non-overrideable release gates across 65 distributed runs.',
    highlights: [
      '65/65 distributed runs passed',
      '520/520 authority assertions clean',
      '3/3 missing-auth controls blocked',
    ],
    href: '/documents/cs2-healthcare-hitl-case-study.html',
    ctaLabel: 'Read Healthcare case study',
  },
};

export const Healthcare: React.FC = () => <IndustryPageTemplate spec={HEALTHCARE_SPEC} />;
export default Healthcare;
