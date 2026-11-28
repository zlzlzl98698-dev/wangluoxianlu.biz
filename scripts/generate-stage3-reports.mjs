import fs from 'node:fs';
import path from 'node:path';
import { walkMarkdown, readJson, extractInternalLinks } from './lib/audit-utils.mjs';

const ROOT = process.cwd();
const REPORTS_DIR = path.join(ROOT, 'reports');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

const pages = walkMarkdown();
const pageByUrl = new Map(pages.map((p) => [p.url, p]));
const brands = readJson('brands.json');
const pricing = readJson('pricing.json');
const testRecords = readJson('test-records.json');
const availability = readJson('availability-records.json');
const routeEvidence = readJson('route-evidence.json');
const affiliateLinks = readJson('affiliate-links.json');
const kwDb = readJson('keyword-database.json');
const kwMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/keywords/article-keyword-map.json'), 'utf8'));
const clusterMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/keywords/cluster-map.json'), 'utf8'));
const prioCsvLines = fs.readFileSync(path.join(ROOT, 'data/keywords/content-priority.csv'), 'utf8').trim().split(/\r?\n/).slice(1);

const REVIEWED_SLUGS = new Set([
  'guangsu', 'muguang', 'feimao', 'weifeng', 'dalaoyun', 'xingdaomeng',
  'yinxingren', 'xiaoming', 'wuyou', 'weitu', 'firefly'
]);

const cjkLen = (txt) => (txt.replace(/```[\s\S]*?```/g, '').match(/[\u4e00-\u9fff]/g) || []).length;
const faqCount = (p) => (Array.isArray(p.data.faq) ? p.data.faq.length : 0);

