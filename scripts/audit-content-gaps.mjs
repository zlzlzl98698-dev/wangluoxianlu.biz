import { readJson, walkMarkdown } from './lib/audit-utils.mjs';

const brands = readJson('brands.json');
const pages = new Set(walkMarkdown().map((p) => p.url));
const missingBrands = brands.filter((b) => !pages.has(`/brands/${b.slug}/`));
const geo = readJson('geo-questions.json');
const missingGeo = geo.filter((q) => !pages.has(q.targetUrl));
console.log(`[audit-content-gaps] Brand pages missing: ${missingBrands.length}; GEO target URLs missing: ${missingGeo.length}.`);
if (missingBrands.length || missingGeo.length) process.exit(1);
