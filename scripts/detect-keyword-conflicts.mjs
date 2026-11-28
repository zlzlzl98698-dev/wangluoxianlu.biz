import { readJson } from './lib/audit-utils.mjs';

const db = readJson('keyword-database.json');
const byPrimary = new Map();
const conflicts = [];
for (const item of db) {
  const key = (item.primaryKeyword || item.keyword).toLowerCase();
  if (byPrimary.has(key) && byPrimary.get(key) !== item.targetUrl) {
    conflicts.push({ keyword: key, urlA: byPrimary.get(key), urlB: item.targetUrl });
  }
  byPrimary.set(key, item.targetUrl);
}
console.log(`[detect-keyword-conflicts] Checked ${db.length} entries; cannibalization conflicts: ${conflicts.length}.`);
if (conflicts.length) {
  console.error(conflicts);
  process.exit(1);
}
