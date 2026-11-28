---
title: sing-box 配置文件核心结构入门（2026）｜SFA/SFI/SFM 与 Karing 精讲
description: 深入浅出讲解新一代代理内核 sing-box 配置文件核心对象（log/dns/inbounds/outbounds/route）逻辑，解析 1.12+ 规则集取代旧 GeoIP 的变化及 SFA/SFI/SFM、Hiddify/Karing 接入注意事项。
pubDate: 2026-11-28
updatedDate: 2026-11-28
verifiedAt: 2026-11-28
author: 网络线路编辑部
primaryKeyword: sing-box配置入门与规则架构
searchIntent: How-to
parentTopic: /clients/
faq:
  - q: "机场直接给 Clash YAML 订阅链接，能直接导入原版 sing-box（SFA / SFI / SFM）吗？"
    a: "大多数老旧机场后台只下发 Clash YAML 配置文件，原版 sing-box（SFA/SFI/SFM）只原生识别 JSON 格式的完整 profile 配置，直接把 Clash YAML 放进去会报错。不过使用集成多核 UI 的客户端（如 Hiddify、Karing、v2rayN 或 OpenWrt 上的 Nikki/HomeProxy）往往自带内置转换或支持通用订阅直连。"
  - q: "sing-box 和 Mihomo（Clash.Meta）配置上最本质的理念差别在哪里？"
    a: "Clash YAML 采用“默认规则集 + 扁平化 proxies/proxy-groups”；而 sing-box 的 JSON 架构采用严格显式的模块化管线，将 `inbounds`（入站接管）、`outbounds`（出口节点与策略组）、`dns`（多服务器异步分流）以及 `route.rules`（路由匹配顺序）彻底独立解耦，同时支持现代 `rule_set`（.srs 二进制规则）取代笨重的全量 GeoSite/GeoIP 数据库。"
  - q: "为什么网上老教程写的 sing-box JSON 拿到最新版会报 Deprecated 警告或直接崩溃？"
    a: "sing-box 开发者保持极快的大版本迭代节奏，在 1.11 与 1.12 演进期间陆续废弃并移除了传统内置 `geoip`/`geosite` 直接匹配语法、传统 `inbound` 全局嗅探字段及老版 `dns.servers` 旧格式。套用 2024 年前的旧 JSON 模板极易直接报校验失败，必须以官方文档 Schema 或对应前端软件一键生成为准。"
  - q: "想免手写 JSON 又体验 sing-box 内核高速连接（如 VLESS-Reality / Hysteria 2），普通人该选什么端？"
    a: "Windows/Android/macOS 普通用户推荐直接安装内置 sing-box 内核的 Hiddify，或者全平台风格统一且自动接管订阅转换的 Karing，无需手动编辑 JSON 就能跑满现代多协议栈；技术发烧友则可选择原版 SFA/SFI/SFM 或 OpenWrt 官方生态内置的 HomeProxy。"
  - q: "配置 sing-box 时 DNS 解析失败导致连上没网，通常卡在哪个字段？"
    a: "最常见是两处错误：1) `dns.rules` 没有给中国境内常用直连规则（`rule_set: geosite-cn`）配置直连 `local` 上游 DNS，误把境内请求交给了不可达的远程解析；2) 忘记配置 `detour` 或给出站域名解析设置独立本地 DNS，导致代理服务器自身的域名陷入“需要先连上代理才能解析代理服务器域名”的死循环。"
  - q: "哪些在库品牌明确使用了 VLESS 等能与 sing-box 原生完美适配的现代协议？"
    a: "依据本库 2026 档案，如光速云（部分 70 节点测试及资料展示 VLESS/AnyTLS）、微风网络（VLESS）、无忧链接（历史 VLESS 实测）、宇宙云（VLESS）、一翻云（声明支持 VLESS-Reality/Hysteria 2）以及大佬云/极连云/光年梯等多品牌均处于现代协议生态范畴。"
---

# sing-box 配置文件核心结构与使用入门指南

**适用与前提（Answer-First）：** 如果你在安卓、苹果、Mac 或 OpenWrt 软路由上使用 **原版 sing-box（SFA / SFI / SFM）**、**Hiddify**、**Karing**、**v2rayN** 或 **HomeProxy**，理解 sing-box JSON 配置核心只需要记住一条流向：**网络流量先从 `inbounds`（如 TUN 虚拟网卡或本地混合端口）进入 → DNS 先经 `dns.rules` 与多 `dns.servers` 解析 IP → 然后按顺序经过 `route.rules` 匹配 → 最终流向对应的 `outbounds`（机场节点、策略组、direct 或 block）。**

相比传统 Clash YAML“帮新手隐藏了很多默认细节”，sing-box 从架构之初就以**显式配置、低内存开销及全协议统一**为核心原则。注意：**sing-box 官方版本对废弃字段零容忍**，阅读任何网盘旧 JSON 前请先看清版本号要求（详见 [sing-box 专题中心](/clients/sing-box/)）。

---

## 一、五位一体结构图：每个顶级字段管什么？

