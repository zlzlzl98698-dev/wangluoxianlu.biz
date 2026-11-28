# 三级专题与站点长尾资产审计报告（Third-Level Audit）

> 自动生成自当前仓库实时文件盘点（总计 **226** 个 Markdown 页面）。

## 一、核心盘点概览

| 审计维度 | 实测统计 | 说明 |
|---|---|---|
| Markdown 全站页面总数 | **226** | 一级柱页 + 二级中心 + 三级专题 + 独立评测 + 商业档案 + 对比页 |
| 升级补全的既有三级技术/地区/对比页 | **38** | `guides/` `routes/` `network/` `lab/` `regions/` `compare/` |
| 新建十大板块 P0 级长尾深度文章 | **20** | 全部挂载至 `/<pillar>/articles/<slug>/` 并接入左侧栏与双链 |
| 独立品牌评测中心页面（`/reviews/`） | **12** | `/reviews/` 总览页 + 11 家第一梯队深度独立评测（含光速云万字长评） |
| 品牌两两横向对比页 | **12** | 9 篇 `guangsu-vs-*` 升级 + 3 篇高需求新品对比 |
| `data/keywords/article-keyword-map.json` 任务条目 | **135** | 已发布目标 **113** / 待扩写第二三梯队评测 Backlog **22** |
| `data/keywords/content-priority.csv` 总规划行数 | **317** | 已包含上述已发布页面 + 其余未写 Backlog 选题规划 |

## 二、既有薄弱三级页升级明细（38 篇）