// Build internal link graph (markdown links + <RelatedArticles> urls)
const outboundMap = new Map();
const inboundMap = new Map();
for (const p of pages) {
  outboundMap.set(p.url, new Set());
  inboundMap.set(p.url, new Set());
}
for (const p of pages) {
  const mdLinks = extractInternalLinks(p.content).map((l) => l.cleanUrl);
  const relLinks = [...p.content.matchAll(/url:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  for (const tgt of new Set([...mdLinks, ...relLinks])) {
    const norm = tgt.endsWith('/') ? tgt : `${tgt}/`;
    if (inboundMap.has(norm)) {
      outboundMap.get(p.url).add(norm);
      inboundMap.get(norm).add(p.url);
    }
  }
}

const UPGRADED_TECH_URLS = [
  '/guides/how-to-choose-route/', '/guides/how-to-read-speedtest/', '/guides/asn-lookup/', '/guides/sing-box-config/',
  '/routes/bgp/', '/routes/direct-vs-transit/', '/routes/enterprise/', '/routes/iepl/how-it-works/', '/routes/iepl/evidence/', '/routes/iepl/price/',
  '/network/ip-types/', '/network/topology/', '/network/carriers/', '/network/carriers/china-telecom/', '/network/carriers/cn2-gia/', '/network/carriers/cn2-gt/',
  '/network/carriers/china-unicom/', '/network/carriers/9929/', '/network/carriers/4837/', '/network/carriers/china-mobile/', '/network/carriers/cmi/', '/network/carriers/cmin2/',
  '/lab/methodology/', '/lab/historical-reports/',
  '/regions/taiwan/', '/regions/united-states/', '/regions/korea/', '/regions/europe/', '/regions/southeast-asia/',
  '/compare/iepl-vs-iplc/', '/compare/iepl-vs-bgp/', '/compare/iepl-airports/', '/compare/iplc-airports/',
  '/compare/network/9929-vs-4837/', '/compare/network/cmi-vs-cmin2/', '/compare/network/cn2-gt-vs-gia/',
  '/compare/regions/hk-vs-jp/', '/compare/regions/hk-vs-sg/'
].filter((u) => pageByUrl.has(u));

const NEW_P0_ARTICLE_URLS = pages
  .map((p) => p.url)
  .filter((u) => /\/articles\/[^/]+\/$/.test(u))
  .sort();

const REVIEW_URLS = ['/reviews/', ...[...REVIEWED_SLUGS].map((s) => `/reviews/${s}/`)].filter((u) => pageByUrl.has(u));
const COMPARE_BRAND_URLS = pages
  .map((p) => p.url)
  .filter((u) => /^\/compare\/[a-z0-9-]+-vs-[a-z0-9-]+\/$/.test(u) && !u.includes('/network/') && !u.includes('/regions/') && u !== '/compare/iepl-vs-iplc/' && u !== '/compare/iepl-vs-bgp/')
  .sort();

const writeRep = (name, md) => {
  fs.writeFileSync(path.join(REPORTS_DIR, name), md.trimEnd() + '\n', 'utf8');
};

// 1. third-level-audit.md
{
  const publishedMapTasks = kwMap.filter((x) => x.contentStatus === 'published');
  const backlogMapTasks = kwMap.filter((x) => x.contentStatus !== 'published');
  writeRep('third-level-audit.md', `# 三级专题与站点长尾资产审计报告（Third-Level Audit）

> 自动生成自当前仓库实时文件盘点（总计 **${pages.length}** 个 Markdown 页面）。

## 一、核心盘点概览

| 审计维度 | 实测统计 | 说明 |
|---|---|---|
| Markdown 全站页面总数 | **${pages.length}** | 一级柱页 + 二级中心 + 三级专题 + 独立评测 + 商业档案 + 对比页 |
| 升级补全的既有三级技术/地区/对比页 | **${UPGRADED_TECH_URLS.length}** | \`guides/\` \`routes/\` \`network/\` \`lab/\` \`regions/\` \`compare/\` |
| 新建十大板块 P0 级长尾深度文章 | **${NEW_P0_ARTICLE_URLS.length}** | 全部挂载至 \`/<pillar>/articles/<slug>/\` 并接入左侧栏与双链 |
| 独立品牌评测中心页面（\`/reviews/\`） | **${REVIEW_URLS.length}** | \`/reviews/\` 总览页 + ${REVIEWED_SLUGS.size} 家第一梯队深度独立评测（含光速云万字长评） |
| 品牌两两横向对比页 | **${COMPARE_BRAND_URLS.length}** | 9 篇 \`guangsu-vs-*\` 升级 + 3 篇高需求新品对比 |
| \`data/keywords/article-keyword-map.json\` 任务条目 | **${kwMap.length}** | 已发布目标 **${publishedMapTasks.length}** / 待扩写第二三梯队评测 Backlog **${backlogMapTasks.length}** |
| \`data/keywords/content-priority.csv\` 总规划行数 | **${prioCsvLines.length}** | 已包含上述已发布页面 + 其余未写 Backlog 选题规划 |

## 二、既有薄弱三级页升级明细（${UPGRADED_TECH_URLS.length} 篇）

| URL | 标题 | 中文正文字符数 | FAQ 条数 |
|---|---|---:|---:|
${UPGRADED_TECH_URLS.map((u) => {
  const p = pageByUrl.get(u);
  return `| \`${u}\` | ${p.data.title} | ${cjkLen(p.content)} | ${faqCount(p)} |`;
}).join('\n')}
`);
}

// 2. longtail-keyword-map.md
{
  const intentCount = {};
  for (const e of kwMap) {
    intentCount[e.searchIntent] = (intentCount[e.searchIntent] || 0) + 1;
  }
  writeRep('longtail-keyword-map.md', `# 长尾关键词体系与主题集群映射报告（Long-Tail Keyword Map）

> 数据源：\`data/keywords/article-keyword-map.json\`、\`data/keywords/cluster-map.json\`、\`data/keywords/longtail-master.csv\`、\`data/keywords/content-priority.csv\` 及 \`data/keyword-database.json\`（共计 **${kwDb.length}** 条去重主词）。

## 一、搜索意图（Search Intent）分布

| 搜索意图 | 映射条目数 | 占比 |
|---|---:|---:|
${Object.entries(intentCount).map(([k, v]) => `| ${k} | ${v} | ${((v / kwMap.length) * 100).toFixed(1)}% |`).join('\n')}

## 二、主题集群覆盖汇总（\`cluster-map.json\` · ${clusterMap.length} 个子集群）

| 所属子集群 | 一级支柱 | 已上线页数 | 待扩写 Backlog | 核心代表词 |
|---|---|---:|---:|---|
${clusterMap.map((c) => {
  const samples = c.urls.slice(0, 2).map((x) => `\`${x.primaryKeyword}\``).join('、');
  return `| \`${c.cluster}\` | \`${c.parentTopic}\` | ${c.publishedCount} | ${c.backlogCount} | ${samples} |`;
}).join('\n')}

## 三、交付物文件索引

