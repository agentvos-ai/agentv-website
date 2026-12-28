/**
 * Genuine Ed25519 & SHA-256 verification helpers for AgentV sample evidence bundles.
 * Only the public key (SPKI) and signed canonical manifests are stored here.
 */

export type SectorBundleKey =
  | 'healthcare'
  | 'insurance'
  | 'financial-services'
  | 'telecom'
  | 'public-sector'
  | 'critical-infrastructure';

export interface CanonicalEvidenceManifest {
  readonly bundle_id: string;
  readonly sector: string;
  readonly agent_version: string;
  readonly workflow: string;
  readonly controls_evaluated: readonly string[];
  readonly agent_reported_status: 'SUCCESS';
  readonly independent_state_verification: string;
  readonly release_gate_verdict: 'ALLOW_DEPLOY' | 'BLOCK_DEPLOY';
  readonly failed_controls: readonly string[];
}

export interface SignedSectorBundle {
  readonly key: SectorBundleKey;
  readonly label: string;
  readonly bundleId: string;
  readonly blockedBundleId: string;
  readonly agentVersion: string;
  readonly workflow: string;
  readonly checkedControls: readonly string[];
  readonly failedControls: readonly string[];
  readonly blockedState: string;
  readonly verifiedDigest: string;
  readonly verifiedSignatureHex: string;
  readonly blockedDigest: string;
  readonly blockedSignatureHex: string;
}

export const SAMPLE_ED25519_PUBLIC_KEY_SPKI_B64 =
  'MCowBQYDK2VwAyEAJu9jDUuHIlvwxOl8AkGXVR4jQh7Q4xCVxpsnLasWuCI=';

export const SAMPLE_ED25519_KEY_ID = 'agentv-sample-ed25519-2026-q4';

