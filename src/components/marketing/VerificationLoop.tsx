import React, { useState, useCallback } from 'react';

interface VerificationLoopParams {
  readonly stageId: string;
  readonly stageName: string;
}

const VerificationLoopAnalytics = {
  trackInteraction: (params: VerificationLoopParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'verification_loop_inspected', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'verification_loop_inspected', payload: params },
        })
      );
    }
  },
};

interface LifecycleStage {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly technicalDetail: string;
  readonly badge: string;
}

const LIFECYCLE_STAGES: readonly LifecycleStage[] = [
  {
    id: 'define',
    number: '01',
    title: 'Workflow & policy definition',
    subtitle: 'Business Outcomes & Release Criteria',
    description:
      'Codify expected downstream system state, policy boundaries, and regulatory control packs for each agent workflow.',
    technicalDetail:
      'Versioned scenario specifications and declarative assertions define what success looks like in CRM, ERP, EHR, billing, or core banking systems—independent of prompt phrasing.',
    badge: 'Scenario Spec',
  },
  {
    id: 'stress-test',
    number: '02',
    title: 'Risk-adaptive stress testing',
    subtitle: 'Adversarial & Operational Perturbations',
    description:
      '70+ adversarial, operational, and regulatory stress-test scenarios validate agents against real-world business failure modes before deployment.',
    technicalDetail:
      'Injects schema drift, partial tool failures, concurrency races, privilege escalation attempts, and statutory edge cases inside isolated enterprise sandboxes.',
    badge: '70+ Stress Tests',
  },
  {
    id: 'verify',
    number: '03',
    title: 'Independent state verification',
    subtitle: 'Downstream State Parity Audit',
    description:
      'Verify what the agent actually accomplished in downstream state rather than accepting agent-reported tool success.',
    technicalDetail:
      'Inspects database rows, API state transitions, and side effects across 27 isolated enterprise sandboxes and staging environments to detect silent state divergence.',
    badge: 'State Parity',
  },
  {
    id: 'gate',
    number: '04',
    title: 'Enforceable release gating',
    subtitle: 'CI/CD Version Approvals & Human Oversight',
    description:
      'Bind release approvals to specific agent versions and evidence; block releases that fail configured criteria.',
    technicalDetail:
      'Integrates into CI/CD pipelines and approval workflows so unverified model or prompt updates are blocked or routed to human-in-the-loop review before production.',
    badge: 'Release Gate',
  },
  {
    id: 'evidence',
    number: '05',
    title: 'Tamper-proof & quantum-resistant evidence',
    subtitle: 'Audit-Ready Records & Deterministic Replay',
    description:
      'Generate tamper-evident, post-quantum signed verification bundles designed to support internal audit, risk governance, and GRC systems.',
    technicalDetail:
      'Produces long-horizon, tamper-proof evidence sealed with NIST-standardized post-quantum signatures (ML-DSA-65) alongside Ed25519 and SHA3-256, with immutable storage and offline verification.',
    badge: 'Post-Quantum Ready',
  },
];

export const VerificationLoop: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('define');

  const handleStageSelect = useCallback((id: string, title: string) => {
    setActiveStageId(id);
    VerificationLoopAnalytics.trackInteraction({
      stageId: id,
      stageName: title,
    });
  }, []);

  const activeStage =
    LIFECYCLE_STAGES.find((s) => s.id === activeStageId) ?? LIFECYCLE_STAGES[0];

  return (
    <section
      aria-label="The AgentV Assurance Lifecycle"
      className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-navy-raised border border-border-navy-strong text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            The AgentV Assurance Lifecycle
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4">
            From scenario definition to cryptographic release evidence
          </h2>

          <p className="text-base text-slate-300 leading-relaxed">
            A five-stage assurance lifecycle uniting pre-deployment verification, stress testing, release gating, and audit-grade evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Stages */}
          <div className="lg:col-span-5 space-y-2.5">
            {LIFECYCLE_STAGES.map((stage) => {
              const isActive = stage.id === activeStageId;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageSelect(stage.id, stage.title)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group focus:outline-none focus:ring-2 focus:ring-brand-emerald-bright/40 ${
                    isActive
                      ? 'bg-surface-navy-overlay border-brand-emerald-bright/60 shadow-lg'
                      : 'bg-surface-navy-raised border-border-navy hover:border-border-navy-strong'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs font-bold w-7 h-7 rounded-lg flex items-center justify-center border shrink-0 ${
                        isActive
                          ? 'bg-brand-emerald-bright border-brand-emerald-bright text-surface-navy'
                          : 'bg-surface-navy border-border-navy text-slate-300'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {stage.title}
                      </h3>
                      <span className="text-xs text-slate-300 block">
                        {stage.subtitle}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-xs ${
                      isActive ? 'text-brand-emerald-bright' : 'text-slate-400'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Stage Detail */}
          <div className="lg:col-span-7">
            <div className="bg-surface-navy-raised border border-border-navy-strong rounded-2xl p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-border-navy">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-brand-emerald-bright bg-surface-navy px-3 py-1 rounded border border-border-navy">
                    Stage {activeStage.number} of 05
                  </span>
                  <span className="text-xs text-slate-300">
                    {activeStage.subtitle}
                  </span>
                </div>

                <span className="font-mono text-xs text-slate-200 bg-surface-navy px-2.5 py-1 rounded border border-border-navy">
                  {activeStage.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {activeStage.title}
              </h3>

              <p className="text-base text-slate-200 leading-relaxed mb-6">
                {activeStage.description}
              </p>

              <div className="p-4 sm:p-5 rounded-xl bg-surface-navy border border-border-navy space-y-1.5">
                <div className="font-mono text-xs text-brand-emerald-bright uppercase font-semibold tracking-wider">
                  Technical Architecture
                </div>
                <div className="text-sm text-slate-300 leading-relaxed">
                  {activeStage.technicalDetail}
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 mt-6 border-t border-border-navy">
                <div className="flex items-center gap-2">
                  {LIFECYCLE_STAGES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleStageSelect(s.id, s.title)}
                      aria-label={`Jump to stage ${idx + 1}: ${s.title}`}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        s.id === activeStageId
                          ? 'w-8 bg-brand-emerald-bright'
                          : 'w-2 bg-slate-600 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>

                <span className="font-mono text-xs text-slate-400">
                  Select a stage to inspect
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerificationLoop;