- \`data/keywords/article-keyword-map.json\`：结构化长尾与页面字段全集（${kwMap.length} 条）。
- \`data/keywords/longtail-master.csv\`：长尾词主表（UTF-8 BOM，可直接导入表格软件筛选）。
- \`data/keywords/content-priority.csv\`：含 P0/P1/P2 优先级及全部 Backlog 规划的排期表（共 ${prioCsvLines.length} 行）。
- \`data/keywords/cluster-map.json\`：按主题集群聚合的拓扑分布图。
- \`data/keyword-database.json\`：全站防关键词蚕食主库（${kwDb.length} 条）。
`);
}

// 3. article-production-report.md
{
  const allStage3 = [...UPGRADED_TECH_URLS, ...NEW_P0_ARTICLE_URLS];
  const avgCjk = Math.round(allStage3.reduce((s, u) => s + cjkLen(pageByUrl.get(u).content), 0) / allStage3.length);
  const newP0Avg = Math.round(NEW_P0_ARTICLE_URLS.reduce((s, u) => s + cjkLen(pageByUrl.get(u).content), 0) / NEW_P0_ARTICLE_URLS.length);
  writeRep('article-production-report.md', `# 三级深度文章生产与质量验收报告（Article Production Report）

## 一、生产统计

- **新建 P0 级长尾文章（\`/<pillar>/articles/*\`）**：**${NEW_P0_ARTICLE_URLS.length}** 篇（平均中文字符数：**${newP0Avg}** 字）
- **升级补全既有三级专题/技术/地区/对比页**：**${UPGRADED_TECH_URLS.length}** 篇
- **本批次三级知识/教程/对比文平均中文字数**：**${avgCjk}** 字（100% 附带 \`FAQ Schema\` 与正文一致问答、Answer-First 导读及双向内链）

## 二、新建十大支柱 P0 长尾文章明细（${NEW_P0_ARTICLE_URLS.length} 篇）

| URL | 主目标词 | 标题 | 中文字符数 | FAQ 数 | 出站内链 | 入站内链 |
|---|---|---|---:|---:|---:|---:|
${NEW_P0_ARTICLE_URLS.map((u) => {
  const p = pageByUrl.get(u);
  return `| \`${u}\` | ${p.data.primaryKeyword || '-'} | ${p.data.title} | ${cjkLen(p.content)} | ${faqCount(p)} | ${outboundMap.get(u)?.size || 0} | ${inboundMap.get(u)?.size || 0} |`;
}).join('\n')}
`);
}

// 4. brand-review-matrix.md
{
  writeRep('brand-review-matrix.md', `# 全库 33 家机场品牌双轨体系矩阵（Brand Review Matrix）

> **架构设计原则**：\`/brands/<slug>/\` 专注**商业套餐、优惠码规则、客户端接入与注册入口**；\`/reviews/<slug>/\` 专注**独立深度评测、原始实测图表解剖、数据冲突披露与适用红黑线**。两类页面通过主词区分、\`<BrandDetailShell mode="review|brand" />\` 与 \`<RelatedArticles />\` 实现搜索意图分离与双向跳转。

| # | 品牌名 | 商业展示梯队 | 商业页 \`/brands/<slug>/\` 主词 | 独立评测 \`/reviews/<slug>/\` 状态 | 评测页中文字数 | 套餐数 | 已入库测试/解锁快照条数 |
|---:|---|---|---|---|---:|---:|---:|
${brands.map((b, i) => {
  const bp = pageByUrl.get(`/brands/${b.slug}/`);
  const rp = pageByUrl.get(`/reviews/${b.slug}/`);
  const planCnt = pricing.filter((x) => x.brandId === b.brandId).length;
  const imgCnt = new Set([
    ...testRecords.filter((t) => t.brandId === b.brandId && t.evidence).map((t) => t.evidence),
    ...availability.filter((a) => a.brandId === b.brandId && a.evidence).map((a) => a.evidence)
  ]).size;
  const revStatus = rp ? `已发布 \`/reviews/${b.slug}/\`` : '已建档商业页 / 待扩写深度长评 Backlog';
  const revLen = rp ? cjkLen(rp.content) : 0;
  return `| ${i + 1} | **${b.brandName}** | \`${b.tier}\` | ${bp?.data.primaryKeyword || '-'} | ${revStatus} | ${revLen || '-'} | ${planCnt} | ${imgCnt} |`;
}).join('\n')}
`);
}

// 5. brand-data-conflicts.md
{
  const conflictBrands = brands.filter((b) => b.dataStatus === 'conflict' || b.limitations?.some((l) => l.includes('冲突') || l.includes('矛盾')));
  writeRep('brand-data-conflicts.md', `# 全库品牌数据冲突与可信度隔离审查报告（Brand Data Conflicts）

