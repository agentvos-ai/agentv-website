import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { verifyDownloadToken } from './_lib/downloadToken';

const SECURITY_JSON_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'",
};

function jsonError(status: number, error: string): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: SECURITY_JSON_HEADERS,
  });
}

function contentTypeForFile(filename: string): string {
  if (filename.endsWith('.pdf')) return 'application/pdf';
  if (filename.endsWith('.zip')) return 'application/zip';
  if (filename.endsWith('.html')) return 'text/html; charset=utf-8';
  return 'application/octet-stream';
}

export async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET') {
    return jsonError(405, 'Method not allowed');
  }

  const secret = process.env.DOWNLOAD_TOKEN_SECRET;
  if (!secret) {
    return jsonError(503, 'Download service temporarily unavailable.');
  }

  let token: string | null;
  try {
    token = new URL(req.url).searchParams.get('token');
  } catch {
    return jsonError(400, 'Invalid request URL.');
  }

  if (!token) {
    return jsonError(400, 'Missing download token.');
  }

  const verified = verifyDownloadToken(token, secret);
  if (!verified.valid) {
    return jsonError(403, 'Invalid or expired download link.');
  }

  const baseDir = path.resolve(process.cwd(), 'private', 'documents');
  const targetPath = path.resolve(baseDir, verified.file);
  if (!targetPath.startsWith(baseDir + path.sep) || !fs.existsSync(targetPath)) {
    return jsonError(404, 'Requested document was not found.');
  }

  const stat = fs.statSync(targetPath);
  if (!stat.isFile()) {
    return jsonError(404, 'Requested document was not found.');
  }

  const stream = Readable.toWeb(fs.createReadStream(targetPath)) as ReadableStream<Uint8Array>;

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': contentTypeForFile(verified.file),
      'Content-Disposition': `attachment; filename="${verified.file}"`,
      'Content-Length': String(stat.size),
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'",
    },
  });
}

export default handler;
