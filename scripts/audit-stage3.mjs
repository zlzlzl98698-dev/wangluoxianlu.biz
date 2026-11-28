import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { walkMarkdown, readJson, extractInternalLinks } from './lib/audit-utils.mjs';

const ROOT = process.cwd();
const pages = walkMarkdown();
const brands = readJson('brands.json');
const keywordMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/keywords/article-keyword-map.json'), 'utf8'));
const affiliateLinks = readJson('affiliate-links.json');

const REVIEWED_SLUGS = new Set([
  'guangsu', 'muguang', 'feimao', 'weifeng', 'dalaoyun', 'xingdaomeng',
  'yinxingren', 'xiaoming', 'wuyou', 'weitu', 'firefly'
]);

const errors = [];
const warnings = [];

// 1. Check duplicate title, H1, and primaryKeyword across all Markdown pages
const titleMap = new Map();
const h1Map = new Map();
const pkMap = new Map();
const linkGraph = new Map(); // url -> { outbound: Set, inbound: Set }

for (const p of pages) {
  linkGraph.set(p.url, { outbound: new Set(), inbound: new Set() });
}

for (const p of pages) {
  const title = (p.data.title || '').trim();
  const pk = (p.data.primaryKeyword || '').trim();
  const h1Matches = [...p.content.matchAll(/^# (.+)$/gm)].map((m) => m[1].trim());
  if (!title) errors.push(`Missing title: ${p.rel}`);
  else if (titleMap.has(title)) errors.push(`Duplicate title "${title}": ${p.rel} vs ${titleMap.get(title)}`);
  else titleMap.set(title, p.rel);

  if (p.url !== '/') {
    if (h1Matches.length !== 1) errors.push(`Expected 1 H1 (${h1Matches.length}): ${p.rel}`);
    else if (h1Map.has(h1Matches[0])) warnings.push(`Duplicate H1 "${h1Matches[0]}": ${p.rel} vs ${h1Map.get(h1Matches[0])}`);
    else h1Map.set(h1Matches[0], p.rel);
  }

  if (pk) {
    if (pkMap.has(pk.toLowerCase())) errors.push(`Duplicate primaryKeyword "${pk}": ${p.rel} vs ${pkMap.get(pk.toLowerCase())}`);
    else pkMap.set(pk.toLowerCase(), p.rel);
  }

  // Record internal link graph (markdown links + <RelatedArticles> urls)
  const mdLinks = extractInternalLinks(p.content).map((l) => l.cleanUrl);
  const relMatches = [...p.content.matchAll(/url:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  const allTargets = new Set([...mdLinks, ...relMatches]);
  for (const tgt of allTargets) {
    const norm = tgt.endsWith('/') ? tgt : `${tgt}/`;
    if (linkGraph.has(norm)) {
      linkGraph.get(p.url).outbound.add(norm);
      linkGraph.get(norm).inbound.add(p.url);
    }
  }

  // Check raw affiliate URLs never appear hardcoded in Markdown
  for (const aff of affiliateLinks) {
    if (aff.affiliateUrl && p.raw.includes(aff.affiliateUrl)) {
      errors.push(`Hardcoded affiliateUrl found in ${p.rel} (${aff.brandId})`);
    }
  }
}

// 2. Verify all published Stage-3 tasks in data/keywords/article-keyword-map.json exist & have real depth
const cjkLen = (txt) => (txt.replace(/```[\s\S]*?```/g, '').replace(/---[\s\S]*?---/, '').match(/[\u4e00-\u9fff]/g) || []).length;
const pageByUrl = new Map(pages.map((p) => [p.url, p]));
const publishedTasks = keywordMap.filter((k) => k.contentStatus === 'published');
let thinStage3Count = 0;

for (const task of publishedTasks) {
  const page = pageByUrl.get(task.targetUrl);
  if (!page) {
    errors.push(`Missing published keyword target on disk: ${task.targetUrl}`);
    continue;
  }
  if (task.contentType !== 'brand-detail') {
    const chars = cjkLen(page.content);
    if (chars < 700) {
      thinStage3Count++;
      warnings.push(`Short Stage-3 page (${chars} CJK chars): ${task.targetUrl}`);
    }
  }
}

// 3. Verify Tier-1 /reviews/<slug>/ <-> /brands/<slug>/ bidirectional links & intent separation
for (const slug of REVIEWED_SLUGS) {
  const revPage = pageByUrl.get(`/reviews/${slug}/`);
  const brandPage = pageByUrl.get(`/brands/${slug}/`);
  if (!revPage) {
    errors.push(`Missing Tier-1 independent review page: /reviews/${slug}/`);
    continue;
  }
  if (!brandPage) {
    errors.push(`Missing Tier-1 commercial brand page: /brands/${slug}/`);
    continue;
  }
  if (!revPage.content.includes(`brand-id="${slug}"`) || !revPage.content.includes('mode="review"')) {
    errors.push(`Review page /reviews/${slug}/ missing <BrandDetailShell brand-id="${slug}" mode="review" />`);
  }
  const brandPk = (brandPage.data.primaryKeyword || '').trim();
  const revPk = (revPage.data.primaryKeyword || '').trim();
  if (brandPk && revPk && brandPk === revPk) {
    errors.push(`Brand vs Review primaryKeyword collision on ${slug}: ${brandPk}`);
  }
  if (/评测$/.test(brandPk)) {
    errors.push(`Commercial /brands/${slug}/ still carries review-intent primaryKeyword: ${brandPk}`);
  }
  if (!revPage.content.includes(`/brands/${slug}/`)) {
    errors.push(`Review page /reviews/${slug}/ does not link to /brands/${slug}/`);
  }
  if (!brandPage.content.includes(`/reviews/${slug}/`) && !brandPage.content.includes('<BrandDetailShell')) {
    errors.push(`Commercial page /brands/${slug}/ missing link/shell to /reviews/${slug}/`);
  }
}

// 4. Verify Stage-3 articles have outbound links (no dead-end pages)
const stage3Urls = publishedTasks.filter((t) => t.contentType !== 'brand-detail').map((t) => t.targetUrl);
const zeroOutbound = stage3Urls.filter((u) => (linkGraph.get(u)?.outbound.size || 0) === 0);
if (zeroOutbound.length > 0) {
  errors.push(`Stage-3 pages with 0 outbound links: ${zeroOutbound.join(', ')}`);
}

console.log(`[audit-stage3] Pages: ${pages.length} | Published Keyword Tasks: ${publishedTasks.length} (${keywordMap.length - publishedTasks.length} backlog reviews) | Tier-1 Reviews: ${REVIEWED_SLUGS.size}/11 | Brands: ${brands.length}`);
console.log(`[audit-stage3] Errors: ${errors.length} | Warnings: ${warnings.length}`);
if (warnings.length) {
  for (const w of warnings) console.warn('  WARN:', w);
}
if (errors.length) {
  for (const e of errors) console.error('  ERR:', e);
  process.exit(1);
}