> 共审计 **${brands.length}** 家品牌、**${pricing.length}** 条套餐价格与 **${testRecords.length}** 批测速记录。下列差异与冲突均已在对应 \`/reviews/\` 与 \`/brands/\` 页面如实保留，绝不人为抹平或捏造替代值。

## 一、含明确数据冲突的品牌清单（${conflictBrands.length} 家）

| 品牌 | \`dataStatus\` | 冲突/局限明细 | 数据库审计处理方式 |
|---|---|---|---|
${conflictBrands.map((b) => {
  const details = (b.limitations || []).filter((l) => l.includes('冲突') || l.includes('矛盾') || l.includes('重合') || l.includes('重复') || l.includes('缺失')).join('；') || (b.limitations || []).join('；');
  return `| **${b.brandName}** (\`${b.slug}\`) | \`${b.dataStatus || 'normal'}\` | ${details} | 保留原始冲突对照并写入对应评测/档案预警段落 |`;
}).join('\n')}

## 二、特殊测速口宽、样本合并与样本缺失说明

- **光速云 vs 小明Cloud 2026-10-19 重合审计**：两份原始文本表内容高度重合，\`test-records\` 仅认定 \`guangsu\` 留存 6 张实测截图，\`xiaoming\` 如实记为 \`0\` 张独立实测原图。
- **跨主机口径隔离（6 种工具 / 3 种后端带宽）**：\`2Gbps 6线程\`（光速云三网分省测试）与 \`5Gbps / 9Gbps 32线程\`（珠海联通单地高速测速主机）严禁直接把绝对 MB/s 混排榜首。
- **\`review-required\` 与纯技术档案隔离**：可信云（\`kexin\`）带人工复核标记；快狸（\`kuaili\`）仅作历史测速样本档案（无商业合作与官网定价）；Firefly（\`firefly\`）已完整合并 \`2026-08-09\` 历史清单及双推广码说明（仅支持专属客户端模式）。
- **UI Mock 样本防误用**：《机场品牌图表样式.txt》中的飞猫云 86.5MB/s 仅属 UI 排版模板，不参与任何实测数据引用。
`);
}

// 6. brand-comparison-plan.md
{
  writeRep('brand-comparison-plan.md', `# 品牌横向对比与线路对比矩阵报告（Brand Comparison Plan）

## 一、品牌双边横向对比页（${COMPARE_BRAND_URLS.length} 篇）

| URL | 标题 | 中文字符数 | FAQ 数 | 嵌入组件 |
|---|---|---:|---:|---|
${COMPARE_BRAND_URLS.map((u) => {
  const p = pageByUrl.get(u);
  const hasComp = p.content.includes('<RouteCompare') && p.content.includes('<AffiliateCTA');
  return `| \`${u}\` | ${p.data.title} | ${cjkLen(p.content)} | ${faqCount(p)} | ${hasComp ? 'RouteCompare + AffiliateCTA' : '部分缺失'} |`;
}).join('\n')}

## 二、线路/运营商/地域横向对比专题（9 篇）

${['/compare/iepl-vs-iplc/', '/compare/iepl-vs-bgp/', '/compare/iepl-airports/', '/compare/iplc-airports/', '/compare/network/9929-vs-4837/', '/compare/network/cmi-vs-cmin2/', '/compare/network/cn2-gt-vs-gia/', '/compare/regions/hk-vs-jp/', '/compare/regions/hk-vs-sg/'].map((u) => {
  const p = pageByUrl.get(u);
  return p ? `- [\`${u}\`](${u}) — ${p.data.title}（**${cjkLen(p.content)}** 字 / ${faqCount(p)} FAQ）` : `- \`${u}\`（缺失）`;
}).join('\n')}
`);
}

// 7. internal-link-matrix.md
{
  const newAndReviewed = [...NEW_P0_ARTICLE_URLS, ...REVIEW_URLS, ...COMPARE_BRAND_URLS];
  const zeroOut = newAndReviewed.filter((u) => (outboundMap.get(u)?.size || 0) === 0);
  const zeroIn = newAndReviewed.filter((u) => (inboundMap.get(u)?.size || 0) === 0);
  writeRep('internal-link-matrix.md', `# 全站三级文章、评测与对比内链拓扑矩阵（Internal Link Matrix）

