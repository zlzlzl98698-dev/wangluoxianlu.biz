import { readJson } from './lib/audit-utils.mjs';

const brands = readJson('brands.json');
const conflicts = brands.filter((b) => b.dataStatus === 'conflict' || b.limitations.some((l) => l.includes('冲突') || l.includes('矛盾')));
console.log(`[audit-brand-conflicts] Audited ${brands.length} brands; documented conflict brands: ${conflicts.length} (${conflicts.map((c) => c.brandName).join(', ')}).`);
