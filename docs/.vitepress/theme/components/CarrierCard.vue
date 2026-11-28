<script setup lang="ts">
import type { CarrierRecord } from '../utils/data';
import { statusLabel } from '../utils/data';

defineProps<{
  carrier: CarrierRecord;
}>();
</script>

<template>
  <article class="xl-card xl-carrier-card">
    <div class="xl-cc-head">
      <div>
        <h3>{{ carrier.name }}</h3>
        <div class="mono xl-cc-asn">{{ carrier.asn.join(' · ') }}</div>
      </div>
      <span class="xl-badge" :class="statusLabel(carrier.dataStatus).cls">
        {{ statusLabel(carrier.dataStatus).text.split('·')[0] }}
      </span>
    </div>
    <p class="xl-cc-net"><strong>网络实体：</strong>{{ carrier.networkName }}</p>
    <p class="xl-cc-desc">{{ carrier.networkDescription }}</p>
    <p class="xl-cc-route"><strong>路由特征：</strong>{{ carrier.routingCharacteristics }}</p>
  </article>
</template>

<style scoped>
.xl-carrier-card h3 { margin: 0; font-size: 16.5px; }
.xl-cc-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
.xl-cc-asn { font-size: 12.5px; color: var(--xl-primary); font-weight: 600; margin-top: 2px; }
.xl-cc-net, .xl-cc-desc, .xl-cc-route { font-size: 13.5px; line-height: 1.55; margin: 8px 0 0; color: #334155; }
</style>
