import { readJson } from './lib/audit-utils.mjs';

const pricing = readJson('pricing.json');
const seen = new Set();
let dupes = 0;
for (const p of pricing) {
  const key = `${p.brandId}|${p.planName}|${p.billingCycle}|${p.priceCny}|${p.trafficGb}`;
  if (seen.has(key)) dupes++;
  seen.add(key);
}
console.log(`[import-pricing] Verified ${pricing.length} pricing plans (${dupes} exact duplicates).`);
if (dupes > 0) process.exit(1);
