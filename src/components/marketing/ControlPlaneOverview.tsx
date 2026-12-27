import React, { useState, useCallback } from 'react';

interface ControlPlaneAnalyticsParams {
  readonly capabilityId: string;
  readonly capabilityName: string;
}

const ControlPlaneAnalytics = {
  trackInteraction: (params: ControlPlaneAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'control_plane_feature_inspected', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'control_plane_feature_inspected', payload: params },
        })
      );
    }
  },
};

export interface CapabilityPillar {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly subtitle: string;
  readonly proposition: string;
  readonly technicalDetail: string;
  readonly badge: string;
}

export const CAPABILITY_PILLARS: readonly CapabilityPillar[] = [
  {
    id: 'workflow-verification',
    number: '01',
    title: 'Workflow verification',
    subtitle: 'Independent Business Outcome Parity',
    proposition:
      'Verify business outcomes and downstream state independently of agent-reported success.',
    technicalDetail:
      'Verifies actual state changes across 27 isolated enterprise sandboxes and downstream APIs (CRM, ERP, EHR, SQL, billing) rather than trusting LLM self-reported completion.',
    badge: 'State Verification',
  },
  {
    id: 'stress-testing',
    number: '02',
    title: 'Risk-adaptive stress testing',
    subtitle: 'Adversarial, Operational & Regulatory Perturbations',
    proposition:
      'Expose failures through adversarial, operational, and regulatory perturbations before release.',
    technicalDetail:
      'Executes 70+ adversarial, operational, and regulatory stress-test scenarios—covering schema drift, concurrency races, privilege escalation, and statutory edge cases.',
    badge: '70+ Stress Tests',
  },
  {
    id: 'release-assurance',
    number: '03',
    title: 'Release assurance',
    subtitle: 'Version-Bound CI/CD Release Gating',
    proposition:
      'Bind approvals to specific agent versions and evidence; block releases that fail configured criteria.',
    technicalDetail:
      'Enforces deterministic pass/fail release thresholds in CI/CD pipelines so model updates, prompt changes, or tool schema shifts cannot reach production without verified evidence.',
    badge: 'Enforceable Gates',
  },
  {
    id: 'compliance-automation',
    number: '04',
    title: 'Compliance automation',
    subtitle: 'Control Packs & GRC Evidence Delivery',
    proposition:
      'Apply configurable compliance packs, manage controls, and deliver evidence to GRC systems.',
    technicalDetail:
      'Maps workflow assertions to statutory and governance frameworks (CMS-0057-F, FINRA 3110/4511, NAIC Model Bulletin (Dec. 2023), NIST AI RMF) and streams control evidence to Vanta, Drata, Sprinto, and Secureframe.',
    badge: 'GRC Integration',
  },
  {
    id: 'evidence-investigations',
    number: '05',
    title: 'Evidence & investigations',
    subtitle: 'Tamper-Proof & Quantum-Resistant Evidence',
    proposition:
      'Signed artifacts, deterministic replay, immutable storage, and independently inspectable evidence.',
    technicalDetail:
      'Seals verification records against tampering today and protects long-term audit archives against future quantum threats using NIST-standardized post-quantum signatures (ML-DSA-65) alongside Ed25519 and SHA3-256.',
    badge: 'Post-Quantum Ready',
  },
  {
    id: 'enterprise-governance',
    number: '06',
    title: 'Enterprise governance',
    subtitle: 'Approvals, Isolation & Identity Federation',
    proposition:
      'Human approvals, policy-based access, tenant isolation, identity federation, and administrative controls.',
    technicalDetail:
      'Supports SAML 2.0, OIDC, SCIM 2.0, role-based access control (RBAC), database-level multi-tenant isolation, and human-in-the-loop approval routing.',
    badge: 'RBAC & Isolation',
  },
];

export const ControlPlaneOverview: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>('workflow-verification');

  const handleSelect = useCallback((id: string, title: string) => {
    setActivePillarId(id);
    ControlPlaneAnalytics.trackInteraction({
      capabilityId: id,
      capabilityName: title,
    });
  }, []);

  const activePillar =
    CAPABILITY_PILLARS.find((p) => p.id === activePillarId) ?? CAPABILITY_PILLARS[0];

  return (
    <section
      aria-label="AgentV Six Enterprise Capability Pillars"
      className="bg-white text-ink-primary py-16 lg:py-24 border-b border-border-light font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-muted border border-border-light text-brand-emerald font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            Enterprise Control Plane
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary leading-tight mb-4">
            Six capability pillars for enterprise release assurance
          </h2>

          <p className="text-base text-ink-secondary leading-relaxed">
            Built to verify downstream business outcomes, stress-test failure modes, enforce release gates, and produce audit-grade evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Pillar Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            {CAPABILITY_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillarId;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleSelect(pillar.id, pillar.title)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group focus:outline-none focus:ring-2 focus:ring-brand-emerald/40 ${
                    isActive
                      ? 'bg-surface-navy text-white border-surface-navy shadow-md'
                      : 'bg-surface-muted text-ink-primary border-border-light hover:bg-white hover:border-border-light-strong'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs font-bold w-7 h-7 rounded-lg flex items-center justify-center border shrink-0 ${
                        isActive
                          ? 'bg-brand-emerald-bright text-surface-navy border-brand-emerald-bright'
                          : 'bg-white text-ink-secondary border-border-light'
                      }`}
                    >
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className={`text-base font-semibold ${isActive ? 'text-white' : 'text-ink-primary'}`}>
                        {pillar.title}
                      </h3>
                      <span className={`text-xs block ${isActive ? 'text-slate-300' : 'text-ink-muted'}`}>
                        {pillar.subtitle}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-xs transition-transform ${
                      isActive ? 'text-brand-emerald-bright translate-x-0.5' : 'text-ink-muted'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-7">
            <div className="bg-surface-muted border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-border-light">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-brand-emerald bg-emerald-50 px-3 py-1 rounded border border-emerald-200">
                    Pillar {activePillar.number} of 06
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {activePillar.subtitle}
                  </span>
                </div>

                <span className="font-mono text-xs font-medium text-ink-secondary bg-white px-2.5 py-1 rounded border border-border-light">
                  {activePillar.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-ink-primary mb-3">
                {activePillar.title}
              </h3>

              <p className="text-base text-ink-primary font-medium leading-relaxed mb-5">
                {activePillar.proposition}
              </p>

              <div className="p-4 sm:p-5 rounded-xl bg-white border border-border-light space-y-1.5 mb-6">
                <div className="font-mono text-xs text-ink-muted uppercase font-semibold tracking-wider">
                  Architectural Implementation
                </div>
                <div className="text-sm text-ink-secondary leading-relaxed">
                  {activePillar.technicalDetail}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border-light">
                <a
                  href="/platform#capabilities"
                  className="text-sm font-semibold text-brand-emerald hover:text-ink-primary transition-colors"
                >
                  Explore Control Plane architecture →
                </a>
                <a
                  href="/book-demo"
                  className="px-4 py-2 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
                >
                  Request enterprise demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ControlPlaneOverview;
