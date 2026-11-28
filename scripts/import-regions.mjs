import { readJson } from './lib/audit-utils.mjs';

const regions = readJson('regions.json');
const nodes = readJson('node-inventory.json');
console.log(`[import-regions] Verified ${regions.length} regional hubs and ${nodes.length} node/ASN inventory records.`);
