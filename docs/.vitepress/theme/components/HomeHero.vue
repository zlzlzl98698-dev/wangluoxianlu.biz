<script setup lang="ts">
import SearchPanel from './SearchPanel.vue';
</script>

<template>
  <section class="xl-hero">
    <div class="xl-hero-inner">
      <div class="xl-hero-copy" data-pagefind-body data-pagefind-filter="栏目:首页">
        <div class="xl-hero-eyebrow">
          <span class="xl-badge xl-badge--observed">Network Route Atlas · wangluoxianlu.biz</span>
        </div>
        <h1 class="xl-hero-h1">网络线路百科与全球节点选择指南</h1>
        <p class="xl-hero-tagline">看懂网络线路，选对网络服务。</p>
        <p class="xl-hero-sub">
          从网络架构、节点地区到实际性能，建立有依据的线路选择指南。严格区分传输电路（IEPL/IPLC）、路由协议（BGP）、运营商骨干（CN2 GIA/9929/CMIN2）、代理协议与商业服务声明。
        </p>

        <div class="xl-hero-search">
          <SearchPanel :inline="true" />
        </div>

        <div class="xl-hero-actions">
          <a href="/routes/" class="xl-btn xl-btn--primary">浏览线路百科</a>
          <a href="/route-reports/" class="xl-btn xl-btn--outline">查阅线路证据档案</a>
          <a href="/brands/guangsu/" class="xl-btn xl-btn--accent">光速云专项档案</a>
        </div>
      </div>

      <!-- Abstract conceptual Global Network Region Knowledge Graph (NOT live paths) -->
      <div class="xl-hero-graph" aria-label="全球网络地区知识结构示意图">
        <div class="xl-graph-card">
          <div class="xl-graph-head">
            <span class="mono">CONCEPTUAL REGION KNOWLEDGE GRAPH</span>
            <span class="xl-badge xl-badge--vendor">知识结构示意</span>
          </div>
          <svg viewBox="0 0 460 300" class="xl-graph-svg" role="img" aria-label="网络线路与全球节点知识关系抽象图">
            <!-- Conceptual Knowledge Links -->
            <g stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4">
              <line x1="90" y1="150" x2="225" y2="70" />
              <line x1="90" y1="150" x2="225" y2="150" />
              <line x1="90" y1="150" x2="225" y2="230" />
              <line x1="225" y1="70" x2="380" y2="60" />
              <line x1="225" y1="70" x2="380" y2="120" />
              <line x1="225" y1="150" x2="380" y2="180" />
              <line x1="225" y1="230" x2="380" y2="240" />
            </g>
            <!-- Left: Access / Carrier Knowledge -->
            <g>
              <rect x="8" y="122" width="144" height="56" rx="10" fill="#F5F7FA" stroke="#3346A8" stroke-width="1.8" />
              <text x="80" y="146" text-anchor="middle" fill="#182638" font-size="12" font-weight="700">运营商与接入层</text>
              <text x="80" y="165" text-anchor="middle" fill="#64748B" font-size="9.5">163 / CN2 / 9929 / CMIN2</text>
            </g>
            <!-- Middle: Route Architecture Layer -->
            <g>
              <rect x="165" y="42" width="120" height="52" rx="8" fill="#FFFFFF" stroke="#087F8C" stroke-width="1.6" />
              <text x="225" y="65" text-anchor="middle" fill="#182638" font-size="12" font-weight="700">IEPL / IPLC 专线</text>
              <text x="225" y="82" text-anchor="middle" fill="#64748B" font-size="10">二层/物理电路声明</text>

              <rect x="165" y="124" width="120" height="52" rx="8" fill="#FFFFFF" stroke="#3346A8" stroke-width="1.6" />
              <text x="225" y="147" text-anchor="middle" fill="#182638" font-size="12" font-weight="700">BGP 多线与中转</text>
              <text x="225" y="164" text-anchor="middle" fill="#64748B" font-size="10">AS 路由与中继架构</text>

              <rect x="165" y="204" width="120" height="52" rx="8" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5" />
              <text x="225" y="227" text-anchor="middle" fill="#182638" font-size="12" font-weight="700">直连与协议封装</text>
              <text x="225" y="244" text-anchor="middle" fill="#64748B" font-size="10">VLESS / Trojan / SS</text>
            </g>
            <!-- Right: Global Region Nodes -->
            <g>
              <rect x="322" y="34" width="122" height="44" rx="8" fill="#0B1324" stroke="#1E293B" />
              <text x="383" y="53" text-anchor="middle" fill="#F8FAFC" font-size="11.5" font-weight="700">东亚枢纽 (HK/JP/TW)</text>
              <text x="383" y="69" text-anchor="middle" fill="#38BDF8" font-size="9.5">低物理RTT · AI规则分化</text>

              <rect x="322" y="96" width="122" height="44" rx="8" fill="#0B1324" stroke="#1E293B" />
              <text x="383" y="115" text-anchor="middle" fill="#F8FAFC" font-size="11.5" font-weight="700">新加坡与东南亚</text>
              <text x="383" y="131" text-anchor="middle" fill="#10B981" font-size="9.5">亚太海缆交汇中心</text>

              <rect x="322" y="158" width="122" height="44" rx="8" fill="#0B1324" stroke="#1E293B" />
              <text x="383" y="177" text-anchor="middle" fill="#F8FAFC" font-size="11.5" font-weight="700">北美地区 (US/CA)</text>
              <text x="383" y="193" text-anchor="middle" fill="#F59E0B" font-size="9.5">AI 原生与跨洋BDP</text>

              <rect x="322" y="220" width="122" height="44" rx="8" fill="#0B1324" stroke="#1E293B" />
              <text x="383" y="239" text-anchor="middle" fill="#F8FAFC" font-size="11.5" font-weight="700">欧洲与其他节点</text>
              <text x="383" y="255" text-anchor="middle" fill="#94A3B8" font-size="9.5">GB / DE / FR / TR / KR</text>
            </g>
          </svg>
          <p class="xl-graph-foot">
            * 本图仅展示知识体系结构关系，不代表未经验证的实时路由状态或端到端物理专线监控。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.xl-hero {
  background: linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%);
  border-bottom: 1px solid var(--xl-border);
  padding: 40px 24px 36px;
}
.xl-hero-inner {
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 32px;
  align-items: center;
}
@media (max-width: 960px) {
  .xl-hero-inner { grid-template-columns: 1fr; }
}
.xl-hero-h1 {
  font-size: 2.25rem;
  line-height: 1.24;
  font-weight: 800;
  margin: 12px 0 10px;
  color: var(--xl-text);
  letter-spacing: -0.02em;
}
.xl-hero-tagline {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--xl-primary);
  margin: 0 0 8px;
}
.xl-hero-sub {
  font-size: 15px;
  line-height: 1.7;
  color: #475569;
  margin: 0 0 18px;
}
.xl-hero-search {
  margin-bottom: 16px;
}
.xl-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.xl-graph-card {
  background: #FFFFFF;
  border: 1px solid var(--xl-border);
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 8px 24px rgba(24, 38, 56, 0.05);
}
.xl-graph-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: var(--xl-secondary);
  margin-bottom: 10px;
}
.xl-graph-svg {
  width: 100%;
  height: auto;
  display: block;
}
.xl-graph-foot {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--xl-secondary);
}
</style>
