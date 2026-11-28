---
title: 2026 代理分流规则与 AI 策略组配置指南｜从Rule匹配逻辑到OpenAI/Gemini独立分流
description: 深入解释 Clash/Mihomo 与 sing-box 分流规则的“从上到下首次命中”匹配顺序，详解 DOMAIN/GEOIP/RULE-SET/no-resolve 用法，示范如何精准把 ChatGPT、Claude、Gemini、香港流媒体与国内网银彻底隔离开。
pubDate: 2026-11-28
updatedDate: 2026-11-28
verifiedAt: 2026-11-28
author: 网络线路编辑部
primaryKeyword: Clash分流规则
secondaryKeywords:
  - 代理分流规则配置
  - AI策略组设置教程
  - 规则模式原理
  - GEOIP CN no-resolve
  - 分流规则冲突排查
faq:
  - q: "分流规则表里的几百上千行规则是按“最精确匹配优先”还是按“从上到下先到先得”执行的？"
    a: "严格遵循“从上到下（Top-to-Bottom）首次命中即停止”原则！也就是说，不管底下的规则写得多细致，只要上面第 3 行先命中了某个泛域名或 IP 规则（比如误把所有 `.google.com` 放在了上面指给香港），排在第 10 行的 `gemini.google.com` 就永远没有机会被执行到。写自定义分流规则时，越具体精细的规则一定要插在越靠前的位置。"
  - q: "什么是规则结尾常见到的 `no-resolve` 参数？不加它会导致什么隐藏性能恶化？"
    a: "当配置里有一条 IP 类规则（如 `GEOIP,CN,DIRECT`）且它前面的域名规则还没命中时，如果不加 `no-resolve`，客户端就必须在本地或远端先发起一次 DNS 查询把域名解析出 IP 才能决定到底直连还是走代理；如果加上 `no-resolve`（常用于局域网或兜底直连段），仅凭纯 IP 连接才会触发它，防止把原本应该走远端解析的境外域名提前在国内本地解析泄露出真实位置或踩进污染缓存。"
  - q: "怎么把 ChatGPT、Claude 和 Gemini 精确隔离分流，同时日常 Google 搜索和 YouTube 继续享受香港极速？"
    a: "只需利用策略组先后顺序：1) 在机场规则或扩展覆写顶部最优先插入 `Gemini / Google AI Studio` 独立策略组（锁定在新加坡实测可用点），紧接着放 `OpenAI` 与 `Anthropic` 组（锁定日本/美国固定点）；2) 把通用 `Google / YouTube` 组放在下方指给香港；3) 最后用 `GEOIP,CN,DIRECT,no-resolve` 与 `MATCH` 兜底。从上到下互不踩踏。"
  - q: "机场自带的分流规则有时明明写着 OpenAI，但登录时还是报地区不支持，规则层面最常见漏掉什么域名？"
    a: "许多老旧简陋规则只写了 `openai.com` 一条，漏掉了新域名 `chatgpt.com`、身份认证跳转域名 `auth0.openai.com`、静态资源 `oaistatic.com` / `oaiusercontent.com`，甚至验证验证码使用的 Cloudflare 校验链路。因此直接挂载开源实时更新的 `Rule-Provider / SRS` 规则集远比手动抄两行域名可靠。"
  - q: "为什么规则表里已经写着 `GEOIP,CN,DIRECT`，我的某些国内冷门 App 还是莫名跑了代理流量？"
    a: "两大常见原因：1) 某些小众国内域名被兜底匹配了 `MATCH,PROXY` 之前，如果没有先被上游 `GEOSITE,CN` 名单捕获，而且该程序在本地用了加密 DNS 返回海外 CDN IP，就会漏过代理；2) 更常见于企业内网 OA、本地打印机或私有 NAS 域名——需要主动在顶部加上 `DOMAIN-SUFFIX` 直连放行。"
  - q: "开启分流规则后，怎么在 10 秒内亲眼确认某一个网站（如 ChatGPT）到底走没走对节点？"
    a: "不要猜！直接点开 Clash Verge Rev / OpenClash / Shadowrocket 的「连接（Connections / 日志）」实时列表页面，然后去刷新那个网页，搜索框输入目标域名（如 `chatgpt` 或 `gemini`），上面会清清楚楚显示：`命中的是哪一行规则`、`最终走进了哪个策略组`、以及`落地到了哪一台编号服务器`。"
  - q: "在 Mihomo 和 sing-box 之间，分流规则集语法（Rule-Provider vs Rule-Set）兼容吗？"
    a: "语法不直接通用但逻辑相通。Mihomo / Clash 系在 YAML 中使用 `RULE-SET` 或经典 `DOMAIN-SUFFIX`、`GEOIP`；而原生 sing-box 现代版本推荐使用体积更小、加载耗内存极低的二进制 `.srs` 规则集（Rule-Set）。使用封装版客户端 Hiddify/Karing 时会自动完成多数基础转换。"
  - q: "哪些机场买回来能方便自由定制上面的全部精细分流规则，哪些完全做不到？"
    a: "任何开放标准第三方订阅的机场（如光速云、星岛梦、唯兔云、一翻云、极连云、光年梯、可信云、速界、梯子云、小明Cloud）都可以用 Clash Verge Rev / Shadowrocket / sing-box 完全自定义规则；而仅支持各自专属 App（飞猫、二猫、SOGO、隐形人、灵猫、闪跃、全球云及 2026-10起无忧与 Firefly）则高度依赖官方客户端内置逻辑，通常难以进行精细规则级覆写。"
