import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');
const routesPath = path.resolve(process.cwd(), 'src', 'content', 'seoRoutes.json');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run vite build first.');
}

const template = fs.readFileSync(templatePath, 'utf8');
const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHtml(baseHtml, route) {
  const canonicalUrl = `https://agentvos.ai${route.path === '/' ? '/' : route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeHeading = escapeHtml(route.heading);
  const safeSummary = escapeHtml(route.summary);

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description"\n    content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description"\n    content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description"\n    content="${safeDesc}" />`
  );

  // Inject crawlable semantic fallback inside #root (replaced on React hydration)
  const fallbackMarkup = [
    '<div id="root">',
    '<main data-seo-prerender="true" style="max-width:56rem;margin:4rem auto;padding:0 1.5rem;font-family:Inter,system-ui,sans-serif;color:#0B162C;">',
    `<h1 style="font-size:2rem;font-weight:700;margin-bottom:0.75rem;">${safeHeading}</h1>`,
    `<p style="font-size:1.05rem;line-height:1.6;color:#334155;margin-bottom:1.5rem;">${safeSummary}</p>`,
    '<nav aria-label="Primary">',
    '<a href="/platform">Platform</a> · ',
    '<a href="/industries/healthcare">Healthcare</a> · ',
    '<a href="/trust-security">Trust Center</a> · ',
    '<a href="/resources">Resources</a> · ',
    '<a href="/book-demo">Request Demo</a>',
    '</nav>',
    '</main>',
    '</div>',
  ].join('');

  html = html.replace('<div id="root"></div>', fallbackMarkup);
  return html;
}

for (const route of routes) {
  const html = buildRouteHtml(template, route);
  const outPath =
    route.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

const today = new Date().toISOString().slice(0, 10);
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((r) => {
    const loc = `https://agentvos.ai${r.path === '/' ? '/' : r.path}`;
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${r.priority || '0.7'}</priority></url>`;
  }),
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), sitemapXml, 'utf8');

const notFoundHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <title>Page Not Found | AgentV</title>
  <style>
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#F8FAFC;color:#0B162C;font-family:Inter,system-ui,sans-serif;padding:1.5rem}
    .card{max-width:34rem;background:#fff;border:1px solid #E2E8F0;border-radius:1rem;padding:2.5rem;text-align:center;box-shadow:0 4px 20px rgba(11,22,44,.06)}
    .tag{display:inline-block;font-family:monospace;font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#059669;margin-bottom:.75rem}
    h1{margin:0 0 .75rem;font-size:1.75rem}
    p{margin:0 0 1.5rem;color:#475569;line-height:1.6;font-size:.95rem}
    a{display:inline-block;background:#0B162C;color:#fff;text-decoration:none;padding:.75rem 1.25rem;border-radius:.5rem;font-size:.875rem;font-weight:600}
  </style>
</head>
<body>
  <main class="card">
    <div class="tag">HTTP 404 · Route Not Found</div>
    <h1>This verification route does not exist</h1>
    <p>The requested page could not be located on AgentV. Return to the main enterprise verification overview or explore our Trust Center.</p>
    <a href="/">Return to AgentV Home</a>
  </main>
</body>
</html>
`;

fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
console.log(`Prerendered ${routes.length} routes, sitemap.xml, and 404.html.`);
