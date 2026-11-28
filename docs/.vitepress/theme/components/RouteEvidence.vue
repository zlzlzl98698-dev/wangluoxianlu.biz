<script setup lang="ts">
import { computed } from 'vue';
import { getBrandById, getBrandEvidence, routeClaims, routeObservations, statusLabel } from '../utils/data';

const props = defineProps<{
  brandId: string;
}>();

const brand = computed(() => getBrandById(props.brandId));
const ev = computed(() => getBrandEvidence(props.brandId));
const claim = computed(() => routeClaims.find((c) => c.brandId === props.brandId));
const obs = computed(() => routeObservations.filter((o) => o.brandId === props.brandId));
const badge = computed(() => statusLabel(ev.value?.verificationStatus || 'claimed-only'));
</script>

<template>
  <section v-if="brand" class="xl-observatory">
    <div class="xl-ev-head">
      <div>
        <span class="xl-badge" :class="badge.cls">{{ badge.text }}</span>
        <h3>{{ brand.brandName }} · Route Evidence Report（线路证据档案）</h3>
      </div>
      <span class="mono xl-ev-date">更新：{{ ev?.updatedAt || brand.updatedAt }}</span>
    </div>

    <div class="xl-grid-2">
      <div class="xl-obs-card">
        <h4>1. 品牌方声明（Vendor Claims）</h4>
        <p class="xl-ev-p">{{ ev?.vendorClaim || claim?.routeDescription }}</p>
        <ul class="xl-ev-list">
          <li><strong>声称线路类型：</strong>{{ (brand.claimedNetworkTypes || []).join(' / ').toUpperCase() || '未明确标注' }}</li>
          <li><strong>声称协议：</strong>{{ brand.protocols.join('、') }}</li>
          <li><strong>带宽声明：</strong>{{ brand.bandwidthClaim }}</li>
          <li><strong>IP 声明：</strong>{{ brand.ipTypeClaims }}</li>
        </ul>
      </div>

      <div class="xl-obs-card">
        <h4>2. 已核实与未核实边界（Evidence Coverage）</h4>
        <p class="xl-ev-p"><strong>已有证据：</strong>{{ ev?.whatIsVerified }}</p>
        <p class="xl-ev-p xl-ev-warn"><strong>未知/不可见路径：</strong>{{ ev?.whatIsUnknown }}</p>
      </div>
    </div>

    <div v-if="obs.length" class="xl-obs-card" style="margin-top: 14px;">
      <h4>3. 截图与 ASN 观测记录（Observed Records）</h4>
      <div v-for="o in obs" :key="o.obsId" class="xl-obs-item">
        <div class="mono xl-obs-meta">{{ o.observedAt }} · {{ o.tool }} · 观测协议：{{ o.protocolObserved }} · 节点数：{{ o.nodeCountObserved }}</div>
        <p v-if="o.observedASNs.length" class="xl-ev-p"><strong>观测落地 ASN：</strong>{{ o.observedASNs.join('；') }}</p>
        <p class="xl-ev-p"><strong>局限说明：</strong>{{ o.unknownSegments }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.xl-ev-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 14px;
}
.xl-ev-head h3 {
  margin: 8px 0 0;
  font-size: 16.5px;
}
.xl-ev-date {
  font-size: 12.5px;
  color: var(--xl-obs-muted);
}
.xl-ev-p {
  margin: 6px 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--xl-obs-text);
}
.xl-ev-warn {
  color: #FCD34D;
}
.xl-ev-list {
  margin: 8px 0 0;
  padding-left: 18px;
  font-size: 13px;
  color: var(--xl-obs-muted);
}
.xl-obs-item {
  border-top: 1px solid var(--xl-obs-border);
  padding-top: 10px;
  margin-top: 10px;
}
.xl-obs-meta {
  font-size: 12.5px;
  color: #38BDF8;
}
</style>
