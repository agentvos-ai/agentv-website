import React, { useState, useMemo } from 'react';

interface GovernanceControl {
  readonly id: string;
  readonly label: string;
  readonly standardsRef: string;
  readonly description: string;
  readonly gapRecommendation: string;
  readonly targetHref: string;
  readonly targetLabel: string;
}

const GOVERNANCE_CONTROLS: readonly GovernanceControl[] = [
  {
    id: 'state_verification',
    label: 'Independent downstream state verification',
    standardsRef: 'NIST AI RMF',
    description:
      'We verify actual database, EHR, ERP, or billing records after agent runs rather than relying on agent self-reports.',
    gapRecommendation:
      'Add independent before-and-after state checks to catch silent discrepancies.',
    targetHref: '/platform#capabilities',
    targetLabel: 'Workflow verification →',
  },
  {
    id: 'cicd_gates',
    label: 'Version-bound CI/CD release gates',
    standardsRef: 'Release Governance',
    description:
      'Model, prompt, and tool updates are automatically blocked if verification criteria fail before deployment.',
    gapRecommendation:
      'Enforce automated release gates tied to each approved agent version.',
    targetHref: '/solutions/production-readiness#release-gating',
    targetLabel: 'CI/CD release gating →',
  },
  {
    id: 'stress_testing',
    label: 'Risk-adaptive pre-deployment stress testing',
    standardsRef: 'NIST GenAI · EU AI Act',
    description:
      'Agents are stress-tested pre-release against service outages, data drift, privilege bypass, and compliance edge cases.',
    gapRecommendation:
      'Run controlled pre-deployment stress testing across operational and security scenarios.',
    targetHref: '/solutions/continuous-assurance',
    targetLabel: 'Agent stress testing →',
  },
  {
    id: 'human_oversight',
    label: 'Human-in-the-loop oversight for high-consequence actions',
    standardsRef: 'CMS-0057-F · CA SB 1120',
    description:
      'Adverse decisions, threshold breaches, and high-impact actions require verified human approval.',
    gapRecommendation:
      'Require verified human approval before high-impact or regulated actions commit.',
    targetHref: '/solutions/risk-compliance#human-oversight',
    targetLabel: 'Human oversight controls →',
  },
  {
    id: 'tamper_proof_evidence',
    label: 'Cryptographically tamper-evident, post-quantum-ready evidence custody',
    standardsRef: 'NIST FIPS 204 · SEC 17a-4 · HIPAA',
    description:
      'Verification records are sealed with Ed25519 and configurable NIST ML-DSA-65 signatures under retention-enforced storage for offline audit review.',
    gapRecommendation:
      'Seal verification packages with Ed25519 + NIST ML-DSA-65 and immutable audit storage.',
    targetHref: '/documents/post-quantum-cryptography-ai-verification-evidence.html',
    targetLabel: 'Post-quantum evidence guide →',
  },
];

