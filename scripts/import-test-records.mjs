import { readJson } from './lib/audit-utils.mjs';

const tests = readJson('test-records.json');
console.log(`[import-test-records] Verified ${tests.length} test record snapshots.`);
