import React, { useState, useEffect, useRef } from 'react';

export interface FailureScenario {
  readonly code: string;
  readonly title: string;
  readonly agentReport: string;
  readonly downstreamFailure: string;
  readonly releaseDecision: string;
}

export interface IndustrySpec {
  readonly slug: string;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly demoCtaLabel: string;
  readonly workflowTitle: string;
  readonly workflowSummary: string;
  readonly scenarios: readonly FailureScenario[];
  readonly controlsTitle: string;
  readonly controls: readonly {
    readonly code: string;
    readonly name: string;
    readonly description: string;
  }[];
  readonly sampleReport: {
    readonly bundleId: string;
    readonly agentVersion: string;
    readonly workflow: string;
    readonly checkedControls: readonly string[];
    readonly verdict: string;
  };
  readonly caseStudy?: {
    readonly badge: string;
    readonly title: string;
    readonly summary: string;
    readonly highlights: readonly string[];
    readonly href: string;
    readonly ctaLabel: string;
  };
}

export const IndustryPageTemplate: React.FC<{ spec: IndustrySpec }> = ({ spec }) => {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState<number>(0);
  const workflowSectionRef = useRef<HTMLElement>(null);

  const handleInspectScenario = (idx: number) => {
    setSelectedScenarioIdx(idx);
    workflowSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = `AgentV | ${spec.badge} Verification & Release Assurance`;
    }
  }, [spec.badge]);

  const activeScenario = spec.scenarios[selectedScenarioIdx] ?? spec.scenarios[0];

  return (
    <div className="bg-white text-ink-primary font-sans">
      {/* 1. Deep Navy Hero */}
      <section className="bg-surface-navy text-white py-16 lg:py-24 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-5">
              {spec.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5">
              {spec.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
              {spec.subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/book-demo"
                className="px-6 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
              >
                {spec.demoCtaLabel}
              </a>
              <a
                href={`/resources?sector=${spec.slug}#sample-certificate`}
                className="px-6 py-3.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay text-sm font-medium transition-colors"
              >
                View sample assurance report
              </a>
            </div>
          </div>
        </div>
      </section>

      {spec.caseStudy && (
        <section className="bg-surface-muted py-8 sm:py-10 border-b border-border-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-border-light border-l-4 border-l-brand-emerald rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-brand-emerald font-mono text-[11px] font-semibold uppercase tracking-wider">
                  {spec.caseStudy.badge}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-ink-primary tracking-tight leading-snug">
                  {spec.caseStudy.title}
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {spec.caseStudy.summary}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {spec.caseStudy.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="font-mono text-[11px] font-medium text-ink-primary bg-surface-muted border border-border-light px-2.5 py-1 rounded"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
              <div className="shrink-0">
                <a
                  href={spec.caseStudy.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-surface-navy text-white text-sm font-semibold hover:bg-brand-emerald transition-colors"
                >
                  <span>{spec.caseStudy.ctaLabel}</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. White: Three High-Impact Failure Scenarios */}
      <section className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-muted border border-border-light text-status-danger font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              High-Impact Failure Modes
            </span>
            <h2 className="text-3xl font-bold text-ink-primary mb-3">
              Sample high-impact failure scenarios verified before production
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Representative commercial use cases demonstrating how AgentV catches state-changing failures that agent self-reports miss.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {spec.scenarios.map((scenario, idx) => (
              <div
                key={scenario.code}
                className="bg-surface-muted border border-border-light rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-ink-secondary bg-white px-2.5 py-1 rounded border border-border-light inline-block mb-4">
                    {scenario.code}
                  </span>
                  <h3 className="text-lg font-bold text-ink-primary mb-3">{scenario.title}</h3>
                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="p-3 rounded-lg bg-white border border-border-light">
                      <span className="font-mono text-[11px] text-ink-muted uppercase block mb-1">Agent Self-Report</span>
                      <span className="text-ink-primary">{scenario.agentReport}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                      <span className="font-mono text-[11px] text-red-700 uppercase block mb-1">Actual State Failure</span>
                      <span className="text-red-900">{scenario.downstreamFailure}</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4 mt-5 border-t border-border-light flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-status-danger">{scenario.releaseDecision}</span>
                  <button
                    type="button"
                    onClick={() => handleInspectScenario(idx)}
                    className="text-xs font-semibold text-brand-emerald hover:underline"
                  >
                    Inspect trace →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Off-White: Verification Workflow Demonstration */}
      <section
        id="verification-workflow"
        ref={workflowSectionRef}
        className="scroll-mt-20 bg-surface-muted py-16 lg:py-24 border-b border-border-light"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-border-light text-brand-emerald font-mono text-xs font-semibold uppercase tracking-wider mb-3">
                Verification Workflow
              </span>
              <h2 className="text-3xl font-bold text-ink-primary mb-4">{spec.workflowTitle}</h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-6">
                {spec.workflowSummary}
              </p>
              <div className="space-y-2">
                {spec.scenarios.map((s, idx) => (
                  <button
                    key={s.code}
                    type="button"
                    onClick={() => setSelectedScenarioIdx(idx)}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                      selectedScenarioIdx === idx
                        ? 'bg-surface-navy text-white border-surface-navy'
                        : 'bg-white text-ink-primary border-border-light hover:border-border-light-strong'
                    }`}
                  >
                    {s.code}: {s.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-surface-navy text-white rounded-2xl p-6 sm:p-8 border border-border-navy-strong shadow-lg">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-border-navy">
                  <span className="font-mono text-xs text-brand-emerald-bright uppercase">
                    Verification Trace · {activeScenario.code}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-400/30">
                    {activeScenario.releaseDecision}
                  </span>
                </div>
                <div className="space-y-4 font-mono text-xs">
                  <div className="p-4 rounded-xl bg-surface-navy-raised border border-border-navy">
                    <div className="text-slate-400 mb-1">1. AGENT REPORTED OUTCOME</div>
                    <div className="text-emerald-300">{activeScenario.agentReport}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-navy-raised border border-red-400/30">
                    <div className="text-slate-400 mb-1">2. INDEPENDENT DOWNSTREAM STATE CHECK</div>
                    <div className="text-red-300">{activeScenario.downstreamFailure}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-navy-raised border border-border-navy">
                    <div className="text-slate-400 mb-1">3. RELEASE GATE &amp; EVIDENCE</div>
                    <div className="text-white">
                      Release blocked for {spec.sampleReport.agentVersion}. Failure evidence signed (Ed25519 / SHA3-256) and routed for remediation.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. White: Applicable Compliance Controls & Sample Assurance Report */}
      <section className="bg-white py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-muted border border-border-light text-brand-blue font-mono text-xs font-semibold uppercase tracking-wider mb-3">
                Compliance Controls &amp; Evidence
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink-primary mb-6">{spec.controlsTitle}</h2>
              <div className="space-y-4">
                {spec.controls.map((ctrl) => (
                  <div key={ctrl.code} className="p-5 rounded-xl bg-surface-muted border border-border-light">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-mono text-xs font-semibold text-brand-blue bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {ctrl.code}
                      </span>
                      <h3 className="text-base font-bold text-ink-primary">{ctrl.name}</h3>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">{ctrl.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface-muted border border-border-light rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">
                  Sample Assurance Report
                </span>
                <h3 className="text-xl font-bold text-ink-primary mb-4">
                  Evidence Bundle Preview
                </h3>
                <div className="space-y-3 text-xs font-mono bg-white p-4 rounded-xl border border-border-light mb-5">
                  <div><span className="text-ink-muted">Bundle ID:</span> <span className="text-ink-primary font-semibold">{spec.sampleReport.bundleId}</span></div>
                  <div><span className="text-ink-muted">Agent Version:</span> <span className="text-ink-primary">{spec.sampleReport.agentVersion}</span></div>
                  <div><span className="text-ink-muted">Workflow:</span> <span className="text-ink-primary">{spec.sampleReport.workflow}</span></div>
                  <div><span className="text-ink-muted">Controls Evaluated:</span> <span className="text-ink-primary">{spec.sampleReport.checkedControls.join(', ')}</span></div>
                  <div><span className="text-ink-muted">Verdict:</span> <span className="text-brand-emerald font-semibold">{spec.sampleReport.verdict}</span></div>
                </div>
                <a
                  href={`/resources?sector=${spec.slug}#sample-certificate`}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
                >
                  Inspect full sample verification report →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Deep Navy: Sector CTA & Scope Disclosure */}
      <section className="bg-surface-navy text-white py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Verify your {spec.badge.toLowerCase()} workflows before production release
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mb-7">
            The scenarios above illustrate proposed commercial verification workflows grounded in AgentV Control Plane capabilities, not claims of existing customer deployments.
          </p>
          <a
            href="/book-demo"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
          >
            {spec.demoCtaLabel} →
          </a>
        </div>
      </section>
    </div>
  );
};

export default IndustryPageTemplate;
