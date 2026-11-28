---
title: 2026 Shadowrocket（小火箭）使用与选购指南｜iOS安装、外区账号安全与Stash对比
description: 详尽介绍 iOS/iPadOS 代理客户端 Shadowrocket（小火箭）的协议支持、海外区 App Store 买断注意事项、与 Stash/Quantumult X/Potatso/Streisand 对比，以及订阅导入与防锁机安全规则。
pubDate: 2026-11-28
updatedDate: 2026-11-28
verifiedAt: 2026-11-28
author: 网络线路编辑部
primaryKeyword: Shadowrocket
secondaryKeywords:
  - 小火箭使用教程
  - Shadowrocket下载
  - iOS代理软件推荐
  - 小火箭怎么导入订阅
  - Shadowrocket vs Stash
faq:
  - q: Shadowrocket（俗称“小火箭”）是什么软件？它是免费的吗？
    a: Shadowrocket 是 iOS 与 iPadOS 平台上生态覆盖最广、兼容性极高的通用网络代理客户端，原生自研多协议内核完整支持 VLESS、VMess、Trojan、Shadowsocks、Hysteria2 与 TUIC。它并非免费软件，必须通过非中国大陆地区的 App Store 付费一次性买断购买（实际售价以你切换到的目标区域 App Store 当时页面价格为准）。
  - q: 苹果手机在购买和下载 Shadowrocket 时，最重要的防封防锁机安全警告是什么？
    a: 绝对禁止将淘宝、群聊或网络上捡来的陌生免费共享 Apple ID 直接登录进系统主界面「设置 → Apple ID (iCloud)」！一旦原账号持有人开启“查找我的 iPhone”并远程抹除锁定，整台手机将变为砖头。正确操作是仅在「App Store 应用商店」右上角临时退出原账号并切换登录外区商店下载，下完立刻切回自己的国区主号；长期使用最安全的方法是自己注册并绑定礼品卡支付。
  - q: 在 Apple Store 搜 Shadowrocket 时出现大量免费中文高仿应用怎么分辨？
    a: 正版 Shadowrocket 蓝底白色小火箭图标且为付费买断制，应用开发商在商店页面清晰可核（绝非名称写着“极速小火箭VPN免费版”或内含包月百元内购的李鬼软件）。任何国区商店搜索排名前几的免费“火箭加速器”均为冒牌广告软件，切勿误充误购。
  - q: Shadowrocket、Stash、Quantumult X 和免费的 Streisand / Potatso 在 iOS 上怎么挑？
    a: 新手求全能省心、不想折腾规则，选 Shadowrocket（小火箭）覆盖通用订阅与单节点几乎无盲区；桌面已经深度写好 Clash YAML 与 JS 覆写脚本想直接复用到手机，选 Stash；热爱写请求重写和去广告脚本的折腾党用 Quantumult X；实在暂时不想花钱买断只想跑通现代 VLESS/Hysteria 协议可看免费选项 Streisand（注：老牌 Potatso 明确不支持 VLESS 等现代协议，不建议新手用）。
  - q: iPhone 已经安装好小火箭，怎么把机场订阅链接导进去？
    a: 最常见两种方法：1) 打开机场官网用户中心（如光速云、星岛梦、唯兔云等兼容第三方品牌），点击面板里的「一键导入 Shadowrocket」自动唤起授权加入；2) 复制面板里的通用订阅链接，打开小火箭右上角 `+` 号，类型选择 `Subscribe`，将地址粘贴进 URL 栏点击完成即可自动同步全部节点。
  - q: 为什么小火箭的「全局路由（Global Routing）」建议选“配置（Config）”而不是“代理（Proxy）”？
    a: 小火箭里的 `配置（Config）` 相当于桌面 Clash 的 `Rule（规则模式）`：默认或载入分流配置文件后可以让国内微信、支付宝、B站直接走国内手机卡流量，只将海外目标送入节点；如果选成 `代理（Proxy）` 就变成了纯全局模式，既严重拖慢微信刷图又浪费大量购买流量。
  - q: 小火箭使用中常见“连通性测试”为什么有时和网页实际打开速度对不上？
    a: 默认设置下若测试方法走 TCP 握手或 ICMP Ping，有时仅代表入口机器端口可通（而后端落地已经异常）。建议在小火箭设置中将「延迟测试方法」改为 **`CONNECT` 或 URL/HTTP 测试**，测出的是接近真网页首包可达性的真实延迟。
  - q: 哪些机场不支持 Shadowrocket（小火箭）？买前必须排查哪几家？
    a: 根据本库最新 33 家档案核实，目前明确的纯专属客户端品牌——包括飞猫云、二猫云、SOGO云、隐形人、灵猫网络、闪跃、全球云，以及 2026-10 起变更规则的无忧链接与 Firefly——均不再向用户开放通用订阅，无法在小火箭中使用。买前务必优先挑明确开放第三方订阅的品牌（如光速云、星岛梦、唯兔云、一翻云、极连云等）。
