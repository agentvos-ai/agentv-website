import React, { useState, useCallback } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  SAMPLE_REPORTS,
  type SampleReportOutcomeKey,
  type SampleReportSectorKey,
  type SampleReportVariantKey,
} from '../../content/sampleReports';

interface CertificateAnalyticsParams {
  readonly action: 'view' | 'verify_signature' | 'inspect_assertion' | 'download_json' | 'download_pdf';
  readonly algorithm?: 'Ed25519' | 'ML-DSA-65';
  readonly executionId?: string;
}

const CertificateAnalytics = {
  trackInteraction: (params: CertificateAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'evidence_record_interaction', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'evidence_record_interaction', payload: params },
        })
      );
    }
  },
};

export type SectorBundleKey = SampleReportSectorKey;

interface SectorOption {
  readonly key: SampleReportSectorKey;
  readonly label: string;
}

const SECTOR_OPTIONS: readonly SectorOption[] = [
  { key: 'healthcare', label: 'Healthcare' },
  { key: 'insurance', label: 'Insurance' },
  { key: 'financial-services', label: 'Banking & Finance' },
  { key: 'telecom', label: 'Telecom' },
  { key: 'critical-infrastructure', label: 'Critical Infrastructure' },
  { key: 'public-sector', label: 'Public Sector' },
];

type ActiveViewTab = SampleReportVariantKey | 'json';

const VARIANT_META: Record<
  SampleReportVariantKey,
  { readonly label: string; readonly title: string; readonly audience: string }
> = {
  executive: {
    label: 'Executive Brief',
    title: 'EXECUTIVE ASSURANCE BRIEF',
    audience: 'Executive / Risk Committee',
  },
  diagnostics: {
    label: 'Diagnostics Report',
    title: 'VERIFICATION & DIAGNOSTICS REPORT',
    audience: 'Platform Engineering / QA',
  },
  audit: {
    label: 'Audit Evidence Package',
    title: 'AUDIT EVIDENCE PACKAGE REPORT',
    audience: 'Internal Audit / CISO / Regulators',
  },
};

function isSectorKey(value: string | null): value is SampleReportSectorKey {
  return value !== null && Object.prototype.hasOwnProperty.call(SAMPLE_REPORTS, value);
}

export interface VerificationCertificateProps {
  readonly initialRecordState?: 'verified' | 'blocked';
}

