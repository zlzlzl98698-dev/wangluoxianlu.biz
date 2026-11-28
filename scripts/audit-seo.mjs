import { walkMarkdown } from './lib/audit-utils.mjs';

const pages = walkMarkdown();
const titles = new Map();
const descs = new Map();
const issues = [];

for (const p of pages) {
  if (p.data.noindex) continue;
  const title = p.data.title;
  const desc = p.data.description;
  if (!title) issues.push(`Missing title: ${p.rel}`);
  if (!desc) issues.push(`Missing description: ${p.rel}`);
  if (title && titles.has(title)) issues.push(`Duplicate title: ${title} (${titles.get(title)} vs ${p.rel})`);
  if (desc && descs.has(desc)) issues.push(`Duplicate description: ${p.rel} vs ${descs.get(desc)}`);
  if (title) titles.set(title, p.rel);
  if (desc) descs.set(desc, p.rel);
  // Check H1 on non-home pages
  if (p.rel !== 'index.md') {
    const h1Count = (p.content.match(/^#\s+/gm) || []).length;
    if (h1Count !== 1) issues.push(`Expected 1 H1, found ${h1Count} in ${p.rel}`);
  }
}

console.log(`[audit-seo] Audited ${pages.length} Markdown pages; SEO issues: ${issues.length}.`);
if (issues.length) {
  console.error(issues.join('\n'));
  process.exit(1);
}
