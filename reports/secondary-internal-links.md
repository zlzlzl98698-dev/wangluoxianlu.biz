# 二级专题站内内链矩阵与回链建议报告（Secondary Internal Links）

- **硬性审计**：全库 `191` 页出站/入站内链经 `audit-links.mjs` 与全量正则解析校验，死链数均为 `0`。
- **孤立页面检查**：`73` 个新建/升级二级中心目前均有真实入站内链（最小入链数 `1`）。

## 一、跨层级内链分布统计表

| 编号 | 二级中心 URL | 出站去重内链 | 出站总引用 | 站内入链页数 | 死链数 | 代表入站来源页（前5项） |
|---|---|---:|---:|---:|---:|---|
| 01.1 | `/recommend/rankings/` | 35 | 70 | 3 | 0 | `/recommend/`, `/recommend/reliable/`, `/recommend/stable/` |
| 01.2 | `/recommend/reliable/` | 40 | 47 | 2 | 0 | `/recommend/rankings/`, `/recommend/stable/` |
| 01.3 | `/recommend/stable/` | 28 | 37 | 5 | 0 | `/lab/latency/`, `/lab/peak-hour-testing/`, `/recommend/rankings/`, `/recommend/reliable/`, `/troubleshooting/peak-hour-slowdown/` |
| 01.4 | `/recommend/beginner/` | 34 | 49 | 2 | 0 | `/recommend/rankings/`, `/recommend/reliable/` |
| 01.6 | `/recommend/cost-effective/` | 25 | 44 | 4 | 0 | `/network/multipliers/`, `/pricing/cheap/`, `/pricing/value/`, `/recommend/rankings/` |
| 01.8 | `/recommend/iepl/` | 33 | 48 | 4 | 0 | `/recommend/iplc/`, `/recommend/rankings/`, `/recommend/stable/`, `/routes/iepl/` |
| 01.9 | `/recommend/iplc/` | 17 | 26 | 4 | 0 | `/recommend/iepl/`, `/recommend/rankings/`, `/recommend/stable/`, `/routes/iplc/` |
| 01.10 | `/recommend/bgp/` | 19 | 29 | 2 | 0 | `/recommend/iepl/`, `/recommend/rankings/` |
| 01.11 | `/recommend/ai/` | 16 | 25 | 14 | 0 | `/clients/flclash/`, `/clients/shadowrocket/`, `/guides/routing-rules/`, `/recommend/beginner/`, `/recommend/hong-kong/` |
| 01.12 | `/recommend/hong-kong/` | 19 | 28 | 4 | 0 | `/lab/latency/`, `/recommend/japan/`, `/recommend/rankings/`, `/regions/hong-kong/` |
| 01.13 | `/recommend/japan/` | 17 | 27 | 4 | 0 | `/lab/latency/`, `/recommend/hong-kong/`, `/recommend/rankings/`, `/regions/japan/` |
| 02.1 | `/pricing/cheap/` | 29 | 40 | 8 | 0 | `/brands/coupons/`, `/pricing/monthly-vs-annual/`, `/pricing/pay-as-you-go/`, `/pricing/value/`, `/recommend/cost-effective/` |
| 02.4 | `/pricing/monthly-vs-annual/` | 22 | 25 | 9 | 0 | `/brands/coupons/`, `/pricing/cheap/`, `/pricing/high-traffic/`, `/pricing/`, `/pricing/pay-as-you-go/` |
| 02.5 | `/pricing/pay-as-you-go/` | 19 | 31 | 10 | 0 | `/pricing/cheap/`, `/pricing/`, `/pricing/monthly-vs-annual/`, `/recommend/beginner/`, `/recommend/cost-effective/` |
| 02.6 | `/pricing/value/` | 15 | 16 | 7 | 0 | `/brands/coupons/`, `/network/multipliers/`, `/pricing/cheap/`, `/pricing/dedicated-plans/`, `/pricing/high-traffic/` |
| 02.8 | `/pricing/high-traffic/` | 22 | 34 | 9 | 0 | `/clients/openwrt/`, `/guides/multi-device/`, `/network/multipliers/`, `/pricing/dedicated-plans/`, `/pricing/monthly-vs-annual/` |
| 02.9 | `/pricing/dedicated-plans/` | 13 | 16 | 6 | 0 | `/pricing/`, `/recommend/`, `/routes/enterprise/`, `/routes/iepl/`, `/routes/iepl/price/` |
| 03.2 | `/brands/reviews/` | 42 | 43 | 2 | 0 | `/brands/guangsu/route-report/`, `/compare/brands/` |
| 03.3 | `/brands/official-sites/` | 38 | 41 | 5 | 0 | `/brands/coupons/`, `/brands/reviews/`, `/risk/brand-status/`, `/risk/client-download-security/`, `/troubleshooting/subscription-failed/` |
| 03.5 | `/brands/coupons/` | 35 | 35 | 6 | 0 | `/brands/official-sites/`, `/brands/reviews/`, `/pricing/monthly-vs-annual/`, `/pricing/value/`, `/recommend/cost-effective/` |
| 03.6 | `/brands/guangsu/route-report/` | 5 | 6 | 11 | 0 | `/brands/`, `/brands/reviews/`, `/lab/latency/`, `/lab/peak-hour-testing/`, `/recommend/hong-kong/` |
| 03.7 | `/compare/brands/` | 15 | 15 | 4 | 0 | `/brands/`, `/brands/reviews/`, `/compare/`, `/risk/alternatives/` |
| 04.1 | `/vpn/reviews/` | 6 | 6 | 5 | 0 | `/vpn/accelerator/`, `/vpn/free-vpn/`, `/vpn/`, `/vpn/platforms/`, `/vpn/vs-airport/` |
| 04.2 | `/vpn/vs-airport/` | 13 | 14 | 5 | 0 | `/vpn/accelerator/`, `/vpn/free-vpn/`, `/vpn/`, `/vpn/platforms/`, `/vpn/reviews/` |
| 04.3 | `/vpn/platforms/` | 13 | 15 | 1 | 0 | `/vpn/reviews/` |
| 04.6 | `/vpn/free-vpn/` | 11 | 17 | 5 | 0 | `/risk/client-download-security/`, `/vpn/accelerator/`, `/vpn/platforms/`, `/vpn/reviews/`, `/vpn/vs-airport/` |
| 04.7 | `/vpn/accelerator/` | 5 | 5 | 3 | 0 | `/vpn/`, `/vpn/reviews/`, `/vpn/vs-airport/` |
| 05.1 | `/clients/clash-verge-rev/` | 20 | 20 | 18 | 0 | `/clients/flclash/`, `/clients/hiddify/`, `/clients/`, `/clients/linux/`, `/clients/macos/` |
| 05.2 | `/clients/mihomo/` | 9 | 16 | 8 | 0 | `/clients/android/`, `/clients/clash-verge-rev/`, `/clients/flclash/`, `/clients/linux/`, `/clients/openwrt/` |
| 05.3 | `/clients/v2rayn/` | 12 | 15 | 13 | 0 | `/clients/android/`, `/clients/clash-verge-rev/`, `/clients/`, `/clients/linux/`, `/clients/macos/` |
| 05.4 | `/clients/shadowrocket/` | 19 | 21 | 11 | 0 | `/clients/flclash/`, `/clients/`, `/clients/ios/`, `/guides/`, `/guides/multi-device/` |
| 05.6 | `/clients/sing-box/` | 17 | 23 | 12 | 0 | `/clients/android/`, `/clients/hiddify/`, `/clients/`, `/clients/ios/`, `/clients/linux/` |
| 05.7 | `/clients/flclash/` | 16 | 22 | 20 | 0 | `/clients/android/`, `/clients/clash-verge-rev/`, `/clients/hiddify/`, `/clients/`, `/clients/linux/` |
| 05.8 | `/clients/hiddify/` | 8 | 8 | 15 | 0 | `/clients/android/`, `/clients/flclash/`, `/clients/`, `/clients/ios/`, `/clients/linux/` |
| 05.9 | `/clients/windows/` | 30 | 38 | 7 | 0 | `/clients/flclash/`, `/clients/hiddify/`, `/clients/`, `/clients/v2rayn/`, `/guides/client-install/` |
| 05.10 | `/clients/android/` | 16 | 23 | 8 | 0 | `/clients/flclash/`, `/clients/hiddify/`, `/clients/`, `/clients/mihomo/`, `/clients/v2rayn/` |
| 05.11 | `/clients/ios/` | 16 | 19 | 6 | 0 | `/clients/hiddify/`, `/clients/`, `/clients/shadowrocket/`, `/guides/client-install/`, `/pricing/` |
| 05.12 | `/clients/macos/` | 8 | 15 | 6 | 0 | `/clients/clash-verge-rev/`, `/clients/flclash/`, `/clients/`, `/guides/client-install/`, `/guides/tun-and-fake-ip/` |
| 05.13 | `/clients/linux/` | 8 | 12 | 6 | 0 | `/clients/clash-verge-rev/`, `/clients/flclash/`, `/clients/`, `/clients/openwrt/`, `/guides/client-install/` |
| 05.14 | `/clients/openwrt/` | 24 | 24 | 11 | 0 | `/clients/`, `/clients/mihomo/`, `/clients/sing-box/`, `/guides/clash-config/`, `/guides/client-install/` |
| 06.1 | `/services/chatgpt/` | 14 | 21 | 8 | 0 | `/guides/routing-rules/`, `/recommend/ai/`, `/regions/japan/`, `/services/claude/`, `/services/compatibility/` |
| 06.2 | `/services/claude/` | 15 | 15 | 5 | 0 | `/guides/routing-rules/`, `/services/chatgpt/`, `/services/compatibility/`, `/services/gemini/`, `/troubleshooting/ai-access-issues/` |
| 06.3 | `/services/gemini/` | 14 | 16 | 7 | 0 | `/guides/routing-rules/`, `/regions/japan/`, `/regions/singapore/`, `/services/chatgpt/`, `/services/claude/` |
| 06.5 | `/services/netflix/` | 18 | 29 | 3 | 0 | `/services/compatibility/`, `/services/`, `/services/tiktok/` |
| 06.6 | `/services/tiktok/` | 6 | 7 | 5 | 0 | `/regions/singapore/`, `/services/compatibility/`, `/services/gemini/`, `/services/`, `/services/netflix/` |
| 06.7 | `/services/compatibility/` | 12 | 16 | 7 | 0 | `/guides/routing-rules/`, `/risk/fake-iepl-claims/`, `/services/chatgpt/`, `/services/claude/`, `/services/netflix/` |
| 07.1 | `/routes/iepl/` | 14 | 17 | 3 | 0 | `/network/`, `/recommend/iepl/`, `/routes/iplc/` |
| 07.2 | `/routes/iplc/` | 13 | 14 | 3 | 0 | `/network/`, `/recommend/iplc/`, `/routes/iepl/` |
| 07.3 | `/regions/hong-kong/` | 15 | 18 | 7 | 0 | `/network/`, `/recommend/hong-kong/`, `/recommend/`, `/recommend/stable/`, `/regions/japan/` |
| 07.4 | `/regions/japan/` | 8 | 8 | 7 | 0 | `/network/`, `/recommend/ai/`, `/recommend/japan/`, `/recommend/stable/`, `/regions/hong-kong/` |
| 07.5 | `/regions/singapore/` | 15 | 16 | 6 | 0 | `/network/`, `/recommend/ai/`, `/recommend/stable/`, `/regions/hong-kong/`, `/regions/japan/` |
| 07.6 | `/lab/latency/` | 12 | 13 | 4 | 0 | `/lab/`, `/lab/peak-hour-testing/`, `/network/`, `/troubleshooting/high-latency/` |
| 07.7 | `/network/multipliers/` | 9 | 9 | 1 | 0 | `/pricing/value/` |
| 07.8 | `/lab/peak-hour-testing/` | 10 | 10 | 6 | 0 | `/lab/`, `/lab/latency/`, `/network/`, `/recommend/stable/`, `/risk/fake-iepl-claims/` |
| 08.1 | `/guides/subscription/` | 21 | 22 | 5 | 0 | `/guides/clash-config/`, `/guides/client-install/`, `/guides/multi-device/`, `/risk/client-download-security/`, `/troubleshooting/subscription-failed/` |
| 08.2 | `/guides/clash-config/` | 9 | 15 | 12 | 0 | `/clients/clash-verge-rev/`, `/clients/`, `/clients/mihomo/`, `/clients/windows/`, `/guides/client-install/` |
| 08.3 | `/guides/client-install/` | 10 | 11 | 4 | 0 | `/guides/multi-device/`, `/guides/subscription/`, `/risk/client-download-security/`, `/troubleshooting/proxy-and-startup/` |
| 08.5 | `/guides/routing-rules/` | 10 | 11 | 21 | 0 | `/clients/clash-verge-rev/`, `/clients/`, `/clients/mihomo/`, `/clients/openwrt/`, `/clients/shadowrocket/` |
| 08.6 | `/guides/tun-and-fake-ip/` | 6 | 6 | 17 | 0 | `/clients/clash-verge-rev/`, `/clients/`, `/clients/macos/`, `/clients/mihomo/`, `/clients/openwrt/` |
| 08.7 | `/guides/dns-config/` | 5 | 6 | 4 | 0 | `/guides/clash-config/`, `/guides/routing-rules/`, `/guides/tun-and-fake-ip/`, `/troubleshooting/dns-and-connected-no-internet/` |
| 08.8 | `/guides/multi-device/` | 20 | 24 | 2 | 0 | `/guides/subscription/`, `/pricing/value/` |
| 09.1 | `/troubleshooting/node-timeout/` | 9 | 13 | 6 | 0 | `/risk/brand-status/`, `/troubleshooting/dns-and-connected-no-internet/`, `/troubleshooting/high-latency/`, `/troubleshooting/peak-hour-slowdown/`, `/troubleshooting/proxy-and-startup/` |
| 09.2 | `/troubleshooting/subscription-failed/` | 6 | 6 | 15 | 0 | `/brands/official-sites/`, `/clients/android/`, `/clients/clash-verge-rev/`, `/clients/flclash/`, `/clients/` |
| 09.4 | `/troubleshooting/dns-and-connected-no-internet/` | 6 | 8 | 5 | 0 | `/guides/dns-config/`, `/troubleshooting/node-timeout/`, `/troubleshooting/peak-hour-slowdown/`, `/troubleshooting/proxy-and-startup/`, `/troubleshooting/subscription-failed/` |
| 09.5 | `/troubleshooting/proxy-and-startup/` | 5 | 5 | 3 | 0 | `/troubleshooting/dns-and-connected-no-internet/`, `/troubleshooting/node-timeout/`, `/troubleshooting/subscription-failed/` |
| 09.7 | `/troubleshooting/high-latency/` | 6 | 6 | 7 | 0 | `/lab/latency/`, `/recommend/stable/`, `/regions/japan/`, `/troubleshooting/`, `/troubleshooting/node-timeout/` |
| 09.9 | `/troubleshooting/peak-hour-slowdown/` | 8 | 11 | 4 | 0 | `/lab/peak-hour-testing/`, `/recommend/stable/`, `/troubleshooting/high-latency/`, `/troubleshooting/` |
| 06.4 | `/troubleshooting/ai-access-issues/` | 7 | 12 | 12 | 0 | `/clients/ios/`, `/guides/dns-config/`, `/guides/routing-rules/`, `/recommend/ai/`, `/services/chatgpt/` |
| 10.1 | `/risk/brand-status/` | 23 | 26 | 6 | 0 | `/risk/alternatives/`, `/risk/client-download-security/`, `/risk/fake-iepl-claims/`, `/risk/refund-and-annual-risks/`, `/troubleshooting/node-timeout/` |
| 10.2 | `/risk/fake-iepl-claims/` | 12 | 12 | 6 | 0 | `/recommend/iepl/`, `/recommend/reliable/`, `/risk/brand-status/`, `/risk/`, `/routes/iepl/` |
| 10.3 | `/risk/alternatives/` | 16 | 26 | 9 | 0 | `/pricing/pay-as-you-go/`, `/recommend/reliable/`, `/recommend/stable/`, `/risk/brand-status/`, `/risk/fake-iepl-claims/` |
| 10.4 | `/risk/refund-and-annual-risks/` | 11 | 12 | 8 | 0 | `/brands/coupons/`, `/pricing/`, `/pricing/monthly-vs-annual/`, `/risk/alternatives/`, `/risk/brand-status/` |
| 10.5 | `/risk/client-download-security/` | 7 | 9 | 20 | 0 | `/brands/official-sites/`, `/clients/android/`, `/clients/clash-verge-rev/`, `/clients/flclash/`, `/clients/hiddify/` |

