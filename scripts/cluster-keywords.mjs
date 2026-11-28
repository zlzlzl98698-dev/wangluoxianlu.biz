import { readJson, writeJson } from './lib/audit-utils.mjs';

const db = readJson('keyword-database.json');
const clusters = {};
for (const k of db) {
  const c = k.topicCluster || '未分类';
  clusters[c] = (clusters[c] || 0) + 1;
  // Auto-tag route entities if unclassified
  if (!k.entityType || k.entityType === 'imported') {
    if (/iepl/i.test(k.keyword)) k.topicCluster = 'IEPL知识集群';
    else if (/iplc/i.test(k.keyword)) k.topicCluster = 'IPLC知识集群';
    else if (/bgp/i.test(k.keyword)) k.topicCluster = 'BGP知识集群';
  }
}
writeJson('keyword-database.json', db);
console.log(`[cluster-keywords] Clustered ${db.length} keywords across ${Object.keys(clusters).length} topic clusters.`);
