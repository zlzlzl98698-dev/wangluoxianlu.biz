# 商业转化链路与合规边界审计报告（Conversion Audit）

## 一、转化架构核心护栏

- **商业链接集中受控**：`data/affiliate-links.json` 共管理 **33** 家品牌出口；全站 Markdown 正文 **0 条硬编码原始推广 URL**。
- **评测与购买双轨职责**：
  - **独立评测页（`/reviews/<slug>/`）**：全部 **11/11** 家第一梯队已完成 `<BrandDetailShell brand-id="<slug>" mode="review" />` 挂载，记录 `review_view` 事件，主打实测证据、优缺点对比与是否适合购买判断，引导至商业详情或安全试用。
  - **商业详情页（`/brands/<slug>/`）**：全库 **33/33** 家全部保留完整套餐、优惠码规则与 `<AffiliateCTA />` 转化出口；第一梯队 11 家首页标题与主词已统一切换为“套餐价格、优惠码与官方注册入口”。
  - **列表/卡片双入口**：`BrandCard.vue` 与 `RankingTable.vue` 已为 11 家已完成深度评测品牌同时提供 **“查看套餐详情”** 与 **“独立评测”** 入口。
