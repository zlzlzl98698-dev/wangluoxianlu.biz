# PROJECT_STATUS.md｜项目执行与核实状态台账

更新日期：2026-11-28

## 一、已完成（Completed & Verified）
- VitePress + Vue 3 + TypeScript + Pagefind 工程初始化及原创简白主题（`#FFFFFF` / `#F5F7FA` / `#3346A8` / `#087F8C`）+ Dark Network Observatory 报告卡片体系。
- 10 个一级主导航（可点击主入口 + 桌面悬停/点击/键盘下拉 + 移动端手风琴菜单）及对应专题页、多级侧边栏、面包屑与相关阅读矩阵。
- 结构化数据库（`data/*.json`）：33 家机场品牌（含光速云主推、前11家第一梯队、18家第二梯队、3家补充及快狸纯技术档案）、130+ 条去重多周期套餐、24 款客户端、8 大全球节点地区、9 项运营商/ASN 实体、12 项线路类型及全量审计报告（`reports/*.md`）。
- 原始证据图片保留与索引：2026-08-11 16 张 PNG + 2 张无忧链接 JPG + 2026-08-19 光速云 5 张 JPG 全部无改写保留。
- 12 个实装交互工具（`/tools/*`）以及全部 20+ 可执行导入、聚类、审计、RSS 与 QA 报告脚本。
- Apache `.htaccess`、自动 `sitemap.xml`、`robots.txt`、`rss.xml`、`llms.txt` 与全站 Canonical/OG/JSON-LD。

## 二、待核实 / 依赖外部资料（Pending / External Verification）
1. **32 家商业品牌的独立官方根域名**：原始推广清单仅提供联盟注册链接，未含独立官方根域名，统一标为 `null`（待核实）。
2. **可信云 2026-08-11 截图完整日期**：图底仅清晰可见 `15:32:35`，保持 `review-required` 状态待复核原始记录。
3. **遮挡流量字段**：浪网入门档（`截150G`）与灵动云至尊私人定制（`截图遮挡`）保持 `unknown`。
4. **11 款传统海外 VPN 产品**：`data/vpn-products.json` 与 `/vpn/reviews/` 已建档，因暂无独立实测与定价核实，保持 `pending-verification`。
5. **端到端物理专线电路证明**：目前全部品牌均未提供运营商电路合同或双向 MTR 证据，跨境路径统一标注未独立验证。

## 三、下一阶段建议（Next Phase）
- 接入 Google Search Console / Bing Webmaster Tools 站长验证 Meta（填入 `.env` 对应变量）并导入真实搜索查询 CSV 运行 `npm run keywords:import`。
- 针对缺失 `2026-08-11` 原始截图的品牌（暮光加速、大佬云、隐形人、小明Cloud、Firefly 等）按统一晚高峰工具标准补充独立实测并归档至 `data/test-records.json`。
- 基于长尾问题库持续扩展各客户端分平台排障文章与地区性能复测记录。
