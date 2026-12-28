import React, { useState, useCallback, useEffect, useRef } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { submitDemoRequest } from '../lib/submissions';
import { Analytics } from '../analytics/events';

const PERSONA_OPTIONS = [
  { id: 'executive_c_suite', label: 'CIO / CTO / CAIO' },
  { id: 'ciso', label: 'CISO / Security Architecture' },
  { id: 'risk_compliance', label: 'Risk / Compliance / Legal' },
  { id: 'vp_platform_eng', label: 'Head of AI / Platform Engineering' },
  { id: 'devsecops_qa', label: 'DevSecOps / QA / Release Engineering' },
  { id: 'internal_audit', label: 'Internal Audit / Model Risk' },
  { id: 'other', label: 'Other' },
] as const;

const INDUSTRY_OPTIONS = [
  'Healthcare: Providers & Payers (Prior Auth, Claims, PHI)',
  'Insurance (Claims, Underwriting, Delegated Authority)',
  'Banking & Financial Services (KYC/AML, Payments, Lending)',
  'Telecom (Provisioning, Billing, Network Ops)',
  'Critical Infrastructure & Utilities (NERC CIP-010-4)',
  'Public Sector (Benefits, Permitting, Casework, FOIA/Privacy)',
  'Enterprise SaaS / Other Regulated Sector',
] as const;

