import React, { useState, useMemo, useCallback } from 'react';

interface ComplianceAnalyticsParams {
  readonly action: 'filter_framework' | 'inspect_framework' | 'toggle_evidence_view';
  readonly frameworkId?: string;
  readonly categoryFilter?: string;
}

const ComplianceAnalytics = {
  trackInteraction: (params: ComplianceAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'compliance_matrix_interaction', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'compliance_matrix_interaction', payload: params },
        })
      );
    }
  },
};

export type ComplianceStatus =
  | 'Adopted / Enacted'
  | 'Exposure Draft'
  | 'Regulatory Guidance'
  | 'Demonstration Project'
  | 'Voluntary Framework';

export interface ComplianceFrameworkItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly governingAuthority: string;
  readonly sector: 'Healthcare' | 'Insurance' | 'Financial Services' | 'Cross-Industry / General';
  readonly status: ComplianceStatus;
  readonly effectiveDate: string;
  readonly summary: string;
  readonly agentvVerificationSupport: string;
  readonly evidenceArtifact: string;
}

const AUTHORITATIVE_FRAMEWORKS: readonly ComplianceFrameworkItem[] = [
  {
    id: 'f1',
    code: 'CMS-0057-F',
    title: 'CMS Interoperability & Prior-Authorization Rule',
    governingAuthority: 'Centers for Medicare & Medicaid Services (CMS)',
    sector: 'Healthcare',
    status: 'Adopted / Enacted',
    effectiveDate: 'January 1, 2027 (FHIR APIs)',
    summary: 'Mandates standardized FHIR prior-authorization APIs and requires payers to provide specific, auditable reasons for adverse determinations within tight timeframes.',
    agentvVerificationSupport: 'Pre-deployment verification of FHIR prior-authorization API payloads, confirming longitudinal EHR record parity and mandatory clinician review tokens before release.',
    evidenceArtifact: 'Cryptographically signed Ed25519 execution record containing EHR state hash and review clearance assertion.',
  },
  {
    id: 'f2',
    code: 'CMS WISeR',
    title: 'CMS Transforming Episode Accountability Model & WISeR',
    governingAuthority: 'CMS Innovation Center (CMMI)',
    sector: 'Healthcare',
    status: 'Demonstration Project',
    effectiveDate: 'Active Demonstration Project',
    summary: 'Demonstration project testing prior-authorization AI accuracy and requiring clinical audit logs for automated utilization management decisions.',
    agentvVerificationSupport: 'Provides automated scenario packs stress-testing clinical decision logic against edge-case patient history records and regional utilization criteria.',
    evidenceArtifact: 'Replayable failure simulation report and decision accuracy audit ledger.',
  },
  {
    id: 'f3',
    code: 'NAIC Model Bulletin (Dec. 2023)',
    title: 'NAIC Model Bulletin on the Use of Artificial Intelligence Systems by Insurers',
    governingAuthority: 'National Association of Insurance Commissioners (NAIC)',
    sector: 'Insurance',
    status: 'Regulatory Guidance',
    effectiveDate: 'Adopted Dec. 2023 (State-by-State Adoption)',
    summary: 'Supervisory framework guiding insurers on AI governance programs, pre-deployment testing documentation, third-party oversight, and adverse-action controls.',
    agentvVerificationSupport: 'Generates pre-deployment stress-testing packs and adverse-action validation logs aligned with NAIC Model Bulletin governance expectations.',
    evidenceArtifact: 'Insurer model risk evaluation package with cryptographically signed scenario test logs.',
  },
  {
    id: 'f4',
    code: 'FINRA 3110 / 4511',
    title: 'FINRA Supervisory & Books/Records Rules for GenAI',
    governingAuthority: 'Financial Industry Regulatory Authority (FINRA)',
    sector: 'Financial Services',
    status: 'Regulatory Guidance',
    effectiveDate: 'Active Supervisory Guidance',
    summary: 'Reminds broker-dealers that existing supervisory controls (Rule 3110) and books/records obligations (Rule 4511) apply fully to generative AI and autonomous tool deployment.',
    agentvVerificationSupport: 'Establishes supervisory audit trails and recordkeeping controls for broker-dealer agentic workflows, logging every tool invocation and human oversight check.',
    evidenceArtifact: 'Supervisory audit trail with tamper-evident cryptographic timestamping and human review metadata.',
  },
  {
    id: 'f5',
    code: 'ECOA / Reg B',
    title: 'Equal Credit Opportunity Act Adverse-Action Validation',
    governingAuthority: 'Consumer Financial Protection Bureau (CFPB)',
    sector: 'Financial Services',
    status: 'Adopted / Enacted',
    effectiveDate: 'Active Enforcement',
    summary: 'Requires specific, accurate principal reasons for credit denial when automated underwriting models reject consumer applications.',
    agentvVerificationSupport: 'Validates credit-decisioning agent payloads to ensure adverse-action notices reflect true system-of-record criteria without hallucinated rationales.',
    evidenceArtifact: 'Underwriting decision verification receipt and factor attribution audit trail.',
  },
  {
    id: 'f6',
    code: 'NERC CIP-010-4',
    title: 'Configuration Change Management & Vulnerability Assessments',
    governingAuthority: 'North American Electric Reliability Corporation (NERC)',
    sector: 'Cross-Industry / General',
    status: 'Adopted / Enacted',
    effectiveDate: 'Active Mandatory Standard',
    summary: 'Mandates disciplined configuration-change management and vulnerability assessments for Bulk Electric System (BES) Cyber Systems.',
    agentvVerificationSupport: 'Pre-release verification of automated dispatch and switching workflows, testing configuration changes against simulated telemetry jitter and grid failure conditions.',
    evidenceArtifact: 'Configuration change simulation log and signed pre-deployment verification bundle.',
  },
  {
    id: 'f7',
    code: 'EU AI Act Annex III',
    title: 'EU AI Act High-Risk Conformity & Risk Management',
    governingAuthority: 'European Commission / AI Office',
    sector: 'Cross-Industry / General',
    status: 'Adopted / Enacted',
    effectiveDate: 'Phased Enforcement (High-Risk Obligations 2026–2027)',
    summary: 'Establishes stringent conformity assessment, risk management systems (Article 9), data governance, and automatic activity logging for high-risk AI systems.',
    agentvVerificationSupport: 'Aligned with EU AI Act risk-management requirements, AgentV provides continuous assurance stress-testing and cryptographic activity logging.',
    evidenceArtifact: 'Conformity assessment verification package and automated audit log export.',
  },
  {
    id: 'f8',
    code: 'NIST AI RMF 100-1',
    title: 'NIST Artificial Intelligence Risk Management Framework',
    governingAuthority: 'National Institute of Standards and Technology (NIST)',
    sector: 'Cross-Industry / General',
    status: 'Voluntary Framework',
    effectiveDate: 'Active Framework (Voluntary Guidance)',
    summary: 'Provides structured guidance (Govern, Map, Measure, Manage functions) for managing risks in AI systems and ensuring trustworthiness.',
    agentvVerificationSupport: 'Implements measurable test harnesses and continuous verification controls addressing the MEASURE and MANAGE functions of the framework.',
    evidenceArtifact: 'NIST AI RMF trustworthiness measurement report and test coverage manifest.',
  },
] as const;

