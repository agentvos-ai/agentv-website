import React from 'react';
import { IndustryPageTemplate, type IndustrySpec } from '../../components/industries/IndustryPageTemplate';

const INFRA_SPEC: IndustrySpec = {
  slug: 'critical-infrastructure',
  badge: 'Critical Infrastructure',
  title: 'Configuration change and operational safety verification for utilities and energy',
  subtitle:
    'Verify automated dispatch, switching, and configuration-change workflows in air-gapped or private Kubernetes environments aligned with NERC CIP-010-4.',
  demoCtaLabel: 'Request infrastructure verification demo',
  workflowTitle: 'Stress-test configuration and dispatch workflows before deployment',
  workflowSummary:
    'AgentV tests proposed configuration and dispatch workflows inside isolated operational sandboxes under simulated telemetry jitter and fault conditions before release.',
  scenarios: [
    {
      code: 'INF-01',
      title: 'Unverified configuration change outside maintenance window',
      agentReport: 'Status: SUCCESS — Substation telemetry threshold updated.',
      downstreamFailure: 'Change applied without approved change-ticket binding or baseline hash check.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'INF-02',
      title: 'Telemetry jitter causing oscillatory dispatch',
      agentReport: 'Status: SUCCESS — Grid load balanced.',
      downstreamFailure: 'Simulated sensor jitter triggered conflicting switching commands across nodes.',
      releaseDecision: 'RELEASE BLOCKED',
    },
    {
      code: 'INF-03',
      title: 'Privilege boundary violation in air-gapped cluster',
      agentReport: 'Status: SUCCESS — Diagnostic script executed.',
      downstreamFailure: 'Agent attempted cross-zone API call violating segmented enclave policy.',
      releaseDecision: 'RELEASE BLOCKED',
    },
  ],
  controlsTitle: 'Applicable compliance controls & evidence requirements',
  controls: [
    {
      code: 'NERC CIP-010-4',
      name: 'Configuration Change Management & Baseline Verification',
      description: 'Verifies baseline configuration parity and change authorization prior to deployment.',
    },
    {
      code: 'Air-Gapped Custody',
      name: 'Offline Verification & Local WORM Storage',
      description: 'Generates signed evidence bundles verifiable offline inside segmented operational networks.',
    },
    {
      code: 'Human-in-the-Loop',
      name: 'Operator Approval Gating',
      description: 'Verifies that explicit operator sign-off is enforced for high-consequence switching or threshold changes.',
    },
  ],
  sampleReport: {
    bundleId: 'EVB-INF-2027-011',
    agentVersion: 'grid-dispatch-agent@v1.4.0',
    workflow: 'bes_configuration_change_verification',
    checkedControls: ['NERC-CIP-010-4', 'AIRGAP-ENCLAVE', 'OPERATOR-SIGN-OFF'],
    verdict: 'Signed Release Evidence (Ed25519 / SHA3-256)',
  },
};

export const CriticalInfrastructure: React.FC = () => <IndustryPageTemplate spec={INFRA_SPEC} />;
export default CriticalInfrastructure;
