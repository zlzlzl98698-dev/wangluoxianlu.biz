import fs from 'node:fs';
import path from 'node:path';
import { DOCS_DIR, walkMarkdown } from './lib/audit-utils.mjs';

const SITE_URL = 'https://wangluoxianlu.biz';
const scorePage = (p) => {
  let score = p.data.updatedDate === '2026-11-28' ? 10 : 0;
  if (p.url.startsWith('/reviews/')) score += 50;
  else if (p.url.includes('/articles/')) score += 40;
  else if (p.url.startsWith('/compare/') && p.url.includes('-vs-')) score += 30;
  else if (p.url.startsWith('/guides/') || p.url.startsWith('/routes/')) score += 20;
  return score;
};

const pages = walkMarkdown()
  .filter((p) => !p.data.noindex && p.rel !== 'index.md' && p.data.title)
  .sort((a, b) => scorePage(b) - scorePage(a) || a.url.localeCompare(b.url))
  .slice(0, 120);

const escapeXml = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const items = pages
  .map((p) => {
    const link = `${SITE_URL}${p.url}`;
    const pubDate = p.data.pubDate ? new Date(p.data.pubDate).toUTCString() : new Date('2026-11-28').toUTCString();
    return `  <item>
    <title>${escapeXml(p.data.title)}</title>
    <link>${escapeXml(link)}</link>
    <guid>${escapeXml(link)}</guid>
    <pubDate>${pubDate}</pubDate>
    <description>${escapeXml(p.data.description || p.data.title)}</description>
  </item>`;
  })
  .join('\n');

const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>网络线路｜IEPL/IPLC专线、全球节点与机场评测</title>
  <link>${SITE_URL}/</link>
  <description>网络线路技术百科、全球节点数据库与机场品牌透明度档案</description>
  <language>zh-CN</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>
`;

fs.writeFileSync(path.join(DOCS_DIR, 'public/rss.xml'), rss, 'utf8');
console.log(`[generate-rss] Wrote docs/public/rss.xml with ${pages.length} items.`);
