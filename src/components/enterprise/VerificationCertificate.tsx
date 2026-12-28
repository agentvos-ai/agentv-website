import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Analytics } from '../../analytics/events';
import {
  SIGNED_SECTOR_BUNDLES,
  SAMPLE_ED25519_KEY_ID,
  SAMPLE_ED25519_PUBLIC_KEY_SPKI_B64,
  isSectorKey,
  buildManifestForBundle,
  verifyEd25519Manifest,
  type SectorBundleKey,
  type SignedSectorBundle,
  type CryptographicVerificationResult,
} from '../../lib/sampleEvidenceCrypto';
import {
  SAMPLE_REPORTS,
  type SampleReportVariantKey,
} from '../../content/sampleReports';

const REPORT_VARIANT_LABELS: ReadonlyArray<{
  readonly key: SampleReportVariantKey;
  readonly title: string;
  readonly subtitle: string;
}> = [
  {
    key: 'executive',
    title: 'Executive Assurance Summary',
    subtitle: 'Release decision, gate matrix & business impact',
  },
  {
    key: 'diagnostics',
    title: 'Engineering Diagnostics & Root Cause',
    subtitle: 'Execution trace, state diffs & failure analysis',
  },
  {
    key: 'audit',
    title: 'Cryptographic Audit Evidence Package',
    subtitle: 'Control mappings, HITL custody & signed hashes',
  },
];

export interface VerificationCertificateProps {
  readonly initialRecordState?: 'verified' | 'blocked';
}

