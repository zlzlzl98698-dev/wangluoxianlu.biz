---
title: 2026 v2rayN 与 v2rayNG 使用指南｜多核心切换、Xray/sing-box与真连接测速
description: 完整讲解 Windows/macOS/Linux 经典端 v2rayN 与 Android 主力客户端 v2rayNG 的核心差异、多内核共存切换（Xray-core / sing-box / Mihomo）、订阅导入及真连接延迟排障。
pubDate: 2026-11-28
updatedDate: 2026-11-28
verifiedAt: 2026-11-28
author: 网络线路编辑部
primaryKeyword: v2rayN
secondaryKeywords:
  - v2rayNG
  - v2rayN教程
  - v2rayN多核心切换
  - v2rayN怎么导入机场订阅
  - v2rayN真连接测试
faq:
  - q: v2rayN 和 v2rayNG 是同一家写的同一个软件吗？它们各自在哪些平台运行？
    a: 它们属于同一系命名传统但面向不同设备生态的开源项目：v2rayN 主要负责桌面平台（目前支持 Windows、macOS 与 Linux），内置 Xray-core、sing-box 与 Mihomo 多核心切换；v2rayNG 则是专注于 Android 安卓手机的独立经典 Xray-core 客户端，额外支持 WireGuard 等移动接入格式。
  - q: 相比 Clash Verge Rev，为什么很多资深用户或开发者依然偏爱用 v2rayN？
    a: 因为 v2rayN 对“单节点链路（如 vless://、vmess://、ss://、trojan:// 文本链接）”、“自定义 Xray JSON 与 sing-box JSON”以及多个不同核心间的一键切换极其直接友好；同时它的“真连接延迟测试（Real Delay）”功能能干净直观地排掉死节点，而不强制要求整套沉重的 Clash 策略组语法。
  - q: 使用 v2rayN 时，怎么解决网上老版“v2rayN 不能导 Clash YAML 订阅”的问题？
    a: 请看清订阅格式和核心设定：如果是标准的机场通用 Base64 / 节点链接订阅，直接粘贴进 v2rayN 订阅分组即可更新；而如果某机场只给了完整的 `Clash YAML` 配置，在现代新版 v2rayN 中可选择对应 Mihomo/sing-box 核心承载或使用机场的“通用订阅地址（V2Ray/v2rayN专用）”，切勿拿几十 KB 的纯 YAML 硬往旧版 Xray JSON 解析器里塞。
  - q: 为什么新版 v2rayN 下载包常见“With Core（带核心完整版）”和普通不含核心精简版？新手选哪个？
    a: 绝对推荐新手直接下载包含全核心包（With Core）的发行版压缩包；如果只下了纯界面程序（不含 Xray/sing-box 内核可执行文件），点连接后会直接弹出找不到 Core 文件或报错启动失败。
  - q: v2rayN 中的“测试真连接延迟（Ctrl+R）”和普通 Ping 测试（Ctrl+P）到底差在哪？
    a: 普通 Ping 只是测试到服务器入口 IP 的 ICMP 通不通，经常被专线防火墙屏蔽返回 `-1ms` 假超时；而“真连接延迟”会真正经过你的代理加密握手并尝试建立一次 HTTPS（如访问 Google generate_204）响应，测出来的毫秒数才是网页真实可达性的黄金标准。
  - q: 在 Android 上装好 v2rayNG 后，怎么防后台断流并让国内 App 走直连？
    a: 首先进入 v2rayNG 设置开启「路由规则（如预置绕过局域网及大陆地址）」以及按需开启「分应用代理」跳过微信、淘宝与网银；其次务必在安卓电池优化列表把 v2rayNG 设为“无限制”并在近期任务界面向下加锁防止被误清理。
  - q: 使用 v2rayN 时同时开系统代理和“自动配置系统代理 / 清除系统代理”最常见故障是什么？
    a: 常见于同时挂有浏览器 Proxy SwitchyOmega 插件或系统曾经残留过别的端口，导致底部状态栏切换系统代理时浏览器未及时切过来（例如 v2rayN 默认混合/HTTP 端口常为 `10808` / `10809`，而非 Clash 系默认的 `7890`）。遇到有延迟打不开网页，优先对齐端口号。
  - q: 哪些机场适配 v2rayN / v2rayNG？纯专属端品牌能强行抠出节点放进去用吗？
    a: 光速云、星岛梦、唯兔云、一翻云、极连云、光年梯、可信云、速界、梯子云、小明Cloud 均明确支持第三方订阅导入 v2rayN / v2rayNG；而飞猫云、二猫云、SOGO云、隐形人、灵猫网络、闪跃、全球云及 2026-10起无忧与 Firefly 均不提供第三方订阅，请勿浪费时间尝试逆向提取节点。