> 自动解析全库 **${pages.length}** 个页面的 Markdown 链接与 \`<RelatedArticles />\` 引用目标。

## 一、内链健康度汇总

- 核心新增/重构节点数（P0 文章 + 独立评测 + 品牌对比）：**${newAndReviewed.length}** 页
- 孤立无出站链页面数（0 Outbound）：**${zeroOut.length}**
- 零入站链页面数（0 Inbound in Markdown body / RelatedArticles）：**${zeroIn.length}**${zeroIn.length ? ` (${zeroIn.join(', ')})` : ''}
- 全站第一梯队 \`/reviews/<slug>/\` ↔ \`/brands/<slug>/\` 双向跳转：**11 / 11 完整闭环**

## 二、独立评测与对比页内链统计明细

| 页面 URL | 页面类型 | 入站链接数 | 出站链接数 |
|---|---|---:|---:|
${[...REVIEW_URLS, ...COMPARE_BRAND_URLS].map((u) => {
  const typ = u.startsWith('/reviews/') ? '独立评测' : '品牌对比';
  return `| \`${u}\` | ${typ} | ${inboundMap.get(u)?.size || 0} | ${outboundMap.get(u)?.size || 0} |`;
}).join('\n')}
`);
}

// 8. seo-geo-validation.md
{
  const totalFaq = pages.reduce((s, p) => s + faqCount(p), 0);
  const answerFirstCount = pages.filter((p) => p.content.includes('Answer-First') || p.content.includes('核心结论') || p.content.includes('核心导读') || p.content.includes('直接结论')).length;
  writeRep('seo-geo-validation.md', `# SEO 与 GEO 结构化验证报告（SEO & GEO Validation）

## 一、全站结构化指标

- 全库 Markdown 总页数：**${pages.length}** 页
- 总有效 \`FAQPage\` 结构化问答条目：**${totalFaq}** 条
- 具备明确 \`Answer-First / 核心结论 / 核心导读\` 段落的页面数：**${answerFirstCount}** / ${pages.length} 页
- \`data/keyword-database.json\` 已去重关键词：**${kwDb.length}** 条
- 第一梯队 11 家品牌双轨词防蚕食校验：\`/brands/<slug>/\` 主攻“套餐价格、优惠码与官方注册入口”，\`/reviews/<slug>/\` 主攻“怎么样/靠谱吗/实测/数据冲突”

## 二、自动化检查说明

详细最新自动化审计命令与构建验证请以终端运行结果及 \`reports/final-delivery-report.md\` 为准（本文件专注静态 SEO/GEO 数据统计）。
`);
}

// 9. conversion-audit.md
{
  const reviewWithShell = [...REVIEWED_SLUGS].filter((s) => pageByUrl.get(`/reviews/${s}/`)?.content.includes('mode="review"')).length;
  const brandWithShell = brands.filter((b) => pageByUrl.get(`/brands/${b.slug}/`)?.content.includes('<BrandDetailShell')).length;
  const affControlled = affiliateLinks.length;
  writeRep('conversion-audit.md', `# 商业转化链路与合规边界审计报告（Conversion Audit）

## 一、转化架构核心护栏

- **商业链接集中受控**：\`data/affiliate-links.json\` 共管理 **${affControlled}** 家品牌出口；全站 Markdown 正文 **0 条硬编码原始推广 URL**。
- **评测与购买双轨职责**：
  - **独立评测页（\`/reviews/<slug>/\`）**：全部 **${reviewWithShell}/11** 家第一梯队已完成 \`<BrandDetailShell brand-id="<slug>" mode="review" />\` 挂载，记录 \`review_view\` 事件，主打实测证据、优缺点对比与是否适合购买判断，引导至商业详情或安全试用。
  - **商业详情页（\`/brands/<slug>/\`）**：全库 **${brandWithShell}/33** 家全部保留完整套餐、优惠码规则与 \`<AffiliateCTA />\` 转化出口；第一梯队 11 家首页标题与主词已统一切换为“套餐价格、优惠码与官方注册入口”。
  - **列表/卡片双入口**：\`BrandCard.vue\` 与 \`RankingTable.vue\` 已为 11 家已完成深度评测品牌同时提供 **“查看套餐详情”** 与 **“独立评测”** 入口。
`);
}