export const VerificationCertificate: React.FC<VerificationCertificateProps> = ({
  initialRecordState = 'verified',
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sectorParam = searchParams.get('sector');
  const selectedSector: SectorBundleKey = isSectorKey(sectorParam) ? sectorParam : 'healthcare';

  const [recordState, setRecordState] = useState<'verified' | 'blocked'>(initialRecordState);
  const [isTampered, setIsTampered] = useState<boolean>(false);
  const [verificationState, setVerificationState] = useState<{
    status: 'verifying' | 'valid' | 'invalid';
    result: CryptographicVerificationResult | null;
  }>({ status: 'verifying', result: null });

  const bundle = SIGNED_SECTOR_BUNDLES[selectedSector];
  const isVerified = recordState === 'verified';
  const sampleOutcome = SAMPLE_REPORTS[selectedSector][isVerified ? 'approved' : 'blocked'];
  const activeBundleId = isVerified ? bundle.bundleId : bundle.blockedBundleId;
  const activeSignatureHex = isVerified ? bundle.verifiedSignatureHex : bundle.blockedSignatureHex;
  const manifest = useMemo(
    () => buildManifestForBundle(bundle, isVerified, isTampered),
    [bundle, isVerified, isTampered]
  );

  const runVerification = useCallback(async () => {
    setVerificationState((prev) => ({ ...prev, status: 'verifying' }));
    const res = await verifyEd25519Manifest(
      manifest,
      activeSignatureHex,
      SAMPLE_ED25519_PUBLIC_KEY_SPKI_B64
    );
    setVerificationState({
      status: res.valid ? 'valid' : 'invalid',
      result: res,
    });
    return res;
  }, [manifest, activeSignatureHex]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await verifyEd25519Manifest(
        manifest,
        activeSignatureHex,
        SAMPLE_ED25519_PUBLIC_KEY_SPKI_B64
      );
      if (!cancelled) {
        setVerificationState({
          status: res.valid ? 'valid' : 'invalid',
          result: res,
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [manifest, activeSignatureHex]);

  const handleVerifyClick = useCallback(async () => {
    await runVerification();
    Analytics.trackEvidenceInspection({
      action: 'verify_signature',
      algorithm: 'Ed25519',
      executionId: activeBundleId,
    });
  }, [runVerification, activeBundleId]);

  const handleToggleState = useCallback(() => {
    const nextState = recordState === 'verified' ? 'blocked' : 'verified';
    setRecordState(nextState);
    setIsTampered(false);
    Analytics.trackEvidenceInspection({
      action: 'view',
      executionId: nextState === 'verified' ? bundle.bundleId : bundle.blockedBundleId,
    });
  }, [recordState, bundle.bundleId, bundle.blockedBundleId]);

  const handleToggleTamper = useCallback(() => {
    setIsTampered((prev) => !prev);
    Analytics.trackEvidenceInspection({
      action: 'inspect_assertion',
      executionId: activeBundleId,
    });
  }, [activeBundleId]);

  return (
    <div
      aria-label="Sample Verification Evidence Bundle"
      className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm font-sans relative text-ink-primary"
    >
      {/* Live Cryptographic Verification Status Banner */}
      <div
        role="status"
        aria-live="polite"
        className={`mb-5 px-4 py-3 rounded-xl border text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
          verificationState.status === 'valid'
            ? 'bg-emerald-50 border-emerald-200 text-brand-emerald'
            : verificationState.status === 'invalid'
            ? 'bg-red-50 border-red-200 text-red-700'
            : 'bg-surface-muted border-border-light text-ink-secondary'
        }`}
      >
        <div>
          <strong className="uppercase">
            {verificationState.status === 'valid'
              ? '✓ Web Crypto Ed25519 Signature Valid'
              : verificationState.status === 'invalid'
              ? '✗ INVALID SIGNATURE — MANIFEST TAMPERED'
              : 'Verifying Ed25519 signature...'}
          </strong>
          {verificationState.result?.computedDigestSha256 && (
            <span className="block text-[11px] opacity-85 mt-0.5 break-all">
              SHA-256: {verificationState.result.computedDigestSha256}
            </span>
          )}
        </div>
        <span className="text-[11px] shrink-0">Key ID: {SAMPLE_ED25519_KEY_ID}</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-border-light">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-emerald">
              Sample Verification Report &amp; Evidence Bundle
            </span>
            <span className="text-xs font-mono text-ink-muted bg-surface-muted px-2 py-0.5 rounded border border-border-light">
              {activeBundleId}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-ink-primary">
            Independently verifiable release evidence record
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleState}
            className="px-3 py-2 rounded-lg border border-border-light bg-surface-muted hover:bg-white text-xs font-medium text-ink-primary transition-colors"
          >
            Switch to {isVerified ? 'Blocked Release' : 'Approved Release'}
          </button>
          <button
            type="button"
            onClick={handleToggleTamper}
            className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
              isTampered
                ? 'bg-red-600 text-white border-red-600 hover:bg-red-700'
                : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
            }`}
          >
            {isTampered ? 'Restore Authentic Manifest' : 'Simulate Tampering'}
          </button>
          <button
            type="button"
            onClick={handleVerifyClick}
            className="px-3.5 py-2 rounded-lg bg-surface-navy text-white hover:bg-surface-navy-overlay text-xs font-semibold transition-colors"
          >
            {verificationState.status === 'verifying' ? 'Verifying...' : 'Re-verify Ed25519'}
          </button>
        </div>
      </div>

      {/* Sector Bundle Switcher */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {(Object.values(SIGNED_SECTOR_BUNDLES) as readonly SignedSectorBundle[]).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setIsTampered(false);
              setSearchParams({ sector: item.key }, { replace: true });
            }}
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-surface-muted border border-border-light">
          <span className="text-[11px] font-mono uppercase text-ink-muted block mb-1">Agent Version</span>
          <span className="text-sm font-mono font-semibold text-ink-primary">{bundle.agentVersion}</span>
        </div>
        <div className="p-4 rounded-xl bg-surface-muted border border-border-light">
          <span className="text-[11px] font-mono uppercase text-ink-muted block mb-1">Release Decision</span>
          <span className={`text-sm font-mono font-bold ${isVerified ? 'text-brand-emerald' : 'text-status-danger'}`}>
            {isVerified ? 'ALLOW_DEPLOY (Gates Passed)' : 'BLOCK_DEPLOY (Policy/State Failure)'}
          </span>
        </div>
        <div className="p-4 rounded-xl bg-surface-muted border border-border-light">
          <span className="text-[11px] font-mono uppercase text-ink-muted block mb-1">Browser Verification Scope</span>
          <span className="text-xs font-mono font-semibold text-ink-primary">
            Ed25519 verifies the canonical JSON manifest · PDF exports are separate reports · ML-DSA-65 via AgentV CLI
          </span>
        </div>
      </div>

      {/* Downloadable Sample Assurance PDF Reports (3 variants x 2 outcomes x 6 sectors = 36 PDFs) */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Sample Assurance PDF Reports ({bundle.label} · {isVerified ? 'Approved' : 'Blocked'})
          </span>
          <span className="font-mono text-[11px] text-ink-muted">
            Scenario: {sampleOutcome.scenarioId}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {REPORT_VARIANT_LABELS.map(({ key, title, subtitle }) => {
            const meta = sampleOutcome.variants[key];
            return (
              <a
                key={key}
                href={meta.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  Analytics.trackEvidenceInspection({
                    action: 'download_pdf',
                    executionId: activeBundleId,
                  })
                }
                className="group p-4 rounded-xl border border-border-light bg-surface-muted hover:bg-white hover:border-brand-emerald transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[11px] font-semibold uppercase text-brand-emerald">
                      PDF · {meta.pages} pages
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {meta.reportId}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-ink-primary group-hover:text-brand-emerald transition-colors">
                    {title}
                  </div>
                  <div className="text-xs text-ink-secondary mt-1">
                    {subtitle}
                  </div>
                </div>
                <span className="text-xs font-semibold text-ink-primary group-hover:text-brand-emerald inline-flex items-center gap-1">
                  <span>Download PDF</span>
                  <span>↗</span>
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-surface-navy text-slate-200 font-mono text-xs overflow-x-auto space-y-3">
        <pre className="leading-relaxed">
          {JSON.stringify(
            {
              manifest,
              cryptographic_proof: {
                key_id: SAMPLE_ED25519_KEY_ID,
                public_key_spki_base64: SAMPLE_ED25519_PUBLIC_KEY_SPKI_B64,
                ed25519_signature_hex: activeSignatureHex,
              },
            },
            null,
            2
          )}
        </pre>
      </div>
    </div>
  );
};

export default VerificationCertificate;
