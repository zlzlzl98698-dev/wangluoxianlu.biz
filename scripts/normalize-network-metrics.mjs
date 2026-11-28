import { readJson } from './lib/audit-utils.mjs';

const tests = readJson('test-records.json');
const missingTz = tests.filter((t) => !t.timezone || !t.testDate);
console.log(`[normalize-network-metrics] Audited ${tests.length} test records; missing timezone/date: ${missingTz.length}.`);
if (missingTz.length) process.exit(1);