const SECTOR_FILTERS = ['All Frameworks', 'Healthcare', 'Insurance', 'Financial Services', 'Cross-Industry / General'] as const;

export const ComplianceMatrix: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<string>('All Frameworks');
  const [activeFrameworkId, setActiveFrameworkId] = useState<string>('f1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredFrameworks = useMemo(() => {
    return AUTHORITATIVE_FRAMEWORKS.filter((item) => {
      const matchesSector = selectedSector === 'All Frameworks' || item.sector === selectedSector;
      const matchesSearch =
        item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.governingAuthority.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSector && matchesSearch;
    });
  }, [selectedSector, searchQuery]);

  const handleSectorSelect = useCallback((sector: string) => {
    setSelectedSector(sector);
    ComplianceAnalytics.trackInteraction({
      action: 'filter_framework',
      categoryFilter: sector,
    });
  }, []);

  const handleFrameworkInspect = useCallback((id: string, code: string) => {
    setActiveFrameworkId(id);
    ComplianceAnalytics.trackInteraction({
      action: 'inspect_framework',
      frameworkId: code,
    });
  }, []);

  const activeItem =
    AUTHORITATIVE_FRAMEWORKS.find((f) => f.id === activeFrameworkId) ?? AUTHORITATIVE_FRAMEWORKS[0];

  return (
    <section
      aria-label="Regulatory Compliance and Framework Reference Mapping"
      className="bg-surface-base text-secondary py-16 lg:py-24 border-b border-brand-dark/25 font-sans relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-accent/20 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-dark/50 bg-brand-dark/20 text-brand-accent font-mono text-xs font-semibold tracking-wider uppercase mb-4 shadow-[0_0_12px_rgba(93,255,168,0.1)]">
            <span className="w-2 h-2 rounded-full bg-brand-accent" />
            Regulatory Mapping &amp; Audit Evidence
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-snug mb-4">
            Designed for Statutory Examination &amp; Regulatory Review
          </h2>

          <p className="text-sm sm:text-base text-secondary/75 leading-relaxed font-sans">
            Explore how AgentV provides verifiable audit evidence and pre-deployment verification mapped to statutory mandates, supervisory guidance, and industry frameworks.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="space-y-4 mb-10">
          
          {/* Search Box */}
          <div className="max-w-xl mx-auto relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-secondary/40">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-clarity-mask="true"
              placeholder="Search frameworks (e.g. CMS-0057-F, FINRA, NAIC, NERC)..."
              className="w-full bg-surface-raised border border-brand-dark/60 focus:border-brand-accent text-white placeholder-secondary/40 text-xs font-mono rounded-xl pl-10 pr-4 py-3 shadow-xl focus:outline-none focus:ring-1 focus:ring-brand-accent transition-all"
            />
          </div>

          {/* Sector Filter Pills */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 px-2">
            {SECTOR_FILTERS.map((sector) => {
              const isSelected = selectedSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  onClick={() => handleSectorSelect(sector)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all touch-manipulation focus:outline-none ${
                    isSelected
                      ? 'bg-brand-dark text-brand-accent border border-brand-accent/60 shadow-[0_0_10px_rgba(93,255,168,0.2)] font-bold'
                      : 'bg-surface-raised text-secondary/70 hover:text-white hover:bg-white/5 border border-brand-dark/30'
                  }`}
                >
                  {sector}
                </button>
              );
            })}
          </div>

        </div>

        {/* Framework Cards Grid & Detail Inspector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Framework List */}
          <div className="lg:col-span-6 space-y-3">
            {filteredFrameworks.map((item) => {
              const isActive = item.id === activeFrameworkId;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleFrameworkInspect(item.id, item.code)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-start justify-between group touch-manipulation focus:outline-none ${
                    isActive
                      ? 'bg-surface-overlay border-brand-accent/60 shadow-[0_0_20px_rgba(93,255,168,0.15)] ring-1 ring-brand-accent'
                      : 'bg-surface-raised border-brand-dark/40 hover:border-brand-accent/40 hover:bg-surface-overlay'
                  }`}
                >
                  <div className="space-y-2 min-w-0 pr-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-brand-accent bg-brand-dark/30 px-2.5 py-1 rounded border border-brand-dark/50">
                        {item.code}
                      </span>
                      <span className="font-mono text-xs text-secondary/60 bg-white/5 px-2.5 py-0.5 rounded border border-brand-dark/30">
                        {item.sector}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold px-2.5 py-0.5 rounded border ${
                          item.status.includes('Adopted')
                            ? 'bg-emerald-950/30 text-emerald-300 border-emerald-500/40'
                            : item.status.includes('Exposure')
                            ? 'bg-amber-950/30 text-amber-300 border-amber-500/40'
                            : 'bg-blue-950/30 text-blue-300 border-blue-500/40'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h3 className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-brand-accent transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-secondary/70 leading-relaxed line-clamp-2 font-sans">
                      {item.summary}
                    </p>
                  </div>

                  <span className={`font-mono text-xs text-brand-accent shrink-0 transition-transform ${isActive ? 'translate-x-1 font-bold' : 'group-hover:translate-x-0.5'}`}>
                    &rarr;
                  </span>
                </button>
              );
            })}

            {filteredFrameworks.length === 0 && (
              <div className="p-8 text-center bg-surface-raised border border-brand-dark/30 rounded-xl">
                <p className="text-xs font-mono text-secondary/60">
                  No matching regulatory frameworks found for &ldquo;{searchQuery}&rdquo;.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Active Framework Deep Dive Inspector */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="bg-surface-raised border border-brand-dark/50 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-brand-dark/30">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-xs font-bold text-brand-accent bg-brand-dark/30 px-3 py-1 rounded border border-brand-dark/50">
                    {activeItem.code}
                  </span>
                  <span className="font-mono text-xs text-secondary/60 uppercase tracking-wider">
                    {activeItem.sector}
                  </span>
                </div>

                <span
                  className={`font-mono text-xs font-bold uppercase px-3 py-1 rounded border ${
                    activeItem.status.includes('Adopted')
                      ? 'bg-emerald-950/30 text-emerald-300 border-emerald-500/40'
                      : activeItem.status.includes('Exposure')
                      ? 'bg-amber-950/30 text-amber-300 border-amber-500/40'
                      : 'bg-blue-950/30 text-blue-300 border-blue-500/40'
                  }`}
                >
                  {activeItem.status}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">
                {activeItem.title}
              </h3>

              <div className="font-mono text-xs text-secondary/70 mb-5">
                Governing Authority: <span className="text-white font-semibold">{activeItem.governingAuthority}</span> &middot; Effective: <span className="text-brand-accent">{activeItem.effectiveDate}</span>
              </div>

              <div className="space-y-4 font-sans text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-surface-base border border-brand-dark/40 space-y-1.5">
                  <div className="font-mono text-xs text-brand-accent uppercase font-bold tracking-wider">
                    Regulatory Mandate Summary:
                  </div>
                  <p className="text-secondary/90 leading-relaxed">
                    {activeItem.summary}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-surface-base border border-brand-dark/40 space-y-1.5">
                  <div className="font-mono text-xs text-brand-accent uppercase font-bold tracking-wider">
                    AgentV Verification Support:
                  </div>
                  <p className="text-secondary/90 leading-relaxed">
                    {activeItem.agentvVerificationSupport}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-brand-dark/15 border border-brand-dark/50 space-y-1.5">
                  <div className="font-mono text-xs text-brand-accent uppercase font-bold tracking-wider">
                    Examinable Audit Artifact:
                  </div>
                  <p className="text-white font-semibold leading-relaxed">
                    {activeItem.evidenceArtifact}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-12 p-4 sm:p-5 rounded-xl bg-surface-base border border-brand-dark/30 text-center font-mono text-xs text-secondary/70 leading-relaxed">
          <span className="text-brand-accent font-bold">Compliance Boundary Notice:</span> AgentV provides independent technical verification infrastructure. Mappings to regulatory rules, standards, and industry frameworks (e.g. NAIC Model Bulletin, Dec. 2023) are designed to support enterprise audit and risk governance. Technical verification does not constitute legal counsel or formal regulatory certification.
        </div>

      </div>
    </section>
  );
};

export default ComplianceMatrix;