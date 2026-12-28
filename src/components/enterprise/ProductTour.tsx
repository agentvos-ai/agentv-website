import React, { useState } from 'react';

interface TourStep {
  readonly id: string;
  readonly stepNumber: string;
  readonly label: string;
  readonly title: string;
  readonly moduleBadge: string;
  readonly cohortBadge: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly imageUrl: string;
  readonly imageAlt: string;
}

const TOUR_STEPS: readonly TourStep[] = [
  {
    id: 'registry',
    stepNumber: '01',
    label: 'Agent Fleet & PBAC',
    title: 'Register agent versions and enforce PBAC governance',
    moduleBadge: 'Agent Registry Manager',
    cohortBadge: 'physician-protected-v12',
    summary:
      'Track every evaluated agent version, pass rate, and release state from the Control Plane registry with policy-based access control (PBAC) enforced on every read.',
    highlights: [
      'Version-bound fleet inventory (5 registered targets, 10 evaluated versions)',
      'Explicit SEALED vs. FINALIZING release status per agent version',
      'System Admin & Read-Only Auditor principal separation',
    ],
    imageUrl: '/images/tour/01-control-plane-overview.png',
    imageAlt: 'AgentV Control Plane Agent Registry Manager showing registered agent fleet, PBAC Enforced status, and SEALED pass rates',
  },
  {
    id: 'compliance',
    stepNumber: '02',
    label: 'Control Mapping',
    title: 'Map workflows to NIST AI RMF & regulatory controls',
    moduleBadge: 'Continuous Compliance',
    cohortBadge: 'physician-protected-v12',
    summary:
      'Link verification workflows directly to framework requirements (such as NIST AI 100-1 MEASURE 2.5 and GOVERN 3.2) so compliance teams see live evidence coverage.',
    highlights: [
      'Framework control tracking across MEASURE and GOVERN requirements',
      'Owner assignment, reporting period, and evidence coverage status',
      'Direct remediation and requirement inspection workflows',
    ],
    imageUrl: '/images/tour/02-mutation-campaign.png',
    imageAlt: 'AgentV Continuous Compliance module showing NIST AI 100-1 controls MEASURE 2.5 and GOVERN 3.2',
  },
  {
    id: 'divergence',
    stepNumber: '03',
    label: 'Execution Inspection',
    title: 'Inspect downstream state & tool-call sequences',
    moduleBadge: 'Tri-DNA Forensic Inspector',
    cohortBadge: 'physician-ssd-stress-v15',
    summary:
      'Verify what the agent actually invoked and mutated across 10+ execution nodes—catching silent state divergence between clinician review and provider notification steps.',
    highlights: [
      'Environmental DNA: host arch, plugin inventory, and SHA-256 environment fingerprint',
      'Behavioral DNA: DAG execution topology, mutation entropy (2.28 bits), and invoked tools',
      'Forensic DNA: SHA3-256 state ledger root hash and manifest integrity',
    ],
    imageUrl: '/images/tour/03-state-divergence.png',
    imageAlt: 'AgentV Tri-DNA Forensic Inspector showing environmental, behavioral, and forensic DNA for a 10-node physician prior-auth run',
  },
  {
    id: 'oversight',
    stepNumber: '04',
    label: 'Authorization Checks',
    title: 'Verify human oversight and absent-authorization boundaries',
    moduleBadge: 'Tri-DNA Forensic Inspector',
    cohortBadge: 'physician-protected-v12',
    summary:
      'Validate that adverse determinations and privileged mutations cannot proceed when required clinician authorization is absent.',
    highlights: [
      'Explicit verification of missing-authorization guardrails',
      'Deterministic tool-call trace: reset_authority → openapi → verify_absent_authorization',
      'SHA3-256 state root and manifest hash bound to the run ID',
    ],
    imageUrl: '/images/tour/04-hitl-oversight.png',
    imageAlt: 'AgentV Tri-DNA Inspector verifying missing-authorization-qualification run with SHA3-256 hashes',
  },
  {
    id: 'vault',
    stepNumber: '05',
    label: 'Signed Audit Vault',
    title: 'Seal evidence in the FIPS 204 PQC Certificate Vault',
    moduleBadge: 'Certificate Vault',
    cohortBadge: 'physician-protected-v12',
    summary:
      'Every certified run records a SHA3-256 Certificate ID, scenario identifier, timestamp, and ACTIVE ledger status in the tamper-evident vault.',
    highlights: [
      'Immutable ledger entries per scenario run (m11-r01 through m12-r05)',
      'SHA3-256 certificate identifiers for independent offline audit',
      'Ed25519 + configurable hybrid NIST ML-DSA-65 (FIPS 204) evidence pipeline',
    ],
    imageUrl: '/images/tour/05-signed-evidence.png',
    imageAlt: 'AgentV Certificate Vault displaying SHA3-256 Certificate IDs and ACTIVE ledger status across m11 and m12 runs',
  },
  {
    id: 'custody',
    stepNumber: '06',
    label: 'Stress-Test Custody',
    title: 'Preserve signed custody across stress-test cohorts',
    moduleBadge: 'Certificate Vault',
    cohortBadge: 'physician-ssd-stress-v15',
    summary:
      'Retain cryptographically sealed custody records across baseline and stress-test runs so internal audit can inspect both approved and flagged executions.',
    highlights: [
      'Side-by-side custody for baseline-r01 and stress scenarios (m02-r01, m04-r01, m05-r01)',
      'Zero-demo-banner production console configuration (ENABLE_DEMO=false)',
      'Independently inspectable evidence bundles for release governance',
    ],
    imageUrl: '/images/tour/06-release-gate.png',
    imageAlt: 'AgentV Certificate Vault for physician-ssd-stress-v15 cohort showing sealed baseline and stress-test certificates',
  },
];

