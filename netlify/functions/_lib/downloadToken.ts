import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const DOWNLOAD_TOKEN_TTL_SECONDS = 900;
export const SAFE_ASSET_FILENAME_RE = /^[a-zA-Z0-9._-]+\.(pdf|zip|html)$/;

/**
 * Server-side allowlist of gated assets stored under private/documents/.
 */
export const ALLOWED_GATED_ASSETS: ReadonlySet<string> = new Set([
  'agentv-mcp-servers-whitepaper.pdf',
  'agentv-mutation-framework-whitepaper.pdf',
  'the-enterprise-ai-agent-failure-taxonomy.pdf',
  'invisible-failures.pdf',
  'adversarial-stress-test-pack.zip',
  'reliability-gap-technical-pack.zip',
]);

export interface DownloadTokenPayload {
  readonly file: string;
  readonly exp: number;
  readonly nonce: string;
}

export type VerifyDownloadTokenResult =
  | { readonly valid: true; readonly file: string; readonly exp: number }
  | { readonly valid: false; readonly reason: string };

/**
 * Validates that an asset filename is in the explicit server-side gated allowlist
 * and contains no path traversal characters.
 */
export function isSafeAssetFilename(file: string): boolean {
  if (!file || file.includes('..') || file.includes('/') || file.includes('\\') || file.includes('\0')) {
    return false;
  }
  return SAFE_ASSET_FILENAME_RE.test(file) && ALLOWED_GATED_ASSETS.has(file);
}

function computeSignature(payloadB64: string, secret: string): string {
  return createHmac('sha256', secret).update(payloadB64).digest('base64url');
}

/**
 * Mints a short-lived, PII-free HMAC-SHA256 signed download token for an allowlisted gated asset.
 */
export function signDownloadToken(
  file: string,
  secret: string,
  ttlSeconds = DOWNLOAD_TOKEN_TTL_SECONDS
): string {
  if (!isSafeAssetFilename(file)) {
    throw new Error('Invalid or non-allowlisted asset filename');
  }
  if (!secret) {
    throw new Error('Download signing secret is required');
  }

  const payload: DownloadTokenPayload = {
    file,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
    nonce: randomBytes(8).toString('base64url'),
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sigB64 = computeSignature(payloadB64, secret);
  return `${payloadB64}.${sigB64}`;
}

/**
 * Verifies an HMAC-SHA256 signed download token using constant-time comparison.
 */
export function verifyDownloadToken(
  token: string,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): VerifyDownloadTokenResult {
  if (!token || !secret) {
    return { valid: false, reason: 'Missing token or secret' };
  }

  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { valid: false, reason: 'Malformed token' };
  }

  const [payloadB64, sigB64] = parts;
  const expectedSigB64 = computeSignature(payloadB64, secret);

  const actualBuf = Buffer.from(sigB64, 'utf8');
  const expectedBuf = Buffer.from(expectedSigB64, 'utf8');
  if (actualBuf.length !== expectedBuf.length || !timingSafeEqual(actualBuf, expectedBuf)) {
    return { valid: false, reason: 'Invalid signature' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  } catch {
    return { valid: false, reason: 'Invalid payload encoding' };
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return { valid: false, reason: 'Invalid payload structure' };
  }

  const candidate = parsed as Record<string, unknown>;
  if (
    typeof candidate.file !== 'string' ||
    !isSafeAssetFilename(candidate.file) ||
    typeof candidate.exp !== 'number' ||
    !Number.isFinite(candidate.exp)
  ) {
    return { valid: false, reason: 'Invalid payload claims' };
  }

  if (candidate.exp <= nowSeconds) {
    return { valid: false, reason: 'Token expired' };
  }

  return {
    valid: true,
    file: candidate.file,
    exp: candidate.exp,
  };
}
