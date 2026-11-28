import { readJson } from './lib/audit-utils.mjs';

const ev = readJson('route-evidence.json');
const missingUnknownNote = ev.filter((e) => !e.whatIsUnknown);
console.log(`[audit-route-evidence] Audited ${ev.length} evidence records; missing unknown-segment note: ${missingUnknownNote.length}.`);
if (missingUnknownNote.length) process.exit(1);
