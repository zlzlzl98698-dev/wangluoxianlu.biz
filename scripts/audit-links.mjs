import fs from 'node:fs';
import path from 'node:path';
import { DOCS_DIR, walkMarkdown } from './lib/audit-utils.mjs';

const pages = walkMarkdown();
const validRoutes = new Set(pages.map((p) => p.url));
const broken = [];

for (const p of pages) {
  const matches = [...p.content.matchAll(/\[[^\]]+\]\((\/[^)#\s]+)\)/g)];
  for (const m of matches) {
    let target = m[1];
    if (!target.endsWith('/')) target += '/';
    const publicFile = path.join(DOCS_DIR, 'public', m[1]);
    if (!validRoutes.has(target) && !fs.existsSync(publicFile)) {
      broken.push(`${p.rel} -> ${m[1]}`);
    }
  }
}

console.log(`[audit-links] Audited internal Markdown links across ${pages.length} pages; broken: ${broken.length}.`);
if (broken.length) {
  console.error(broken.join('\n'));
  process.exit(1);
}
