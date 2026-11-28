<div align="center">

<img src="./docs/public/images/site-avatar.webp" alt="网络线路 Avatar" width="84" height="84" style="border-radius: 50%;" />

# 网络线路 · Network Route Atlas (`wangluoxianlu.biz`)

**中文国际网络互联技术百科、三大运营商骨干网与 ASN 数据库、全球节点档案、12 款交互测算工具与机场品牌独立深度评测平台**

[![VitePress](https://img.shields.io/badge/VitePress-1.6.4-646CFF?style=flat-square&logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind%201.3-087F8C?style=flat-square)](https://pagefind.app/)
[![Pages](https://img.shields.io/badge/Static%20Pages-226%20HTML-3346A8?style=flat-square)](#项目规模与结构)

[在线主域](https://wangluoxianlu.biz/) · [独立评测中心](./docs/reviews/index.md) · [33 家品牌数据库](./docs/brands/index.md) · [交互工具箱](./docs/tools/index.md) · [线路核实方法](./docs/verification-methodology/index.md)

</div>

---

## 项目简介

**网络线路（`wangluoxianlu.biz`）** 致力于剥离跨境代理与国际网络服务宣传中的概念混淆与黑箱话术，通过**三层主题知识架构 + 原始实测证据数据库 + 评测与商业双轨分离体系**，帮助开发者、科研及跨区用户看懂底层路由原理与真实可用边界，再理性对比选型。

### 核心设计原则

1. **严格反虚构与同口径隔离**：全库 `23` 批性能测试跨越 `6` 种采集工具与 `3` 类机房出口带宽（`2Gbps 6线程` vs `5Gbps/9Gbps 32线程`），禁止不同口宽直接排序；无标准化原始 PNG 截图的品牌显式标注 `Not Tested / 缺失原图`。
2. **评测决策与商业购买双轨分离**：
   - **`/reviews/<slug>/`（独立深度评测）**：已上线第一梯队 **11 家**品牌差异化骨架深评（含旗舰 **[光速云万字长评](./docs/reviews/guangsu/index.md)**），专注原始截图、异常节点（如 `0B` 断开、AI 地区风控、流媒体漂移）与数据冲突拆解。
   - **`/brands/<slug>/`（品牌商业档案）**：完整收录 **33 家**品牌、**231 条**计费周期价目与优惠码限制；全部推广链接集中托管于 `data/affiliate-links.json`，渲染输出统一携带 `rel="nofollow sponsored noopener"`。
3. **冲突台账透明留存**：对在原始文档中存在流量冲突、价格冲突或跨品牌重合的数据（共公开记录 `12` 家品牌冲突明细与 `1` 家人工复核项），原文并列呈现差异而不人为抹平。

---

## 项目规模与结构

> 构建产物包含 **226** 个静态 HTML 页面（`225` 个可索引页面 + `1` 个 `404` 页），Pagefind 全文搜索索引 **225** 页 / **78,704** 词。

```text
wangluoxianlu.biz/
├── data/                         # 结构化事实库与关键词系统（JSON / CSV）
│   ├── brands.json               # 33 家品牌基础档案与数据冲突台账
│   ├── pricing.json              # 231 条计费周期套餐记录
│   ├── test-records.json         # 23 批历史性能实测记录
│   ├── availability-records.json # AI / 流媒体解锁实录矩阵
│   ├── affiliate-links.json      # 受控推广入口（统一 nofollow/sponsored）
│   ├── keyword-database.json     # 125 条去重主关键词库
│   └── keywords/                 # 长尾映射、优先级与主题集群规划表（317 行）
├── docs/                         # VitePress 站点源码
│   ├── .vitepress/
│   │   ├── config.mts            # 站点导航、侧边栏、SEO Meta 与 JSON-LD 注入
│   │   └── theme/                # Vue 3 自定义观测站 UI 组件与响应式样式
│   ├── reviews/                  # 独立品牌评测中心（11 家第一梯队 + 22 家 Backlog）
│   ├── brands/                   # 33 家品牌商业档案与详情页
│   ├── compare/                  # 12 篇品牌双边横比 + 9 篇技术/骨干/地区对比
│   ├── recommend/ · pricing/ · vpn/ · clients/ · services/
│   ├── network/ · routes/ · regions/ · lab/ · guides/ · troubleshooting/ · risk/
│   ├── tools/                    # 12 个纯前端交互网络测算与筛选工具
│   └── public/                   # robots.txt, .htaccess, llms.txt, rss.xml, 实测原图
├── scripts/                      # 自动化数据导入、13 项质量审计与报告生成器
└── reports/                      # 自动化验收与预防性 SEO/GEO 诊断报告
```

---

## 技术栈与内建能力

| 维度 | 实现方案 |
|---|---|
| **静态引擎与交互** | **VitePress 1.6.4 + Vue 3.5 + TypeScript 5.7**，核心内容全量 SSR 静态预渲染 |
| **全站中文搜索** | **Pagefind 1.3** 离线分片静态检索（`Ctrl+K` / 点击顶部检索入口直达） |
| **SEO / Schema / GEO** | `titleTemplate` 规范长度控制、HTTPS 自指 `canonical`、`sitemap.xml`（225 条）、`rss.xml`（120 条）、`robots.txt`（允许 Googlebot / bingbot / Baiduspider / yisouspider）、`llms.txt`、JSON-LD（`Organization`、`WebSite`、`CollectionPage`、`Article`+`image`、`BreadcrumbList`、`FAQPage` 前后端 1:1 校验） |
| **站长验证预留** | `config.mts` 内置零客户端 JS 直出的 SSR `<meta>` 验证位（支持 Google / Bing / 神马 / 百度） |
| **自动化质量护栏** | 13 项连环审计脚本覆盖线路声明边界、冲突台账、口宽不可比拦截、SEO/Schema 一致性、死链、图片完整性及推广外链合规 |

---

## 本地开发与常用命令

### 1. 环境准备

- **Node.js**：建议 `>= 20.x`
- **包管理器**：`npm`

```bash
npm install
```

### 2. 日常研发与构建脚本

```bash
npm run dev              # 启动 VitePress 本地开发服务器
npm run typecheck        # TypeScript 类型校验（tsc --noEmit）
npm run audit            # 执行全站 13 项自动化合规/SEO/Schema/内链/Stage-3 审计
npm run build            # 生成 rss.xml + VitePress 静态构建 + Pagefind 全文索引
npm run preview          # 本地预览 docs/.vitepress/dist 构建产物
```

### 3. 数据导入与报告生成脚本

```bash
npm run stage3:audit     # 运行第三阶段独立评测/双链/商业意图分离专项审计
npm run stage3:reports   # 重新盘点并输出 reports/ 下 10 份阶段交付报告
npm run report           # 生成综合质检摘要 reports/QA-REPORT.md
npm run keywords:conflicts # 检测关键词库是否存在同类蚕食冲突
```

---

## 部署与搜索引擎上线说明

运行 `npm run build` 后，全部静态产物输出至 `docs/.vitepress/dist/`。

- **Apache 主机**：内置 [`.htaccess`](./docs/public/.htaccess) 已配置 HTTPS 与裸域 `wangluoxianlu.biz` 301 重定向、无尾斜杠 `301` 收口、`cleanUrls`、独立 `404.html`、静态资源长期缓存与安全响应头。
- **Cloudflare Pages / Nginx**：请在边缘规则补充 `www.wangluoxianlu.biz/* -> https://wangluoxianlu.biz/$1 (301)`，并确认 WAF 放行 `yisouspider`、`Baiduspider`、`Googlebot` 与 `bingbot`。
- **站长平台验证（构建时注入 SSR `<head>`）**：参考 [`.env.example`](./.env.example)，在构建环境中传入以下任意环境变量即可将对应 `<meta>` 直出写入 HTML，无需修改组件逻辑：
  - `GOOGLE_SITE_VERIFICATION`（`google-site-verification`）
  - `BING_SITE_VERIFICATION`（`msvalidate.01`）
  - `SHENMA_SITE_VERIFICATION`（`shenma-site-verification`）
  - `BAIDU_SITE_VERIFICATION`（`baidu-site-verification`）

---

## 声明与规范

本项目中的所有网络线路分类、测试快照与价格记录均严格保留原始采样时间与硬件环境限制。有关内容勘误、证据标准与推广合规原则，请参阅站点内公开规范文档：

- [编辑标准](./docs/editorial-standards/index.md) · [线路核实方法](./docs/verification-methodology/index.md) · [数据来源说明](./docs/data-sources/index.md) · [推广披露原则](./docs/affiliate-disclosure/index.md)
