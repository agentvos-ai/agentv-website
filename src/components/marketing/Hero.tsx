import React, { useState, useCallback } from 'react';
import { type ThemeContent } from '../../content/experiments';
import { getAssignedTheme } from '../../app/experiments';
import { Analytics } from '../../analytics/events';

export const Hero: React.FC = () => {
  const [theme] = useState<ThemeContent>(() => getAssignedTheme());
  const [isSimulatedFailure, setIsSimulatedFailure] = useState<boolean>(true);

  const handleSimulationToggle = useCallback(() => {
    const nextState = !isSimulatedFailure;
    setIsSimulatedFailure(nextState);

    Analytics.trackSimulationToggle({
      simulationId: 'homepage_workflow_release_gate',
      stateType: nextState ? 'unauthorized_mutation' : 'valid_verified',
      interceptedAction: 'POST /v1/claims/adjudicate',
      enforcementVerdict: nextState ? 'fail_closed_blocked' : 'cleared',
    });
  }, [isSimulatedFailure]);

  const handlePrimaryCtaClick = () => {
    Analytics.trackDemoRequest({
      ctaLocation: 'hero_primary',
      personaTier: 'executive_c_suite',
    });
  };

  return (
    <section
      aria-label="AgentV Enterprise AI Verification Overview"
      className="relative overflow-hidden bg-surface-navy text-white pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-border-navy font-sans"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Positioning & Commercial Narrative */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold tracking-wider uppercase mb-5">
              <span>Enterprise AI Verification</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-200">{theme.eyebrow}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.1] mb-5">
              {theme.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-7">
              {theme.subhead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-3.5">
              <a
                href={theme.primaryCta.href}
                onClick={handlePrimaryCtaClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy font-sans text-sm font-semibold hover:bg-white transition-colors shadow-sm"
              >
                <span>{theme.primaryCta.label}</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>

              <a
                href={theme.secondaryCta.href}
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay font-sans text-sm font-medium transition-colors"
              >
                <span>{theme.secondaryCta.label}</span>
              </a>
            </div>

            <a
              href="#video"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-brand-emerald-bright hover:text-white transition-colors mb-6"
            >
              <span>Watch 30s overview ↓</span>
            </a>

            {/* Capability Anchor Strip */}
            <div className="text-xs sm:text-sm text-slate-300 font-medium tracking-wide pb-6 border-b border-border-navy w-full">
              Pre-deployment verification <span className="text-slate-500 mx-1.5">·</span> Policy enforcement <span className="text-slate-500 mx-1.5">·</span> Quantum-resistant audit evidence
            </div>

            {/* Core Distinction Callout */}
            <div className="pt-5 flex items-start gap-3 w-full">
              <div className="w-1 h-10 rounded-full bg-brand-emerald-bright shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-white font-semibold">Independent outcome verification:</strong>{' '}
                AgentV verifies what an AI agent actually accomplished in downstream systems—not merely what it reported accomplishing.
              </p>
            </div>
          </div>

          {/* Right Column: Demonstrable Workflow Failure & Release Decision */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-surface-navy-raised border border-border-navy-strong rounded-2xl p-5 sm:p-6 shadow-2xl">
              {/* Panel Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-border-navy">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    Interactive Release Decision Example
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Workflow: Prior-Authorization &amp; Claims Adjudication (v2.4.1-rc3)
                  </span>
                </div>
                <span
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold ${isSimulatedFailure
                      ? 'bg-red-500/15 text-red-300 border border-red-400/30'
                      : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                    }`}
                >
                  {isSimulatedFailure ? 'RELEASE BLOCKED' : 'RELEASE APPROVED'}
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {/* 1. Agent Self-Report */}
                <div className="p-3.5 rounded-xl bg-surface-navy border border-border-navy">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      1. Agent-Reported Outcome
                    </span>
                    <span className="font-mono text-[11px] text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-400/20">
                      Agent status: SUCCESS
                    </span>
                  </div>
                  <p className="text-slate-200 font-mono text-xs">
                    &ldquo;Claim #98142-TX adjudicated and downstream EHR record updated.&rdquo;
                  </p>
                </div>

                {/* 2. Independent Downstream State Verification */}
                <div
                  className={`p-3.5 rounded-xl border ${isSimulatedFailure
                      ? 'bg-red-950/30 border-red-400/35'
                      : 'bg-emerald-950/25 border-emerald-400/35'
                    }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-200 font-semibold">
                      2. Independent State Verification <br />(Control Plane)
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold ${isSimulatedFailure ? 'text-red-300' : 'text-emerald-300'
                        }`}
                    >
                      {isSimulatedFailure ? '1 Policy Failure · State Divergence' : 'All Assertions Verified'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>FHIR payload schema valid</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isSimulatedFailure ? (
                        <>
                          <span className="text-red-400 font-bold">✗</span>
                          <span className="text-red-200 font-medium">Silent state divergence in EHR</span>
                        </>
                      ) : (
                        <>
                          <span className="text-emerald-400 font-bold">✓</span>
                          <span>EHR downstream state parity</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>PHI boundary policy enforced</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isSimulatedFailure ? (
                        <>
                          <span className="text-red-400 font-bold">✗</span>
                          <span className="text-red-200 font-medium">Clinician sign-off token missing</span>
                        </>
                      ) : (
                        <>
                          <span className="text-emerald-400 font-bold">✓</span>
                          <span>Clinician sign-off token bound</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. Enforceable Release Decision & Evidence */}
                <div className="p-3.5 rounded-xl bg-surface-navy border border-border-navy flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      3. CI/CD Release Gate &amp; Signed Evidence
                    </div>
                    <div className="text-xs font-medium text-white mt-0.5">
                      {isSimulatedFailure
                        ? 'Deployment halted: v2.4.1-rc3 failed mandatory adverse-determination controls.'
                        : 'Deployment cleared: Cryptographically tamper-evident, configurable post-quantum signed evidence bundle generated.'}
                    </div>
                  </div>
                  <a
                    href={
                      isSimulatedFailure
                        ? '/resources?sector=healthcare&state=blocked#sample-certificate'
                        : '/resources?sector=healthcare&state=approved#sample-certificate'
                    }
                    className="shrink-0 text-xs font-mono text-brand-emerald-bright hover:text-white underline underline-offset-2"
                  >
                    Inspect bundle →
                  </a>
                </div>

                {/* Interactive Toggle */}
                <button
                  type="button"
                  onClick={handleSimulationToggle}
                  aria-label="Toggle workflow verification scenario between blocked failure and approved release"
                  className="w-full py-2.5 px-4 rounded-lg border border-border-navy-strong bg-surface-navy-overlay hover:bg-surface-navy text-xs font-medium text-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4 text-brand-emerald-bright" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span>
                    {isSimulatedFailure
                      ? 'Simulate passing release verification'
                      : 'Simulate silent state divergence failure'}
                  </span>
                </button>

                <p className="text-[11px] text-slate-400 text-center pt-1">
                  Illustrative pre-deployment release decision demonstrating independent state verification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
