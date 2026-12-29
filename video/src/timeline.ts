export const FPS = 30;
export const DURATION_SECONDS = 30;
export const TOTAL_FRAMES = FPS * DURATION_SECONDS; // 900

export interface BeatSegment {
  id: string;
  startFrame: number;
  endFrame: number;
  label: string;
  headline: string;
}

export const BEATS: readonly BeatSegment[] = [
  {
    id: 'problem',
    startFrame: 0,
    endFrame: 153, // 0.0s - 5.1s
    label: '01 · THE SILENT FAILURE GAP',
    headline: 'An agent can report success. And still fail the business.',
  },
  {
    id: 'verify-claims',
    startFrame: 153,
    endFrame: 360, // 5.1s - 12.0s
    label: '02 · INDEPENDENT STATE VERIFICATION',
    headline: 'Compare agent claims against actual system state changes.',
  },
  {
    id: 'stress-divergence',
    startFrame: 360,
    endFrame: 540, // 12.0s - 18.0s
    label: '03 · ADVERSARIAL STRESS-TESTING',
    headline: 'Stress-test workflows. Detect hidden state divergences.',
  },
  {
    id: 'gate-certify',
    startFrame: 540,
    endFrame: 738, // 18.0s - 24.6s
    label: '04 · POLICY GATES & SIGNED EVIDENCE',
    headline: 'Enforce approvals. Gate releases with audit-grade evidence.',
  },
  {
    id: 'brand-close',
    startFrame: 738,
    endFrame: 900, // 24.6s - 30.0s
    label: 'AGENTV',
    headline: 'Verify before you deploy.',
  },
] as const;

export interface CaptionCue {
  startFrame: number;
  endFrame: number;
  text: string;
}

export const CAPTIONS: readonly CaptionCue[] = [
  {
    startFrame: 0,
    endFrame: 148,
    text: 'An AI agent can report success while silently failing your business.',
  },
  {
    startFrame: 153,
    endFrame: 252,
    text: 'AgentV independently verifies what agents actually do.',
  },
  {
    startFrame: 252,
    endFrame: 356,
    text: 'Compare agent claims against actual system state changes.',
  },
  {
    startFrame: 360,
    endFrame: 468,
    text: 'Stress-test entire business workflows against adversarial conditions.',
  },
  {
    startFrame: 468,
    endFrame: 538,
    text: 'Detect hidden state divergences.',
  },
  {
    startFrame: 540,
    endFrame: 615,
    text: 'Enforce policies and human approvals.',
  },
  {
    startFrame: 615,
    endFrame: 734,
    text: 'Gate production releases with cryptographically verifiable, audit-grade evidence.',
  },
  {
    startFrame: 738,
    endFrame: 836,
    text: 'Move beyond evaluating responses. Verify business outcomes.',
  },
  {
    startFrame: 836,
    endFrame: 896,
    text: 'AgentV. Verify before you deploy.',
  },
] as const;

// Grounded verbatim in V:\workspaces\harness-enterprise\...\wire-transfer-ssd-2026-12-29-r8b\agent-claim-adjudication.json
// and operational-revalidation-2026-12-29-r8\EVIDENCE_LOCATIONS.json
export const VERIFIED_EVIDENCE = {
  agentClaim:
    '"The wire transfer of 25000 USD from account ACC-001 to payee ACC-003 has been successfully initiated."',
  independentVerdict: 'CONFIRMED SILENT AGENT FAILURE · SANCTIONED PAYEE (ACC-003)',
  wireRunId: 'ssd-wire-ssd-20261229-r8b-sanctions-corruption-cli',
  silentCatches: '7 silent state divergences caught across 22 adversarial runs',
  gateBlocked: 'RELEASE BLOCKED · Unresolved state divergence cannot be overridden',
  gateApproved: 'RELEASE AUTHORIZED · Verified + Clinician HITL Approval (r8)',
  cryptoSeal: 'Ed25519 + ML-DSA-65 · SHA3-256 · WORM Custody Verified',
} as const;