| URL | 标题 | 中文正文字符数 | FAQ 条数 |
|---|---|---:|---:|
| `/guides/how-to-choose-route/` | 如何选择适合自己的网络线路？2026 需求、客户端、宽带与预算四步法 | 2352 | 6 |
| `/guides/how-to-read-speedtest/` | 如何看懂机场测速截图与网络性能报告？TLS RTT、HTTPS 延迟、速率与异常识别全解 | 2220 | 6 |
| `/guides/asn-lookup/` | ASN 查询与 IP 归属地验证指南｜为什么查到海外 ASN 也无法证明真 IEPL 专线？ | 2214 | 6 |
| `/guides/sing-box-config/` | sing-box 配置文件核心结构入门（2026）｜SFA/SFI/SFM 与 Karing 精讲 | 1800 | 6 |
| `/routes/bgp/` | BGP 线路是什么？多线接入原理、ASN 自治系统与机场“BGP 入口”真相全解 | 2188 | 6 |
| `/routes/direct-vs-transit/` | 直连线路与中转线路的区别（2026）｜为什么绕道国内中转反而更快更稳？ | 2055 | 6 |
| `/routes/enterprise/` | 企业级专线与 SD-WAN、MPLS、云专线技术架构解析（2026）｜与个人订阅核心边界 | 1928 | 6 |
| `/routes/iepl/how-it-works/` | IEPL 工作原理详解（2026）｜二层以太网透传、入口调度与商业共享复用三段链路剖析 | 2030 | 6 |
| `/routes/iepl/evidence/` | IEPL 线路声明如何核实？（2026）｜有效可观测证据边界与“伪实证”常见误区 | 2144 | 6 |
| `/routes/iepl/price/` | IEPL 专线价格构成解析（2026）｜企业物理电路月租 vs 个人订阅 ¥15–¥35 定价拆解 | 2160 | 6 |
| `/network/ip-types/` | 原生 IP、住宅 IP 与数据中心机房 IP 区别详解｜AI 风控、流媒体解锁与宣传误区全解 | 2051 | 6 |
| `/network/topology/` | 网络拓扑知识与路径分段证据系统（2026）｜严格区分已观测网络段与未知跨境电路 | 1728 | 6 |
| `/network/carriers/` | 三大运营商骨干网与 ASN 数据库（2026）｜电信 CN2、联通 9929 与移动 CMIN2 | 1692 | 6 |
| `/network/carriers/china-telecom/` | 中国电信国际网络架构全解｜163 骨干网 (AS4134)、CN2 (AS4809) 与 CTG 差异 | 1421 | 6 |
| `/network/carriers/cn2-gia/` | CN2 GIA 是什么？（2026）｜AS4809 电信最高优先级网络特征、识别方法与常见误区 | 1638 | 6 |
| `/network/carriers/cn2-gt/` | CN2 GT 是什么？AS4809 半程优化与 163 骨干、CN2 GIA 实际体验对比 | 1356 | 6 |
| `/network/carriers/china-unicom/` | 中国联通国际网络架构全解｜AS4837 (CHINA169)、AS9929 (CUII) 与 CUG 对比 | 1413 | 6 |
| `/network/carriers/9929/` | 中国联通 AS9929 (CUII) 政企精品网详解｜路由特征、验证方法与机场适用边界 | 1409 | 6 |
| `/network/carriers/4837/` | 中国联通 AS4837 (CHINA169) 民用骨干网详解｜带宽体量、性价比与晚高峰限度 | 1212 | 6 |
| `/network/carriers/china-mobile/` | 中国移动国际网络架构全解｜境内 AS9808、CMI (AS58453) 与 CMIN2 (AS58807) 解析 | 1480 | 6 |
| `/network/carriers/cmi/` | 中国移动 CMI (AS58453) 国际出口网络详解｜亚太海缆主场优势与晚高峰边界 | 1269 | 6 |
| `/network/carriers/cmin2/` | 中国移动 CMIN2 (AS58807) 精品国际网络详解｜移动对标 CN2 GIA 与 9929 方案 | 1356 | 6 |
| `/lab/methodology/` | 网络性能测试方法论（2026）｜MiaoKo、MAI-TEST-BOT 与严禁跨口径强行排榜原则 | 1798 | 6 |
| `/lab/historical-reports/` | 2026 历史性能实测报告归档汇总｜光速云三网、08-11 多品牌批测与 07 月实录 | 1281 | 6 |
| `/regions/taiwan/` | 台湾节点网络档案（2026）｜台北枢纽延迟、巴哈姆特/AI兼容与跨区漂移实测解析 | 1432 | 6 |
| `/regions/united-states/` | 美国节点网络档案（2026）｜跨太平洋物理延迟下限、BDP 影响与 AI 原生访问分析 | 1542 | 6 |
| `/regions/korea/` | 韩国节点网络档案（2026）｜东亚高带宽成本特征、实测覆盖品牌与边缘低速风险提示 | 1334 | 6 |
| `/regions/europe/` | 欧洲节点网络档案（2026）｜FLAP 枢纽路由延迟、实测多发 0B 故障与欧洲电商适用指南 | 1476 | 6 |
| `/regions/southeast-asia/` | 东南亚节点网络档案（2026）｜新加坡枢纽辐射、马来西亚/泰国实测异常与电商安全隔离 | 1414 | 6 |
| `/compare/iepl-vs-iplc/` | IEPL 与 IPLC 有什么区别？（2026）｜二层以太网与物理私有电路原理、成本与选型对照 | 1597 | 6 |
| `/compare/iepl-vs-bgp/` | IEPL 与 BGP 有什么区别？为什么高端机场往往同时出现“BGP + IEPL”？ | 1596 | 6 |
| `/compare/iepl-airports/` | IEPL 机场横向比较（2026）｜全库声明 IEPL 品牌的证据完整度、协议与价格同口径对照 | 1423 | 6 |
| `/compare/iplc-airports/` | IPLC 机场横向比较（2026）｜声明 IPLC 专线品牌的协议、客户端开放度与实测对照 | 1385 | 6 |
| `/compare/network/9929-vs-4837/` | 中国联通 9929 与 4837 区别（2026）｜CUII 政企网 vs CHINA169 骨干对比 | 1364 | 6 |
| `/compare/network/cmi-vs-cmin2/` | 移动 CMI 与 CMIN2 有什么区别？（2026）｜AS58453 亚太主力 vs AS58807 精品网络对比 | 1292 | 6 |
| `/compare/network/cn2-gt-vs-gia/` | CN2 GT 与 CN2 GIA 区别（2026）｜半程 202.97 vs 全程 59.43 路由对比 | 1266 | 6 |
| `/compare/regions/hk-vs-jp/` | 香港节点与日本节点怎么选？（2026）｜延迟、AI可用性与流媒体实测对比选型 | 1445 | 6 |
| `/compare/regions/hk-vs-sg/` | 香港节点与新加坡节点怎么选？（2026）｜延迟、Gemini 可用性与移动宽带实测比较 | 1266 | 6 |
