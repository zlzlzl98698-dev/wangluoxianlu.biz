# 一级专题页改造核查报告（Pillar Page Audit）

- 核查时间：`2026-11-28`
- 覆盖范围：全部 10 个一级主导航专题首页（`/recommend/` 至 `/risk/`）
- URL 变更数：`0`（100% 保留原有 URL 路由与导航结构）

## 改造前后体量与结构对比

| 栏目 | URL | 页面类型 | 改前中文字符 | 改后中文字符 | 增幅倍数 | H1数 | H2章节 | 站内去重链接数 | FAQ数量(正反一致) | 交互组件 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 机场推荐 | `/recommend/` | 选择与比较型 | 259 | 3537 | 13.7× | 1 | 10 | 31 | 8/8 | SourceNote, RankingTable, RelatedArticles |
| 价格与套餐 | `/pricing/` | 价格决策型 | 220 | 3127 | 14.2× | 1 | 11 | 14 | 8/8 | SourceNote, ToolWorkbench, PricingTable, RelatedArticles |
| 机场品牌 | `/brands/` | 品牌资料检索与评测型 | 137 | 2742 | 20.0× | 1 | 9 | 38 | 8/8 | SourceNote, RankingTable, RelatedArticles |
| VPN与加速器 | `/vpn/` | 产品比较与知识型 | 188 | 2758 | 14.7× | 1 | 9 | 11 | 8/8 | SourceNote, RelatedArticles |
| 客户端软件 | `/clients/` | 工具选择与操作型 | 156 | 2368 | 15.2× | 1 | 9 | 20 | 8/8 | SourceNote, CompatibilityMatrix, RelatedArticles |
| AI与流媒体 | `/services/` | 场景兼容与验证型 | 147 | 2331 | 15.9× | 1 | 9 | 18 | 8/8 | SourceNote, AvailabilityMatrix, RelatedArticles |
| 线路与节点 | `/network/` | 技术知识与测试型 | 350 | 3605 | 10.3× | 1 | 9 | 51 | 8/8 | SourceNote, RouteAtlas, RegionDirectory |
| 使用教程 | `/guides/` | 分步骤任务型 | 159 | 3255 | 20.5× | 1 | 10 | 19 | 8/8 | SourceNote, ToolWorkbench |
| 故障排查 | `/troubleshooting/` | 诊断与问题解决型 | 159 | 4021 | 25.3× | 1 | 4 | 14 | 8/8 | SourceNote |
| 风险与替代 | `/risk/` | 风险识别与备选决策型 | 143 | 3697 | 25.9× | 1 | 9 | 18 | 8/8 | SourceNote |

## SEO Title / Description 唯一性与死链校验

- 重复 SEO Title 数：`0`
- 重复 Meta Description 数：`0`
- H1 数量非 1 的专题页数：`0`
- FAQ Schema 与可见正文不一致项：`0`
- 一级专题页内部死链总数：`0`

## 各专题页 Title 与 Description 登记明细

### 机场推荐 (`/recommend/`)
- **File**: `docs/recommend/index.md`
- **Title**: 2026 机场推荐与线路选择指南｜按专线声明、实测截图与预算筛选
- **Description**: 面向2026年机场推荐、靠谱机场、稳定机场与专线机场筛选需求，提供品牌候选对比表、人群匹配矩阵、IEPL/IPLC/中转判断依据、实测截图局限与避坑指南。
- **核心模块**: Answer-First结论 → 人群匹配矩阵 → 11品牌对比表 → 靠谱评估五维标准 → IEPL/IPLC/中转分流指南 → <RankingTable /> → 8条FAQ

### 价格与套餐 (`/pricing/`)
- **File**: `docs/pricing/index.md`
- **Title**: 便宜机场与套餐价格比较（2026）｜月付、年付折算、不限时包与每GB成本
- **Description**: 深度解析便宜机场、一元/一分机场边界、月付与年付折算月价差异、365天总流量与每月重置区别、线路倍率计算及231条套餐真实每GB成本对比。
- **核心模块**: 5大价格带划分 → 一元/一分低价边界 → 月付vs年付风险 → 365天总流量vs月重置 → 倍率与单GB计算 → <ToolWorkbench tool-id="plan-cost" /> → <PricingTable brand-id="guangsu" /> → 8条FAQ

### 机场品牌 (`/brands/`)
- **File**: `docs/brands/index.md`
- **Title**: 机场品牌大全与评测数据库（33家）｜档案检索、线路证据、官网与优惠码核实
- **Description**: 集中检索并筛选33家机场品牌档案（含主推光速云、第一与第二梯队、3家历史补充及快狸纯档案），核实数据完整度、客户端支持、优惠码冲突与替代关系。
- **核心模块**: 四梯队品牌总览(33家) → 成立年份代际划分 → 四大线路阵营分类 → 客户端生态分流表 → 公开数据冲突清单 → <RankingTable /> → 8条FAQ

