---
title: 2026 代理客户端软件大全｜六大系统软件选型与安全兼容指南
description: 完整整理 Clash Verge Rev、v2rayN、v2rayNG、FlClash、Shadowrocket、Hiddify、Karing、Mihomo、sing-box 与 OpenWrt 软路由客户端及 33 家机场订阅兼容矩阵。
pubDate: 2026-11-28
updatedDate: 2026-11-28
verifiedAt: 2026-11-28
author: 网络线路编辑部
primaryKeyword: 机场代理客户端大全
secondaryKeywords:
  - Clash Verge Rev
  - Clash Meta
  - v2rayN
  - Shadowrocket
  - Mihomo
  - sing-box
  - FlClash
faq:
  - q: 第三方通用客户端和机场专属客户端最核心的区别是什么？
    a: 第三方通用客户端（如 Clash Verge Rev、v2rayN、Shadowrocket）由开源或独立开发者维护，支持导入兼容订阅并自由切换多家机场及自定义分流规则；机场专属客户端由商家提供，只需账密登录即可连接，但通常无法导入其他服务商或用于软路由。
  - q: 哪些机场仅支持专属客户端，买前必须确认？
    a: 根据目前档案，飞猫云、隐形人、Firefly（2026-10起）、二猫云、无忧链接（2026-10起）、灵猫网络、SOGO云、闪跃与全球云均只提供官方专属客户端、不提供第三方订阅链接。
  - q: Clash for Windows 已经停更，Windows 上目前主流替代有哪些？
    a: 目前桌面端主流可核实的跨平台替代包括 Clash Verge Rev（Mihomo 内核）、FlClash（Mihomo 内核）、Clash Nyanpasu 以及支持多核心的 v2rayN、Hiddify 与 Karing。注意 Mihomo Party 需关注上游维护动态，不宜未经核实列为唯一首选。
  - q: 安卓客户端为什么特别提醒不要在 Google Play 下载部分同名 NekoBox？
    a: 依据客户端参考档案，NekoBox for Android 官方项目已提示维护资源有限，并特别发出安全警告：切勿使用其名称下已被第三方控制的 Google Play 商店版本。安卓端优先建议 v2rayNG、FlClash、Hiddify 与 Karing。
  - q: 苹果 iPhone / iPad 上的代理客户端都是免费的吗？
    a: 不是。Shadowrocket（小火箭）、Stash 和 Quantumult X（圈 X）在海外区 App Store 均属于付费买断应用，Surge 5 包含高价应用内购买；免费方向可查看 Hiddify、Karing、Clash Mi、sing-box (SFI) 与 Streisand。
  - q: 苹果 Mac 电脑下载 Clash Verge Rev 或 FlClash 时要注意什么？
    a: 务必核对芯片架构：Apple Silicon（M 系列芯片）应下载 arm64 / aarch64 版本，Intel 芯片 Mac 应下载 x64 / x86_64 版本，下错安装包会导致无法启动或只能低效转译。
  - q: OpenWrt 软路由安装 Nikki、OpenClash 或 HomeProxy 有什么前提？
    a: 路由器环境极度依赖固件版本号、CPU 架构与防火墙后端（iptables vs nftables/firewall4）。例如 Nikki 项目明确要求 OpenWrt 24.10 及以上版本，老版本固件强行安装会失败或导致断网。
  - q: 如何确保自己下载的代理客户端是官方正版而非篡改木马？
    a: 只从开源项目官方 GitHub Releases 或对应地区官方 App Store 下载，绝对不要通过搜索引擎竞价广告站或第三方“高速破解下载站”下载安装包，也不在手机主 iCloud 登录来源不明的共享 Apple ID。
---

# 全平台代理客户端知识库与订阅兼容性中心

**核心结论（Answer-First）：** 选择代理客户端前，必须先确定两件事：**第一，您购买的机场是否提供第三方通用订阅链接**（目前站内至少 9 家品牌仅支持官方专属客户端，无法导入 Clash 或小火箭）；**第二，您的设备系统、CPU 架构与核心协议需求**。通用生态中，桌面端以 **Clash Verge Rev / v2rayN / FlClash / Hiddify** 为主力，移动端以 **v2rayNG / FlClash（Android）** 与 **Shadowrocket / Stash / Hiddify（iOS）** 为主，软路由则是 **OpenClash / PassWall2 / Nikki / HomeProxy**。本站不提供未经核实的第三方网盘安装包，请始终通过官方开源仓库或官方应用商店获取。

<SourceNote data-status="documented" verified-at="2026-11-28" source="第三方代理客户端.txt + data/clients.json（24款软件） + data/compatibility.json（33家品牌对照）" limitations="App Store 应用售价与上下架状态随用户所属 Apple ID 地区动态变化；开源项目维护状态亦会随作者更新而变动。" />

