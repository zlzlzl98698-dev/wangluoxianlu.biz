import { readJson, walkMarkdown } from './lib/audit-utils.mjs';

const affs = readJson('affiliate-links.json');
const pages = walkMarkdown();
const hardcoded = [];

for (const p of pages) {
  const urls = [...p.content.matchAll(/https?:\/\/[^\s)"']+/g)].map((m) => m[0]);
  for (const u of urls) {
    if (affs.some((a) => a.affiliateUrl && u.includes(a.affiliateUrl.split('?')[0]))) {
      hardcoded.push(`${p.rel} contains hardcoded affiliate URL ${u}`);
    }
  }
}

const missingRel = affs.filter((a) => a.affiliateUrl && a.relAttr !== 'nofollow sponsored noopener');
console.log(`[audit-affiliate-links] Audited ${affs.length} affiliate entries; hardcoded in Markdown: ${hardcoded.length}; missing rel attr: ${missingRel.length}.`);
if (hardcoded.length || missingRel.length) {
  console.error([...hardcoded, ...missingRel]);
  process.exit(1);
}