一份完整的 sing-box JSON 配置文件顶层只由几个干净且互不重叠的块组成：

| 顶级 JSON 块 | 在流量生命周期中负责的事 | 新手最容易搞错的地方 |
|---|---|---|
| `log` | 控制日志级别（`info` / `warn` / `error`）与输出路径 | 排障时不知道改 `level: "debug"` 看真实报错原因 |
| `dns` | 定义本地直连 DNS（国内 DoH/UDP）与远程代理 DNS（经由代理节点出去），决定域名先被谁解析 | 忘给机场落地或节点自身域名配置直连 DNS `detour: "direct"`，造成断网死循环 |
| `inbounds` | 流量入口，桌面最常见为 `tun` 虚拟网卡与 `mixed`（HTTP+SOCKS5 混合本地端口） | 打开 TUN 却没开系统管理员权限或 `auto_route`，导致系统完全不走代理 |
| `outbounds` | 真正的出口目的地：包括机场各节点（VLESS/Trojan/SS/Hysteria2）、选择器（`selector`/`urltest`）及内置 `direct` | 从别处复制订阅时漏掉必需的 `direct` 出站标签，导致分流规则直接报错找不到出口 |
| `route` | 决定哪类域名、IP CIDR 或二进制 `.srs` 规则集进哪一个 `outbound`；同时配置 `default_domain_resolver` | 混淆规则顺序优先级（自上而下首条命中）导致某条全覆盖规则拦腰截断后续精细规则 |

---

## 二、极简现代化配置心智模型（概念结构示意）

下面是一段仅作**结构关系理解用**的精简 sing-box 配置框架（实际使用请通过客户端转换订阅或导入规范 `.json`，切勿照搬旧版 `geoip` 旧语法）：

```json
{
  "log": { "level": "info", "timestamp": true },
  "dns": {
    "servers": [
      { "tag": "dns-proxy", "address": "https://dns.google/dns-query", "detour": "🚀 节点选择" },
      { "tag": "dns-direct", "address": "https://223.5.5.5/dns-query", "detour": "direct" }
    ],
    "rules": [
      { "rule_set": ["geosite-cn"], "server": "dns-direct" },
      { "outbound": "any", "server": "dns-direct" }
    ],
    "final": "dns-proxy"
  },
  "inbounds": [
    { "type": "mixed", "tag": "mixed-in", "listen": "127.0.0.1", "listen_port": 2080 },
    { "type": "tun", "tag": "tun-in", "address": ["172.19.0.1/30"], "auto_route": true }
  ],
  "outbounds": [
    { "type": "selector", "tag": "🚀 节点选择", "outbounds": ["♻️ 自动选优", "HK-专线-03", "JP-AI-01"] },
    { "type": "urltest", "tag": "♻️ 自动选优", "outbounds": ["HK-专线-03", "JP-AI-01"], "url": "https://www.gstatic.com/generate_204" },
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" },
      { "ip_is_private": true, "outbound": "direct" }
    ],
    "rule_set": [
      { "tag": "geosite-cn", "type": "remote", "format": "binary", "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs", "download_detour": "🚀 节点选择" },
      { "tag": "geoip-cn", "type": "remote", "format": "binary", "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs", "download_detour": "🚀 节点选择" }
    ],
    "final": "🚀 节点选择",
    "auto_detect_interface": true
  }
}
```

### 从上面代码看懂三个最关键细节
1. **Sniff & Hijack-DNS 是动作（`action`），不再写假出站**：新版 sing-box 在 `route.rules` 中把流量嗅探与 DNS 劫持作为动作步骤放到规则前排，显著减少假出站嵌套开销。
2. **远程 `.srs` 二进制规则集要带 `download_detour`**：如果你手机在刚连接时本地无法直连 GitHub Raw，给远程规则集加上 `"download_detour": "🚀 节点选择"`，避免下载失败卡死启动；本地首次初始化时若无网，应提前使用镜像或由订阅转换后端下发预设规则包。
3. **`ip_is_private: true` 不可少**：确保家庭路由器后台（`192.168.1.1`）和内网 NAS 不被送往海外机场绕圈。

---

## 三、不同生态的正确接入姿势（别硬啃手写 JSON）

| 你手头的工具 | 它怎么吃进机场订阅？ | 你需要自己改 JSON 吗？ |
|---|---|---|
| **Hiddify**（全平台通用） | 原生把单链接或 Clash/V2Ray 订阅自动转换成内部 sing-box 规则配置 | 不需要。直接在设置里调 Region 分流即用（[Hiddify 指南](/clients/hiddify/)） |
| **Karing**（全平台/新手友好） | 直接喂给它机场给你的通用 Clash/Base64 订阅即可自动路由 | 无需手写，适合在手机和电脑同步（[iOS 对比](/clients/ios/)） |
| **v2rayN**（桌面切换内核） | 可在内核选项里指定 VLESS/Hy2 节点切换至 `sing-box` 内核执行 | 极低门槛，UI 点选即可（[v2rayN 指南](/clients/v2rayn/)） |
| **原版 SFA / SFI / SFM** | **不直接吃 Clash YAML！** 需要服务商直接下发 sing-box JSON 链接，或自建私有 Sub-Store/转换模板输出兼容现版本的 JSON | 需要核对机场下发的 JSON 格式是否匹配你装的 sing-box 主版本号 |
| **OpenWrt HomeProxy** | 专为官方 OpenWrt 固件设计的 sing-box LuCI 界面 | 在网页勾选项里导入链接或贴节点（[OpenWrt 指南](/clients/openwrt/)） |