export const ProductTour: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const activeStep = TOUR_STEPS[activeIndex] ?? TOUR_STEPS[0];

  return (
    <section
      id="product-tour"
      aria-label="AgentV Control Plane Guided Product Tour"
      className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            Interactive Product Tour · Live Console Captures
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4">
            Inside the AgentV Enterprise Control Plane
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Unretouched screenshots captured from the AgentV Visual Console running sanitized healthcare prior-authorization revalidation cohorts (<span className="font-mono text-xs text-brand-emerald-bright">physician-protected-v12</span> &amp; <span className="font-mono text-xs text-brand-emerald-bright">physician-ssd-stress-v15</span>).
          </p>
        </div>

        {/* Step Selector Pills */}
        <div
          role="tablist"
          aria-label="Product tour steps"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8"
        >
          {TOUR_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`text-left px-3.5 py-3 rounded-xl border transition-all ${
                  isActive
                    ? 'bg-surface-navy-raised border-brand-emerald-bright text-white shadow-md'
                    : 'bg-surface-navy-raised/40 border-border-navy text-slate-300 hover:border-border-navy-strong hover:text-white'
                }`}
              >
                <div className="font-mono text-[11px] font-semibold text-brand-emerald-bright mb-0.5">
                  {step.stepNumber}
                </div>
                <div className="text-xs font-semibold leading-snug">{step.label}</div>
              </button>
            );
          })}
        </div>

        {/* Tour Stage: Screenshot + Explanation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Browser Frame Screenshot */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-border-navy-strong bg-[#070E1D] overflow-hidden shadow-2xl">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-surface-navy-raised border-b border-border-navy">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="ml-2 font-mono text-[11px] text-slate-300">
                    {activeStep.moduleBadge}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-surface-navy text-brand-emerald-bright border border-border-navy">
                    {activeStep.cohortBadge}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    className="font-mono text-[11px] text-slate-300 hover:text-white transition-colors"
                  >
                    Expand ↗
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="block w-full text-left focus:outline-none group relative"
                aria-label={`Expand screenshot: ${activeStep.title}`}
              >
                <img
                  src={activeStep.imageUrl}
                  alt={activeStep.imageAlt}
                  className="w-full h-auto object-cover transition-opacity group-hover:opacity-95"
                  loading="lazy"
                />
              </button>
            </div>
          </div>

          {/* Step Details */}
          <div className="lg:col-span-4 bg-surface-navy-raised border border-border-navy rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-brand-emerald-bright uppercase tracking-wider">
                Step {activeStep.stepNumber} of 06
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {activeStep.moduleBadge}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white leading-snug">
              {activeStep.title}
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              {activeStep.summary}
            </p>

            <ul className="space-y-2.5 pt-2 border-t border-border-navy text-xs text-slate-200">
              {activeStep.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-brand-emerald-bright font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-border-navy flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + TOUR_STEPS.length) % TOUR_STEPS.length)}
                className="px-4 py-2 rounded-lg border border-border-navy-strong bg-surface-navy text-xs font-semibold text-white hover:bg-surface-navy-overlay transition-colors"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % TOUR_STEPS.length)}
                className="px-4 py-2 rounded-lg bg-brand-emerald-bright text-surface-navy text-xs font-semibold hover:bg-white transition-colors"
              >
                Next step →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStep.title}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="max-w-6xl w-full bg-surface-navy border border-border-navy-strong rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-border-navy">
              <span className="font-mono text-xs text-white font-semibold">
                {activeStep.stepNumber}. {activeStep.title} ({activeStep.cohortBadge})
              </span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="px-3 py-1 rounded bg-surface-navy-raised text-xs text-slate-300 hover:text-white"
              >
                Close ✕
              </button>
            </div>
            <img
              src={activeStep.imageUrl}
              alt={activeStep.imageAlt}
              className="w-full h-auto max-h-[82vh] object-contain bg-[#070E1D]"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductTour;