## 二、非越界回链优化建议（不自动修改一级柱页与侧边栏）

> 依据工作范围边界，本次二级专题升级未越界修改已完成的一级专题正文与侧边栏全局配置；以下新建页面已通过同级二级页面互链解除孤立状态，建议后续迭代在对应一级入口或 `docs/.vitepress/config.mts` 侧边栏补充显式入口：

| 新建二级中心 | 当前已获同级/子页入链数 | 建议后续补充的一级/导航显式入口位置 |
|---|---:|---|
| `/network/multipliers/` | 1 | 建议在 `docs/network/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |
| `/guides/subscription/` | 5 | 建议在 `docs/guides/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |
| `/guides/client-install/` | 4 | 建议在 `docs/guides/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |
| `/guides/dns-config/` | 4 | 建议在 `docs/guides/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |
| `/guides/multi-device/` | 2 | 建议在 `docs/guides/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |
| `/troubleshooting/node-timeout/` | 6 | 建议在 `docs/troubleshooting/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |
| `/troubleshooting/dns-and-connected-no-internet/` | 5 | 建议在 `docs/troubleshooting/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |
| `/troubleshooting/proxy-and-startup/` | 3 | 建议在 `docs/troubleshooting/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |
| `/risk/brand-status/` | 6 | 建议在 `docs/risk/index.md` 快速入口矩阵及 `config.mts` 侧边栏补充显式链接 |