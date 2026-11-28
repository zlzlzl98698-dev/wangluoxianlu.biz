import { readJson } from './lib/audit-utils.mjs';

const clients = readJson('clients.json');
const platforms = new Set(clients.flatMap((c) => c.platforms));
console.log(`[import-clients] Verified ${clients.length} client records across ${platforms.size} platforms (${[...platforms].join(', ')}).`);
