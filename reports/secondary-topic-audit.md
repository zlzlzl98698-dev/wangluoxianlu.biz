# 二级专题页全面升级与核查报告（Secondary Topic Audit）

- **核查日期**：`2026-11-28`
- **站点范围**：`wangluoxianlu.biz` 全部 `10` 个一级专题下属二级子专题中心
- **全库 Markdown 页面总数**：`191` 页
- **本次升级/新建二级中心页面数**：`73` 页（Batch 1: 22 页、Batch 2: 24 页、Batch 3: 27 页）
- **同义复用已有权威页数**：`3` 项（含 `01.7` 复用 `/guides/how-to-choose-route/`、`03.1` 复用 `/brands/`、`03.4` 复用 `/pricing/`）
- **73 页有效汉字总量 / 均值**：`186326` 字 / 平均每页 `2552` 字（最低 `/compare/brands/` 1696 字，最高 `/recommend/rankings/` 3739 字）
- **说明（历史基准口径）**：当前工作区未启用 Git 仓库历史快照，因此不虚构改前精确字符数，表格如实记录状态（`升级` / `新建` / `复用`）。

## 全局质量与 SEO 校验汇总

- **重复 SEO Title 数（全库 191 页）**：`0`
- **重复 Meta Description 数（全库 191 页）**：`0`
- **H1 数量非 1 的二级专题数**：`0`
- **FAQ Schema 与正文 `###` 标题 1:1 匹配不一致数**：`0`（共 `584` 组 FAQ 100% 对齐）
- **二级专题出站内部死链数**：`0`
- **孤立零入链二级中心数（inbound = 0）**：`0`
- **硬编码未受控推广链接数**：`0`

## 73 个升级/新建二级中心 + 3 个复用页明细表