export const BookDemo: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | Request Enterprise Demo & Workflow Review';
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const cal = await getCalApi({ namespace: '30min' });
        cal('ui', {
          theme: 'light',
          hideEventTypeDetails: false,
          layout: 'month_view',
        });
      } catch {
        // Cal embed initialization is best-effort
      }
    })();
  }, []);

  const workflowBriefRef = useRef<HTMLDivElement | null>(null);
  const [fullName, setFullName] = useState<string>('');
  const [workEmail, setWorkEmail] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [employeeCount, setEmployeeCount] = useState<string>('500-2,500');
  const [selectedPersona, setSelectedPersona] = useState<string>('vp_platform_eng');
  const [selectedIndustry, setSelectedIndustry] = useState<string>(INDUSTRY_OPTIONS[0]);
  const [projectScope, setProjectScope] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setErrorMessage(null);

      if (!fullName.trim() || !workEmail || !workEmail.includes('@') || !companyName.trim()) {
        setErrorMessage('Please provide your full name, a valid work email, and company name.');
        return;
      }

      setIsSubmitting(true);
      const focusSummary = [
        `Role: ${selectedPersona}`,
        `Industry: ${selectedIndustry}`,
        `Size: ${employeeCount}`,
        projectScope.trim() ? `Scope: ${projectScope.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' | ');

      const result = await submitDemoRequest({
        name: fullName,
        email: workEmail,
        company: companyName,
        focus: focusSummary,
        _hp: honeypot,
      });

      setIsSubmitting(false);

      if (result.success) {
        Analytics.trackDemoRequest({
          ctaLocation: 'dedicated_page',
          personaTier: 'general_enterprise',
          workflowScope: selectedIndustry,
        });
        setIsSubmitted(true);
        showToast('Enterprise workflow review request submitted.');
      } else {
        setErrorMessage(result.error || 'Unable to submit request. Please try again or schedule via Cal.com.');
      }
    },
    [fullName, workEmail, companyName, employeeCount, selectedPersona, selectedIndustry, projectScope, honeypot, showToast]
  );

  return (
    <div className="bg-surface-muted text-ink-primary font-sans min-h-screen relative">
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 bg-surface-navy text-white text-xs font-mono px-4 py-3 rounded-xl shadow-xl"
        >
          {toastMessage}
        </div>
      )}

      {/* 1. Deep Navy Hero */}
      <section className="bg-surface-navy text-white py-12 lg:py-14 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            Enterprise Architecture Review
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-4 max-w-3xl mx-auto">
            Request an enterprise verification demo tailored to your workflow
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Book a 30-minute technical session directly via Cal.com or submit your workflow brief for an architecture review.
          </p>
        </div>
      </section>

      {/* 2. Scheduler & Workflow Intake */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Compact Top Banner to Scroll to Workflow Brief */}
          <div className="mb-8 bg-white border border-border-light rounded-xl px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-ink-secondary">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-brand-emerald border border-emerald-200">
                Async Option
              </span>
              <span>Prefer to send your architecture context first or need an NDA before scheduling?</span>
            </div>
            <button
              type="button"
              onClick={() => workflowBriefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="shrink-0 px-3.5 py-2 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors cursor-pointer"
            >
              Submit workflow brief ↓
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Workflow-Focused Agenda */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
                <span className="font-mono text-xs font-semibold text-brand-emerald uppercase tracking-wider block">
                  Workflow-Focused Demo
                </span>

                <h2 className="text-2xl font-bold text-ink-primary">
                  What we cover in your session
                </h2>

                <div className="space-y-4 text-sm text-ink-secondary">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-surface-navy text-white flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                      01
                    </span>
                    <div>
                      <strong className="text-ink-primary block">Workflow &amp; state-change mapping</strong>
                      Identify high-consequence tool calls and downstream systems where agent self-reports diverge from actual state.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-surface-navy text-white flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                      02
                    </span>
                    <div>
                      <strong className="text-ink-primary block">Risk-adaptive stress testing</strong>
                      Configure operational, adversarial, and regulatory stress tests against isolated enterprise sandboxes or staging environments.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-surface-navy text-white flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                      03
                    </span>
                    <div>
                      <strong className="text-ink-primary block">CI/CD release gate &amp; quantum-resistant evidence</strong>
                      Define version-bound release criteria and inspect cryptographically tamper-evident, optionally hybrid post-quantum signed evidence bundles.
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-border-light space-y-2 text-xs font-mono text-ink-muted">
                  <div>✓ Direct verification engineering consultation</div>
                  <div>✓ Mutual NDA available prior to workflow review</div>
                </div>
              </div>
            </div>

            {/* Right Column: Compact Cal.com Scheduler */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-border-light rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border-light">
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-emerald block">
                      Live Calendar
                    </span>
                    <h2 className="text-base font-bold text-ink-primary">
                      Book a 30-minute technical call (Cal.com)
                    </h2>
                  </div>
                  <a
                    href="https://cal.com/najeed/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-brand-emerald hover:underline"
                  >
                    Open in new tab ↗
                  </a>
                </div>

                <div className="h-[480px] rounded-xl overflow-hidden border border-border-light">
                  <div
                    style={{
                      width: '120%',
                      height: '500px',
                      transform: 'scale(0.84)',
                      transformOrigin: 'top left',
                    }}
                  >
                    <Cal
                      namespace="30min"
                      calLink="najeed/30min"
                      style={{ width: '100%', height: '100%' }}
                      config={{
                        layout: 'month_view',
                        theme: 'light',
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>Calendar blocked by a corporate firewall or extension?</span>
                  <button
                    type="button"
                    onClick={() => workflowBriefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="font-semibold text-ink-primary hover:text-brand-emerald transition-colors cursor-pointer"
                  >
                    Use the workflow brief below ↓
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Always-Visible Workflow Brief Card Below */}
          <div
            id="workflow-brief"
            ref={workflowBriefRef}
            className="scroll-mt-24 mt-10 bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm"
          >
            {isSubmitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-brand-emerald flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-ink-primary">
                  Request received
                </h3>
                <p className="text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-ink-primary">{fullName}</strong>. Our solutions engineering team has logged your request and will follow up at <strong className="text-ink-primary">{workEmail}</strong>.
                </p>
                <a
                  href="/"
                  className="inline-block px-6 py-3 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
                >
                  Return to homepage
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 relative">
                <input
                  type="text"
                  name="_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="sr-only"
                />
                <div className="pb-4 border-b border-border-light">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-emerald">
                    Enterprise Intake
                  </span>
                  <h3 className="text-xl font-bold text-ink-primary mt-1">
                    Submit your workflow verification brief
                  </h3>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-ink-secondary">
                      Full name <span className="text-brand-emerald">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      data-clarity-mask="true"
                      placeholder="Jane Vance"
                      className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-sm rounded-lg px-3.5 py-2.5 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-ink-secondary">
                      Work email <span className="text-brand-emerald">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      data-clarity-mask="true"
                      placeholder="j.vance@enterprise.com"
                      className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-sm rounded-lg px-3.5 py-2.5 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-ink-secondary">
                      Company <span className="text-brand-emerald">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      data-clarity-mask="true"
                      placeholder="Enterprise Corp"
                      className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-sm rounded-lg px-3.5 py-2.5 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-ink-secondary">
                      Organization size
                    </label>
                    <select
                      value={employeeCount}
                      onChange={(e) => setEmployeeCount(e.target.value)}
                      className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary text-sm rounded-lg px-3.5 py-2.5 focus:outline-none"
                    >
                      <option value="100-500">100 - 500 employees</option>
                      <option value="500-2,500">500 - 2,500 employees</option>
                      <option value="2,500-10,000">2,500 - 10,000 employees</option>
                      <option value="10,000+">10,000+ employees</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-ink-secondary">
                    Your role
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PERSONA_OPTIONS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPersona(p.id)}
                        className={`p-3 rounded-lg text-left text-xs font-medium border transition-colors ${selectedPersona === p.id
                          ? 'bg-surface-navy text-white border-surface-navy'
                          : 'bg-surface-muted text-ink-secondary border-border-light hover:text-ink-primary'
                          }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-ink-secondary">
                    Primary industry vertical
                  </label>
                  <select
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                    className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary text-sm rounded-lg px-3.5 py-2.5 focus:outline-none"
                  >
                    {INDUSTRY_OPTIONS.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-ink-secondary">
                    Target agent workflow &amp; release criteria (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={projectScope}
                    onChange={(e) => setProjectScope(e.target.value)}
                    data-clarity-mask="true"
                    placeholder="Describe your agent framework, downstream systems of record, and release gating goals... Or anything else that provides context."
                    className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-sm rounded-lg px-3.5 py-2.5 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-lg bg-surface-navy hover:bg-surface-navy-overlay text-white font-semibold text-sm transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Request enterprise demo'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookDemo;
