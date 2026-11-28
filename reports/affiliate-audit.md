# 推广链接与优惠码合规审计（Affiliate Audit）

- 所有外部推广入口统一存储于 `data/affiliate-links.json` 并通过 `AffiliateCTA.vue` 渲染，强制注入 `target="_blank" rel="nofollow sponsored noopener"` 及透明披露文案。
- **纯资料品牌**：快狸（`kuaili`）无推广链接，页面不渲染虚假推广或占位按钮。
- **格式异常原样保留**：云界线（缺 `#` 且有双 code）、环球梯（缺 `#`）、榴莲云（域名后直接接 `#`）、小明Cloud（无参数直链）。