---

# 2026 代理分流规则与 AI 策略组配置指南

**核心结论（Answer-First）：** 规则分流引擎（无论是 Mihomo、sing-box 还是 Shadowrocket）没有任何魔法，它的全部行为严格遵守一条铁律——**“从上到下逐行比对，首次命中即刻生效退出”**。你遇到的大部分“明明切了日本却提示香港受限”“国内网盘突然狂吃套餐 GB”“访问公司 NAS 断连”等问题，90% 都是**规则排列顺序倒置、漏写认证跳转子域名或缺少局部覆写**造成的。学会看懂“连接日志验证命中路径”，你就能在 1 分钟内彻底掌控全网流量去向。

<SourceNote data-status="verified-workflow" verified-at="2026-11-28" source="clients.json + services/chatgpt + services/gemini + services/claude" limitations="不同机场默认下发的 Clash YAML 内部策略组命名不同（例如有的叫“Proxy”，有的叫“节点选择”或“ChatGPT”），编写 Merge 覆写规则时务必对应修改成自己当前订阅里的确切策略组名称。" />

## 快速导航目录

- [一、规则执行的黄金法则：从上到下匹配，越精细越靠前](#一规则执行的黄金法则从上到下匹配越精细越靠前)
- [二、常见规则关键字一眼通（DOMAIN / GEOIP / RULE-SET / no-resolve）](#二常见规则关键字一眼通domain--geoip--rule-set--no-resolve)
- [三、AI 与流媒体黄金分级策略（香港高速 + 日本 OpenAI/Claude + 新加坡 Gemini）](#三ai-与流媒体黄金分级策略香港高速--日本-openaiclaude--新加坡-gemini)
- [四、用 Connections 连接实时列表做 10 秒验真（排障神技）](#四用-connections-连接实时列表做-10-秒验真排障神技)
- [五、常见分流规则三大致命冲突排查](#五常见分流规则三大致命冲突排查)
- [六、关联教程、DNS 防泄漏与 AI 实测中心](#六关联教程dns-优化与-ai-实测中心)
- [七、常见问题（FAQ）](#七常见问题faq)

---

## 一、规则执行的黄金法则：从上到下匹配，越精细越靠前

新手写自定义规则最常踩的坑就是把特例插在了配置文件的最末尾！实际上，引擎匹配任何一条网络请求时就像一个自上而下的筛选漏斗：

1. **第 1 层（最顶端优先）：内网放行与去广告/屏蔽（`DIRECT` / `REJECT`）**——让 `192.168.x.x`、局域网 NAS、`localhost` 等绝对先于代理匹配走直连；
2. **第 2 层：极精细特例域名（如 `gemini.google.com`、`aistudio.google.com`、`chatgpt.com`）**——必须在通用大块规则（如整个 `google.com`）之前抢先截胡，送进各自固定地区的专属手选策略组；
3. **第 3 层：大型国外服务分类规则集（如 `YouTube`、`Netflix`、`TikTok`、`Telegram`）**；
4. **第 4 层：中国大陆域名与 IP 直连白名单（`GEOSITE,CN` / `GEOIP,CN,DIRECT,no-resolve`）**；
5. **第 5 层（最底端兜底）：`MATCH,代理主节点`（漏网黑名单模式）**——前面全没命中的未知冷门境外地址统一交由默认总开关代理。

---

## 二、常见规则关键字一眼通（DOMAIN / GEOIP / RULE-SET / no-resolve）

| 规则关键字写法举例 | 含义与触发条件 | 常见应用场景与提醒 |
|---|---|---|
| **`DOMAIN,chatgpt.com,AI节点`** | 精确完整匹配这一个主机名 | 只对该精确域生效，子域名（如 `api.chatgpt.com`）不匹配 |
| **`DOMAIN-SUFFIX,openai.com,AI节点`** | **后缀匹配**：本身及其全部子域（`auth0.openai.com` 等）全部命中 | 最常用最稳妥的单个服务分流指令 |
| **`DOMAIN-KEYWORD,claude,Claude固定`** | 只要网址里包含这串词根就命中 | **慎用过短词根**（比如别写 `ai`，否则国内包含 `ai` 的网站如 `baidu`/`bilibili` 等相关子链极易误杀） |
| **`RULE-SET,openai,AI节点`** | 直接引用上游社区按日更新的打包域名规则库 | 强烈推荐！防止官方换新登录跳转子域后本地手工规则失效 |
| **`GEOIP,CN,DIRECT,no-resolve`** | 查询目标 IP 是否属中国大陆；**`no-resolve` 表示先不提前做本地 DNS 解析** | **核心性能优化与防泄漏参数**：没加 `no-resolve` 时遇到前面没命中规则的境外域名会被提前强解一次 DNS，既拖慢首包又易曝露本地解析痕迹 |

---

## 三、AI 与流媒体黄金分级策略（香港高速 + 日本 OpenAI/Claude + 新加坡 Gemini）

结合本库对 [光速云等真实实测结果](/services/compatibility/)（香港 20 点 OpenAI 仅 APP、Gemini 多地失败仅新加坡通、新加坡部分节点 YouTube 易送中），最科学的分流模板逻辑是**三线协同分离**：

| 目标业务群 | 应该分入哪个策略组 | 策略组选择方式 | 目标首选地区（以实测规律作参考） |
|---|---|---|---|
| **Google Gemini / AI Studio** | `Gemini 独立组` *(插在规则顶部最高顺位)* | **`select` 手动单选** | **新加坡（SG）** 实测干净编号（见 [Gemini 专题](/services/gemini/)） |
| **ChatGPT / Claude** | `OpenAI / Claude 独立组` | **`select` 手动固定单节点** | **日本（JP）** 或 **美国（US）** 冷门稳健编号（严禁自动测速乱跳） |
| **Netflix / Disney+ / YouTube** | `流媒体与日常高速组` | 手动或较长间隔备份 | **香港（HK）** 或 **日本 / 未送中 SG**（避开送中段与台区 ES/GB 漂移点） |
| **国内网站 / 网银 / 微信 / 淘宝** | `DIRECT`（本地宽带直连） | 原网直出 | 零流量消耗、高网速 |

> 如何不改动机场原链接注入上面第 1、2 条规则？在 [Clash Verge Rev](/clients/clash-verge-rev/) 中右键订阅使用「全局扩展配置 / Script 覆写（Prepend Rules）」直接插到顶部即可！

---

## 四、用 Connections 连接实时列表做 10 秒验真（排障神技）

规则配完了到底生没生效，永远不要凭感觉猜！以 Clash Verge Rev / OpenClash 为例：

1. 打开软件左侧菜单的 **「连接（Connections）」**（或者安卓端 / 小火箭的「日志 / 统计」）；
2. 点一下「清空当前记录」，接着去浏览器刷新报错的那个网址（例如 `chatgpt.com` 或 `aistudio.google.com`）；
3. 切回连接监控页在搜索栏敲入目标域名，查看整行记录：
   - **看 Rule 列**：确定是不是命中了你设定的 `RULE-SET,openai` 或被错误兜底落进了 `MATCH` / `DIRECT`；
   - **看 Chains（链路列）**：确认末尾实际落到的服务器是不是你想要的 `新加坡 03`，而不是不知什么时候漂移去了 `香港 01`！

---

## 五、常见分流规则三大致命冲突排查

1. **Google 大域 rule 与 Gemini 细规则写反了顺序**：
   - 把 `DOMAIN-SUFFIX,google.com,香港主力` 放在上面，`DOMAIN,gemini.google.com,新加坡AI` 放在下面——结果永远走香港报错地区不支持！**必须把更精细的 `gemini` / `aistudio` / `alkalimakersuite-pa` 挪到 `google.com` 上方！**
2. **漏掉了辅助认证/静态资源域名**：
   - 例如只将 `claude.ai` 送去美国，却漏了关联认证跳板或静态脚本域名走成香港，导致浏览器页面卡死转圈或报安全检查失败。直接使用成熟开源完整 rule-set 即可全数囊括。
3. **忘记了客户端工作模式还在 `Global` 或开启了未设排除的浏览器插件**：
   - 在 `Global（全局）` 模式下，整张精心编写的 `Rules` 分流规则表会被系统**完全无视跳过**；同样，如果你浏览器里以前装过第三方手动代理插件强行指向某个固定端口或走另一套 PAC，也会打乱软件侧的规则统计。

---

## 六、关联教程、DNS 防泄漏与 AI 实测中心

- **上下游必读教程**：[Clash Verge Rev 与 YAML 配置基础](/guides/clash-config/) · [DNS 解析防泄漏专项设置](/guides/dns-config/) · [TUN 模式与终端命令行接管](/guides/tun-and-fake-ip/)
- **AI 与流媒体业务实证**：[AI 机场选择与地区限制总览](/recommend/ai/) · [ChatGPT 攻略](/services/chatgpt/) · [Claude 攻略](/services/claude/) · [Gemini 攻略](/services/gemini/)
- **排障入口**：[AI 工具地区识别报错深排](/troubleshooting/ai-access-issues/)
- **待补充深耕选题（规划中）**：国内 Steam 游戏下载、Xbox/PSN 主机包精确分流免耗机场流量规则清单 / 开源 GeoSite 与 GeoIP 规则源更新超时导致本地客户端报错解决

---

## 七、常见问题（FAQ）

### 分流规则表里的几百上千行规则是按“最精确匹配优先”还是按“从上到下先到先得”执行的？

严格遵循“从上到下（Top-to-Bottom）首次命中即停止”原则！也就是说，不管底下的规则写得多细致，只要上面第 3 行先命中了某个泛域名或 IP 规则（比如误把所有 `.google.com` 放在了上面指给香港），排在第 10 行的 `gemini.google.com` 就永远没有机会被执行到。写自定义分流规则时，越具体精细的规则一定要插在越靠前的位置。

### 什么是规则结尾常见到的 `no-resolve` 参数？不加它会导致什么隐藏性能恶化？

当配置里有一条 IP 类规则（如 `GEOIP,CN,DIRECT`）且它前面的域名规则还没命中时，如果不加 `no-resolve`，客户端就必须在本地或远端先发起一次 DNS 查询把域名解析出 IP 才能决定到底直连还是走代理；如果加上 `no-resolve`（常用于局域网或兜底直连段），仅凭纯 IP 连接才会触发它，防止把原本应该走远端解析的境外域名提前在国内本地解析泄露出真实位置或踩进污染缓存。

### 怎么把 ChatGPT、Claude 和 Gemini 精确隔离分流，同时日常 Google 搜索和 YouTube 继续享受香港极速？

只需利用策略组先后顺序：1) 在机场规则或扩展覆写顶部最优先插入 `Gemini / Google AI Studio` 独立策略组（锁定在新加坡实测可用点），紧接着放 `OpenAI` 与 `Anthropic` 组（锁定日本/美国固定点）；2) 把通用 `Google / YouTube` 组放在下方指给香港；3) 最后用 `GEOIP,CN,DIRECT,no-resolve` 与 `MATCH` 兜底。从上到下互不踩踏。

### 机场自带的分流规则有时明明写着 OpenAI，但登录时还是报地区不支持，规则层面最常见漏掉什么域名？

许多老旧简陋规则只写了 `openai.com` 一条，漏掉了新域名 `chatgpt.com`、身份认证跳转域名 `auth0.openai.com`、静态资源 `oaistatic.com` / `oaiusercontent.com`，甚至验证验证码使用的 Cloudflare 校验链路。因此直接挂载开源实时更新的 `Rule-Provider / SRS` 规则集远比手动抄两行域名可靠。

### 为什么规则表里已经写着 `GEOIP,CN,DIRECT`，我的某些国内冷门 App 还是莫名跑了代理流量？

两大常见原因：1) 某些小众国内域名被兜底匹配了 `MATCH,PROXY` 之前，如果没有先被上游 `GEOSITE,CN` 名单捕获，而且该程序在本地用了加密 DNS 返回海外 CDN IP，就会漏过代理；2) 更常见于企业内网 OA、本地打印机或私有 NAS 域名——需要主动在顶部加上 `DOMAIN-SUFFIX` 直连放行。

### 开启分流规则后，怎么在 10 秒内亲眼确认某一个网站（如 ChatGPT）到底走没走对节点？

不要猜！直接点开 Clash Verge Rev / OpenClash / Shadowrocket 的「连接（Connections / 日志）」实时列表页面，然后去刷新那个网页，搜索框输入目标域名（如 `chatgpt` 或 `gemini`），上面会清清楚楚显示：`命中的是哪一行规则`、`最终走进了哪个策略组`、以及`落地到了哪一台编号服务器`。

### 在 Mihomo 和 sing-box 之间，分流规则集语法（Rule-Provider vs Rule-Set）兼容吗？

语法不直接通用但逻辑相通。Mihomo / Clash 系在 YAML 中使用 `RULE-SET` 或经典 `DOMAIN-SUFFIX`、`GEOIP`；而原生 sing-box 现代版本推荐使用体积更小、加载耗内存极低的二进制 `.srs` 规则集（Rule-Set）。使用封装版客户端 Hiddify/Karing 时会自动完成多数基础转换。

### 哪些机场买回来能方便自由定制上面的全部精细分流规则，哪些完全做不到？

任何开放标准第三方订阅的机场（如光速云、星岛梦、唯兔云、一翻云、极连云、光年梯、可信云、速界、梯子云、小明Cloud）都可以用 Clash Verge Rev / Shadowrocket / sing-box 完全自定义规则；而仅支持各自专属 App（飞猫、二猫、SOGO、隐形人、灵猫、闪跃、全球云及 2026-10起无忧与 Firefly）则高度依赖官方客户端内置逻辑，通常难以进行精细规则级覆写。