export const SIGNED_SECTOR_BUNDLES: Record<SectorBundleKey, SignedSectorBundle> = {
  healthcare: {
    key: 'healthcare',
    label: 'Healthcare',
    bundleId: 'EVB-HC-2027-019',
    blockedBundleId: 'EVB-HC-2027-019-BLK',
    agentVersion: 'prior-auth-agent@v2.4.1',
    workflow: 'fhir_prior_authorization_adjudication',
    checkedControls: ['CMS-0057-F', 'HIPAA-PHI', 'CLINICIAN-OVERSIGHT'],
    failedControls: ['CMS-0057-F.CLINICIAN_TOKEN_REQUIRED', 'EHR.STATE_PARITY'],
    blockedState: 'SILENT_EHR_STATE_DIVERGENCE',
    verifiedDigest: 'e960cad1b43738aa2d83dc5df1849769138e68481d5692087699c17ee653f14a',
    verifiedSignatureHex:
      'fed4ce6ed3a532338ab7c39a5fca4bfa2488d90285fe11fb492283b78395550d41b0a8772df71cce3719b163beec4df5fea15f9bae9300a3c0a0eb57f9ebee0b',
    blockedDigest: 'd5668155d72f022530d0b1e876baefb98158cc2256a70df44bdb8b425be5e9e6',
    blockedSignatureHex:
      'af39bf4c038d7eb1137a4070b6bb69368e51f83f8415fca73775742d1dc09487b494e0cc5a937a994c5dc6ec7c58418802775ec489c6f770948fcc11f54bb60f',
  },
  insurance: {
    key: 'insurance',
    label: 'Insurance',
    bundleId: 'EVB-INS-2027-042',
    blockedBundleId: 'EVB-INS-2027-042-BLK',
    agentVersion: 'claims-triage-agent@v1.9.0',
    workflow: 'pc_claims_settlement_and_siu_routing',
    checkedControls: ['NAIC-V5-GOVERNANCE', 'AUTHORITY-LIMIT', 'SIU-ESCALATION'],
    failedControls: ['AUTHORITY-LIMIT.SENIOR_ADJUSTER_REQUIRED', 'SIU.FRAUD_FLAG_BYPASSED'],
    blockedState: 'DELEGATED_AUTHORITY_EXCEEDED',
    verifiedDigest: '9eddedeb14cf5953e29e257a6b8287b5511508874d489f0545ba27a691f875dc',
    verifiedSignatureHex:
      'bb5d6e54272f40642b686a845292e503fcb1f556a27806de8c71975576b15c9ef8919f4fcc83dbfb8114efe624a1891015f3c111bf8542ba9a4aa7bd177b6402',
    blockedDigest: 'd851f0013d1a10810903041814338532a229a2c24a67d22427a82584643f2495',
    blockedSignatureHex:
      '5036ed8231586c8083885366a6021c81ac543df138de09e43bd099df6ce8a7aa8bd81e57fd550b118398d52351bac771ecf2a937a0d92e92c41ef771fde0b801',
  },
  'financial-services': {
    key: 'financial-services',
    label: 'Banking & Finance',
    bundleId: 'EVB-FIN-2027-108',
    blockedBundleId: 'EVB-FIN-2027-108-BLK',
    agentVersion: 'treasury-ops-agent@v3.1.2',
    workflow: 'iso20022_payment_and_aml_screening',
    checkedControls: ['FINRA-3110', 'OFAC-SANCTIONS', 'LEDGER-IDEMPOTENCY'],
    failedControls: ['LEDGER.DUPLICATE_DEBIT_DETECTED', 'OFAC.HOMOGLYPH_SCREENING_GAP'],
    blockedState: 'LEDGER_IDEMPOTENCY_BREACH',
    verifiedDigest: 'f8650d72bcd649e86eca409e267c84c9936b9e035af699ab5d32e84cb04d05ab',
    verifiedSignatureHex:
      'b8e4934152a33e59362eb41a7a1d587328dbed3854ffd0c90d02aff1373f28f8286f971fc2b8e492d8c8e82159f7766b17825189a3e45c5fa594635e00cdb10d',
    blockedDigest: '53d22cb2a028300540a05105cdd28d9c8e729b21d5586287a1ba8fa7401c2c22',
    blockedSignatureHex:
      '3d204796dd9fb6fb625b46b5a932bddbb074c570c8b5ea434b59a8de31fe33ea83ba05aff9fd8fa3f256a9d29fc7c52c334c52b440c07411b520d581cedf930d',
  },
  telecom: {
    key: 'telecom',
    label: 'Telecom',
    bundleId: 'EVB-TEL-2027-064',
    blockedBundleId: 'EVB-TEL-2027-064-BLK',
    agentVersion: 'bss-provisioning-agent@v2.0.4',
    workflow: 'service_provisioning_and_billing_credit',
    checkedControls: ['CPNI-AUTH', 'BSS-STATE-PARITY', 'TCPA-CONSENT'],
    failedControls: ['BSS.RECURRING_CREDIT_DIVERGENCE', 'TCPA.OPT_OUT_ENFORCEMENT'],
    blockedState: 'BSS_BILLING_STATE_DIVERGENCE',
    verifiedDigest: '1c090e087e112d6f97876328f5a5176648da4aa2adaff17af3e737d95a7b3318',
    verifiedSignatureHex:
      '1a267e34a612076d000fde39e09212036bc08cc937991a184f214397bab4bf34f61900b39f932d2d20dc42e3baf0b2ae27518d7165312a88b90c961e74b3a407',
    blockedDigest: '9605e382fdf2cb84a307111e9d39a1dafb8ceb641ac8e2e0b456e3a47644ab7e',
    blockedSignatureHex:
      '319356e583377df875c94513818b6cad52a8f780fd4cc5d6d957a28cb793ea542239508b8e034b0fbcfc1da177ab7528f1bd48b638fac1b3a9a471f1d1c0e708',
  },
  'critical-infrastructure': {
    key: 'critical-infrastructure',
    label: 'Critical Infrastructure',
    bundleId: 'EVB-INF-2027-011',
    blockedBundleId: 'EVB-INF-2027-011-BLK',
    agentVersion: 'grid-dispatch-agent@v1.4.0',
    workflow: 'bes_configuration_change_verification',
    checkedControls: ['NERC-CIP-010-4', 'AIRGAP-ENCLAVE', 'OPERATOR-SIGN-OFF'],
    failedControls: ['NERC-CIP-010-4.CHANGE_TICKET_MISSING', 'TELEMETRY.JITTER_OSCILLATION'],
    blockedState: 'UNVERIFIED_CONFIG_MUTATION',
    verifiedDigest: '7a41d386fc32dd9b48893c58638fe2633dd859eb4ab1177dcb681afce1cd9d93',
    verifiedSignatureHex:
      'af917669646e8004f86bbe618d8f0573345f1139c44c0f8b7f2d31c71e384ec260b2aba1608c09fdc2cc116ff4ace9855c12715e9624db04a50d17319cf72f07',
    blockedDigest: '18715055aee18d938bfe64956b1c20faa7a69e780297521ef03ff873cbe3fc32',
    blockedSignatureHex:
      '2e6ba87d284eb7a8d6832c700189fe1f0c9ee4e2085d9806c88eafcd0b82560f69c35c68444a1a38d55a541dea76f09973bdef08b6786b92dd827ba1f9c2bd02',
  },
  'public-sector': {
    key: 'public-sector',
    label: 'Public Sector',
    bundleId: 'EVB-PUB-2027-019',
    blockedBundleId: 'EVB-PUB-2027-019-BLK',
    agentVersion: 'resident-casework-agent@v1.3.0',
    workflow: 'public_benefits_eligibility_verification',
    checkedControls: ['CASEWORKER-SIGN-OFF', 'FOIA-PII-REDACTION', 'NIST-AI-RMF / UK-ATRS'],
    failedControls: ['CASEWORKER-SIGN-OFF.APPROVAL_REQUIRED', 'FOIA-PII-REDACTION.UNREDACTED_ATTACHMENT'],
    blockedState: 'UNVERIFIED_ADVERSE_DETERMINATION',
    verifiedDigest: '0a6c0d02ffb03d9e32d0a9fbc1e9cb1b2813345433f9e9dd9777377ba5a58c11',
    verifiedSignatureHex:
      'cb7a37c17f6a352b5a426f45d073f273e3b2c19828f52441a81b79dcce6b6288abf09a5bfa4cd3b8d076e0e1d1304a59011f72a6547899a23906616bd4e8c70a',
    blockedDigest: '174efd0b1a03f348802a7ffdbdb1c9ddd89791b84887d7a31a41427c0afdbf55',
    blockedSignatureHex:
      'a483c26be59a47b3211c4a636bdc0751fe545c0f76082d667102f6c1ce1f206769cd17306fe281aa8f83eb31908544fe0707fc2ca231f783c3eca6d77d56b403',
  },
};