## 快速导航目录

- [一、客户端是什么？专属客户端 vs 第三方通用客户端](#一、客户端是什么专属客户端-vs-第三方通用客户端)
- [二、六大操作系统分平台客户端选型全表](#二、六大操作系统分平台客户端选型全表)
- [三、四大主流开源/商业内核生态解析（Mihomo / sing-box / Xray）](#三、四大主流开源商业内核生态解析mihomo--sing-box--xray)
- [四、主流客户端专项入口（Clash Verge Rev / v2rayN / Shadowrocket / FlClash / Hiddify / sing-box）](#四、主流客户端专项入口clash-verge-rev--v2rayn--shadowrocket--flclash--hiddify--sing-box)
- [五、跨平台安装架构、订阅导入与常见配置错误](#五、跨平台安装架构订阅导入与常见配置错误)
- [六、客户端安全警示（NekoBox 风险、iOS 共享 ID 与停更软件）](#六、客户端安全警示nekobox-风险ios-共享-id-与停更软件)
- [七、操作系统 × 客户端 × 33 家机场兼容性查询系统](#七、操作系统--客户端--33-家机场兼容性查询系统)
- [八、常见问题（FAQ）](#八、常见问题（faq）)

---

## 一、客户端是什么？专属客户端 vs 第三方通用客户端

代理客户端本质上是运行在用户设备上的**本地流量调度与协议加密封装器**。它本身**不提供任何海外服务器或网络带宽**，必须配合订阅服务（或自建节点）才能工作。

| 模式 | 代表形式 | 核心优势 | 客观限制与代表品牌 |
|---|---|---|---|
| **第三方通用客户端** | Clash Verge Rev、v2rayN、Shadowrocket、FlClash、Hiddify | 开源透明度高、支持多机场订阅合并、可自定义 AI/直连分流、可联动软路由 | 需手动复制订阅链接并理解 Rule/TUN 等基本概念（适配：光速云、梯子云、星岛梦、一翻云、速界、可信云等） |
| **机场官方专属客户端** | 商家自建客户端（内置 API 鉴权） | 下载安装后直接输账号密码登录即用，免去订阅格式转换或外区商店购置门槛 | 封闭生态，无法用 Clash/小火箭/OpenWrt，更换品牌时需重装软件（典型：飞猫云、隐形人、Firefly、二猫云、SOGO云、闪跃、全球云、灵猫、2026-10起无忧链接） |

**双模式友好型服务**：[光速云](/brands/guangsu/) 与 [梯子云](/brands/tiziyun/) 等品牌同时提供自研客户端与第三方订阅导入，兼顾小白初期快速连接与后续进阶扩展需求。

---

## 二、六大操作系统分平台客户端选型全表

依据《第三方代理客户端》资料库，各系统覆盖清单及核心差异如下：

### 1. [Windows 电脑端](/clients/windows/)（8 款）
- **主力推荐**：[Clash Verge Rev](/clients/clash-verge-rev/)（Mihomo 内核、规则分流、TUN 模式）、[v2rayN](/clients/v2rayn/)（支持 Xray/sing-box 多核心与真连接测速）、[FlClash](/clients/flclash/)（界面简洁、Mihomo 内核）、[Hiddify](/clients/hiddify/)（多协议、自动选点）、[Karing]( /clients/ios/)（sing-box 系多订阅管理）。
- **其他可选与提示**：Clash Nyanpasu（多内核增强）、Clash Mi（Mihomo 跨平台）、**Mihomo Party（仅适合历史教程迁移，须单独核实项目维护状态，不宜列为首选）**。

### 2. [Android 安卓端](/clients/android/)（8 款）
- **主力推荐**：**v2rayNG**（Xray 协议轻量经典）、**FlClash**（Mihomo 规则分流）、**Hiddify**（新手友好多订阅格式）、**Karing**（sing-box 多订阅规则）。
- **其他与安全警告**：Clash Meta for Android（Mihomo 系）、sing-box for Android (SFA)（官方原生 JSON）；**NekoBox for Android（维护资源有限，官方特别警告切勿下载已被第三方控制的 Google Play 版本）**。

### 3. [iOS / iPadOS 苹果手机平板端](/clients/ios/)（11 款）
- **海外区付费主力**：**[Shadowrocket（小火箭）](/clients/shadowrocket/)**、**Stash**（原生兼容 Clash YAML）、**Quantumult X（圈 X）**（擅长脚本重写与自定义 DNS）、**Surge 5**（高价专业调试级，含应用内购买）。
- **免费方向与限定协议**：Hiddify、Karing、Clash Mi、sing-box (SFI)、Streisand（支持 VLESS/VMess/Trojan/Hysteria）；OneClick（VMess/SS/Trojan）；**Potatso（仅支持 SS/SSR/SOCKS/HTTP，不支持 VLESS）**。

### 4. [macOS 苹果电脑端](/clients/macos/)（9 款）
- 覆盖 Clash Verge Rev、Clash Nyanpasu、FlClash、v2rayN、Hiddify、Karing、Clash Mi、Surge Mac、sing-box for macOS (SFM)。
- **关键区分**：下载安装包时必须核实 **Apple Silicon（M 系列芯片 `arm64/aarch64`）** 与 **Intel（`x64/x86_64`）** 架构差异，Clash Verge Rev 与 FlClash 均单独提供对应版本。

### 5. [Linux 桌面与主机端](/clients/linux/)（9 款）
- 桌面可选 Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、Clash Mi、sing-box for Desktop；**无桌面服务器/终端透明代理推荐 `v2rayA`**（提供 Web 控制界面）。
- **包格式区分**：注意按系统下载 `.deb`（Debian/Ubuntu）、`.rpm`（Fedora/RHEL）或通用 `.AppImage` 及对应 CPU 架构。

### 6. [OpenWrt 软路由端](/clients/openwrt/)（5 款）
- **OpenClash**（Mihomo/Clash 规则透明代理）、**PassWall2**（Xray/sing-box 多核心控制）、**Nikki**（Mihomo 透明代理，**明确要求 OpenWrt 24.10 及以上版本**）、**HomeProxy**（纯 sing-box 架构）、**v2rayA**。
- 安装软路由插件前务必检查：**OpenWrt 版本、CPU 架构、包管理器（opkg vs apk）、内核模块与防火墙（iptables vs firewall4）**。

---

## 三、四大主流开源/商业内核生态解析（Mihomo / sing-box / Xray）

决定软件能不能连上机场节点的不是外壳 UI，而是底层**代理内核**与**协议支持**：

1. **Mihomo（原 Clash.Meta）生态**：驱动了 Clash Verge Rev、FlClash、Clash Mi、OpenClash 与 Nikki。优势在于 `Clash YAML` 配置生态极其普及，几乎 95% 以上支持第三方订阅的机场都直接提供 Clash 订阅格式，支持 `Fake-IP` 与丰富的规则集。
2. **sing-box 生态**：驱动了官方 SFA/SFI/SFM、Hiddify、Karing 与 HomeProxy。优势是现代架构内存占用更低、二进制 `.srs` 规则集高效、原生支持 VLESS-Reality/Hysteria2/TUIC，正成为跨平台与新版软路由的主流核心。
3. **Xray-core 生态**：驱动了 v2rayN、v2rayNG 与 PassWall2。优势是对 VLESS / XTLS-Reality 支持最早且最彻底，适合精细单节点测试与延迟分析。
4. **iOS 独立自研内核**：Shadowrocket、Quantumult X 与 Surge 各自维护自研高性能网络堆栈，低功耗且兼容标准订阅链接或专属配置。

---

## 四、主流客户端专项入口

- [Clash Verge Rev 专题：Mihomo 内核、TUN 模式与延迟测试](/clients/clash-verge-rev/)
- [v2rayN 专题：多核心切换与真连接测试](/clients/v2rayn/)
- [Shadowrocket 小火箭专题：美区购买安全与规则诊断](/clients/shadowrocket/)
- [FlClash / Hiddify / Karing 跨平台选型](/clients/flclash/)
- [sing-box 官方客户端 (SFA/SFI/SFM) 档案](/clients/sing-box/)

相关配套操作教程：[Clash 配置完整教程](/guides/clash-config/) · [sing-box 入门教程](/guides/sing-box-config/) · [分流规则指南](/guides/routing-rules/)。

---

## 五、跨平台安装架构、订阅导入与常见配置错误

1. **订阅导入失败或返回空白**：首先确认该品牌是否提供第三方订阅链接（而非仅限专属客户端）；其次在订阅链接被本地网络屏蔽时，可先关闭全局或开启“通过代理更新”，具体步骤见 [订阅失败排查](/troubleshooting/subscription-failed/)。
2. **协议与客户端版本不匹配**：如果机场下发 `VLESS-Reality` 或 `Hysteria 2`，使用已经停止维护多年的老旧 Clash for Windows 或 iOS Potatso 将全部节点报错或跳过。
3. **系统时间不同步**：TLS 1.3 与 VLESS/Trojan 强校验时间戳，电脑或软路由系统时间偏差超过 1 分钟会导致全线节点超时。
4. **开启 TUN 后忘记还原**：如开启虚拟网卡模式后导致公司内网 VPN 冲突或断开，可参阅 [TUN 模式与 Fake-IP 恢复指南](/guides/tun-and-fake-ip/) 一键恢复系统网络。

---

## 六、客户端安全警示（NekoBox 风险、iOS 共享 ID 与停更软件）

- **警惕假冒商店版**：切勿从 Google Play 下载已被第三方控制的 NekoBox 同名版本；安卓软件优先从官方 GitHub Releases 核对 SHA 校验。
- **警惕共享 Apple ID 锁机风险**：为下载 Shadowrocket 等付费 App 而借用他人免费账号时，**绝不能在系统「设置」顶栏的 iCloud 账户处登录**，只可在 App Store 商店右上角临时切换登录并在下载后立即退出（更推荐自行注册海外区账号并购买合规礼品卡）。
- **严防订阅链接泄露**：订阅 URL 带有个人账户鉴权令牌，不要上传至不明在线订阅转换网站或公开截图。详情阅读：[客户端下载安全指南](/risk/client-download-security/)。

---

## 七、操作系统 × 客户端 × 33 家机场兼容性查询系统

<CompatibilityMatrix />

---

## 八、常见问题（FAQ）

### 第三方通用客户端和机场专属客户端最核心的区别是什么？
第三方通用客户端（如 Clash Verge Rev、v2rayN、Shadowrocket）由开源或独立开发者维护，支持导入兼容订阅并自由切换多家机场及自定义分流规则；机场专属客户端由商家提供，只需账密登录即可连接，但通常无法导入其他服务商或用于软路由。

### 哪些机场仅支持专属客户端，买前必须确认？
根据目前档案，飞猫云、隐形人、Firefly（2026-10起）、二猫云、无忧链接（2026-10起）、灵猫网络、SOGO云、闪跃与全球云均只提供官方专属客户端、不提供第三方订阅链接。

### Clash for Windows 已经停更，Windows 上目前主流替代有哪些？
目前桌面端主流可核实的跨平台替代包括 Clash Verge Rev（Mihomo 内核）、FlClash（Mihomo 内核）、Clash Nyanpasu 以及支持多核心的 v2rayN、Hiddify 与 Karing。注意 Mihomo Party 需关注上游维护动态，不宜未经核实列为唯一首选。

### 安卓客户端为什么特别提醒不要在 Google Play 下载部分同名 NekoBox？
依据客户端参考档案，NekoBox for Android 官方项目已提示维护资源有限，并特别发出安全警告：切勿使用其名称下已被第三方控制的 Google Play 商店版本。安卓端优先建议 v2rayNG、FlClash、Hiddify 与 Karing。

### 苹果 iPhone / iPad 上的代理客户端都是免费的吗？
不是。Shadowrocket（小火箭）、Stash 和 Quantumult X（圈 X）在海外区 App Store 均属于付费买断应用，Surge 5 包含高价应用内购买；免费方向可查看 Hiddify、Karing、Clash Mi、sing-box (SFI) 与 Streisand。

### 苹果 Mac 电脑下载 Clash Verge Rev 或 FlClash 时要注意什么？
务必核对芯片架构：Apple Silicon（M 系列芯片）应下载 arm64 / aarch64 版本，Intel 芯片 Mac 应下载 x64 / x86_64 版本，下错安装包会导致无法启动或只能低效转译。

### OpenWrt 软路由安装 Nikki、OpenClash 或 HomeProxy 有什么前提？
路由器环境极度依赖固件版本号、CPU 架构与防火墙后端（iptables vs nftables/firewall4）。例如 Nikki 项目明确要求 OpenWrt 24.10 及以上版本，老版本固件强行安装会失败或导致断网。

### 如何确保自己下载的代理客户端是官方正版而非篡改木马？
只从开源项目官方 GitHub Releases 或对应地区官方 App Store 下载，绝对不要通过搜索引擎竞价广告站或第三方“高速破解下载站”下载安装包，也不在手机主 iCloud 登录来源不明的共享 Apple ID。

<RelatedArticles :items="[
  { title: 'Clash Verge Rev 与分流配置教程', url: '/guides/clash-config/', tag: '操作指南', desc: '从导入订阅到设置 AI 策略组全步骤。' },
  { title: '订阅失败与节点超时排障', url: '/troubleshooting/subscription-failed/', tag: '故障排查', desc: '解决订阅更新报错与内核不兼容。' },
  { title: '客户端下载安全专题', url: '/risk/client-download-security/', tag: '安全防护', desc: '防伪冒商店版本与订阅密钥泄露。' }
]" />
