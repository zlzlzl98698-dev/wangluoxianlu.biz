import fs from 'node:fs';
import { readJson, writeJson } from './lib/audit-utils.mjs';

// Supports importing optional GSC/Bing CSV passed via CLI arg: node scripts/import-keywords.mjs path/to/gsc.csv
const csvPath = process.argv[2];
const db = readJson('keyword-database.json');

if (csvPath && fs.existsSync(csvPath)) {
  const lines = fs.readFileSync(csvPath, 'utf8').split(/\r?\n/).filter(Boolean).slice(1);
  let added = 0;
  for (const line of lines) {
    const [kw, clicks, impressions, ctr, pos] = line.split(',').map((s) => s.trim().replace(/^"|"$/g, ''));
    if (!kw) continue;
    const existing = db.find((d) => d.keyword.toLowerCase() === kw.toLowerCase() || (d.variants || []).includes(kw));
    if (!existing) {
      db.push({
        keyword: kw,
        variants: [],
        primaryKeyword: kw,
        entityType: 'imported',
        entityId: null,
        searchIntent: 'unknown',
        decisionStage: 'unknown',
        topicCluster: '待聚类',
        targetUrl: null,
        searchVolume: null,
        impressions: Number(impressions) || null,
        clicks: Number(clicks) || null,
        ctr: ctr || null,
        averagePosition: Number(pos) || null,
        source: csvPath,
        collectedAt: new Date().toISOString().slice(0, 10),
        priority: 'P2',
        contentStatus: 'backlog'
      });
      added++;
    }
  }
  writeJson('keyword-database.json', db);
  console.log(`[import-keywords] Imported ${added} new keywords from ${csvPath}. Total: ${db.length}.`);
} else {
  console.log(`[import-keywords] No external CSV supplied; verified ${db.length} curated keywords in data/keyword-database.json.`);
}
