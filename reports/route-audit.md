# 网络线路证据审计报告（Route Audit）

## 核心原则
1. 严格区分**传输电路层**（IEPL/IPLC）、**路由协议层**（BGP/ASN）、**运营商骨干网**（163/CN2/9929/4837/CMI/CMIN2）、**代理应用协议**（VLESS/Trojan/SS/Hysteria2）与**IP资源属性**（原生IP/商宽机房IP/住宅IP）。
2. 本站收录的 32 家商业品牌中，**尚无任何一家提供端到端物理电路合同或完整双向 Traceroute 验证**，因此其 IEPL/IPLC/专线声明统一标记为 `claimed` 或 `observed`（仅代表观察到协议、ASN 或测速截图），不得写为 `verified` 端到端专线。
3. **协议与线路混杂冲突**：光速云、微风网络、星岛梦、唯兔云、二猫云、光年梯、SOGO云、可信云、速界在品牌资料中宣称 VLESS 或 Trojan，但在 2026-08-11 MAI-TEST-BOT 测速截图中均显示为 **Shadowsocks**。
