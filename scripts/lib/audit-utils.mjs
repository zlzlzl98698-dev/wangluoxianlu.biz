import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export const ROOT = process.cwd();
export const DATA_DIR = path.join(ROOT, 'data');
export const DOCS_DIR = path.join(ROOT, 'docs');
export const REPORTS_DIR = path.join(ROOT, 'reports');

export function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'));
}

export function writeJson(file, data) {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2) + '\n', 'utf8');
}

export function walkMarkdown(dir = DOCS_DIR) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full));
    } else if (entry.name.endsWith('.md')) {
      const rel = path.relative(DOCS_DIR, full).replace(/\\/g, '/');
      const raw = fs.readFileSync(full, 'utf8');
      const parsed = matter(raw);
      let url = '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '');
      if (url !== '/' && !url.endsWith('/')) url += '/';
      results.push({ full, rel, url, raw, data: parsed.data, content: parsed.content });
    }
  }
  return results;
}

export function extractInternalLinks(content) {
  const out = [];
  for (const m of content.matchAll(/\[[^\]]*\]\((\/[^)#?\s]+)(?:[?#][^)]*)?\)/g)) {
    let cleanUrl = m[1];
    if (!cleanUrl.endsWith('/') && !cleanUrl.includes('.')) cleanUrl += '/';
    out.push({ cleanUrl });
  }
  return out;
}