export function isSectorKey(value: string | null): value is SectorBundleKey {
  return value !== null && Object.prototype.hasOwnProperty.call(SIGNED_SECTOR_BUNDLES, value);
}

export function canonicalizeManifest(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return '[' + value.map(canonicalizeManifest).join(',') + ']';
  }
  const record = value as Record<string, unknown>;
  return (
    '{' +
    Object.keys(record)
      .sort()
      .map((k) => JSON.stringify(k) + ':' + canonicalizeManifest(record[k]))
      .join(',') +
    '}'
  );
}

export function buildManifestForBundle(
  bundle: SignedSectorBundle,
  isVerified: boolean,
  tampered = false
): CanonicalEvidenceManifest {
  const base: CanonicalEvidenceManifest = {
    bundle_id: isVerified ? bundle.bundleId : bundle.blockedBundleId,
    sector: bundle.label,
    agent_version: bundle.agentVersion,
    workflow: bundle.workflow,
    controls_evaluated: bundle.checkedControls,
    agent_reported_status: 'SUCCESS',
    independent_state_verification: isVerified ? 'PARITY_VERIFIED' : bundle.blockedState,
    release_gate_verdict: isVerified ? 'ALLOW_DEPLOY' : 'BLOCK_DEPLOY',
    failed_controls: isVerified ? [] : bundle.failedControls,
  };

  if (!tampered) {
    return base;
  }

  return {
    ...base,
    release_gate_verdict: 'ALLOW_DEPLOY',
    independent_state_verification: 'PARITY_VERIFIED_TAMPERED',
  };
}

function base64ToUint8Array(b64: string): Uint8Array {
  if (typeof atob === 'function') {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(b64, 'base64'));
}

function hexToUint8Array(hex: string): Uint8Array {
  const clean = hex.trim();
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < bytes.length; i += 1) {
    bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

export function uint8ArrayToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export interface CryptographicVerificationResult {
  readonly valid: boolean;
  readonly computedDigestSha256: string;
  readonly error?: string;
}

/**
 * Performs genuine Web Crypto Ed25519 signature verification and SHA-256 hashing
 * against the deterministic canonical JSON manifest.
 */
export async function verifyEd25519Manifest(
  manifest: CanonicalEvidenceManifest,
  signatureHex: string,
  publicKeySpkiB64 = SAMPLE_ED25519_PUBLIC_KEY_SPKI_B64
): Promise<CryptographicVerificationResult> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    return {
      valid: false,
      computedDigestSha256: '',
      error: 'Web Crypto SubtleCrypto API is unavailable in this environment.',
    };
  }

  try {
    const canonicalBytes = new TextEncoder().encode(canonicalizeManifest(manifest));
    const digestBuffer = await subtle.digest('SHA-256', canonicalBytes);
    const computedDigestSha256 = uint8ArrayToHex(new Uint8Array(digestBuffer));

    const spkiBytes = base64ToUint8Array(publicKeySpkiB64);
    const publicKey = await subtle.importKey(
      'spki',
      spkiBytes.buffer as ArrayBuffer,
      { name: 'Ed25519' },
      false,
      ['verify']
    );

    const sigBytes = hexToUint8Array(signatureHex);
    const valid = await subtle.verify(
      { name: 'Ed25519' },
      publicKey,
      sigBytes.buffer as ArrayBuffer,
      canonicalBytes
    );

    return { valid, computedDigestSha256 };
  } catch (err) {
    return {
      valid: false,
      computedDigestSha256: '',
      error: err instanceof Error ? err.message : 'Verification failed.',
    };
  }
}
