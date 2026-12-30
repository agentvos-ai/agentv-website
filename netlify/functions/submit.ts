import Airtable from 'airtable';
import { z } from 'zod';
import {
  DOWNLOAD_TOKEN_TTL_SECONDS,
  isSafeAssetFilename,
  signDownloadToken,
} from './_lib/downloadToken';

export interface NetlifyEvent {
  readonly httpMethod: string;
  readonly body: string | null;
  readonly headers: Record<string, string | undefined>;
}

export interface NetlifyResponse {
  readonly statusCode: number;
  readonly headers: Record<string, string>;
  readonly body: string;
}

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

const PRODUCTION_ORIGINS = [
  'https://agentvos.ai',
  'https://www.agentvos.ai',
] as const;

const DEV_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:8888',
  'http://127.0.0.1:4173',
] as const;

function getAllowedOrigins(): Set<string> {
  const origins = new Set<string>(PRODUCTION_ORIGINS);
  if (process.env.CONTEXT !== 'production') {
    for (const devOrigin of DEV_ORIGINS) {
      origins.add(devOrigin);
    }
  }
  return origins;
}

const ipRequestTimestamps = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

export function _resetSecurityStoresForTest(): void {
  ipRequestTimestamps.clear();
  recentSubmissions.clear();
}

const safeText = (maxLen: number) =>
  z.string().trim().min(1).max(maxLen);

const optionalText = (maxLen: number) =>
  z.string().trim().max(maxLen).optional().default('');

const emailField = z.string().trim().email().max(254);

const NewsletterSchema = z.object({
  email: emailField,
  source: optionalText(120),
  _hp: z.string().max(0).optional(),
});

const LeadCaptureSchema = z.object({
  name: safeText(120),
  email: emailField,
  company: optionalText(160),
  role: optionalText(120),
  assetTitle: safeText(220),
  assetType: safeText(80),
  assetFile: optionalText(220),
  _hp: z.string().max(0).optional(),
});

const ContactSchema = z.object({
  firstName: safeText(100),
  lastName: optionalText(100),
  email: emailField,
  subject: optionalText(200),
  message: safeText(2000),
  phone: optionalText(40),
  company: optionalText(160),
  title: optionalText(120),
  industry: optionalText(120),
  _hp: z.string().max(0).optional(),
});

const DemoRequestSchema = z.object({
  name: safeText(120),
  email: emailField,
  company: optionalText(160),
  focus: optionalText(500),
  _hp: z.string().max(0).optional(),
});

const EnvelopeSchema = z.object({
  action: z.enum(['newsletter', 'lead_capture', 'contact', 'demo_request']),
  data: z.record(z.string(), z.unknown()),
  turnstileToken: z.string().trim().max(2048).optional(),
});

function getHeader(headers: Record<string, string | undefined>, name: string): string | undefined {
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === lower) {
      return v;
    }
  }
  return undefined;
}

function buildSecurityHeaders(origin?: string): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cache-Control': 'no-store',
    'Content-Security-Policy': "default-src 'none'",
    Vary: 'Origin',
  };

  if (origin && getAllowedOrigins().has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
  }

  return headers;
}

function jsonResponse(
  statusCode: number,
  payload: Record<string, unknown>,
  origin?: string,
  extraHeaders?: Record<string, string>
): NetlifyResponse {
  return {
    statusCode,
    headers: {
      ...buildSecurityHeaders(origin),
      ...(extraHeaders ?? {}),
    },
    body: JSON.stringify(payload),
  };
}

