import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'public', 'documents');
const assetsDir = path.join(docsDir, 'assets');

fs.mkdirSync(assetsDir, { recursive: true });

async function compileCss(inputCss, outFile) {
  const virtualInput = path.join(assetsDir, path.basename(outFile) + '.in.css');
  const result = await postcss([tailwindcss()]).process(inputCss, {
    from: virtualInput,
    to: outFile,
  });
  fs.writeFileSync(outFile, result.css, 'utf8');
  return result.css;
}

const csBrandInput = `
@import "tailwindcss" source(none);
@source "../cs1-financial-services-case-study.html";
@source "../cs2-healthcare-hitl-case-study.html";
@source "../cs3-security-audit-case-study.html";

@theme {
  --color-ink: #0b162c;
  --color-paper: #ffffff;
  --color-cream: #f8fafc;
  --color-ash: #e2e8f0;
  --color-green: #059669;
  --color-gl: #ecfdf5;
  --color-blue: #2563eb;
  --color-bl: #eff6ff;
  --color-red: #dc2626;
  --color-rl: #fef2f2;
  --color-amber: #d97706;
  --color-mid: #334155;
  --color-muted: #64748b;
  --color-neon: #10b981;
  --color-cyan: #3b82f6;
  --color-slate950: #0b162c;
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}
`;

const cs4EditorialInput = `
@import "tailwindcss" source(none);
@source "../cs4-multi-model-statistical-case-study.html";

@theme {
  --color-ink: #0d0d0d;
  --color-paper: #f9f7f2;
  --color-cream: #f3f0e8;
  --color-ash: #e4e0d6;
  --color-green: #18674a;
  --color-gl: #e6f2ec;
  --color-blue: #1c3d6e;
  --color-bl: #eef2f7;
  --color-red: #b83232;
  --color-rl: #faf0f0;
  --color-amber: #a0720a;
  --color-mid: #4a4740;
  --color-neon: #5dffa8;
  --color-cyan: #38e8ff;
  --color-slate950: #0b111d;
  --font-sans: 'Outfit', -apple-system, sans-serif;
  --font-serif: 'Playfair Display', Georgia, serif;
  --font-mono: 'DM Mono', monospace;
}
`;

const brandOut = path.join(assetsDir, 'cs-brand.css');
const editorialOut = path.join(assetsDir, 'cs4-editorial.css');

const brandCss = await compileCss(csBrandInput, brandOut);
const editorialCss = await compileCss(cs4EditorialInput, editorialOut);

for (const [name, css] of [
  ['cs-brand.css', brandCss],
  ['cs4-editorial.css', editorialCss],
]) {
  for (const token of ['.bg-ink', '.text-neon', '.max-w-5xl', '.grid']) {
    if (!css.includes(token)) {
      throw new Error(`Missing expected utility ${token} in ${name}`);
    }
  }
  console.log(`Compiled ${name}: ${css.length} bytes`);
}