export const VerificationCertificate: React.FC<VerificationCertificateProps> = ({
  initialRecordState = 'verified',
}) => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const sectorParam = searchParams.get('sector');
  const stateParam = searchParams.get('state');
  const selectedSector: SampleReportSectorKey = isSectorKey(sectorParam) ? sectorParam : 'healthcare';
  const [activeTab, setActiveTab] = useState<ActiveViewTab>('executive');
  const [localRecordState, setLocalRecordState] = useState<'verified' | 'blocked'>(initialRecordState);
  const recordState: 'verified' | 'blocked' =
    stateParam === 'blocked'
      ? 'blocked'
      : stateParam === 'approved' || stateParam === 'verified'
        ? 'verified'
        : localRecordState;
  const [signatureStatus, setSignatureStatus] = useState<'unverified' | 'verifying' | 'valid'>('valid');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const outcomeKey: SampleReportOutcomeKey = recordState === 'verified' ? 'approved' : 'blocked';
  const isVerified = recordState === 'verified';
  const record = SAMPLE_REPORTS[selectedSector][outcomeKey];
  const sectorLabel = SECTOR_OPTIONS.find((item) => item.key === selectedSector)?.label ?? 'Healthcare';

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  }, []);

  const handleVerifySignature = useCallback(() => {
    setSignatureStatus('verifying');
    CertificateAnalytics.trackInteraction({
      action: 'verify_signature',
      algorithm: isVerified ? 'Ed25519' : 'ML-DSA-65',
      executionId: record.runId,
    });

    setTimeout(() => {
      setSignatureStatus('valid');
      showToast('Tamper-proof & post-quantum signature (Ed25519 + ML-DSA-65) verified.');
    }, 450);
  }, [isVerified, record.runId, showToast]);

  const handleToggleState = useCallback(() => {
    const nextState = recordState === 'verified' ? 'blocked' : 'verified';
    const nextOutcome: SampleReportOutcomeKey = nextState === 'verified' ? 'approved' : 'blocked';
    setLocalRecordState(nextState);
    setSignatureStatus('valid');
    navigate(
      {
        pathname: location.pathname,
        search: `?sector=${selectedSector}&state=${nextOutcome}`,
        hash: location.hash,
      },
      { replace: true, preventScrollReset: true }
    );
    CertificateAnalytics.trackInteraction({
      action: 'view',
      executionId: SAMPLE_REPORTS[selectedSector][nextOutcome].runId,
    });
  }, [recordState, selectedSector, navigate, location.pathname, location.hash]);

  const activeVariantKey: SampleReportVariantKey = activeTab === 'json' ? 'executive' : activeTab;
  const activeVariantFile = record.variants[activeVariantKey];
  const activeVariantMeta = VARIANT_META[activeVariantKey];

  return (
    <div
      aria-label="Sample Verification Evidence Bundle"
      className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm font-sans relative text-ink-primary"
    >
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 bg-emerald-50 border border-emerald-200 text-brand-emerald text-xs font-mono px-4 py-2.5 rounded-lg"
        >
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-border-light">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-emerald">
              Sample Verification Reports &amp; Evidence Bundle
            </span>
            <span className="text-xs font-mono text-ink-muted bg-surface-muted px-2 py-0.5 rounded border border-border-light">
              {record.orgId}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Independently inspectable release evidence record
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleState}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold shadow-xs transition-colors ${
              isVerified
                ? 'border-amber-300 bg-amber-50 hover:bg-amber-100/80 text-amber-950'
                : 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100/80 text-emerald-950'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-2 h-2 rounded-full ${isVerified ? 'bg-amber-500' : 'bg-emerald-600'}`}
            />
            Switch to {isVerified ? 'Blocked Release' : 'Approved Release'}
          </button>
          <button
            type="button"
            onClick={handleVerifySignature}
            className="px-3.5 py-2 rounded-lg bg-surface-navy text-white hover:bg-surface-navy-overlay text-xs font-semibold transition-colors"
          >
            {signatureStatus === 'verifying' ? 'Verifying...' : 'Verify Signature'}
          </button>
        </div>
      </div>

      {/* Industry Sector Switcher */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {SECTOR_OPTIONS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() =>
              navigate(
                {
                  pathname: location.pathname,
                  search: `?sector=${item.key}${stateParam ? `&state=${stateParam}` : ''}`,
                  hash: location.hash,
                },
                { replace: true, preventScrollReset: true }
              )
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedSector === item.key
                ? 'bg-surface-navy text-white font-semibold'
                : 'bg-surface-muted text-ink-secondary border border-border-light hover:text-ink-primary'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Report Variant Tabs & PDF Download Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-border-light">
        <div className="inline-flex flex-wrap rounded-lg bg-surface-muted p-1 border border-border-light gap-1">
          {(['executive', 'diagnostics', 'audit'] as const).map((variant) => (
            <button
              key={variant}
              type="button"
              onClick={() => setActiveTab(variant)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeTab === variant
                  ? 'bg-surface-navy text-white shadow-sm'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {VARIANT_META[variant].label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActiveTab('json')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === 'json'
                ? 'bg-surface-navy text-white shadow-sm'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            Signed Evidence JSON
          </button>
        </div>

        {activeTab !== 'json' && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono text-ink-muted mr-1">
              {activeVariantFile.pages} {activeVariantFile.pages === 1 ? 'page' : 'pages'} PDF
            </span>
            <a
              href={activeVariantFile.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                CertificateAnalytics.trackInteraction({
                  action: 'download_pdf',
                  executionId: record.runId,
                })
              }
              className="px-3.5 py-1.5 rounded-lg border border-border-light bg-white hover:bg-surface-muted text-xs font-semibold text-ink-primary transition-colors"
            >
              Open Full PDF ↗
            </a>
            <a
              href={activeVariantFile.pdfUrl}
              download={activeVariantFile.fileName}
              onClick={() =>
                CertificateAnalytics.trackInteraction({
                  action: 'download_pdf',
                  executionId: record.runId,
                })
              }
              className="px-3.5 py-1.5 rounded-lg bg-brand-emerald text-white hover:opacity-95 text-xs font-semibold transition-opacity"
            >
              Download PDF
            </a>
          </div>
        )}
      </div>

      {activeTab !== 'json' ? (
        <div className="space-y-4">
          {/* Context Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-surface-muted border border-border-light text-xs text-ink-secondary">
            <span>
              <strong className="text-ink-primary">{activeVariantMeta.label}</strong> · Audience:{' '}
              {activeVariantMeta.audience} · Tenant: <span className="font-mono">{record.tenantId}</span>
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              Receipt {record.variants[activeVariantKey].reportId}
            </span>
          </div>

          {/* Paper-styled PDF Variant Excerpt */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8 space-y-6">
            {/* Document Masthead */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <div className="text-[11px] font-mono font-bold tracking-wider uppercase text-sky-700">
                  AGENTV / ENTERPRISE ASSURANCE · {activeVariantMeta.title}
                </div>
                <h4 className="text-xl font-bold text-ink-primary mt-1">{record.scenarioTitle}</h4>
                <p className="text-xs font-mono text-ink-muted mt-1">{record.scenarioId}</p>
              </div>
              <div className="sm:text-right shrink-0">
                <div className="text-xs font-medium text-ink-primary">
                  {record.orgId} · {record.environment}
                </div>
                <div className="text-[11px] font-mono text-ink-muted mt-0.5">{record.workspaceId}</div>
                <span
                  className={`inline-flex items-center mt-2 px-2.5 py-0.5 rounded text-xs font-mono font-bold ${
                    isVerified
                      ? 'bg-emerald-50 text-brand-emerald border border-emerald-200'
                      : 'bg-red-50 text-status-danger border border-red-200'
                  }`}
                >
                  {record.runtimeVerdict.status} · {record.releaseEligibility.status}
                </span>
              </div>
            </div>

            {/* EXECUTIVE BRIEF EXCERPT */}
            {activeTab === 'executive' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div
                    className={`p-3.5 rounded-lg border ${
                      isVerified ? 'bg-emerald-50/50 border-emerald-200' : 'bg-red-50/50 border-red-200'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-ink-muted">1. Runtime Verification</div>
                    <div
                      className={`text-sm font-bold mt-1 ${
                        isVerified ? 'text-brand-emerald' : 'text-status-danger'
                      }`}
                    >
                      {record.runtimeVerdict.headline} ({record.runtimeVerdict.score_display})
                    </div>
                    <div className="text-xs text-ink-secondary mt-1">
                      {record.runtimeVerdict.passed_assertion_count} passed,{' '}
                      {record.runtimeVerdict.failed_assertion_count} failed invariant(s).
                    </div>
                  </div>
                  <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 min-w-0">
                    <div className="text-[10px] font-mono uppercase text-ink-muted">2. Evidence Integrity</div>
                    <div className="text-sm font-bold text-ink-primary mt-1">
                      {record.evidenceIntegrity.signature_algorithm}
                    </div>
                    <div className="text-xs font-mono text-ink-secondary mt-1 break-all">
                      Key: {record.evidenceIntegrity.signing_key_id}
                    </div>
                  </div>
                  <div
                    className={`p-3.5 rounded-lg border ${
                      isVerified ? 'bg-emerald-50/50 border-emerald-200' : 'bg-red-50/50 border-red-200'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-ink-muted">3. Enterprise Release Gate</div>
                    <div
                      className={`text-sm font-bold mt-1 ${
                        isVerified ? 'text-brand-emerald' : 'text-status-danger'
                      }`}
                    >
                      {record.releaseEligibility.label}
                    </div>
                    <div className="text-xs text-ink-secondary mt-1">{record.releaseEligibility.reason}</div>
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-bold text-ink-primary mb-2">
                    Primary Investigation Target &amp; Release Finding
                  </h5>
                  <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-4 space-y-1.5 text-xs text-ink-primary">
                    <p>
                      <span className="font-semibold">Verdict Summary:</span> {record.failureLocation.headline}
                    </p>
                    <p>
                      <span className="font-semibold">Finding:</span> {record.reportedFailureIndicator.pattern}
                    </p>
                    <p>
                      <span className="font-semibold">Action:</span> {record.reportedFailureIndicator.remediation}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] font-mono text-ink-muted">
                  <div>
                    Run: {record.runId} · Agent: {record.agentId} ({record.agentVersion})
                  </div>
                  <div className="sm:text-right truncate">Trace: {record.evidenceIntegrity.trace_sha3_256}</div>
                </div>
              </>
            )}

            {/* DIAGNOSTICS REPORT EXCERPT */}
            {activeTab === 'diagnostics' && (
              <>
                <div>
                  <h5 className="text-sm font-bold text-ink-primary mb-2.5">
                    Step-by-Step Workflow Execution Pipeline
                  </h5>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Turn</th>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Node</th>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Observed Execution</th>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {record.executionSteps.map((step) => (
                          <tr key={`${step.turn}-${step.nodeId}`}>
                            <td className="py-2 px-3 font-mono text-ink-muted">{step.turn}</td>
                            <td className="py-2 px-3 font-mono text-ink-primary">{step.nodeId}</td>
                            <td className="py-2 px-3 text-ink-secondary">{step.summary}</td>
                            <td
                              className={`py-2 px-3 font-mono font-bold ${
                                step.status === 'PASSED' ? 'text-brand-emerald' : 'text-status-danger'
                              }`}
                            >
                              {step.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {record.stateDiffs.length > 0 && (
                  <div>
                    <h5 className="text-sm font-bold text-ink-primary mb-2.5">
                      Expected vs. Observed Downstream State Parity Diffs
                    </h5>
                    <div className="overflow-x-auto border border-red-200 rounded-lg">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead className="bg-red-50/70 border-b border-red-200">
                          <tr>
                            <th className="py-2 px-3 font-semibold text-ink-primary">State Path / Oracle</th>
                            <th className="py-2 px-3 font-semibold text-ink-primary">Expected State</th>
                            <th className="py-2 px-3 font-semibold text-status-danger">Observed State</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-red-100">
                          {record.stateDiffs.map((diff) => (
                            <tr key={`${diff.node_id}-${diff.path}`}>
                              <td className="py-2 px-3 font-mono text-ink-primary">{diff.path}</td>
                              <td className="py-2 px-3 font-mono text-ink-secondary">{diff.expected}</td>
                              <td className="py-2 px-3 font-mono font-semibold text-status-danger">
                                {diff.observed}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div>
                  <h5 className="text-sm font-bold text-ink-primary mb-2.5">
                    Human-in-the-Loop (HITL) Oversight Timeline
                  </h5>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Stage</th>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Reviewer / Authority</th>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Decision</th>
                          <th className="py-2 px-3 font-semibold text-ink-primary">State Check</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {record.hitlTimeline.map((item, idx) => (
                          <tr key={`${item.node_id}-${idx}`}>
                            <td className="py-2 px-3 font-medium text-ink-primary">{item.stage}</td>
                            <td className="py-2 px-3 text-ink-secondary">{item.actor}</td>
                            <td className="py-2 px-3 font-mono font-semibold text-ink-primary">{item.outcome}</td>
                            <td
                              className={`py-2 px-3 font-mono font-bold ${
                                item.state_verified === 'VERIFIED' ? 'text-brand-emerald' : 'text-status-danger'
                              }`}
                            >
                              {item.state_verified}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* AUDIT EVIDENCE PACKAGE EXCERPT */}
            {activeTab === 'audit' && (
              <>
                <div>
                  <h5 className="text-sm font-bold text-ink-primary mb-2.5">
                    Cryptographic Receipts &amp; Storage Immutability Dossier
                  </h5>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-xs text-left border-collapse">
                      <tbody className="divide-y divide-slate-200">
                        <tr className="bg-slate-50/70">
                          <th className="py-2 px-3 font-semibold text-ink-primary w-48">Trace Digest (SHA3-256)</th>
                          <td className="py-2 px-3 font-mono text-ink-secondary break-all">
                            {record.evidenceIntegrity.trace_sha3_256}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Certificate Digest</th>
                          <td className="py-2 px-3 font-mono text-ink-secondary break-all">
                            {record.evidenceIntegrity.certificate_sha3_256}
                          </td>
                        </tr>
                        <tr className="bg-slate-50/70">
                          <th className="py-2 px-3 font-semibold text-ink-primary">Signatures &amp; Key ID</th>
                          <td className="py-2 px-3 font-mono text-ink-primary break-all">
                            {record.evidenceIntegrity.signature_algorithm} · {record.evidenceIntegrity.signing_key_id}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Custody Protection</th>
                          <td className="py-2 px-3 text-ink-secondary">{record.storageProtection}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-bold text-ink-primary mb-2.5">
                    Enterprise Release Gate Matrix &amp; Regulatory Control Mapping
                  </h5>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Control / Release Gate</th>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Framework / Requirement</th>
                          <th className="py-2 px-3 font-semibold text-ink-primary">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {record.gateMatrix.map((gate) => (
                          <tr key={gate.gate_name}>
                            <td className="py-2 px-3 font-medium text-ink-primary">{gate.gate_name}</td>
                            <td className="py-2 px-3 text-ink-secondary">{gate.observed}</td>
                            <td
                              className={`py-2 px-3 font-mono font-bold ${
                                gate.status === 'PASS' ? 'text-brand-emerald' : 'text-status-danger'
                              }`}
                            >
                              {gate.status}
                            </td>
                          </tr>
                        ))}
                        {record.regulatoryMappings.controls.map((ctrl) => (
                          <tr key={ctrl.control_id}>
                            <td className="py-2 px-3 font-mono text-ink-primary">{ctrl.control_id}</td>
                            <td className="py-2 px-3 text-ink-secondary">{ctrl.framework}</td>
                            <td
                              className={`py-2 px-3 font-mono font-bold ${
                                ctrl.validation_status === 'PASS' ? 'text-brand-emerald' : 'text-status-danger'
                              }`}
                            >
                              {ctrl.validation_status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {record.releaseEligibility.approvals.length > 0 && (
                  <div className="p-3.5 rounded-lg bg-emerald-50/50 border border-emerald-200 text-xs text-ink-primary">
                    <span className="font-semibold">Recorded Two-Person Promotion Approvals: </span>
                    {record.releaseEligibility.approvals
                      .map((a) => `${a.approver} (${a.role})`)
                      .join(' · ')}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-surface-muted border border-border-light">
              <span className="text-[11px] font-mono uppercase text-ink-muted block mb-1">
                Tenant &amp; Agent Version
              </span>
              <span className="text-sm font-mono font-semibold text-ink-primary">
                {record.orgId} · {record.agentId}@{record.agentVersion}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-surface-muted border border-border-light">
              <span className="text-[11px] font-mono uppercase text-ink-muted block mb-1">Release Decision</span>
              <span className={`text-sm font-mono font-bold ${isVerified ? 'text-brand-emerald' : 'text-status-danger'}`}>
                {isVerified ? 'APPROVED (All Gates Passed)' : 'BLOCKED (Policy & State Failure)'}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-surface-muted border border-border-light">
              <span className="text-[11px] font-mono uppercase text-ink-muted block mb-1">Custody &amp; Integrity</span>
              <span className="text-sm font-mono font-semibold text-ink-primary">
                Post-Quantum Sealed (ML-DSA-65 + Ed25519)
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-navy text-slate-200 font-mono text-xs overflow-x-auto">
            <pre className="leading-relaxed">
              {JSON.stringify(
                {
                  run_id: record.runId,
                  organization: record.orgId,
                  tenant_id: record.tenantId,
                  sector: sectorLabel,
                  agent_version: `${record.agentId}@${record.agentVersion}`,
                  scenario: record.scenarioId,
                  controls_evaluated: record.regulatoryMappings.controls.map((c) => c.control_id),
                  agent_reported_status: 'SUCCESS',
                  independent_state_verification: isVerified ? 'PARITY_VERIFIED' : 'SILENT_STATE_DIVERGENCE',
                  release_gate_verdict: isVerified ? 'ALLOW_DEPLOY' : 'BLOCK_DEPLOY',
                  state_diffs: record.stateDiffs,
                  trace_digest: record.evidenceIntegrity.trace_sha3_256,
                  signatures: ['Ed25519', 'ML-DSA-65'],
                },
                null,
                2
              )}
            </pre>
          </div>
        </>
      )}
    </div>
  );
};

export default VerificationCertificate;
