import { readJson } from './lib/audit-utils.mjs';

const tests = readJson('test-records.json');
const tools = new Set(tests.map((t) => t.testTool));
const bandwidths = new Set(tests.map((t) => t.baselineBandwidth));
console.log(`[audit-performance-comparability] Distinct tools: ${tools.size}; distinct backend bandwidths: ${bandwidths.size}. Cross-brand absolute ranking blocked by rule.`);