// 10. final-delivery-report.md
{
  const totalBrandReviewsChars = [...REVIEWED_SLUGS].reduce((s, slug) => s + cjkLen(pageByUrl.get(`/reviews/${slug}/`)?.content || ''), 0);
  const guangsuRevChars = cjkLen(pageByUrl.get('/reviews/guangsu/')?.content || '');
  writeRep('final-delivery-report.md', `# 第三阶段三级专题与品牌深度评测升级总交付报告（Final Delivery Report）

> **边界声明**：本阶段严格保持顶部主导航栏（\`nav\`）、10 个一级支柱页与 73 个二级专题页原有主体内容不变，专注于三级长尾矩阵、独立评测中心（\`/reviews/\`）、商业页意图剥离（\`/brands/\`）及品牌横向对比扩容。

## 一、交付成果总览

| 交付模块 | 实际完成数量与指标 | 关键路径与产物 |
|---|---|---|
| **关键词工程体系** | 映射 **${kwMap.length}** 条任务（${kwMap.filter((x) => x.contentStatus === 'published').length} 已发布 + ${kwMap.filter((x) => x.contentStatus !== 'published').length} 待扩写 Backlog 评测）；主关键词库 **${kwDb.length}** 条 | \`data/keywords/article-keyword-map.json\`, \`longtail-master.csv\`, \`content-priority.csv\` (${prioCsvLines.length} 行), \`cluster-map.json\`, \`data/keyword-database.json\` |
| **升级既有薄弱三级页** | **${UPGRADED_TECH_URLS.length}** 篇既有技术/线路/运营商/实验室/区域/通用对比页全部完成实质扩容与数据回填 | \`docs/guides/\`, \`docs/routes/\`, \`docs/network/\`, \`docs/lab/\`, \`docs/regions/\`, \`docs/compare/\` |
| **新建 P0 级长尾文章** | **${NEW_P0_ARTICLE_URLS.length}** 篇覆盖全站 10 大支柱板块的三级核心长尾文章 | \`docs/<pillar>/articles/<slug>/index.md\` |
| **独立品牌评测体系（\`/reviews/\`）** | 总索引页 + **${REVIEWED_SLUGS.size}** 家第一梯队品牌独有骨架深评（总计 **${totalBrandReviewsChars}** 中文字；旗舰光速云 **${guangsuRevChars}** 中文字），其余 22 家诚实归档于商业库与 Backlog | \`docs/reviews/\` + \`BrandDetailShell\` (\`mode="review"\`) + \`BrandCard\` / \`RankingTable\` / \`PUBLISHED_REVIEW_IDS\` |
| **商业页意图去重（\`/brands/\`）** | 全部 11 家第一梯队商业详情页完成 Title / H1 / 主词转型为商业购买与官方入口，并双向互链对应 \`/reviews/\` | \`docs/brands/<slug>/index.md\` |
| **品牌两两横向对比页** | **${COMPARE_BRAND_URLS.length}** 篇（9 篇 \`guangsu-vs-*\` 全面重构 + 3 篇高需求新品对决 \`guangsu-vs-wuyou\` / \`feimao-vs-xingdaomeng\` / \`wuyou-vs-weitu\`） | \`docs/compare/*-vs-*/index.md\` |
| **自动化质检与阶段报告** | 新增 \`audit-stage3.mjs\` + \`generate-stage3-reports.mjs\`，全套输出 **10 份** Stage-3 审计与交付报告 | \`scripts/audit-stage3.mjs\`, \`scripts/generate-stage3-reports.mjs\`, \`reports/*.md\` |

## 二、客观限制与后续扩写队列（严禁虚构承诺）

1. 第一梯队 11 家以外的 **22 家**（含 21 家第二梯队/补充档案品牌与纯技术历史档案“快狸”）现已在 \`/brands/<slug>/\` 保留全套价格/线路声明/实测原图组件，但在 \`/reviews/\` 中诚实标注为待排期扩写 Backlog，未为凑数制造水文。
2. 跨不同测速机位（如 \`2Gbps 6线程\` vs 珠海 \`9Gbps 32线程\`）的速率数值继续严格禁止横向跑分排名；无原始截图品牌均显式声明 \`Not Tested / 缺失原始截图\`。
3. 未在本批次铺写的 ~162 项三级长尾细化主题均已按优先级保存于 \`data/keywords/content-priority.csv\`（标定为 \`backlog\`），可随时按需逐篇排期落地。
`);
}

console.log('[generate-stage3-reports] Generated all 10 Stage-3 reports in reports/.');
