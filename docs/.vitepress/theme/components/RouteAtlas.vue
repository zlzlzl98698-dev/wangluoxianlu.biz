<script setup lang="ts">
import { ref, computed } from 'vue';
import { routeTypes } from '../utils/data';
import RouteTypeCard from './RouteTypeCard.vue';

const layerFilter = ref<string>('all');

const filtered = computed(() => {
  if (layerFilter.value === 'all') return routeTypes;
  return routeTypes.filter((r) => r.layer === layerFilter.value);
});
</script>

<template>
  <div>
    <div class="xl-atlas-filters">
      <button
        v-for="tab in [
          { id: 'all', label: '全部层级 (' + routeTypes.length + ')' },
          { id: 'transport-circuit', label: '跨境物理/二层电路 (IEPL/IPLC)' },
          { id: 'routing-protocol', label: '路由协议 (BGP)' },
          { id: 'carrier-backbone', label: '运营商骨干网 (CN2/9929/CMI)' },
          { id: 'transmission-architecture', label: '直连与中转架构' }
        ]"
        :key="tab.id"
        type="button"
        class="xl-atlas-pill"
        :class="{ active: layerFilter === tab.id }"
        @click="layerFilter = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="xl-grid-3">
      <RouteTypeCard v-for="rt in filtered" :key="rt.routeTypeId" :route="rt" />
    </div>
  </div>
</template>

<style scoped>
.xl-atlas-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.xl-atlas-pill {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 13px;
  cursor: pointer;
  color: var(--xl-text);
}
.xl-atlas-pill.active {
  background: var(--xl-primary);
  border-color: var(--xl-primary);
  color: #FFFFFF;
}
</style>
