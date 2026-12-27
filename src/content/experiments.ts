/**
 * AgentV Enterprise Verification & Release Assurance Platform
 * Typed Experimentation & Positioning Registry
 */

export type ThemeVariant = 'theme_a' | 'theme_b' | 'theme_c' | 'theme_d' | 'theme_e';

export type ExperimentPhase = 'phase_1_validation' | 'phase_2_challenger' | 'phase_3_segmentation';

export type ThemeAvailabilityStatus = 'active' | 'challenger' | 'segmented';

export interface ThemeCallToAction {
  readonly label: string;
  readonly href: string;
  readonly eventAction: string;
}

export interface ThemeContent {
  readonly id: string;
  readonly name: string;
  readonly phaseStatus: ThemeAvailabilityStatus;
  readonly eyebrow: string;
  readonly headline: string;
  readonly subhead: string;
  readonly primaryCta: ThemeCallToAction;
  readonly secondaryCta: ThemeCallToAction;
  readonly targetPersona: string;
  readonly coreValueDriver: string;
  readonly proofMetric: string;
  readonly proofLabel: string;
  readonly qualitativeAngle: string;
}

export const EXPERIMENT_CONFIG = {
  experimentId: 'exp_v3_2027_enterprise',
  storageCookieKey: 'agentv_exp_v2',
  cookieLifetimeDays: 30,
  activePhase: 'phase_1_validation' as ExperimentPhase,
  phase1ActiveVariants: ['theme_a', 'theme_b'] as const,
  phase2Challengers: ['theme_c', 'theme_d', 'theme_e'] as const,
  baselineConversionRate: 0.035,
  minimumDetectableEffect: 0.25,
  significanceThresholdAlpha: 0.05,
  statisticalPowerBeta: 0.80,
  minimumSamplePerVariant: 450,
  minimumEvaluationWindowDays: 14,
} as const;

