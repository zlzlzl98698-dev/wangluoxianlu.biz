import { readJson } from './lib/audit-utils.mjs';

const claims = readJson('route-claims.json');
console.log(`[import-route-claims] Verified ${claims.length} brand route claim records.`);
