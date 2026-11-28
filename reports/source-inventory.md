# 资料来源清单（Source Inventory）

> 审计生成日期：2026-11-28。本报告对项目可用原始文本、品牌清单、客户端清单、设计规范及实测图片压缩包建立统一可追溯索引。

| Source ID | 文件 / 来源 | 性质分类 | 核心覆盖范围 | 限制说明 |
|---|---|---|---|---|
| src-guangsu-info | `机场品牌信息/主推光速云品牌信息.txt` | 品牌方资料（vendor） | 光速云开业年份、优惠码 `AMM`、4—7档套餐描述、节点覆盖、IEPL/IPLC声明 | 轻量版月流量 59GB 与 69GB 并存冲突 |
| src-brand-list | `机场品牌信息/推广机场品牌清单.txt` | 混合资料（vendor + historical） | 32家品牌（含补充品牌灵动云、浪网、边缘节点及Firefly双版本）、优惠码、推广链接及2026-10-19文字测速 | 2026-10-19 文字测速存在光速云与小明Cloud完全雷同项 |
| src-clients-doc | `机场品牌信息/第三方代理客户端.txt` | 公开项目参考（documented） | Windows/Android/iOS/macOS/Linux/OpenWrt 六大平台客户端及安全警告 | App Store价格与开源维护状态随上游变化 |
| src-chart-style | `机场品牌信息/机场品牌图表样式.txt` | 设计规范与示例（mock） | Dark Network Observatory 图表规范 | 文中飞猫云示例测速/解锁/拓扑严禁当作真实数据发布 |
| src-content-matrix | `机场品牌信息/内容矩阵.txt` | 架构规范（documented） | 品牌数据库字段、SEO/GEO规范与内链矩阵 | 原文基于Astro，按主指令统一迁移至 VitePress |
| src-speedtest-2026-08-11 | `机场测速实测资料包_2026-08-11_发布整理版_V2.zip` | 原始实测截图（measured） | 16张 2026-08-11 原始PNG截图（含快狸）+ 无忧链接2张JPG | 单日不同时刻快照，不可作跨品牌绝对排行 |
| src-guangsu-2026-08-19 | `光速云测试图解锁图/` | 原始实测截图（measured） | 光速云长电信/桂移动/冀联通62节点测速解锁 + 珠联通9Gbps 70节点测速解锁 | 保留了失败与极低速节点，含真实落地 ASN |
