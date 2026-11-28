import { walkMarkdown } from './lib/audit-utils.mjs';

const pages = walkMarkdown();
const issues = [];
for (const p of pages) {
  if (Array.isArray(p.data.faq)) {
    for (const item of p.data.faq) {
      if (!item.q || !item.a || !p.content.includes(item.q)) {
        issues.push(`FAQ schema question missing from visible body in ${p.rel}: ${item.q}`);
      }
    }
  }
}
console.log(`[audit-schema] Audited ${pages.length} pages for FAQ/Schema consistency; mismatches: ${issues.length}.`);
if (issues.length) {
  console.error(issues.join('\n'));
  process.exit(1);
}