### VPN与加速器 (`/vpn/`)
- **File**: `docs/vpn/index.md`
- **Title**: VPN 与网络加速器专题｜传统 VPN、代理机场、游戏加速器与专线区别
- **Description**: 系统对比传统商业 VPN（NordVPN 等11款待核实档案）、跨境代理机场、游戏网络加速器与企业专线的协议、路由、免费限制、隐私日志及平台选择方法。
- **核心模块**: 四类网络工具本质对比表 → 协议层对比(WireGuard/OpenVPN/IKEv2 vs VLESS/SS) → UDP/NAT与游戏场景边界 → 免费VPN与日志隐私边界 → 11款待核实传统VPN目录 → 8条FAQ

### 客户端软件 (`/clients/`)
- **File**: `docs/clients/index.md`
- **Title**: 2026 代理客户端软件大全｜Windows、Android、iOS、macOS、Linux 与 OpenWrt 兼容指南
- **Description**: 完整整理 Clash Verge Rev、v2rayN、v2rayNG、FlClash、Shadowrocket、Hiddify、Karing、Mihomo、sing-box 与 OpenWrt 软路由客户端及 33 家机场订阅兼容矩阵。
- **核心模块**: 第三方vs专属客户端分水岭 → 6大平台客户端推荐表 → Mihomo/sing-box/Xray三内核对比 → 架构与固件安全警告 → <CompatibilityMatrix /> → 8条FAQ

### AI与流媒体 (`/services/`)
- **File**: `docs/services/index.md`
- **Title**: AI 工具与流媒体网络可用性中心｜ChatGPT、Claude、Gemini、Netflix 与 TikTok 实测
- **Description**: 系统分析 ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube 与 TikTok 的地区限制、IP 类型要求，并公开光速云、灵动云与无忧链接实测解锁截图（含失败与送中记录）。
- **核心模块**: 可用性4大决定要素 → AI工具与流媒体分地区策略表 → 原生IP/商宽/送中机制拆解 → 已留存真实解锁截图分析 → 33品牌透明度分类 → <AvailabilityMatrix /> → 8条FAQ

### 线路与节点 (`/network/`)
- **File**: `docs/network/index.md`
- **Title**: 网络线路与全球节点百科中心｜IEPL/IPLC专线、三大运营商骨干网、ASN与测速方法
- **Description**: 网络线路（wangluoxianlu.biz）技术知识与测试中枢，严格区分传输电路、运营商骨干网、路由协议、代理协议与IP属性，汇总国内三网路由特征、全球节点枢纽、拓扑验证规范及晚高峰实测方法。
- **核心模块**: 五层技术模型边界表 → 跨境传输模式比较 → 三网骨干网与观测ASN → 全球节点枢纽表 → 测速口径与已核实异常说明 → <RouteAtlas /> → <RegionDirectory /> → 8条FAQ

### 使用教程 (`/guides/`)
- **File**: `docs/guides/index.md`
- **Title**: 网络线路与代理使用教程中心｜从选线、选客户端到订阅导入与分流实战
- **Description**: 面向新手与进阶用户的分步骤任务型教程中心，完整串联准备工作、五大系统客户端选择、订阅导入、规则/全局模式切换、系统代理与TUN清理恢复及AI分流配置流程。
- **核心模块**: 步骤零准备与安全检查 → 六步标准上手工作流 → Rule/Global/Direct对比 → 系统代理与TUN/Fake-IP恢复方法 → AI独立分流策略组 → <ToolWorkbench tool-id="route-checklist" /> → 8条FAQ

### 故障排查 (`/troubleshooting/`)
- **File**: `docs/troubleshooting/index.md`
- **Title**: 网络故障排查中心｜按现象快速定位节点超时、订阅失败、DNS错误与晚高峰降速
- **Description**: 结构化网络代理故障诊断决策中心，按“现象→可能原因→检查步骤→处理方法→验证结果→下一步”逐层排查节点超时、无网络、端口冲突、电脑手机差异与AI地区错误。
- **核心模块**: 7类故障快速决策矩阵 → 七条标准化诊断路径(现象→原因→检查→处理→验证→下一步) → 双端/本地与服务端隔离法 → 常见报错日志与工单清单 → 8条FAQ

### 风险与替代 (`/risk/`)
- **File**: `docs/risk/index.md`
- **Title**: 风险识别、避坑与品牌替代中心｜虚假专线核查、年付陷阱、订阅安全与备选方案
- **Description**: 坚持“已核实事实/官方公告/用户反馈/历史事件/待核实”严格分级，系统拆解虚假IEPL/原生IP宣传、三年付无退款陷阱、跨品牌测速冲突、假冒客户端风险及理性品牌分散替代策略。
- **核心模块**: 五级信息可信分层标准 → 4类高风险购买模型表 → 跑路vs临时屏蔽对照表 → 公开数据冲突与异常宣传档案 → 客户端/订阅安全边界 → 证据留存与1主1备替代路径 → 8条FAQ
