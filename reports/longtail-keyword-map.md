# 长尾关键词体系与主题集群映射报告（Long-Tail Keyword Map）

> 数据源：`data/keywords/article-keyword-map.json`、`data/keywords/cluster-map.json`、`data/keywords/longtail-master.csv`、`data/keywords/content-priority.csv` 及 `data/keyword-database.json`（共计 **125** 条去重主词）。

## 一、搜索意图（Search Intent）分布

| 搜索意图 | 映射条目数 | 占比 |
|---|---:|---:|
| Commercial Investigation | 37 | 27.4% |
| Informational | 31 | 23.0% |
| Troubleshooting | 5 | 3.7% |
| Comparison | 23 | 17.0% |
| How-to | 6 | 4.4% |
| Transactional | 33 | 24.4% |

## 二、主题集群覆盖汇总（`cluster-map.json` · 28 个子集群）

| 所属子集群 | 一级支柱 | 已上线页数 | 待扩写 Backlog | 核心代表词 |
|---|---|---:|---:|---|
| `/recommend/cost-effective/` | `/recommend/` | 1 | 0 | `同价位机场如何比较` |
| `/recommend/rankings/` | `/recommend/` | 1 | 0 | `机场节点数量越多越好吗` |
| `/pricing/cheap/` | `/pricing/` | 1 | 0 | `20元以内月付机场选择条件` |
| `/pricing/high-traffic/` | `/pricing/` | 1 | 0 | `100GB、300GB与500GB机场流量怎么选` |
| `/brands/official-sites/` | `/brands/` | 1 | 0 | `如何核实机场官网真伪与运营年限` |
| `/brands/reviews/` | `/brands/` | 1 | 0 | `自研专属客户端与第三方订阅机场优缺点对比` |
| `/vpn/vs-airport/` | `/vpn/` | 1 | 0 | `WireGuard、OpenVPN与VLESS/Shadowsocks协议核心区别` |
| `/vpn/accelerator/` | `/vpn/` | 1 | 0 | `VPN、游戏加速器与代理客户端能否同时运行与冲突排查` |
| `/clients/clash-verge-rev/` | `/clients/` | 1 | 0 | `Clash Verge Rev TUN模式开启与Service Mode故障修复` |
| `/clients/mihomo/` | `/clients/` | 1 | 0 | `Mihomo与停更原版Clash区别及安全迁移客户端方案` |
| `/services/compatibility/` | `/services/` | 1 | 0 | `为什么同一机场不同节点的ChatGPT与Gemini解锁结果不同` |
| `/services/netflix/` | `/services/` | 1 | 0 | `Netflix仅解锁自制剧与完整非自制全剧库判定区别` |
| `/network/carriers/` | `/network/` | 1 | 0 | `为什么电信、联通、移动测同一条机场线路结果差距巨大` |
| `/lab/latency/` | `/network/` | 1 | 0 | `节点延迟低是否一定代表下载速度快？BDP与丢包实测拆解` |
| `/guides/routing-rules/` | `/guides/` | 1 | 0 | `如何确认Clash与Shadowrocket代理分流规则已经真正生效` |
| `/guides/subscription/` | `/guides/` | 1 | 0 | `订阅更新成功但节点列表为空或显示Expired怎么排查` |
| `/troubleshooting/node-timeout/` | `/troubleshooting/` | 1 | 0 | `Wi-Fi下全部节点超时但切换手机流量正常怎么排查` |
| `/troubleshooting/proxy-and-startup/` | `/troubleshooting/` | 1 | 0 | `同一机场电脑端正常但手机端连不上或频繁断开怎么解决` |
| `/risk/brand-status/` | `/risk/` | 1 | 0 | `机场面板打不开：如何区分临时维护、域名被墙与疑似停运` |
| `/risk/refund-and-annual-risks/` | `/risk/` | 1 | 0 | `机场订阅链接泄露安全风险与预付凭证保留自保指南` |
| `/recommend/` | `/recommend/` | 1 | 0 | `如何选择网络线路四步法` |
| `/network/` | `/network/` | 23 | 0 | `如何看懂机场测速截图`、`ASN查询与IP归属验证方法` |
| `/clients/` | `/clients/` | 1 | 0 | `sing-box配置入门与规则架构` |
| `/routes/iepl/` | `/routes/iepl/` | 3 | 0 | `IEPL二层透传与分段工作原理`、`IEPL专线声明核实与证明边界` |
| `/compare/` | `/compare/` | 9 | 0 | `IEPL与IPLC专线核心区别对比`、`IEPL专线与BGP中转混合定位差异` |
| `/compare/brands/` | `/compare/brands/` | 12 | 0 | `光速云与飞猫云对比`、`光速云与暮光加速对比` |
| `/brands/` | `/brands/` | 33 | 0 | `光速云套餐与官网入口`、`暮光加速套餐与官网入口` |
| `/reviews/` | `/brands/` | 11 | 22 | `光速云独立深度评测`、`暮光加速独立深度评测` |

## 三、交付物文件索引

- `data/keywords/article-keyword-map.json`：结构化长尾与页面字段全集（135 条）。
- `data/keywords/longtail-master.csv`：长尾词主表（UTF-8 BOM，可直接导入表格软件筛选）。
- `data/keywords/content-priority.csv`：含 P0/P1/P2 优先级及全部 Backlog 规划的排期表（共 317 行）。
- `data/keywords/cluster-map.json`：按主题集群聚合的拓扑分布图。
- `data/keyword-database.json`：全站防关键词蚕食主库（125 条）。
