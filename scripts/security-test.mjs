import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import crypto from 'node:crypto';
import ts from 'typescript';

const tmpDir = fs.mkdtempSync(path.join(process.cwd(), '.sec-test-'));
const libDir = path.join(tmpDir, '_lib');
fs.mkdirSync(libDir, { recursive: true });
const tokenOut = path.join(libDir, 'downloadToken.mjs');
const submitOut = path.join(tmpDir, 'submit.mjs');
const downloadOut = path.join(tmpDir, 'download.mjs');
const cryptoOut = path.join(tmpDir, 'sampleEvidenceCrypto.mjs');

function transpileToEsm(srcPath, outPath) {
  const source = fs.readFileSync(srcPath, 'utf8');
  const result = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  // Ensure relative extensionless imports resolve in Node ESM
  const rewritten = result.outputText.replace(
    /from\s+(['"])(\.\/_lib\/downloadToken)\1/g,
    'from $1$2.mjs$1'
  );
  fs.writeFileSync(outPath, rewritten, 'utf8');
}

transpileToEsm('netlify/functions/_lib/downloadToken.ts', tokenOut);
transpileToEsm('netlify/functions/submit.ts', submitOut);
transpileToEsm('netlify/functions/download.ts', downloadOut);
transpileToEsm('src/lib/sampleEvidenceCrypto.ts', cryptoOut);

const tokenMod = await import(pathToFileURL(tokenOut).href);
const submitMod = await import(pathToFileURL(submitOut).href);
const downloadMod = await import(pathToFileURL(downloadOut).href);
const cryptoMod = await import(pathToFileURL(cryptoOut).href);

test.after(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

function makeEvent(overrides = {}) {
  return {
    httpMethod: 'POST',
    headers: {
      'content-type': 'application/json',
      origin: 'https://agentvos.ai',
      'x-nf-client-connection-ip': '203.0.113.10',
    },
    body: JSON.stringify({ action: 'newsletter', data: { email: 'audit@agentvos.ai' } }),
    ...overrides,
  };
}

function assertDefensiveHeaders(headers) {
  assert.equal(headers['Content-Type'], 'application/json');
  assert.equal(headers['X-Content-Type-Options'], 'nosniff');
  assert.equal(headers['X-Frame-Options'], 'DENY');
  assert.equal(headers['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert.equal(headers['Cache-Control'], 'no-store');
  assert.equal(headers['Content-Security-Policy'], "default-src 'none'");
  assert.equal(headers['Vary'], 'Origin');
}

function assertNoInternalLeak(body) {
  const forbidden = ['SyntaxError', 'TypeError', 'trim', 'undefined', 'airtable'];
  const lower = body.toLowerCase();
  for (const token of forbidden) {
    assert.ok(!lower.includes(token.toLowerCase()), `Response leaked internal token "${token}": ${body}`);
  }
}

test('SEC-03: fuzzes malformed JSON, null payloads, prototype pollution, and oversized payloads', async () => {
  submitMod._resetSecurityStoresForTest();

  const deeplyNested = `${'{"a":'.repeat(64)}1${'}'.repeat(64)}`;
  const malformedPayloads = [
    '',
    '   ',
    '{bad-json',
    'null',
    '[]',
    '"hello"',
    '12345',
    'true',
    '{"__proto__":{"polluted":true}}',
    '{"action":"newsletter","data":{"__proto__":{"isAdmin":true},"email":"a@b.com"}}',
    deeplyNested,
    '{"action":"newsletter","data":{"email":"a\\u0000@b.com"}}',
  ];

  for (const body of malformedPayloads) {
    submitMod._resetSecurityStoresForTest();
    const res = await submitMod.handler(makeEvent({ body }));
    assert.ok(
      res.statusCode === 400 || (body.includes('"action":"newsletter"') && res.statusCode === 503),
      `Unexpected status ${res.statusCode} for payload: ${body.slice(0, 48)}`
    );
    assert.notEqual(res.statusCode, 500);
    assertDefensiveHeaders(res.headers);
    assertNoInternalLeak(res.body);
  }

  assert.equal(({}).polluted, undefined, 'Object.prototype must not be polluted');
  assert.equal(({}).isAdmin, undefined, 'Object.prototype must not be polluted');

  // Oversized ASCII and multi-byte UTF-8 payloads (> 16,384 bytes)
  for (const oversized of ['a'.repeat(16_385), '€'.repeat(6000)]) {
    const res = await submitMod.handler(makeEvent({ body: oversized }));
    assert.equal(res.statusCode, 413);
    assertDefensiveHeaders(res.headers);
    assertNoInternalLeak(res.body);
  }
});

test('SEC-03: rejects wrong types, invalid emails, overlong strings, and unknown actions across all 4 actions', async () => {
  submitMod._resetSecurityStoresForTest();

  const invalidCases = [
    { action: 'admin_override', data: { email: 'audit@agentvos.ai' } },
    { action: 'newsletter', data: { email: 12345 } },
    { action: 'newsletter', data: { email: 'not-an-email' } },
    { action: 'newsletter', data: { email: 'audit@agentvos.ai', source: ['array'] } },
    { action: 'lead_capture', data: { name: 12345, email: 'test@agentvos.ai', assetTitle: 'Guide', assetType: 'PDF' } },
    { action: 'lead_capture', data: { name: 'Jane', email: 'test@agentvos.ai', assetTitle: { nested: true }, assetType: 'PDF' } },
    { action: 'lead_capture', data: { name: 'A'.repeat(200), email: 'test@agentvos.ai', assetTitle: 'Guide', assetType: 'PDF' } },
    { action: 'contact', data: { firstName: true, email: 'test@agentvos.ai', message: 'Hello' } },
    { action: 'contact', data: { firstName: 'Jane', email: 'test@agentvos.ai', message: 'M'.repeat(2100) } },
    { action: 'demo_request', data: { name: ['bad'], email: 'test@agentvos.ai' } },
    { action: 'demo_request', data: { name: 'Jane', email: 'bad@@example.com', focus: 'F'.repeat(600) } },
  ];

  for (const payload of invalidCases) {
    submitMod._resetSecurityStoresForTest();
    const res = await submitMod.handler(makeEvent({ body: JSON.stringify(payload) }));
    assert.equal(res.statusCode, 400, `Expected 400 for action ${payload.action}`);
    assertDefensiveHeaders(res.headers);
    assertNoInternalLeak(res.body);
  }
});

test('SEC-02: triggers honeypot rejection across all 4 actions', async () => {
  submitMod._resetSecurityStoresForTest();

  const honeypotPayloads = [
    { action: 'newsletter', data: { email: 'bot@example.com', _hp: 'bot-value' } },
    {
      action: 'lead_capture',
      data: { name: 'Bot', email: 'bot@example.com', assetTitle: 'Guide', assetType: 'PDF', _hp: 'bot-value' },
    },
    {
      action: 'contact',
      data: { firstName: 'Bot', email: 'bot@example.com', message: 'Hello', _hp: 'bot-value' },
    },
    {
      action: 'demo_request',
      data: { name: 'Bot', email: 'bot@example.com', _hp: 'bot-value' },
    },
  ];

  for (const payload of honeypotPayloads) {
    const res = await submitMod.handler(makeEvent({ body: JSON.stringify(payload) }));
    assert.equal(res.statusCode, 400, `Expected honeypot 400 for ${payload.action}`);
    assertDefensiveHeaders(res.headers);
  }
});

test('SEC-02: enforces per-IP rate limiting (429) and isolates distinct client IPs', async () => {
  submitMod._resetSecurityStoresForTest();

  for (let i = 0; i < 5; i += 1) {
    const res = await submitMod.handler(
      makeEvent({
        headers: {
          'content-type': 'application/json',
          origin: 'https://agentvos.ai',
          'x-nf-client-connection-ip': '198.51.100.77',
        },
        body: JSON.stringify({ action: 'newsletter', data: { email: `user${i}@example.com` } }),
      })
    );
    // Without AIRTABLE_API_KEY in test env, valid requests pass validation and return 503
    assert.equal(res.statusCode, 503);
    assertDefensiveHeaders(res.headers);
  }

  const sixth = await submitMod.handler(
    makeEvent({
      headers: {
        'content-type': 'application/json',
        origin: 'https://agentvos.ai',
        'x-nf-client-connection-ip': '198.51.100.77',
      },
      body: JSON.stringify({ action: 'newsletter', data: { email: 'user6@example.com' } }),
    })
  );
  assert.equal(sixth.statusCode, 429);
  assert.equal(sixth.headers['Retry-After'], '600');
  assertDefensiveHeaders(sixth.headers);

  // Distinct IP must not be blocked by first IP's burst
  const otherIp = await submitMod.handler(
    makeEvent({
      headers: {
        'content-type': 'application/json',
        origin: 'https://agentvos.ai',
        'x-nf-client-connection-ip': '198.51.100.88',
      },
      body: JSON.stringify({ action: 'newsletter', data: { email: 'other@example.com`'.replace('`', '') } }),
    })
  );
  assert.equal(otherIp.statusCode, 503);
});

test('SEC-08: enforces HTTP methods, Content-Type, strict CORS allowlist, and defensive headers', async () => {
  submitMod._resetSecurityStoresForTest();

  const getRes = await submitMod.handler(makeEvent({ httpMethod: 'GET' }));
  assert.equal(getRes.statusCode, 405);
  assertDefensiveHeaders(getRes.headers);

  const ctRes = await submitMod.handler(
    makeEvent({ headers: { 'content-type': 'text/plain', origin: 'https://agentvos.ai' } })
  );
  assert.equal(ctRes.statusCode, 415);
  assertDefensiveHeaders(ctRes.headers);

  const badOriginPost = await submitMod.handler(
    makeEvent({ headers: { 'content-type': 'application/json', origin: 'https://evil.example' } })
  );
  assert.equal(badOriginPost.statusCode, 403);
  assert.equal(badOriginPost.headers['Access-Control-Allow-Origin'], undefined);
  assertDefensiveHeaders(badOriginPost.headers);

  const allowedOpt = await submitMod.handler(
    makeEvent({
      httpMethod: 'OPTIONS',
      headers: { origin: 'https://agentvos.ai' },
    })
  );
  assert.equal(allowedOpt.statusCode, 204);
  assert.equal(allowedOpt.headers['Access-Control-Allow-Origin'], 'https://agentvos.ai');
  assert.notEqual(allowedOpt.headers['Access-Control-Allow-Origin'], '*');
  assertDefensiveHeaders(allowedOpt.headers);

  const badOriginOpt = await submitMod.handler(
    makeEvent({
      httpMethod: 'OPTIONS',
      headers: { origin: 'https://evil.example' },
    })
  );
  assert.equal(badOriginOpt.statusCode, 403);
  assert.equal(badOriginOpt.headers['Access-Control-Allow-Origin'], undefined);
  assertDefensiveHeaders(badOriginOpt.headers);
});

test('SEC-01: genuine Ed25519 verification passes authentic bundles and rejects tampered, bit-flipped, malformed, and wrong-key signatures', async () => {
  const bundles = Object.values(cryptoMod.SIGNED_SECTOR_BUNDLES);
  assert.equal(bundles.length, 6);

  for (const bundle of bundles) {
    for (const isVerified of [true, false]) {
      const manifest = cryptoMod.buildManifestForBundle(bundle, isVerified, false);
      const sig = isVerified ? bundle.verifiedSignatureHex : bundle.blockedSignatureHex;
      const ok = await cryptoMod.verifyEd25519Manifest(manifest, sig);
      assert.equal(ok.valid, true, `Expected valid Ed25519 signature for ${bundle.key} (${isVerified})`);

      const tamperedManifest = cryptoMod.buildManifestForBundle(bundle, isVerified, true);
      const bad = await cryptoMod.verifyEd25519Manifest(tamperedManifest, sig);
      assert.equal(bad.valid, false, `Expected tampered manifest to fail for ${bundle.key}`);
    }
  }

  const first = bundles[0];
  const validManifest = cryptoMod.buildManifestForBundle(first, true, false);

  // Bit-flipped signature hex
  const lastChar = first.verifiedSignatureHex.slice(-1);
  const flippedChar = lastChar === '0' ? '1' : '0';
  const flippedSig = `${first.verifiedSignatureHex.slice(0, -1)}${flippedChar}`;
  const flippedRes = await cryptoMod.verifyEd25519Manifest(validManifest, flippedSig);
  assert.equal(flippedRes.valid, false);

  // Malformed / truncated signature hex
  const malformedRes = await cryptoMod.verifyEd25519Manifest(validManifest, 'deadbeef');
  assert.equal(malformedRes.valid, false);

  // Wrong keypair
  const { publicKey } = crypto.generateKeyPairSync('ed25519');
  const wrongKeyB64 = publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
  const wrongKeyRes = await cryptoMod.verifyEd25519Manifest(
    validManifest,
    first.verifiedSignatureHex,
    wrongKeyB64
  );
  assert.equal(wrongKeyRes.valid, false);
});

function allowsAirtableConnection(source) {
  if (/^https?:$/i.test(source)) return true;

  // CSP host sources can omit the scheme and use wildcard hosts and ports.
  const hostSource = /^(?:[a-z][a-z\d+.-]*:\/\/)?(\*|(?:\*\.)?[a-z\d.-]+)(?::(?:\d+|\*))?(?:\/\S*)?$/i;
  const host = source.match(hostSource)?.[1].toLowerCase().replace(/\.$/, '');
  if (!host) return false;
  if (host === '*') return true;

  const airtableHost = 'api.airtable.com';
  if (host.startsWith('*.') && airtableHost.endsWith(host.slice(1))) return true;

  return host === airtableHost || host.endsWith(`.${airtableHost}`);
}

test('SEC-04: CSP checks Airtable connection sources by hostname', () => {
  const cases = [
    ['api.airtable.com', true],
    ['https://API.AIRTABLE.COM.:443/v0/', true],
    ['https://nested.api.airtable.com', true],
    ['https://*.airtable.com:*', true],
    ['https:', true],
    ['*', true],
    ['https://api.airtable.com.example.org', false],
    ['https://other-api.airtable.com', false],
    ['https://example.org/api.airtable.com', false],
    ["'self'", false],
  ];
  for (const [source, expected] of cases) {
    assert.equal(allowsAirtableConnection(source), expected, source);
  }
});

test('SEC-04/05/08: static CSP, redirects, and centralized telemetry checks', () => {
  const netlifyToml = fs.readFileSync('netlify.toml', 'utf8');
  const cspLine = netlifyToml.split('\n').find((l) => l.includes('Content-Security-Policy')) ?? '';
  assert.ok(!cspLine.includes("script-src 'self' 'unsafe-inline'"), 'script-src must not allow unsafe-inline');
  const csp = cspLine.match(/^\s*Content-Security-Policy\s*=\s*"([^"]*)"/)?.[1];
  assert.ok(csp, 'Netlify must configure a Content-Security-Policy header');
  const directives = csp.split(';').map((directive) => directive.trim().split(/\s+/));
  const connections = directives.find(([name]) => name.toLowerCase() === 'connect-src')
    ?? directives.find(([name]) => name.toLowerCase() === 'default-src');
  assert.ok(connections, 'CSP must restrict outbound connections');
  for (const source of connections.slice(1)) {
    assert.ok(!allowsAirtableConnection(source), `CSP connection source permits Airtable API access: ${source}`);
  }
  assert.ok(cspLine.includes("object-src 'none'"));
  assert.ok(cspLine.includes("base-uri 'self'"));
  assert.ok(cspLine.includes("form-action 'self'"));
  assert.ok(cspLine.includes("frame-ancestors 'none'"));
  assert.ok(cspLine.includes('frame-src https://cal.com https://app.cal.com'));

  const redirects = fs.readFileSync('public/_redirects', 'utf8').trim().split(/\r?\n/);
  assert.ok(redirects[0].startsWith('/api/submit'), '_redirects must map /api/submit before SPA fallback');
  assert.ok(redirects[1].startsWith('/api/download'), '_redirects must map /api/download before SPA fallback');

  function walk(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
    }
    return out;
  }
  const nonAnalyticsFiles = walk('src').filter((f) => !f.includes(`${path.sep}analytics${path.sep}`));
  for (const file of nonAnalyticsFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.ok(!content.includes('gtag('), `Direct gtag() call found outside src/analytics/: ${file}`);
  }
});

test('SEC-06: signed download endpoint enforces HMAC tokens, TTL, path traversal, and removes gated assets from public/', async () => {
  const gatedAssets = [
    'agentv-mcp-servers-whitepaper.pdf',
    'agentv-mutation-framework-whitepaper.pdf',
    'the-enterprise-ai-agent-failure-taxonomy.pdf',
    'invisible-failures.pdf',
    'adversarial-stress-test-pack.zip',
    'reliability-gap-technical-pack.zip',
  ];

  for (const asset of gatedAssets) {
    assert.equal(
      fs.existsSync(path.join('public', 'documents', asset)),
      false,
      `Gated asset must not remain in public/documents/: ${asset}`
    );
    assert.equal(
      fs.existsSync(path.join('private', 'documents', asset)),
      true,
      `Gated asset missing from private/documents/: ${asset}`
    );
  }

  const prevSecret = process.env.DOWNLOAD_TOKEN_SECRET;
  process.env.DOWNLOAD_TOKEN_SECRET = 'test-signing-secret-32-bytes-minimum-ok';

  try {
    const postRes = await downloadMod.handler(new Request('https://agentvos.ai/api/download?token=abc', { method: 'POST' }));
    assert.equal(postRes.status, 405);

    const missingRes = await downloadMod.handler(new Request('https://agentvos.ai/api/download', { method: 'GET' }));
    assert.equal(missingRes.status, 400);

    const tamperedRes = await downloadMod.handler(
      new Request('https://agentvos.ai/api/download?token=tampered.signature', { method: 'GET' })
    );
    assert.equal(tamperedRes.status, 403);

    assert.throws(() => tokenMod.signDownloadToken('../../package.json', process.env.DOWNLOAD_TOKEN_SECRET));
    assert.throws(() => tokenMod.signDownloadToken('board-briefing-whos-liable.pdf', process.env.DOWNLOAD_TOKEN_SECRET));
    assert.equal(tokenMod.verifyDownloadToken('bad', process.env.DOWNLOAD_TOKEN_SECRET).valid, false);

    const expiredToken = tokenMod.signDownloadToken(
      'the-enterprise-ai-agent-failure-taxonomy.pdf',
      process.env.DOWNLOAD_TOKEN_SECRET,
      -10
    );
    const expiredRes = await downloadMod.handler(
      new Request(`https://agentvos.ai/api/download?token=${encodeURIComponent(expiredToken)}`, { method: 'GET' })
    );
    assert.equal(expiredRes.status, 403);

    const validToken = tokenMod.signDownloadToken(
      'the-enterprise-ai-agent-failure-taxonomy.pdf',
      process.env.DOWNLOAD_TOKEN_SECRET,
      300
    );
    // SEC-05: Ensure download token payload contains zero email PII
    const decodedPayload = Buffer.from(validToken.split('.')[0], 'base64url').toString('utf8');
    assert.ok(!decodedPayload.includes('@') && !decodedPayload.includes('email'), 'Download token must not contain email PII');

    const okRes = await downloadMod.handler(
      new Request(`https://agentvos.ai/api/download?token=${encodeURIComponent(validToken)}`, { method: 'GET' })
    );
    assert.equal(okRes.status, 200);
    assert.equal(okRes.headers.get('content-type'), 'application/pdf');
    assert.equal(okRes.headers.get('cache-control'), 'private, no-store');
    assert.equal(okRes.headers.get('x-content-type-options'), 'nosniff');
    const bytes = new Uint8Array(await okRes.arrayBuffer());
    const headerStr = Buffer.from(bytes.slice(0, 4)).toString('ascii');
    assert.equal(headerStr, '%PDF');
  } finally {
    if (prevSecret === undefined) delete process.env.DOWNLOAD_TOKEN_SECRET;
    else process.env.DOWNLOAD_TOKEN_SECRET = prevSecret;
  }
});

test('SEC-03: failed upstream persistence does not trigger false-positive duplicate suppression', async () => {
  submitMod._resetSecurityStoresForTest();
  const payload = {
    action: 'lead_capture',
    data: {
      name: 'Retry Lead',
      email: 'retry@enterprise.com',
      assetTitle: 'Failure Taxonomy',
      assetType: 'Whitepaper',
    },
  };
  const first = await submitMod.handler(
    makeEvent({
      headers: {
        'content-type': 'application/json',
        origin: 'https://agentvos.ai',
        'x-nf-client-connection-ip': '198.51.100.99',
      },
      body: JSON.stringify(payload),
    })
  );
  assert.equal(first.statusCode, 503);

  const retry = await submitMod.handler(
    makeEvent({
      headers: {
        'content-type': 'application/json',
        origin: 'https://agentvos.ai',
        'x-nf-client-connection-ip': '198.51.100.99',
      },
      body: JSON.stringify(payload),
    })
  );
  assert.equal(retry.statusCode, 503, 'Failed submission must not be suppressed as a duplicate on retry');
});

test('Part I §7: SEO route registry covers core & insight routes and removes /insights/* soft-404 rewrite', () => {
  const routes = JSON.parse(fs.readFileSync('src/content/seoRoutes.json', 'utf8'));
  const paths = new Set(routes.map((r) => r.path));
  for (const required of [
    '/',
    '/platform',
    '/industries/healthcare',
    '/trust-security',
    '/resources',
    '/book-demo',
    '/insights/healthcare-prior-auth-review',
  ]) {
    assert.ok(paths.has(required), `seoRoutes.json missing ${required}`);
  }
  const titles = new Set(routes.map((r) => r.title));
  assert.equal(titles.size, routes.length, 'Each SEO route must have a unique title');

  const redirects = fs.readFileSync('public/_redirects', 'utf8');
  assert.ok(!redirects.includes('/insights/*'), '_redirects must not wildcard-rewrite /insights/* to 200');
});