| 编号 | 一级专题 | 批次 | 操作状态 | URL | 有效汉字 | H2章 | FAQ(匹配) | 出链(去重) | 入链页面数 | 死链 | 交互组件 |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---|
| 01.1 | recommend | Batch 1 | 升级 | `/recommend/rankings/` | 3739 | 9 | 8/8 | 35 | 3 | 0 | SourceNote, RankingTable |
| 01.2 | recommend | Batch 1 | 升级 | `/recommend/reliable/` | 3593 | 8 | 8/8 | 40 | 2 | 0 | SourceNote |
| 01.3 | recommend | Batch 1 | 升级 | `/recommend/stable/` | 3456 | 9 | 8/8 | 28 | 5 | 0 | SourceNote |
| 01.4 | recommend | Batch 1 | 升级(合并01.5) | `/recommend/beginner/` | 3266 | 8 | 8/8 | 34 | 2 | 0 | SourceNote |
| 01.6 | recommend | Batch 1 | 升级 | `/recommend/cost-effective/` | 2955 | 9 | 8/8 | 25 | 4 | 0 | SourceNote |
| 01.7 | recommend | Batch 1(复用) | 复用既有页 | `/guides/how-to-choose-route/` | 236 | 0 | 0/0 | 1 | 1 | 0 | 纯静态表 |
| 01.8 | recommend | Batch 1 | 升级 | `/recommend/iepl/` | 2608 | 8 | 8/8 | 33 | 4 | 0 | SourceNote, RankingTable |
| 01.9 | recommend | Batch 1 | 升级 | `/recommend/iplc/` | 2436 | 8 | 8/8 | 17 | 4 | 0 | SourceNote, RankingTable |
| 01.10 | recommend | Batch 1 | 升级 | `/recommend/bgp/` | 2491 | 8 | 8/8 | 19 | 2 | 0 | SourceNote, RankingTable |
| 01.11 | recommend | Batch 1 | 升级 | `/recommend/ai/` | 2991 | 8 | 8/8 | 16 | 14 | 0 | SourceNote |
| 01.12 | recommend | Batch 1 | 升级 | `/recommend/hong-kong/` | 2136 | 8 | 8/8 | 19 | 4 | 0 | SourceNote, RankingTable |
| 01.13 | recommend | Batch 1 | 升级 | `/recommend/japan/` | 2258 | 8 | 8/8 | 17 | 4 | 0 | SourceNote, RankingTable |
| 02.1 | pricing | Batch 1 | 升级(合并02.2/02.3) | `/pricing/cheap/` | 3159 | 8 | 8/8 | 29 | 8 | 0 | SourceNote, ToolWorkbench |
| 02.4 | pricing | Batch 1 | 升级(合并02.7) | `/pricing/monthly-vs-annual/` | 2548 | 8 | 8/8 | 22 | 9 | 0 | SourceNote, ToolWorkbench |
| 02.5 | pricing | Batch 1 | 升级 | `/pricing/pay-as-you-go/` | 2745 | 8 | 8/8 | 19 | 10 | 0 | SourceNote, ToolWorkbench |
| 02.6 | pricing | Batch 1 | 升级 | `/pricing/value/` | 2431 | 8 | 8/8 | 15 | 7 | 0 | SourceNote, ToolWorkbench |
| 02.8 | pricing | Batch 1 | 升级 | `/pricing/high-traffic/` | 2414 | 7 | 8/8 | 22 | 9 | 0 | SourceNote, ToolWorkbench |
| 02.9 | pricing | Batch 1 | 升级 | `/pricing/dedicated-plans/` | 2977 | 8 | 8/8 | 13 | 6 | 0 | SourceNote, ToolWorkbench |
| 03.1 | brands | Batch 1(复用) | 复用一级柱页 | `/brands/` | 2742 | 9 | 8/8 | 38 | 5 | 0 | SourceNote, RankingTable, RelatedArticles |
| 03.2 | brands | Batch 1 | 升级 | `/brands/reviews/` | 2692 | 7 | 8/8 | 42 | 2 | 0 | SourceNote |
| 03.3 | brands | Batch 1 | 升级 | `/brands/official-sites/` | 2802 | 8 | 8/8 | 38 | 5 | 0 | SourceNote, AffiliateCTA |
| 03.4 | brands | Batch 1(复用) | 复用对应专题 | `/pricing/` | 3127 | 11 | 8/8 | 14 | 4 | 0 | SourceNote, ToolWorkbench, PricingTable, RelatedArticles |
| 03.5 | brands | Batch 1 | 升级 | `/brands/coupons/` | 2353 | 7 | 8/8 | 35 | 6 | 0 | SourceNote |
| 03.6 | brands | Batch 1 | 升级 | `/brands/guangsu/route-report/` | 2351 | 9 | 8/8 | 5 | 11 | 0 | SourceNote, RouteEvidence, NetworkTopology, PerformanceReport, AvailabilityMatrix, AffiliateCTA |
| 03.7 | brands | Batch 1 | 升级 | `/compare/brands/` | 1696 | 5 | 8/8 | 15 | 4 | 0 | SourceNote, RouteCompare |
| 04.1 | vpn | Batch 2 | 升级 | `/vpn/reviews/` | 2678 | 8 | 8/8 | 6 | 5 | 0 | SourceNote |
| 04.2 | vpn | Batch 2 | 升级 | `/vpn/vs-airport/` | 2937 | 8 | 8/8 | 13 | 5 | 0 | SourceNote |
| 04.3 | vpn | Batch 2 | 升级(合并04.4/04.5) | `/vpn/platforms/` | 2297 | 7 | 8/8 | 13 | 1 | 0 | SourceNote |
| 04.6 | vpn | Batch 2 | 升级 | `/vpn/free-vpn/` | 2894 | 8 | 8/8 | 11 | 5 | 0 | SourceNote |
| 04.7 | vpn | Batch 2 | 升级 | `/vpn/accelerator/` | 2695 | 8 | 8/8 | 5 | 3 | 0 | SourceNote, ToolWorkbench |
| 05.1 | clients | Batch 2 | 升级 | `/clients/clash-verge-rev/` | 2288 | 8 | 8/8 | 20 | 18 | 0 | SourceNote, CompatibilityMatrix |
| 05.2 | clients | Batch 2 | 升级(合并05.5) | `/clients/mihomo/` | 2370 | 8 | 8/8 | 9 | 8 | 0 | SourceNote, CompatibilityMatrix |
| 05.3 | clients | Batch 2 | 升级 | `/clients/v2rayn/` | 2140 | 8 | 8/8 | 12 | 13 | 0 | SourceNote, CompatibilityMatrix |
| 05.4 | clients | Batch 2 | 升级 | `/clients/shadowrocket/` | 2699 | 8 | 8/8 | 19 | 11 | 0 | SourceNote, CompatibilityMatrix |
| 05.6 | clients | Batch 2 | 升级 | `/clients/sing-box/` | 2157 | 8 | 8/8 | 17 | 12 | 0 | SourceNote, CompatibilityMatrix |
| 05.7 | clients | Batch 2 | 升级 | `/clients/flclash/` | 1769 | 7 | 8/8 | 16 | 20 | 0 | SourceNote, CompatibilityMatrix |
| 05.8 | clients | Batch 2 | 升级 | `/clients/hiddify/` | 1989 | 7 | 8/8 | 8 | 15 | 0 | SourceNote, CompatibilityMatrix |
| 05.9 | clients | Batch 2 | 升级 | `/clients/windows/` | 2298 | 8 | 8/8 | 30 | 7 | 0 | SourceNote, CompatibilityMatrix |
| 05.10 | clients | Batch 2 | 升级 | `/clients/android/` | 2149 | 7 | 8/8 | 16 | 8 | 0 | SourceNote, CompatibilityMatrix |
| 05.11 | clients | Batch 2 | 升级 | `/clients/ios/` | 2496 | 8 | 8/8 | 16 | 6 | 0 | SourceNote, CompatibilityMatrix |
| 05.12 | clients | Batch 2 | 升级 | `/clients/macos/` | 2162 | 7 | 8/8 | 8 | 6 | 0 | SourceNote, CompatibilityMatrix |
| 05.13 | clients | Batch 2 | 升级 | `/clients/linux/` | 1860 | 7 | 8/8 | 8 | 6 | 0 | SourceNote |
| 05.14 | clients | Batch 2 | 升级 | `/clients/openwrt/` | 2392 | 8 | 8/8 | 24 | 11 | 0 | SourceNote, CompatibilityMatrix |
| 06.1 | services | Batch 2 | 升级 | `/services/chatgpt/` | 2645 | 8 | 8/8 | 14 | 8 | 0 | SourceNote |
| 06.2 | services | Batch 2 | 升级 | `/services/claude/` | 2926 | 8 | 8/8 | 15 | 5 | 0 | SourceNote |
| 06.3 | services | Batch 2 | 升级 | `/services/gemini/` | 2535 | 8 | 8/8 | 14 | 7 | 0 | SourceNote |
| 06.5 | services | Batch 2 | 升级 | `/services/netflix/` | 2606 | 8 | 8/8 | 18 | 3 | 0 | SourceNote |
| 06.6 | services | Batch 2 | 升级 | `/services/tiktok/` | 2568 | 8 | 8/8 | 6 | 5 | 0 | SourceNote |
| 06.7 | services | Batch 2 | 升级 | `/services/compatibility/` | 2181 | 7 | 8/8 | 12 | 7 | 0 | SourceNote, AvailabilityMatrix |
| 07.1 | network | Batch 3 | 升级 | `/routes/iepl/` | 2649 | 8 | 8/8 | 14 | 3 | 0 | SourceNote |
| 07.2 | network | Batch 3 | 升级 | `/routes/iplc/` | 2222 | 7 | 8/8 | 13 | 3 | 0 | SourceNote |
| 07.3 | network | Batch 3 | 升级 | `/regions/hong-kong/` | 2055 | 8 | 8/8 | 15 | 7 | 0 | SourceNote, NodeInventory |
| 07.4 | network | Batch 3 | 升级 | `/regions/japan/` | 1958 | 8 | 8/8 | 8 | 7 | 0 | SourceNote, NodeInventory |
| 07.5 | network | Batch 3 | 升级 | `/regions/singapore/` | 1998 | 8 | 8/8 | 15 | 6 | 0 | SourceNote, NodeInventory |
| 07.6 | network | Batch 3 | 升级 | `/lab/latency/` | 2451 | 8 | 8/8 | 12 | 4 | 0 | SourceNote, ToolWorkbench |
| 07.7 | network | Batch 3 | 新建 | `/network/multipliers/` | 2193 | 7 | 8/8 | 9 | 1 | 0 | SourceNote, ToolWorkbench |
| 07.8 | network | Batch 3 | 升级 | `/lab/peak-hour-testing/` | 2462 | 8 | 8/8 | 10 | 6 | 0 | SourceNote |
| 08.1 | guides | Batch 3 | 新建(合并08.4) | `/guides/subscription/` | 2538 | 7 | 8/8 | 21 | 5 | 0 | SourceNote |
| 08.2 | guides | Batch 3 | 升级 | `/guides/clash-config/` | 2459 | 8 | 8/8 | 9 | 12 | 0 | SourceNote |
| 08.3 | guides | Batch 3 | 新建 | `/guides/client-install/` | 2177 | 7 | 8/8 | 10 | 4 | 0 | SourceNote |
| 08.5 | guides | Batch 3 | 升级 | `/guides/routing-rules/` | 2586 | 8 | 8/8 | 10 | 21 | 0 | SourceNote |
| 08.6 | guides | Batch 3 | 升级 | `/guides/tun-and-fake-ip/` | 2723 | 8 | 8/8 | 6 | 17 | 0 | SourceNote |
| 08.7 | guides | Batch 3 | 新建 | `/guides/dns-config/` | 2556 | 8 | 8/8 | 5 | 4 | 0 | SourceNote |
| 08.8 | guides | Batch 3 | 新建 | `/guides/multi-device/` | 2647 | 8 | 8/8 | 20 | 2 | 0 | SourceNote |
| 09.1 | troubleshooting | Batch 3 | 新建(合并09.3) | `/troubleshooting/node-timeout/` | 2850 | 8 | 8/8 | 9 | 6 | 0 | SourceNote |
| 09.2 | troubleshooting | Batch 3 | 升级 | `/troubleshooting/subscription-failed/` | 2684 | 8 | 8/8 | 6 | 15 | 0 | SourceNote |
| 09.4 | troubleshooting | Batch 3 | 新建(合并09.6) | `/troubleshooting/dns-and-connected-no-internet/` | 2624 | 8 | 8/8 | 6 | 5 | 0 | SourceNote |
| 09.5 | troubleshooting | Batch 3 | 新建(合并09.8) | `/troubleshooting/proxy-and-startup/` | 2354 | 8 | 8/8 | 5 | 3 | 0 | SourceNote |
| 09.7 | troubleshooting | Batch 3 | 升级 | `/troubleshooting/high-latency/` | 2359 | 7 | 8/8 | 6 | 7 | 0 | SourceNote, ToolWorkbench |
| 09.9 | troubleshooting | Batch 3 | 升级 | `/troubleshooting/peak-hour-slowdown/` | 2663 | 8 | 8/8 | 8 | 4 | 0 | SourceNote |
| 06.4 | troubleshooting | Batch 3 | 升级(承接06.4) | `/troubleshooting/ai-access-issues/` | 2579 | 8 | 8/8 | 7 | 12 | 0 | SourceNote |
| 10.1 | risk | Batch 3 | 新建(合并10.6/10.8) | `/risk/brand-status/` | 3081 | 8 | 8/8 | 23 | 6 | 0 | SourceNote |
| 10.2 | risk | Batch 3 | 升级 | `/risk/fake-iepl-claims/` | 2774 | 8 | 8/8 | 12 | 6 | 0 | SourceNote |
| 10.3 | risk | Batch 3 | 升级 | `/risk/alternatives/` | 2664 | 8 | 8/8 | 16 | 9 | 0 | SourceNote |
| 10.4 | risk | Batch 3 | 升级 | `/risk/refund-and-annual-risks/` | 3063 | 8 | 8/8 | 11 | 8 | 0 | SourceNote |
| 10.5 | risk | Batch 3 | 升级(合并10.7) | `/risk/client-download-security/` | 3129 | 8 | 8/8 | 7 | 20 | 0 | SourceNote |