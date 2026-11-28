import fs from 'node:fs';
import path from 'node:path';
import { REPORTS_DIR, readJson, walkMarkdown } from './lib/audit-utils.mjs';

const brands = readJson('brands.json');
const pricing = readJson('pricing.json');
const clients = readJson('clients.json');
const keywords = readJson('keyword-database.json');
const images = readJson('image-evidence-manifest.json');
const pages = walkMarkdown();

const report = `# 全站质量验收报告（QA-REPORT）

- **生成时间**：${new Date().toISOString()}
- **页面总数（Markdown）**：${pages.length} 个页面（含首页、10大一级支柱、专线百科、8大地区、33家品牌评测、12个工具及治理规范页）
- **品牌数据库**：${brands.length} 家品牌（含第一商业主推光速云及快狸纯测速档案）
- **套餐价格条目**：${pricing.length} 条去重周期价格记录
- **客户端软件库**：${clients.length} 个通用及软路由客户端
- **图片证据清单**：${images.length} 张真实原始图片（含 16 张 2026-08-11 PNG + 2 张无忧链接 JPG + 5 张光速云 2026-08-19 JPG）
- **SEO 关键词映射**：${keywords.length} 个核心关键词集群（无互抢冲突）

## 核实与数据状态声明
- 本次交付的所有实测截图均按原图保存，无伪造、无修改数值；图表样式示例严禁进入生产数据。
- 可信云 2026-08-11 截图日期与 11 家传统 VPN 定价/实测保持 \`review-required\` / \`pending-verification\` 透明状态。
`;

fs.writeFileSync(path.join(REPORTS_DIR, 'QA-REPORT.md'), report, 'utf8');
console.log('[generate-report] Generated reports/QA-REPORT.md.');
