import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { RISK_MONITOR_ENTRIES } from '../content/risk_monitor';

export const RiskMonitorDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const entry = RISK_MONITOR_ENTRIES.find((item) => item.slug === slug);

  useEffect(() => {
    if (typeof window !== 'undefined' && entry) {
      window.scrollTo(0, 0);
      document.title = `AgentV | ${entry.title}`;
    }
  }, [entry]);

  if (!entry) {
    return <Navigate to="/insights" replace />;
  }

  const relatedEntries = RISK_MONITOR_ENTRIES.filter((item) => item.slug !== entry.slug).slice(0, 3);

  return (
    <div className="bg-white text-ink-primary font-sans">
      {/* 1. Deep Navy Hero */}
      <section className="bg-surface-navy text-white py-14 lg:py-20 border-b border-border-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-emerald-bright hover:text-white mb-6 transition-colors"
          >
            <span>←</span>
            <span>Back to Intelligence Hub</span>
          </a>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="font-mono text-xs font-semibold uppercase px-2.5 py-1 rounded bg-surface-navy-raised text-brand-emerald-bright border border-border-navy-strong">
              {entry.taxonomyBadge}
            </span>
            {entry.regulatoryStatus && (
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-surface-navy-raised text-slate-200 border border-border-navy">
                {entry.regulatoryStatus}
              </span>
            )}
            <span className="font-mono text-xs text-slate-300">
              {entry.sector} · {entry.publicationDate}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-3">
            {entry.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
            {entry.subtitle}
          </p>

          <div className="p-4 rounded-xl bg-surface-navy-raised border border-border-navy text-xs font-mono text-slate-300 space-y-1">
            <div><span className="text-slate-400">Primary Source:</span> {entry.primarySource}</div>
            <div><span className="text-slate-400">Document Identifier:</span> {entry.documentIdentifier}</div>
          </div>
        </div>
      </section>

      {/* 2. White: 4-Part Technical & Governance Analysis */}
      <section className="bg-white py-14 lg:py-20 border-b border-border-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-surface-muted border border-border-light rounded-xl p-6">
            <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-ink-muted mb-2">
              Executive Summary
            </h2>
            <p className="text-base text-ink-primary leading-relaxed">
              {entry.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-muted border border-border-light rounded-xl p-6">
              <span className="font-mono text-xs font-semibold text-brand-blue uppercase block mb-2">
                01 · What Occurred / Examination Scope
              </span>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {entry.whatOccurred}
              </p>
            </div>

            <div className="bg-surface-muted border border-border-light rounded-xl p-6">
              <span className="font-mono text-xs font-semibold text-status-danger uppercase block mb-2">
                02 · Business &amp; Regulatory Consequence
              </span>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {entry.businessConsequence}
              </p>
            </div>

            <div className="bg-surface-muted border border-border-light rounded-xl p-6">
              <span className="font-mono text-xs font-semibold text-amber-700 uppercase block mb-2">
                03 · Architectural Root Cause
              </span>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {entry.rootCause}
              </p>
            </div>

            <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-6">
              <span className="font-mono text-xs font-semibold text-brand-emerald uppercase block mb-2">
                04 · AgentV Verification &amp; Release Gate
              </span>
              <p className="text-sm text-ink-primary leading-relaxed">
                {entry.agentvMitigation}
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href="/book-demo"
              className="px-6 py-3 rounded-lg bg-surface-navy text-white text-sm font-semibold hover:bg-surface-navy-overlay transition-colors"
            >
              Request workflow verification demo →
            </a>
            <a
              href="/resources#assessments"
              className="px-6 py-3 rounded-lg border border-border-light-strong bg-white text-ink-primary text-sm font-semibold hover:bg-surface-muted transition-colors"
            >
              Run readiness self-assessment
            </a>
          </div>
        </div>
      </section>

      {/* 3. Off-White: Related Analyses */}
      <section className="bg-surface-muted py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-ink-primary mb-6">
            Related Risk Monitor Analyses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedEntries.map((other) => (
              <a
                key={other.id}
                href={`/insights/${other.slug}`}
                className="bg-white border border-border-light hover:border-border-light-strong rounded-xl p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-brand-emerald block mb-2">
                    {other.sector}
                  </span>
                  <h3 className="text-sm font-bold text-ink-primary leading-snug mb-2">
                    {other.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-brand-emerald">Read analysis →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default RiskMonitorDetail;
