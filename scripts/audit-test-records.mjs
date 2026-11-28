import { readJson } from './lib/audit-utils.mjs';

const tests = readJson('test-records.json');
const reviewReq = tests.filter((t) => t.dataStatus === 'review-required');
console.log(`[audit-test-records] Audited ${tests.length} test records; review-required: ${reviewReq.length} (${reviewReq.map((r) => r.brandName).join(', ')}).`);
