import { readJson, writeJson } from './lib/audit-utils.mjs';

const pricing = readJson('pricing.json');
const CYCLE_MONTHS = { monthly: 1, quarterly: 3, 'semi-annual': 6, yearly: 12, 'yearly-total': 12, biennial: 24, triennial: 36 };
let updated = 0;
for (const p of pricing) {
  const m = CYCLE_MONTHS[p.billingCycle];
  if (m && p.priceCny != null) {
    const eq = Number((p.priceCny / m).toFixed(2));
    if (p.monthlyEquivalentCny !== eq) {
      p.monthlyEquivalentCny = eq;
      updated++;
    }
  }
}
if (updated) writeJson('pricing.json', pricing);
console.log(`[normalize-pricing] Checked ${pricing.length} plans; normalized ${updated} monthlyEquivalentCny values.`);
