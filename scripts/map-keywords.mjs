import { readJson, walkMarkdown } from './lib/audit-utils.mjs';

const db = readJson('keyword-database.json');
const pages = new Set(walkMarkdown().map((p) => p.url));
const unmapped = db.filter((k) => !k.targetUrl || !pages.has(k.targetUrl));
console.log(`[map-keywords] Mapped ${db.length - unmapped.length}/${db.length} keywords to existing static URLs.`);
if (unmapped.length) {
  console.warn('[map-keywords] Unmapped keywords:', unmapped.map((u) => `${u.keyword} -> ${u.targetUrl}`));
}