---

# v2rayN 与 v2rayNG 使用指南（多核心与真连接体系）

**核心结论（Answer-First）：** **v2rayN**（桌面跨平台端）与 **v2rayNG**（Android 移动端）是整个开源代理软件生态中最具生命力的通用派系。不同于强制全盘 YAML 策略组的 Clash 系，v2rayN 最大的工程魅力在于**多核心兼容（原生自由切换 `Xray-core`、`sing-box` 与 `Mihomo`）、同时吞吐节点链接/JSON/通用订阅、以及极其可靠的“真连接延迟（Real Delay）”测试**。新手务必从项目 **GitHub 官方 Releases** 下载带完整核心包版本，牢记它与 Clash 系默认监听端口不同（常见 `10808/10809`），并在日常始终开启国内绕行路由规则。

<SourceNote data-status="verified-client" verified-at="2026-11-28" source="clients.json (v2rayN 与 v2rayNG 条目) + 协议核心矩阵" limitations="由于 v2rayN 功能菜单覆盖多核心深度开关，不同机场下发的订阅格式（Base64 节点列表 vs Clash YAML vs sing-box JSON）在导入方式上略有区别，下载机场订阅时建议优先复制“通用/v2ray订阅链接”。" />

## 快速导航目录

- [一、v2rayN 与 v2rayNG 档案指标精确对照](#一v2rayn-与-v2rayng-档案指标精确对照)
- [二、桌面端多核心架构揭秘：什么时候切 Xray / sing-box / Mihomo？](#二桌面端多核心架构揭秘什么时候切-xray--sing-box--mihomo)
- [三、新手上手必看：下载包分辨、默认端口与真连接测试](#三新手上手必看下载包分辨默认端口与真连接测试)
- [四、v2rayNG（安卓手机端）最省心的四大设置项](#四v2rayng安卓手机端最省心的四大设置项)
- [五、v2rayN vs Clash Verge Rev 怎么选？（按使用习惯一图决定）](#五v2rayn-vs-clash-verge-rev-怎么选按使用习惯一图决定)
- [六、全平台软件支持表 & 延伸文档](#六全平台软件支持表--延伸文档)
- [七、常见问题（FAQ）](#七常见问题faq)

---

## 一、v2rayN 与 v2rayNG 档案指标精确对照

| 对比字段 | **v2rayN（桌面端）** | **v2rayNG（Android 移动端）** |
|---|---|---|
| **覆盖操作系统** | `Windows` · `macOS` · `Linux` | `Android` |
| **承载转发核心** | **`Xray-core`、`sing-box`、`Mihomo`**（多核心自切换） | `Xray-core` |
| **原生支持协议** | `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、`Hysteria2`、`TUIC` | `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、**`WireGuard`** |
| **支持配置格式** | `Xray JSON`、`sing-box JSON`、单节点链接、通用订阅链 | 单节点链接、通用订阅链接、自定义 JSON |
| **分发渠道与授权** | **GitHub 官方 Releases** / 免费开源 | **GitHub 官方 Releases** / 免费开源 |

---

## 二、桌面端多核心架构揭秘：什么时候切 Xray / sing-box / Mihomo？

许多用户用 v2rayN 遇到导入某一条 Hysteria2 或最新格式订阅报错，往往只是**当前默认选中内核不对**：

1. **`Xray-core`（经典主核）**：处理标准 `VLESS + Reality / XTLS-Vision`、`VMess`、`Trojan`、`Shadowsocks` 极度稳健，节点测试单条反应敏捷，是处理单节点分享链接的标配。
2. **`sing-box` 内核**：当机场节点大量混用 **`Hysteria2`、`TUIC`** 或提供 **`sing-box JSON`** 格式，以及开启 **TUN 模式** 时，切换至 `sing-box` 核心往往兼容性更好、性能开销更低。
3. **`Mihomo` 内核**：如果同时需要跑复杂的 Clash 规则逻辑与高兼容性多协议节点池，亦可按需要调用内置 `Mihomo` 核心支撑（注：如果主力只吃机场现成 Clash YAML 且看重策略组可视化点击，直接用 [Clash Verge Rev](/clients/clash-verge-rev/) 往往更省事）。

---

## 三、新手上手必看：下载包分辨、默认端口与真连接测试

用好 v2rayN 必须掌握下面三项实操要点：

1. **下载务必选全量核包（With Core）**：GitHub 发布页常把纯 GUI 框架与包含 Xray/sing-box 核心文件的压缩包分开（如标注 `With-Core` 或对应系统全量包）。新手下错了缺核版就会一直弹出 `Core file not found`。同时在 Windows 首次运行若报运行库缺失，按指引补齐对应 `.NET Desktop Runtime`。
2. **区分标准端口，别和 Clash 端口混用**：Clash 派系默认混合端口常见 `7890` / `7897`；而 v2rayN 经典默认局部 SOCKS 端口常为 `10808`、HTTP 代理端口为 `10809`（具体看软件最底栏实时展示数字）。如果在终端或第三方软件配置 `http_proxy`，千万照着底栏端口写！
3. **养成用“测试服务器真连接延迟”的习惯**：全选订阅更新下来的节点后，按 `测试真连接延迟` 而非普通 `Tcping` 或 ICMP Ping。只有真连接返回合法数值（如 `180ms–450ms`）的节点，才代表加密握手彻底打通。

---

## 四、v2rayNG（安卓手机端）最省心的四大设置项

在 Android 上使用经典轻量的 `v2rayNG` 时，做好这四项比频繁换机场管用得多：

1. **路由设置务必选定“绕过局域网及大陆地址”**：千万别保持默认“全局代理”跑流量，否则国内 App 流量全被塞进节点。
2. **按需开启“分应用代理（Per-App Proxy）”**：排除国内社交、银行和网盘软件直连，不仅节省机场 GB 配额还能降低异常风控。
3. **关闭低版本不支持的过时特性、开启域名嗅探（Sniffing）与 Mux 默认适配**，提升 HTTPS 与图片并行加载爽度。
4. **切记给与后台省电“无限制”权限**：防止国内定制安卓 UI 在熄屏十分钟后把正在运行的代理进程强制清理导致手机断网。

---

## 五、v2rayN vs Clash Verge Rev 怎么选？（按使用习惯一图决定）

- **日常靠机场订阅搞定一切、不想自己研究路由表，需要看每个地区策略组直接点选日本/新加坡跑 AI**：优先用 **[Clash Verge Rev](/clients/clash-verge-rev/)** 或 **[FlClash](/clients/flclash/)**；
- **手上既有机场订阅又有自己零散测试用的单条 VLESS-Reality 节点、经常切核心测真实延迟或需要在软件内精细调控 JSON 路由细节**：优先用 **v2rayN**（桌面）与 **v2rayNG**（安卓）。
- **两类软件的绝对共同前提**：必须选择开放第三方通用订阅的机场品牌（如 **[光速云](/brands/guangsu/)**、**[星岛梦](/brands/xingdaomeng/)**、**[唯兔云](/brands/weitu/)**、**[一翻云](/brands/yifan/)** 等），不能导入仅限官方专属端的封闭品牌。

---

## 六、全平台软件支持表 & 延伸文档

<CompatibilityMatrix />

- **同生态关联客户端**：[Clash Verge Rev](/clients/clash-verge-rev/) · [FlClash](/clients/flclash/) · [Hiddify](/clients/hiddify/) · [sing-box 原生端](/clients/sing-box/)
- **平台专项汇总**：[Windows 客户端大全](/clients/windows/) · [Android 客户端大全](/clients/android/)
- **核心排障手册**：[订阅更新失败与空响应排查](/troubleshooting/subscription-failed/) · [客户端下载防木马安全指南](/risk/client-download-security/)
- **待补充深耕选题（规划中）**：v2rayN 内部“自定义路由规则集”与预置机场分流协同写法 / v2rayNG 真连接测速失败（`-1`）常见 TLS 握手与系统时钟排错

---

## 七、常见问题（FAQ）

### v2rayN 和 v2rayNG 是同一家写的同一个软件吗？它们各自在哪些平台运行？

它们属于同一系命名传统但面向不同设备生态的开源项目：v2rayN 主要负责桌面平台（目前支持 Windows、macOS 与 Linux），内置 Xray-core、sing-box 与 Mihomo 多核心切换；v2rayNG 则是专注于 Android 安卓手机的独立经典 Xray-core 客户端，额外支持 WireGuard 等移动接入格式。

### 相比 Clash Verge Rev，为什么很多资深用户或开发者依然偏爱用 v2rayN？

因为 v2rayN 对“单节点链路（如 vless://、vmess://、ss://、trojan:// 文本链接）”、“自定义 Xray JSON 与 sing-box JSON”以及多个不同核心间的一键切换极其直接友好；同时它的“真连接延迟测试（Real Delay）”功能能干净直观地排掉死节点，而不强制要求整套沉重的 Clash 策略组语法。

### 使用 v2rayN 时，怎么解决网上老版“v2rayN 不能导 Clash YAML 订阅”的问题？

请看清订阅格式和核心设定：如果是标准的机场通用 Base64 / 节点链接订阅，直接粘贴进 v2rayN 订阅分组即可更新；而如果某机场只给了完整的 `Clash YAML` 配置，在现代新版 v2rayN 中可选择对应 Mihomo/sing-box 核心承载或使用机场的“通用订阅地址（V2Ray/v2rayN专用）”，切勿拿几十 KB 的纯 YAML 硬往旧版 Xray JSON 解析器里塞。

### 为什么新版 v2rayN 下载包常见“With Core（带核心完整版）”和普通不含核心精简版？新手选哪个？

绝对推荐新手直接下载包含全核心包（With Core）的发行版压缩包；如果只下了纯界面程序（不含 Xray/sing-box 内核可执行文件），点连接后会直接弹出找不到 Core 文件或报错启动失败。

### v2rayN 中的“测试真连接延迟（Ctrl+R）”和普通 Ping 测试（Ctrl+P）到底差在哪？

普通 Ping 只是测试到服务器入口 IP 的 ICMP 通不通，经常被专线防火墙屏蔽返回 `-1ms` 假超时；而“真连接延迟”会真正经过你的代理加密握手并尝试建立一次 HTTPS（如访问 Google generate_204）响应，测出来的毫秒数才是网页真实可达性的黄金标准。

### 在 Android 上装好 v2rayNG 后，怎么防后台断流并让国内 App 走直连？

首先进入 v2rayNG 设置开启「路由规则（如预置绕过局域网及大陆地址）」以及按需开启「分应用代理」跳过微信、淘宝与网银；其次务必在安卓电池优化列表把 v2rayNG 设为“无限制”并在近期任务界面向下加锁防止被误清理。

### 使用 v2rayN 时同时开系统代理和“自动配置系统代理 / 清除系统代理”最常见故障是什么？

常见于同时挂有浏览器 Proxy SwitchyOmega 插件或系统曾经残留过别的端口，导致底部状态栏切换系统代理时浏览器未及时切过来（例如 v2rayN 默认混合/HTTP 端口常为 `10808` / `10809`，而非 Clash 系默认的 `7890`）。遇到有延迟打不开网页，优先对齐端口号。

### 哪些机场适配 v2rayN / v2rayNG？纯专属端品牌能强行抠出节点放进去用吗？

光速云、星岛梦、唯兔云、一翻云、极连云、光年梯、可信云、速界、梯子云、小明Cloud 均明确支持第三方订阅导入 v2rayN / v2rayNG；而飞猫云、二猫云、SOGO云、隐形人、灵猫网络、闪跃、全球云及 2026-10起无忧与 Firefly 均不提供第三方订阅，请勿浪费时间尝试逆向提取节点。