export const THEME_REGISTRY: Record<ThemeVariant, ThemeContent> = {
  theme_a: {
    id: 'theme_a',
    name: 'Pre-Deployment Verification & Release Assurance',
    phaseStatus: 'active',
    eyebrow: 'THE INDEPENDENT VERIFICATION OS',
    headline: 'Verify before you deploy. Scale AI with evidence.',
    subhead:
      'Stress-test AI agents against real-world business failure modes. Independently verify business outcomes, enforce release criteria, and generate audit-grade evidence before production.',
    primaryCta: {
      label: 'Request enterprise demo',
      href: '/book-demo',
      eventAction: 'hero_primary_enterprise_demo',
    },
    secondaryCta: {
      label: 'View verification report',
      href: '/resources#sample-certificate',
      eventAction: 'hero_secondary_verification_report',
    },
    targetPersona: 'CIO / CTO / CAIO, CISO, Head of AI & Platform Engineering',
    coreValueDriver: 'Verifying actual downstream business outcomes and enforcing release gates before production.',
    proofMetric: '188 of 344',
    proofLabel:
      'Verified enterprise AI incidents occurred without an external attacker, driven by configuration errors and system-state divergence (Cyera 2026). AgentV verifies what an agent actually accomplished, not merely what it reported accomplishing.',
    qualitativeAngle: 'Independent state verification and release assurance.',
  },

  theme_b: {
    id: 'theme_b',
    name: 'Release Assurance & Audit Evidence',
    phaseStatus: 'active',
    eyebrow: 'THE INDEPENDENT VERIFICATION OS',
    headline: 'Verify before you deploy. Scale AI with evidence.',
    subhead:
      'Independently verify downstream business outcomes, enforce CI/CD release criteria, and deliver cryptographically signed compliance evidence before autonomous workflows reach production.',
    primaryCta: {
      label: 'Request enterprise demo',
      href: '/book-demo',
      eventAction: 'hero_primary_compliance_demo',
    },
    secondaryCta: {
      label: 'View verification report',
      href: '/resources#sample-certificate',
      eventAction: 'hero_secondary_inspect_record',
    },
    targetPersona: 'CRO / Compliance, Internal Audit, CISO, General Counsel',
    coreValueDriver: 'Generating traceable, cryptographically signed compliance evidence for release governance.',
    proofMetric: 'Audit-Grade',
    proofLabel:
      'Pre-deployment verification · Policy enforcement · Cryptographic evidence (Ed25519, SHA3-256, ML-DSA-65).',
    qualitativeAngle: 'Cryptographically verifiable compliance evidence and release gating.',
  },

  theme_c: {
    id: 'theme_c',
    name: 'Continuous Release Assurance',
    phaseStatus: 'challenger',
    eyebrow: 'CI/CD RELEASE GATING',
    headline: 'Bind every agent release to verifiable business outcomes.',
    subhead:
      'Autonomous workflows drift when models, prompts, or tool schemas change. AgentV turns workflow verification into enforceable CI/CD release gates.',
    primaryCta: {
      label: 'Request enterprise demo',
      href: '/book-demo',
      eventAction: 'hero_primary_assurance_demo',
    },
    secondaryCta: {
      label: 'Explore release assurance',
      href: '/solutions/continuous-assurance',
      eventAction: 'hero_secondary_assurance_arch',
    },
    targetPersona: 'Head of AI, Platform Engineering, DevSecOps / QA',
    coreValueDriver: 'Preventing operational drift and regressions across model and prompt releases.',
    proofMetric: '82 Types',
    proofLabel:
      '82 supported mutation types across 34 mutator/augmentor classes stress-test business logic and state consistency.',
    qualitativeAngle: 'Enforceable CI/CD release gating.',
  },

  theme_d: {
    id: 'theme_d',
    name: 'Independent Verification Infrastructure',
    phaseStatus: 'challenger',
    eyebrow: 'THE INDEPENDENT VERIFICATION OS',
    headline: 'Independent verification for mission-critical enterprise AI.',
    subhead:
      'Enterprises cannot rely on AI agents to grade their own work. AgentV independently verifies downstream system state before approving production releases.',
    primaryCta: {
      label: 'Request enterprise demo',
      href: '/book-demo',
      eventAction: 'hero_primary_institutional_briefing',
    },
    secondaryCta: {
      label: 'Explore open-source runtime',
      href: '/platform#packaging',
      eventAction: 'hero_secondary_opencore_explore',
    },
    targetPersona: 'CIO / CTO / CAIO, Enterprise Architecture Boards',
    coreValueDriver: 'Independent verification decoupled from model providers and observability dashboards.',
    proofMetric: 'Open Standards',
    proofLabel:
      'Founding Contributor of the Advanced AI Society (an LF Decentralized Trust member) and official EU AI Pact signatory.',
    qualitativeAngle: 'Independent verification standard.',
  },

  theme_e: {
    id: 'theme_e',
    name: 'Pilot-to-Production Release Velocity',
    phaseStatus: 'challenger',
    eyebrow: 'PRE-DEPLOYMENT ASSURANCE',
    headline: 'Accelerate pilot-to-production approvals with verifiable evidence.',
    subhead:
      'Replace ad-hoc manual reviews with deterministic business workflow verification, risk-adaptive stress testing, and signed audit artifacts.',
    primaryCta: {
      label: 'Request enterprise demo',
      href: '/book-demo',
      eventAction: 'hero_primary_production_readiness',
    },
    secondaryCta: {
      label: 'View verification report',
      href: '/resources#sample-certificate',
      eventAction: 'hero_secondary_deployment_studies',
    },
    targetPersona: 'CIO / CTO / CAIO, Line-of-Business Leaders',
    coreValueDriver: 'Unblocking enterprise AI approvals without compromising operational integrity.',
    proofMetric: '42% / 46%',
    proofLabel:
      '42% of organizations report abandoning the majority of their AI initiatives; organizations abandon an average 46% of AI proof-of-concepts before production (S&P Global Market Intelligence).',
    qualitativeAngle: 'Accelerating safe pilot-to-production approvals.',
  },
};

export function getTheme(variant: ThemeVariant): ThemeContent {
  return THEME_REGISTRY[variant] ?? THEME_REGISTRY.theme_a;
}

export function isValidThemeVariant(key: string | null | undefined): key is ThemeVariant {
  if (!key) return false;
  return Object.prototype.hasOwnProperty.call(THEME_REGISTRY, key);
}

export function getActiveVariantsForPhase(phase: ExperimentPhase = EXPERIMENT_CONFIG.activePhase): readonly ThemeVariant[] {
  switch (phase) {
    case 'phase_1_validation':
      return EXPERIMENT_CONFIG.phase1ActiveVariants;
    case 'phase_2_challenger':
      return ['theme_a', 'theme_b', ...EXPERIMENT_CONFIG.phase2Challengers];
    case 'phase_3_segmentation':
      return ['theme_a', 'theme_b', 'theme_c', 'theme_d', 'theme_e'];
    default:
      return EXPERIMENT_CONFIG.phase1ActiveVariants;
  }
}

export function getAllThemes(): ThemeContent[] {
  return Object.values(THEME_REGISTRY);
}
