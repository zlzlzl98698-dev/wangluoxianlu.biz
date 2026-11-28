import { readJson } from './lib/audit-utils.mjs';

const claims = readJson('route-claims.json');
const invalid = claims.filter((c) => c.verificationStatus === 'verified');
console.log(`[audit-route-claims] Audited ${claims.length} route claims; unbacked 'verified' promotions: ${invalid.length}.`);
if (invalid.length) {
  console.error('Unbacked verified route claims found:', invalid);
  process.exit(1);
}