---

# Shadowrocket（小火箭）使用与选购指南

**核心结论（Answer-First）：** **Shadowrocket（俗称小火箭）** 是 iOS 与 iPadOS 平台上兼容性最全、市场普及率最高的第三方付费买断制代理客户端。它自研多协议核心能够同时兼容 `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、`Hysteria2` 与 `TUIC` 以及主流通用订阅和节点单链。用好小火箭的关键在于避开三大新人门槛：**① 仅在 App Store 商店切外区安全买正版（坚决禁止把共享 ID 登录进整机 iCloud）；② 选购机场前确认支持通用订阅，绕开纯专属 App 品牌；③ 全局路由坚持用 `配置（Config）` 分流而非硬开全局代理。**

<SourceNote data-status="verified-client" verified-at="2026-11-28" source="clients.json (Shadowrocket / Stash / Quantumult X / Surge / Streisand / Potatso) + brands.json" limitations="Shadowrocket 所属海外区 App Store 具体售价随美元/港币等区服汇率和开发者定价动态微调，以目标区商店当期实标价格为准；iOS 客户端对后台 NetworkExtension 内存上限有硬件/系统级约束。" />

## 快速导航目录

- [一、核心实体档案与协议兼容全貌](#一核心实体档案与协议兼容全貌)
- [二、iOS 端主要客户端横向对决（小火箭 vs Stash vs QX vs Streisand vs Potatso）](#二ios-端主要客户端横向对决小火箭-vs-stash-vs-qx-vs-streisand-vs-potatso)
- [三、下载获取正版的安全铁律（防锁机、防国区假冒李鬼）](#三下载获取正版的安全铁律防锁机防国区假冒李鬼)
- [四、小火箭导入机场订阅与关键推荐配置（新手直通）](#四小火箭导入机场订阅与关键推荐配置新手直通)
- [五、不能用小火箭的机场避雷清单（9+家纯专属端提醒）](#五不能用小火箭的机场避雷清单9家纯专属端提醒)
- [六、全平台软件支持表 & 相关指南](#六全平台软件支持表--相关指南)
- [七、常见问题（FAQ）](#七常见问题faq)

---

## 一、核心实体档案与协议兼容全貌

| 档案属性 | 已核实详情（来源：`clients.json`） |
|---|---|
| **运行平台** | `iOS`（iPhone）/ `iPadOS`（iPad） *(另支持搭载 M 芯片部分条件 Mac 兼容运行，桌面主推原生端)* |
| **核心引擎** | 自研多协议内核 |
| **兼容代理协议** | `VLESS` · `VMess` · `Trojan` · `Shadowsocks` · `Hysteria2` · `TUIC` 等 |
| **配置与接入形式** | 通用订阅地址（Base64 / 机场转换订阅）、单个节点二维码/链接、`Conf` 本地规则文件 |
| **正版获取途径** | 海外区 App Store **一次性买断付费应用**（中国大陆区商店已下架） |

---

## 二、iOS 端主要客户端横向对决（小火箭 vs Stash vs QX vs Streisand vs Potatso）

并不是所有 iPhone 用户都只能买小火箭，根据你的技术习惯与预算对比下表六款真实收录工具：

| iOS 客户端 | 协议覆盖与核心定位 | 费用与分发情况 | 优缺点与明确选型建议 |
|---|---|---|---|
| **Shadowrocket（小火箭）** | 全协议覆盖，订阅、二维码、Conf 规则通用度最高 | 外区商店一次性付费买断 | **综合最推荐**：机场支持面 100% 覆盖、上手门槛适中、社区规则现成最多 |
| **Stash** | **完全对齐 Clash YAML 配置内核**（无 VLESS 缺失坑） | 外区商店付费应用 | 适合在 Windows/Mac 已经深度写好 Clash 分流与 JS 覆写，想在手机无缝同步的进阶玩家 |
| **Quantumult X（圈 X）** | 主打脚本重写（Rewrite）、HTTP 请求改写与精准策略 | 外区商店付费应用 | 适合习惯精细去广告、复杂重写脚本的用户；注意部分纯 VLESS 机场需要后台开启转换格式 |
| **Surge 5** | 旗舰级网络开发调试与全系统级代理网络工作台 | 商店/官网高价授权制 | 面向重度技术研发与多规则审计高手（注意确认对应授权版本对 VLESS 原生支持情况） |
| **Streisand** | 现代 Xray / sing-box 兼容性方案，支持 VLESS/Hysteria | App Store 免费（含版本限制） | 暂时未买断付费软件时可用来测试通用现代节点协议，日常生态现成规则比小火箭略少 |
| **Potatso** | 仅支持 `Shadowsocks / SSR / SOCKS / HTTP(S)` 基础协议 | 商店免费/内购 | **警告：不支持 VLESS 等现代核心协议**！面对 2026 年绝大多数主流新版机场容易出现节点残缺，新手不推荐 |

> 注：如果机场和个人主要依赖 `sing-box` 原生体系，也可以在对应支持地区 App Store 查看 [Karing](/clients/flclash/)、`Hiddify` 或官方 `SFI`（[sing-box for iOS](/clients/sing-box/)）。

---

## 三、下载获取正版的安全铁律（防锁机、防国区假冒李鬼）

1. **严禁拿不明来源免费账号登录手机系统「设置 → iCloud」**：
   - 这是 iPhone 用户最大的真金白银财产事故来源！如果你为了下个软件把别人发的共享号输入手机最顶层“设置里的 Apple ID”，对方只要后台点一下锁定手机，你的手机和照片全盘锁死勒索。
   - **唯一正确安全做法**：保持系统设置内登着你自己的个人安全国区号，仅打开 **App Store（蓝底白 A 图标）** → 点右上角头像滑到底退出 → 登录你独立掌控安全邮箱的外区 ID 购买下载 → 装完后立刻退回你自己的国区账号。
2. **警惕国区商店伪装高仿“小火箭”订阅垃圾软件**：
   - 中国大陆 App Store 没有任何正版 Shadowrocket。搜索结果里弹出标榜“Shadowrocket VPN 免费加速”“超级小火箭”并弹出每周 68 元自动扣费订阅的 App 全都是山寨广告套壳软件！

---

## 四、小火箭导入机场订阅与关键推荐配置（新手直通）

成功装好正版小火箭后，四步即可安心开跑：

1. **导入订阅**：去支持第三方订阅的机场官网（如 [光速云](/brands/guangsu/)、[星岛梦](/brands/xingdaomeng/)、[唯兔云](/brands/weitu/)、[一翻云](/brands/yifan/) 等），优先点击官网的「一键导入 Shadowrocket」；或手动复制订阅 URL → 打开小火箭首页右上角 `+` → 类型选 `Subscribe` → 粘贴网址保存并打开自动更新开关。
2. **全局路由设为 `配置（Config）`**：务必检查首页中间的「全局路由」处于 **`配置（Config）`**（配合官网下发规则或社区轻量直连白名单配置），防止把微信、抖音全送去境外消耗套餐流量；只在临时诊断单节点时切为“代理”。
3. **测速建议改看 `CONNECT` / HTTPS 连通率**：进入底层设置把延迟测试方式设为 HTTPS / URL（比如针对 204 响应），避免专线的防 Ping 防火墙导致全屏报错。
4. **切勿挂载几十万行超级冗余分流规则**：iOS 系统给后台 `NetworkExtension` 分配的运行内存上限极严，规则表过大非常容易出现后台用几分钟直接崩掉重启，选轻量化标准中国直连+AI 分流配置最稳。

---

## 五、不能用小火箭的机场避雷清单（9+家纯专属端提醒）

买机场前如果核心就为了给 iPhone/iPad 的小火箭配节点，以下品牌**目前明确不提供通用第三方订阅链（无法用进 Shadowrocket）**，购前请直接跳过或去查看专属客户端方案：

- **全站已核实纯封闭专属端阵营**：[飞猫云](/brands/feimao/)、[二猫云](/brands/ermao/)、[SOGO云](/brands/sogo/)、[隐形人](/brands/yinxingren/)、[灵猫网络](/brands/lingmao/)、[闪跃](/brands/shanyue/)、[全球云](/brands/quanqiu/)，以及自 `2026 年 10 月` 起停止提供订阅链接的 **[无忧链接](/brands/wuyou/)** 和 **[Firefly 萤火虫](/brands/firefly/)**。
- **确定可用小火箭的代表高核实品牌**：[光速云](/brands/guangsu/)（极速版 `1×` 双支持）、[星岛梦](/brands/xingdaomeng/)、`唯兔云`、`一翻云`、`极连云`、`光年梯`、`可信云`、`速界`、`梯子云`、`小明Cloud`。

---

## 六、全平台软件支持表 & 相关指南

<CompatibilityMatrix />

- **iOS 全平台生态总览**：[iOS / iPadOS 代理客户端全对比](/clients/ios/)
- **跨端配置与 AI 分流**：[AI 机场推荐与分流](/recommend/ai/) · [AI 策略组配置实战](/guides/routing-rules/)
- **下载安全底线**：[代理客户端下载防坑说明](/risk/client-download-security/)
- **待补充深耕选题（规划中）**：Shadowrocket 场景按 Wi-Fi / 蜂窝网络自动切换配置脚本 / 小火箭本地分流独立添加 OpenAI 与 Gemini 规则实战 / Stash 覆盖脚本迁移教程

---

## 七、常见问题（FAQ）

### Shadowrocket（俗称“小火箭”）是什么软件？它是免费的吗？

Shadowrocket 是 iOS 与 iPadOS 平台上生态覆盖最广、兼容性极高的通用网络代理客户端，原生自研多协议内核完整支持 VLESS、VMess、Trojan、Shadowsocks、Hysteria2 与 TUIC。它并非免费软件，必须通过非中国大陆地区的 App Store 付费一次性买断购买（实际售价以你切换到的目标区域 App Store 当时页面价格为准）。

### 苹果手机在购买和下载 Shadowrocket 时，最重要的防封防锁机安全警告是什么？

绝对禁止将淘宝、群聊或网络上捡来的陌生免费共享 Apple ID 直接登录进系统主界面「设置 → Apple ID (iCloud)」！一旦原账号持有人开启“查找我的 iPhone”并远程抹除锁定，整台手机将变为砖头。正确操作是仅在「App Store 应用商店」右上角临时退出原账号并切换登录外区商店下载，下完立刻切回自己的国区主号；长期使用最安全的方法是自己注册并绑定礼品卡支付。

### 在 Apple Store 搜 Shadowrocket 时出现大量免费中文高仿应用怎么分辨？

正版 Shadowrocket 蓝底白色小火箭图标且为付费买断制，应用开发商在商店页面清晰可核（绝非名称写着“极速小火箭VPN免费版”或内含包月百元内购的李鬼软件）。任何国区商店搜索排名前几的免费“火箭加速器”均为冒牌广告软件，切勿误充误购。

### Shadowrocket、Stash、Quantumult X 和免费的 Streisand / Potatso 在 iOS 上怎么挑？

新手求全能省心、不想折腾规则，选 Shadowrocket（小火箭）覆盖通用订阅与单节点几乎无盲区；桌面已经深度写好 Clash YAML 与 JS 覆写脚本想直接复用到手机，选 Stash；热爱写请求重写和去广告脚本的折腾党用 Quantumult X；实在暂时不想花钱买断只想跑通现代 VLESS/Hysteria 协议可看免费选项 Streisand（注：老牌 Potatso 明确不支持 VLESS 等现代协议，不建议新手用）。

### iPhone 已经安装好小火箭，怎么把机场订阅链接导进去？

最常见两种方法：1) 打开机场官网用户中心（如光速云、星岛梦、唯兔云等兼容第三方品牌），点击面板里的「一键导入 Shadowrocket」自动唤起授权加入；2) 复制面板里的通用订阅链接，打开小火箭右上角 `+` 号，类型选择 `Subscribe`，将地址粘贴进 URL 栏点击完成即可自动同步全部节点。

### 为什么小火箭的「全局路由（Global Routing）」建议选“配置（Config）”而不是“代理（Proxy）”？

小火箭里的 `配置（Config）` 相当于桌面 Clash 的 `Rule（规则模式）`：默认或载入分流配置文件后可以让国内微信、支付宝、B站直接走国内手机卡流量，只将海外目标送入节点；如果选成 `代理（Proxy）` 就变成了纯全局模式，既严重拖慢微信刷图又浪费大量购买流量。

### 小火箭使用中常见“连通性测试”为什么有时和网页实际打开速度对不上？

默认设置下若测试方法走 TCP 握手或 ICMP Ping，有时仅代表入口机器端口可通（而后端落地已经异常）。建议在小火箭设置中将「延迟测试方法」改为 **`CONNECT` 或 URL/HTTP 测试**，测出的是接近真网页首包可达性的真实延迟。

### 哪些机场不支持 Shadowrocket（小火箭）？买前必须排查哪几家？

根据本库最新 33 家档案核实，目前明确的纯专属客户端品牌——包括飞猫云、二猫云、SOGO云、隐形人、灵猫网络、闪跃、全球云，以及 2026-10 起变更规则的无忧链接与 Firefly——均不再向用户开放通用订阅，无法在小火箭中使用。买前务必优先挑明确开放第三方订阅的品牌（如光速云、星岛梦、唯兔云、一翻云、极连云等）。