---

## 四、常见报错与三分钟排障检查单

- **`unknown field` / `deprecated` 启动直接红框报错**：核实你找的配置模板是否针对 `1.8–1.10` 老架构，升级到与最新版 App 匹配的转换模板（例如移除已废止的老旧 `sniff_override_destination` 直接字段写法，改用 Rule Action）。
- **能导入节点但连上去全部网站超时**：检查系统时间是否偏差，再看 `inbounds` 中 `auto_route` 权限（Android 是否给了 VPN 权限、macOS/Windows 桌面应用是否需要系统授权，参考 [全局网络排障指南](/troubleshooting/node-timeout/)）。
- **国内微信/淘宝反而走到了香港节点耗流量**：核对 `dns.rules` 与 `route.rules` 中 `geosite-cn`、`geoip-cn` 有没有正常下载生效且排在 `final` 兜底之前。

---

## 常见问题（FAQ）

### 机场直接给 Clash YAML 订阅链接，能直接导入原版 sing-box（SFA / SFI / SFM）吗？
大多数老旧机场后台只下发 Clash YAML 配置文件，原版 sing-box（SFA/SFI/SFM）只原生识别 JSON 格式的完整 profile 配置，直接把 Clash YAML 放进去会报错。不过使用集成多核 UI 的客户端（如 Hiddify、Karing、v2rayN 或 OpenWrt 上的 Nikki/HomeProxy）往往自带内置转换或支持通用订阅直连。

### sing-box 和 Mihomo（Clash.Meta）配置上最本质的理念差别在哪里？
Clash YAML 采用“默认规则集 + 扁平化 proxies/proxy-groups”；而 sing-box 的 JSON 架构采用严格显式的模块化管线，将 `inbounds`（入站接管）、`outbounds`（出口节点与策略组）、`dns`（多服务器异步分流）以及 `route.rules`（路由匹配顺序）彻底独立解耦，同时支持现代 `rule_set`（.srs 二进制规则）取代笨重的全量 GeoSite/GeoIP 数据库。

### 为什么网上老教程写的 sing-box JSON 拿到最新版会报 Deprecated 警告或直接崩溃？
sing-box 开发者保持极快的大版本迭代节奏，在 1.11 与 1.12 演进期间陆续废弃并移除了传统内置 `geoip`/`geosite` 直接匹配语法、传统 `inbound` 全局嗅探字段及老版 `dns.servers` 旧格式。套用 2024 年前的旧 JSON 模板极易直接报校验失败，必须以官方文档 Schema 或对应前端软件一键生成为准。

### 想免手写 JSON 又体验 sing-box 内核高速连接（如 VLESS-Reality / Hysteria 2），普通人该选什么端？
Windows/Android/macOS 普通用户推荐直接安装内置 sing-box 内核的 Hiddify，或者全平台风格统一且自动接管订阅转换的 Karing，无需手动编辑 JSON 就能跑满现代多协议栈；技术发烧友则可选择原版 SFA/SFI/SFM 或 OpenWrt 官方生态内置的 HomeProxy。

### 配置 sing-box 时 DNS 解析失败导致连上没网，通常卡在哪个字段？
最常见是两处错误：1) `dns.rules` 没有给中国境内常用直连规则（`rule_set: geosite-cn`）配置直连 `local` 上游 DNS，误把境内请求交给了不可达的远程解析；2) 忘记配置 `detour` 或给出站域名解析设置独立本地 DNS，导致代理服务器自身的域名陷入“需要先连上代理才能解析代理服务器域名”的死循环。

### 哪些在库品牌明确使用了 VLESS 等能与 sing-box 原生完美适配的现代协议？
依据本库 2026 档案，如光速云（部分 70 节点测试及资料展示 VLESS/AnyTLS）、微风网络（VLESS）、无忧链接（历史 VLESS 实测）、宇宙云（VLESS）、一翻云（声明支持 VLESS-Reality/Hysteria 2）以及大佬云/极连云/光年梯等多品牌均处于现代协议生态范畴。

<RelatedArticles :items="[
  { title: 'sing-box 全平台客户端中心', url: '/clients/sing-box/', tag: '客户端中心', desc: '查看 SFA/SFI/SFM 兼容矩阵与版本提示。' },
  { title: 'Clash (Mihomo) 配置文件指南', url: '/guides/clash-config/', tag: '内核对比', desc: '理解 YAML 策略组与覆写机制。' },
  { title: '代理 DNS 配置与防泄露专题', url: '/guides/dns-config/', tag: '机制详解', desc: '解决国内解析慢与 Fake-IP 卡死问题。' }
]" />
