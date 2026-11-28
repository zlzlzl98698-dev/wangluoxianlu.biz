import fs from 'node:fs';
import path from 'node:path';
import { DOCS_DIR, readJson } from './lib/audit-utils.mjs';

const manifest = readJson('image-evidence-manifest.json');
const brands = readJson('brands.json');
const missing = [];

for (const img of manifest) {
  const file = path.join(DOCS_DIR, 'public', img.publicPath);
  if (!fs.existsSync(file)) missing.push(img.publicPath);
  if (!img.alt || !img.caption) missing.push(`Missing alt/caption for ${img.imageId}`);
}
for (const b of brands) {
  if (b.logo) {
    const logoFile = path.join(DOCS_DIR, 'public', b.logo);
    if (!fs.existsSync(logoFile)) missing.push(`Missing brand logo: ${b.logo}`);
  }
}

console.log(`[audit-images] Verified ${manifest.length} evidence images and brand logos; missing: ${missing.length}.`);
if (missing.length) {
  console.error(missing.join('\n'));
  process.exit(1);
}