function getClientIp(headers: Record<string, string | undefined>): string {
  const nfIp = getHeader(headers, 'x-nf-client-connection-ip');
  if (nfIp) return nfIp.trim();
  const forwarded = getHeader(headers, 'x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

function pruneExpiredEntries(now: number): void {
  for (const [ip, timestamps] of ipRequestTimestamps.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      ipRequestTimestamps.delete(ip);
    } else {
      ipRequestTimestamps.set(ip, active);
    }
  }

  for (const [key, ts] of recentSubmissions.entries()) {
    if (now - ts >= DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
}

function isRateLimited(ip: string, now: number): boolean {
  pruneExpiredEntries(now);
  const existing = ipRequestTimestamps.get(ip) ?? [];
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  ipRequestTimestamps.set(ip, [...existing, now]);
  return false;
}

function isDuplicateSubmission(key: string, now: number): boolean {
  const lastSeen = recentSubmissions.get(key);
  return lastSeen !== undefined && now - lastSeen < DUPLICATE_WINDOW_MS;
}

function recordSuccessfulSubmission(key: string, now: number): void {
  recentSubmissions.set(key, now);
}

async function verifyTurnstileIfConfigured(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return true;
  }
  if (!token) {
    return false;
  }
  try {
    const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const body = (await resp.json()) as { success?: boolean };
    return Boolean(body.success);
  } catch {
    return false;
  }
}

export const handler = async (event: NetlifyEvent): Promise<NetlifyResponse> => {
  const origin = getHeader(event.headers ?? {}, 'origin');
  const allowedOrigins = getAllowedOrigins();

  if (event.httpMethod === 'OPTIONS') {
    if (origin && !allowedOrigins.has(origin)) {
      return jsonResponse(403, { success: false, error: 'Origin not allowed.' });
    }
    return {
      statusCode: 204,
      headers: buildSecurityHeaders(origin),
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { success: false, error: 'Method Not Allowed.' }, origin, {
      Allow: 'POST, OPTIONS',
    });
  }

  if (origin && !allowedOrigins.has(origin)) {
    return jsonResponse(403, { success: false, error: 'Origin not permitted.' });
  }

  const contentType = getHeader(event.headers ?? {}, 'content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(415, { success: false, error: 'Unsupported Media Type. Expected application/json.' }, origin);
  }

  const rawBody = event.body ?? '';
  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return jsonResponse(413, { success: false, error: 'Request payload exceeds maximum allowed size.' }, origin);
  }

  let parsedRaw: unknown;
  try {
    parsedRaw = JSON.parse(rawBody);
  } catch {
    return jsonResponse(400, { success: false, error: 'Invalid JSON request body.' }, origin);
  }

  if (parsedRaw === null || typeof parsedRaw !== 'object' || Array.isArray(parsedRaw)) {
    return jsonResponse(400, { success: false, error: 'Request body must be a JSON object.' }, origin);
  }

  const envelopeResult = EnvelopeSchema.safeParse(parsedRaw);
  if (!envelopeResult.success) {
    return jsonResponse(400, { success: false, error: 'Invalid submission action or payload structure.' }, origin);
  }

  const now = Date.now();
  const clientIp = getClientIp(event.headers ?? {});
  if (isRateLimited(clientIp, now)) {
    return jsonResponse(
      429,
      { success: false, error: 'Too many requests. Please wait before submitting again.' },
      origin,
      { 'Retry-After': '600' }
    );
  }

  const { action, data, turnstileToken } = envelopeResult.data;

  const turnstileValid = await verifyTurnstileIfConfigured(turnstileToken, clientIp);
  if (!turnstileValid) {
    return jsonResponse(400, { success: false, error: 'Bot verification failed.' }, origin);
  }

  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const subscribersTable = process.env.AIRTABLE_SUBSCRIBERS_TABLE || 'Subscribers';
  const leadsTable = process.env.AIRTABLE_LEADS_TABLE || 'Insight Leads';
  const contactTable = process.env.AIRTABLE_CONTACT_TABLE || 'Contacts';

  try {
    switch (action) {
      case 'newsletter': {
        const parsed = NewsletterSchema.safeParse(data);
        if (!parsed.success) {
          return jsonResponse(400, { success: false, error: 'Valid email address is required.' }, origin);
        }
        const dedupeKey = `newsletter:${parsed.data.email.toLowerCase()}`;
        if (isDuplicateSubmission(dedupeKey, now)) {
          return jsonResponse(200, { success: true, duplicateSuppressed: true }, origin);
        }
        if (!apiKey || !baseId) {
          return jsonResponse(503, { success: false, error: 'Submission service temporarily unavailable.' }, origin);
        }
        const base = new Airtable({ apiKey }).base(baseId);
        await base(subscribersTable).create([
          {
            fields: {
              Email: parsed.data.email,
              Source: parsed.data.source || 'Website Footer',
              DateJoined: new Date().toISOString(),
              Status: 'Active',
            },
          },
        ]);
        recordSuccessfulSubmission(dedupeKey, now);
        break;
      }

      case 'lead_capture': {
        const parsed = LeadCaptureSchema.safeParse(data);
        if (!parsed.success) {
          return jsonResponse(400, { success: false, error: 'Valid name, email, and asset metadata are required.' }, origin);
        }

        const buildLeadPayload = (extra: Record<string, unknown> = {}): Record<string, unknown> => {
          const basePayload: Record<string, unknown> = { success: true, ...extra };
          const signingSecret = process.env.DOWNLOAD_TOKEN_SECRET;
          if (signingSecret && parsed.data.assetFile && isSafeAssetFilename(parsed.data.assetFile)) {
            const token = signDownloadToken(parsed.data.assetFile, signingSecret);
            basePayload.downloadUrl = `/api/download?token=${encodeURIComponent(token)}`;
            basePayload.expiresInSeconds = DOWNLOAD_TOKEN_TTL_SECONDS;
          }
          return basePayload;
        };

        const dedupeKey = `lead:${parsed.data.email.toLowerCase()}:${parsed.data.assetTitle}`;
        if (isDuplicateSubmission(dedupeKey, now)) {
          return jsonResponse(200, buildLeadPayload({ duplicateSuppressed: true }), origin);
        }
        if (!apiKey || !baseId) {
          return jsonResponse(503, { success: false, error: 'Submission service temporarily unavailable.' }, origin);
        }
        const base = new Airtable({ apiKey }).base(baseId);
        await base(leadsTable).create([
          {
            fields: {
              Name: parsed.data.name,
              Email: parsed.data.email,
              Organization: parsed.data.company,
              Role: parsed.data.role,
              Asset: parsed.data.assetTitle,
              Type: parsed.data.assetType,
              Date: new Date().toISOString(),
            },
          },
        ]);
        recordSuccessfulSubmission(dedupeKey, now);
        return jsonResponse(200, buildLeadPayload(), origin);
      }

      case 'contact': {
        const parsed = ContactSchema.safeParse(data);
        if (!parsed.success) {
          return jsonResponse(400, { success: false, error: 'First name, valid email, and message are required.' }, origin);
        }
        const dedupeKey = `contact:${parsed.data.email.toLowerCase()}:${parsed.data.subject}`;
        if (isDuplicateSubmission(dedupeKey, now)) {
          return jsonResponse(200, { success: true, duplicateSuppressed: true }, origin);
        }
        if (!apiKey || !baseId) {
          return jsonResponse(503, { success: false, error: 'Submission service temporarily unavailable.' }, origin);
        }
        const base = new Airtable({ apiKey }).base(baseId);
        const fields: Record<string, string> = {
          FirstName: parsed.data.firstName,
          LastName: parsed.data.lastName,
          Email: parsed.data.email,
          Subject: parsed.data.subject || 'Website Contact Form',
          Message: parsed.data.message,
          Date: new Date().toISOString(),
          Status: 'New',
        };
        if (parsed.data.phone) fields.Phone = parsed.data.phone;
        if (parsed.data.company) fields.Company = parsed.data.company;
        if (parsed.data.title) fields.Title = parsed.data.title;
        if (parsed.data.industry) fields.Industry = parsed.data.industry;

        await base(contactTable).create([{ fields }]);
        recordSuccessfulSubmission(dedupeKey, now);
        break;
      }

      case 'demo_request': {
        const parsed = DemoRequestSchema.safeParse(data);
        if (!parsed.success) {
          return jsonResponse(400, { success: false, error: 'Valid name and work email are required.' }, origin);
        }
        const dedupeKey = `demo:${parsed.data.email.toLowerCase()}`;
        if (isDuplicateSubmission(dedupeKey, now)) {
          return jsonResponse(200, { success: true, duplicateSuppressed: true }, origin);
        }
        if (!apiKey || !baseId) {
          return jsonResponse(503, { success: false, error: 'Submission service temporarily unavailable.' }, origin);
        }
        const base = new Airtable({ apiKey }).base(baseId);
        await base(leadsTable).create([
          {
            fields: {
              Name: parsed.data.name,
              Email: parsed.data.email,
              Organization: parsed.data.company,
              Role: 'Demo Request',
              Asset: `Private Demo: ${parsed.data.focus || 'General'}`,
              Type: 'Demo',
              Date: new Date().toISOString(),
            },
          },
        ]);
        recordSuccessfulSubmission(dedupeKey, now);
        break;
      }
    }

    return jsonResponse(200, { success: true }, origin);
  } catch {
    // Do not log PII or expose raw upstream exceptions to the client
    console.error(`[submit] Upstream submission failure for action=${action}`);
    return jsonResponse(502, { success: false, error: 'Unable to complete submission at this time.' }, origin);
  }
};