export const ReadinessSelfAssessment: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  const toggleControl = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const assessment = useMemo(() => {
    const count = checkedIds.length;
    const gaps = GOVERNANCE_CONTROLS.filter((c) => !checkedIds.includes(c.id));

    if (count <= 1) {
      return {
        tier: 'Exploratory',
        badgeClass: 'bg-red-50 text-red-700 border-red-200',
        barClass: 'bg-red-500',
        summary:
          'Your workflows rely primarily on ad-hoc testing or agent self-reports without release gating or audit custody.',
        gaps,
      };
    }
    if (count <= 3) {
      return {
        tier: 'Baseline Evaluation',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        barClass: 'bg-amber-500',
        summary:
          'Core checks are emerging, but missing controls create exposure during model updates or regulatory examination.',
        gaps,
      };
    }
    if (count === 4) {
      return {
        tier: 'Governed Pre-Deployment',
        badgeClass: 'bg-blue-50 text-brand-blue border-blue-200',
        barClass: 'bg-brand-blue',
        summary:
          'Strong pre-deployment discipline. Closing the remaining gap establishes end-to-end release assurance.',
        gaps,
      };
    }
    return {
      tier: 'Enterprise Release-Assured',
      badgeClass: 'bg-emerald-50 text-brand-emerald border-emerald-200',
      barClass: 'bg-brand-emerald',
      summary:
        'All five core release assurance controls are active across verification, stress testing, gating, oversight, and evidence custody.',
      gaps,
    };
  }, [checkedIds]);

  const progressPct = Math.round((checkedIds.length / GOVERNANCE_CONTROLS.length) * 100);

  const handleCopySummary = async () => {
    const gapLines =
      assessment.gaps.length > 0
        ? assessment.gaps
            .map((g, idx) => `${idx + 1}. ${g.label} (${g.standardsRef}): ${g.gapRecommendation}`)
            .join('\n')
        : 'None (all 5 controls active).';
    const text = [
      'AgentV Release Readiness Self-Assessment',
      `Maturity Tier: ${assessment.tier} (${checkedIds.length}/${GOVERNANCE_CONTROLS.length})`,
      `Summary: ${assessment.summary}`,
      `Open Control Gaps:\n${gapLines}`,
    ].join('\n');

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts; ignore gracefully.
    }
  };

  return (
    <div className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-border-light">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-emerald block mb-1">
            Governance Checklist
          </span>
          <h3 className="text-2xl font-bold text-ink-primary">
            Release Readiness Self-Assessment
          </h3>
          <p className="text-sm text-ink-secondary mt-1">
            Select the governance controls currently enforced in your agent delivery pipeline.
          </p>
        </div>

        <div className="shrink-0 space-y-2 sm:text-right">
          <span
            className={`inline-flex items-center px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold ${assessment.badgeClass}`}
          >
            Maturity Tier: {assessment.tier} ({checkedIds.length}/{GOVERNANCE_CONTROLS.length})
          </span>
          <div className="w-full sm:w-52 h-1.5 bg-surface-muted rounded-full overflow-hidden border border-border-light ml-auto">
            <div
              className={`h-full transition-all duration-300 ${assessment.barClass}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-3">
          {GOVERNANCE_CONTROLS.map((ctrl) => {
            const checked = checkedIds.includes(ctrl.id);
            return (
              <label
                key={ctrl.id}
                className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-colors ${
                  checked
                    ? 'bg-emerald-50/40 border-brand-emerald/40'
                    : 'bg-surface-muted border-border-light hover:border-border-light-strong'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleControl(ctrl.id)}
                  className="mt-1 h-4 w-4 rounded border-border-light-strong text-brand-emerald focus:ring-brand-emerald"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink-primary">{ctrl.label}</span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white border border-border-light text-ink-muted">
                      {ctrl.standardsRef}
                    </span>
                  </div>
                  <span className="text-xs text-ink-secondary leading-relaxed block mt-1">
                    {ctrl.description}
                  </span>
                </div>
              </label>
            );
          })}
        </div>

        <div className="lg:col-span-5 bg-surface-muted border border-border-light rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs font-semibold text-ink-muted uppercase">
                Tailored Gap Checklist
              </span>
              <button
                type="button"
                onClick={handleCopySummary}
                className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded border border-border-light bg-white text-ink-secondary hover:text-ink-primary hover:border-border-light-strong transition-colors"
              >
                {copied ? 'Copied!' : 'Copy Gap Summary'}
              </button>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed mb-4">
              {assessment.summary}
            </p>

            {assessment.gaps.length > 0 ? (
              <div className="space-y-2.5">
                {assessment.gaps.map((gap) => (
                  <div key={gap.id} className="p-3 rounded-lg bg-white border border-border-light text-xs">
                    <div className="font-semibold text-ink-primary mb-0.5">{gap.label}</div>
                    <div className="font-mono text-[10px] text-ink-muted mb-1">{gap.standardsRef}</div>
                    <p className="text-ink-secondary mb-1.5">{gap.gapRecommendation}</p>
                    <a href={gap.targetHref} className="font-semibold text-brand-emerald hover:underline">
                      {gap.targetLabel}
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-brand-emerald font-medium">
                No missing controls in this checklist. Explore our Enterprise Control Plane to standardize evidence across teams.
              </div>
            )}
          </div>

          <div className="pt-5 mt-5 border-t border-border-light">
            <a
              href="/book-demo"
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
            >
              Review gaps with solutions engineering →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface EstimatorPreset {
  readonly id: string;
  readonly label: string;
  readonly workflows: number;
  readonly releasesPerYear: number;
  readonly incidentRatePct: number;
  readonly remediationCost: number;
  readonly engHoursPerIncident: number;
  readonly hourlyRate: number;
  readonly catchRatePct: number;
}

const ESTIMATOR_PRESETS: readonly EstimatorPreset[] = [
  {
    id: 'baseline',
    label: 'Conservative Baseline',
    workflows: 4,
    releasesPerYear: 12,
    incidentRatePct: 10,
    remediationCost: 5000,
    engHoursPerIncident: 12,
    hourlyRate: 150,
    catchRatePct: 60,
  },
  {
    id: 'healthcare',
    label: 'Regulated Healthcare Payer',
    workflows: 8,
    releasesPerYear: 18,
    incidentRatePct: 8,
    remediationCost: 15000,
    engHoursPerIncident: 20,
    hourlyRate: 175,
    catchRatePct: 70,
  },
  {
    id: 'finserv',
    label: 'Tier-1 Financial Services',
    workflows: 12,
    releasesPerYear: 24,
    incidentRatePct: 6,
    remediationCost: 25000,
    engHoursPerIncident: 24,
    hourlyRate: 195,
    catchRatePct: 75,
  },
];

export const TransparentRiskEstimator: React.FC = () => {
  const [workflows, setWorkflows] = useState<number>(4);
  const [releasesPerYear, setReleasesPerYear] = useState<number>(12);
  const [incidentRatePct, setIncidentRatePct] = useState<number>(10);
  const [remediationCost, setRemediationCost] = useState<number>(5000);
  const [engHoursPerIncident, setEngHoursPerIncident] = useState<number>(12);
  const [hourlyRate, setHourlyRate] = useState<number>(150);
  const [catchRatePct, setCatchRatePct] = useState<number>(60);
  const [activePreset, setActivePreset] = useState<string>('baseline');

  const applyPreset = (preset: EstimatorPreset) => {
    setActivePreset(preset.id);
    setWorkflows(preset.workflows);
    setReleasesPerYear(preset.releasesPerYear);
    setIncidentRatePct(preset.incidentRatePct);
    setRemediationCost(preset.remediationCost);
    setEngHoursPerIncident(preset.engHoursPerIncident);
    setHourlyRate(preset.hourlyRate);
    setCatchRatePct(preset.catchRatePct);
  };

  const model = useMemo(() => {
    const annualReleases = Math.max(0, workflows) * Math.max(0, releasesPerYear);
    const estimatedIncidents = annualReleases * (Math.max(0, Math.min(100, incidentRatePct)) / 100);
    const costPerIncident =
      Math.max(0, remediationCost) + Math.max(0, engHoursPerIncident) * Math.max(0, hourlyRate);
    const baselineAnnualExposure = estimatedIncidents * costPerIncident;
    const catchFraction = Math.max(0, Math.min(100, catchRatePct)) / 100;
    const incidentsPrevented = estimatedIncidents * catchFraction;
    const illustrativeReduction = baselineAnnualExposure * catchFraction;
    const hoursSaved = incidentsPrevented * Math.max(0, engHoursPerIncident);

    return {
      annualReleases: Math.round(annualReleases),
      estimatedIncidents: estimatedIncidents.toFixed(1),
      baselineAnnualExposure: Math.round(baselineAnnualExposure),
      incidentsPrevented: incidentsPrevented.toFixed(1),
      illustrativeReduction: Math.round(illustrativeReduction),
      hoursSaved: Math.round(hoursSaved),
    };
  }, [workflows, releasesPerYear, incidentRatePct, remediationCost, engHoursPerIncident, hourlyRate, catchRatePct]);

  return (
    <div className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-6 border-b border-border-light">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-1">
            Illustrative Customer-Supplied Model
          </span>
          <h3 className="text-2xl font-bold text-ink-primary">
            Transparent Risk-Exposure Estimator
          </h3>
          <p className="text-sm text-ink-secondary mt-1">
            Every assumption below is directly editable. Load an illustrative starting profile or enter your own operational baseline.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {ESTIMATOR_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                activePreset === preset.id
                  ? 'bg-surface-navy text-white border-surface-navy'
                  : 'bg-surface-muted text-ink-secondary border-border-light hover:border-border-light-strong'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-ink-secondary">Agent workflows in scope</span>
              <input
                type="number"
                min={1}
                max={500}
                value={workflows}
                onChange={(e) => {
                  setActivePreset('custom');
                  setWorkflows(Number(e.target.value) || 0);
                }}
                className="w-full bg-surface-muted border border-border-light rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-ink-secondary">Annual releases per workflow</span>
              <input
                type="number"
                min={1}
                max={365}
                value={releasesPerYear}
                onChange={(e) => {
                  setActivePreset('custom');
                  setReleasesPerYear(Number(e.target.value) || 0);
                }}
                className="w-full bg-surface-muted border border-border-light rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-ink-secondary">Assumed incident rate per release (%)</span>
              <input
                type="number"
                min={0}
                max={100}
                step={0.5}
                value={incidentRatePct}
                onChange={(e) => {
                  setActivePreset('custom');
                  setIncidentRatePct(Number(e.target.value) || 0);
                }}
                className="w-full bg-surface-muted border border-border-light rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-ink-secondary">Avg. direct remediation cost ($ / incident)</span>
              <input
                type="number"
                min={0}
                step={500}
                value={remediationCost}
                onChange={(e) => {
                  setActivePreset('custom');
                  setRemediationCost(Number(e.target.value) || 0);
                }}
                className="w-full bg-surface-muted border border-border-light rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-ink-secondary">Avg. engineering hours per incident</span>
              <input
                type="number"
                min={0}
                step={1}
                value={engHoursPerIncident}
                onChange={(e) => {
                  setActivePreset('custom');
                  setEngHoursPerIncident(Number(e.target.value) || 0);
                }}
                className="w-full bg-surface-muted border border-border-light rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-ink-secondary">Blended engineering hourly rate ($)</span>
              <input
                type="number"
                min={0}
                step={10}
                value={hourlyRate}
                onChange={(e) => {
                  setActivePreset('custom');
                  setHourlyRate(Number(e.target.value) || 0);
                }}
                className="w-full bg-surface-muted border border-border-light rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
              />
            </label>
            <label className="block space-y-1 text-xs sm:col-span-2">
              <span className="font-medium text-ink-secondary">Assumed pre-deployment catch rate (%)</span>
              <input
                type="number"
                min={0}
                max={100}
                step={5}
                value={catchRatePct}
                onChange={(e) => {
                  setActivePreset('custom');
                  setCatchRatePct(Number(e.target.value) || 0);
                }}
                className="w-full bg-surface-muted border border-border-light rounded-lg px-3 py-2 text-sm text-ink-primary font-mono"
              />
            </label>
          </div>

          <p className="text-xs text-ink-muted bg-surface-muted border border-border-light rounded-xl px-4 py-2.5">
            <strong>How this is calculated:</strong> Annual releases × incident rate × (direct remediation + engineering time) × pre-deployment catch rate.
          </p>
        </div>

        <div className="lg:col-span-5 bg-surface-navy text-white rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="font-mono text-xs text-brand-emerald-bright uppercase">
              Calculated From Your Inputs
            </span>
            <div>
              <div className="text-xs text-slate-300">Illustrative annual exposure reduction</div>
              <div className="text-3xl font-bold font-mono text-white mt-0.5">
                ${model.illustrativeReduction.toLocaleString()}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border-navy text-xs">
              <div>
                <span className="text-slate-400 block">Annual releases</span>
                <span className="font-mono font-semibold text-white">{model.annualReleases}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Baseline exposure</span>
                <span className="font-mono font-semibold text-white">
                  ${model.baselineAnnualExposure.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Incidents caught</span>
                <span className="font-mono font-semibold text-brand-emerald-bright">
                  {model.incidentsPrevented} / {model.estimatedIncidents}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Eng. hours saved</span>
                <span className="font-mono font-semibold text-white">{model.hoursSaved} hrs</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 mt-4 border-t border-border-navy">
            <p className="text-[11px] text-slate-400 leading-relaxed">
              <strong>Illustrative Customer-Supplied Model:</strong> All figures are calculated solely from your editable assumptions above and do not represent AgentV benchmarks or guaranteed savings.
            </p>
            <div className="text-[11px] text-slate-300 leading-relaxed bg-white/5 rounded-lg p-3 border border-white/10">
              <strong className="text-white block mb-1">Verified Industry Context:</strong>
              <span>
                <a
                  href="https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-emerald-bright underline"
                >
                  Gartner (June 2025)
                </a>{' '}
                projects &gt;40% of agentic AI projects will be canceled by end of 2027 due to cost, unclear value, or inadequate risk controls.{' '}
                <a
                  href="https://www.ibm.com/reports/data-breach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-emerald-bright underline"
                >
                  IBM&apos;s 2025 Cost of a Data Breach Report
                </a>{' '}
                found 63% of breached organizations lacked AI governance policies, 97% of AI-incident victims lacked AI access controls, and high shadow AI added up to $670K to breach costs.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PILOT_SUCCESS_CRITERIA: readonly string[] = [
  'Release approval cycle time from pilot completion to production sign-off',
  'Previously undetected business-rule violations caught pre-deployment',
  'Silent downstream state divergence caught across CRM, ERP, EHR, or billing systems',
  'Manual regression-testing and audit-preparation hours per release',
  'Percentage of critical workflows covered by enforceable verification gates',
];

export const VerificationEfficiencyCalculator: React.FC = () => {
  const [assessmentsPerYear, setAssessmentsPerYear] = useState<number>(12);
  const [hoursPerAssessment, setHoursPerAssessment] = useState<number>(40);
  const [hourlyCost, setHourlyCost] = useState<number>(150);
  const [efficiencyPct, setEfficiencyPct] = useState<number>(45);

  const summary = useMemo(() => {
    const baselineHours = assessmentsPerYear * hoursPerAssessment;
    const annualHoursSaved = Math.round(baselineHours * (efficiencyPct / 100));
    const grossLaborValue = annualHoursSaved * hourlyCost;
    return {
      baselineHours,
      annualHoursSaved,
      grossLaborValue,
    };
  }, [assessmentsPerYear, hoursPerAssessment, hourlyCost, efficiencyPct]);

  return (
    <div
      id="efficiency-calculator"
      className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm font-sans"
    >
      <div className="mb-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-emerald block mb-2">
          Illustrative Verification Efficiency Calculator · Customer-Supplied Inputs
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-ink-primary mb-2">
          Estimate validation &amp; audit-preparation labor efficiency
        </h3>
        <p className="text-sm text-ink-secondary">
          Model the manual validation and audit-evidence preparation hours your engineering, risk, and compliance teams can measure during an AgentV evaluation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex justify-between text-xs font-medium text-ink-primary mb-1.5">
              <span>Workflow release assessments per year</span>
              <span className="font-mono font-bold text-brand-emerald">{assessmentsPerYear}</span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              step={1}
              value={assessmentsPerYear}
              onChange={(e) => setAssessmentsPerYear(Number(e.target.value))}
              className="w-full accent-brand-emerald cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-ink-primary mb-1.5">
              <span>Manual validation &amp; evidence preparation hours per assessment</span>
              <span className="font-mono font-bold text-brand-emerald">{hoursPerAssessment} hrs</span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              step={5}
              value={hoursPerAssessment}
              onChange={(e) => setHoursPerAssessment(Number(e.target.value))}
              className="w-full accent-brand-emerald cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-ink-primary mb-1.5">
              <span>Fully loaded hourly cost</span>
              <span className="font-mono font-bold text-brand-emerald">${hourlyCost}/hr</span>
            </div>
            <input
              type="range"
              min={25}
              max={250}
              step={5}
              value={hourlyCost}
              onChange={(e) => setHourlyCost(Number(e.target.value))}
              className="w-full accent-brand-emerald cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-ink-primary mb-1.5">
              <span>Assumed efficiency improvement</span>
              <span className="font-mono font-bold text-brand-emerald">{efficiencyPct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              step={5}
              value={efficiencyPct}
              onChange={(e) => setEfficiencyPct(Number(e.target.value))}
              className="w-full accent-brand-emerald cursor-pointer"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-surface-navy text-white rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Annual hours saved
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-white mt-1">
                  {summary.annualHoursSaved.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Gross annual labor value
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-brand-emerald-bright mt-1">
                  ${summary.grossLaborValue.toLocaleString()}
                </div>
              </div>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed pt-3 border-t border-border-navy">
              Illustrative customer-supplied model, not demonstrated AgentV performance. Excludes AgentV licensing, implementation costs, avoided incidents, and accelerated production benefits. Validate assumptions through a scoped pilot.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-muted border border-border-light space-y-2">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-primary">
              Measurable Pilot Success Criteria
            </div>
            <ul className="space-y-1.5 text-xs text-ink-secondary">
              {PILOT_SUCCESS_CRITERIA.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-brand-emerald font-bold mt-0.5">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export const EnterpriseAssessments: React.FC = () => (
  <div id="assessments" className="space-y-8">
    <ReadinessSelfAssessment />
    <VerificationEfficiencyCalculator />
    <TransparentRiskEstimator />
  </div>
);

export default EnterpriseAssessments;
