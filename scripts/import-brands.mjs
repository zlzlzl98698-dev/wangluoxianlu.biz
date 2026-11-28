import { readJson } from './lib/audit-utils.mjs';

const brands = readJson('brands.json');
console.log(`[import-brands] Verified ${brands.length} brand entities in data/brands.json.`);
const missingSlug = brands.filter((b) => !b.slug);
if (missingSlug.length) {
  console.error('Brands missing slug:', missingSlug);
  process.exit(1);
}
