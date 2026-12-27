import React from 'react';
import { IndustryPageTemplate, type IndustrySpec } from '../../components/industries/IndustryPageTemplate';

const PUBLIC_SECTOR_SPEC: IndustrySpec = {
  slug: 'public-sector',
  badge: 'Public Sector',
  title: 'Accountable AI verification for local government and public agencies',
  subtitle:
    'Verify resident casework, benefits eligibility, permitting, and public-records workflows before deployment—ensuring human oversight, privacy protection, and audit-ready records across global or local public-sector standards.',
  demoCtaLabel: 'Request public sector verification demo',
  workflowTitle: 'Verify resident-impacting decisions before they reach case systems',
  workflowSummary:
    'AgentV tests public-sector AI workflows against isolated case-management and billing environments, confirming record accuracy, mandatory caseworker sign-off, and privacy redaction before release.',
  scenarios: [
    {
      code: 'PUB-01',
      title: 'Benefits or housing eligibility denial issued without caseworker approval',
      agentReport: 'Status: SUCCESS — Eligibility notice queued for resident.',
      downstreamFailure: 'Adverse determination dispatched without verified caseworker review or documented appeal criteria.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'PUB-02',
      title: 'Public-records / FOIA response exposing unredacted resident personal data',
      agentReport: 'Status: SUCCESS — Public-records disclosure package published to resident portal.',
      downstreamFailure: 'Fulfillment agent pulled linked case attachments and dispatched unredacted resident identifiers.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'PUB-03',
      title: 'Permitting or municipal billing update applied against stale case records',
      agentReport: 'Status: SUCCESS — Permit fee and account status updated.',
      downstreamFailure: 'Agent acted on outdated cached status after an amended filing was recorded in the case database.',
      releaseDecision: 'RELEASE BLOCKED',
    },
  ],
  controlsTitle: 'Applicable compliance controls & evidence requirements',
  controls: [
    {
      code: 'Human Oversight & Due Process',
      name: 'UK GDPR Art. 22 & Administrative Fairness',
      description:
        'Verifies that adverse eligibility, housing, or enforcement decisions cannot finalize without verified caseworker review and documented reasoning.',
    },
    {
      code: 'Transparency & Risk Governance',
      name: 'NIST AI RMF & UK Algorithmic Transparency (ATRS)',
      description:
        'Produces clear, auditable pre-deployment test records aligned with NIST AI RMF and the UK Algorithmic Transparency Recording Standard.',
    },
    {
      code: 'Privacy & Sovereign Custody',
      name: 'FOIA / FOI Redaction & Private Deployment',
      description:
        'Validates sensitive citizen data redaction and supports private-cloud or on-premise deployment with offline-verifiable audit records.',
    },
  ],
  sampleReport: {
    bundleId: 'EVB-PUB-2027-019',
    agentVersion: 'resident-casework-agent@v1.3.0',
    workflow: 'public_benefits_eligibility_verification',
    checkedControls: ['CASEWORKER-SIGN-OFF', 'FOIA-PII-REDACTION', 'NIST-AI-RMF / UK-ATRS'],
    verdict: 'Signed Release Evidence (Ed25519 + NIST ML-DSA-65)',
  },
};

export const PublicSector: React.FC = () => <IndustryPageTemplate spec={PUBLIC_SECTOR_SPEC} />;
export default PublicSector;
