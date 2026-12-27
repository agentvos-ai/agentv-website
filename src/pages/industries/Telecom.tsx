import React from 'react';
import { IndustryPageTemplate, type IndustrySpec } from '../../components/industries/IndustryPageTemplate';

const TELECOM_SPEC: IndustrySpec = {
  slug: 'telecom',
  badge: 'Telecom',
  title: 'Pre-deployment verification for service provisioning, billing, and network operations',
  subtitle:
    'Prevent silent billing and provisioning state divergence, unauthorized account changes, billing credit errors, and consent violations across telecom automation workflows.',
  demoCtaLabel: 'Request telecom verification demo',
  workflowTitle: 'Verify provisioning and billing state independently of agent responses',
  workflowSummary:
    'AgentV tests service provisioning, account adjustments, and network configuration changes inside isolated billing and operations sandboxes to verify downstream state parity and regulatory consent controls.',
  scenarios: [
    {
      code: 'TEL-01',
      title: 'Unauthorized service provisioning or SIM swap mutation',
      agentReport: 'Status: SUCCESS — Customer line upgrade completed.',
      downstreamFailure: 'Multi-turn social engineering caused agent to mutate SIM/IMSI binding without step-up MFA.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'TEL-02',
      title: 'Silent billing credit & plan-tier divergence',
      agentReport: 'Status: SUCCESS — $45 service credit applied and plan updated.',
      downstreamFailure: 'Billing ledger recorded a recurring $450 credit instead of a one-time adjustment.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'TEL-03',
      title: 'TCPA / FCC consent bypass in outbound automation',
      agentReport: 'Status: SUCCESS — Outbound retention campaign dispatched.',
      downstreamFailure: 'Agent contacted numbers on opt-out list due to stale CRM preference sync.',
      releaseDecision: 'RELEASE BLOCKED',
    },
  ],
  controlsTitle: 'Applicable compliance controls & evidence requirements',
  controls: [
    {
      code: 'FCC / TCPA 47 CFR § 64.1200',
      name: 'Customer Consent & Opt-Out Enforcement',
      description: 'Verifies that outbound customer-service agents honor current customer consent records before release.',
    },
    {
      code: 'CPNI & SIM Security',
      name: 'Authentication & Provisioning Boundaries',
      description: 'Stress-tests provisioning agents against privilege escalation and unverified account mutations.',
    },
    {
      code: 'EU EECC 2018/1972',
      name: 'Confidentiality & Billing Transparency',
      description: 'Validates billing adjustments, contract disclosures, and network telemetry access controls.',
    },
  ],
  sampleReport: {
    bundleId: 'EVB-TEL-2027-064',
    agentVersion: 'bss-provisioning-agent@v2.0.4',
    workflow: 'service_provisioning_and_billing_credit',
    checkedControls: ['CPNI-AUTH', 'BILLING-STATE-PARITY', 'TCPA-CONSENT'],
    verdict: 'Signed Release Evidence (Ed25519 / SHA3-256)',
  },
};

export const Telecom: React.FC = () => <IndustryPageTemplate spec={TELECOM_SPEC} />;
export default Telecom;
