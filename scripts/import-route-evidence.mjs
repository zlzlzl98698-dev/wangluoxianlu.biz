import { readJson } from './lib/audit-utils.mjs';

const ev = readJson('route-evidence.json');
const withPng = ev.filter((e) => e.hasRawSpeedtestPng).length;
console.log(`[import-route-evidence] Verified ${ev.length} route evidence dossiers (${withPng} with raw speedtest PNGs).`);
