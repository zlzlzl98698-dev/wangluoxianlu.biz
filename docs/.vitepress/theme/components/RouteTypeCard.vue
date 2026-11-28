<script setup lang="ts">
import type { RouteTypeRecord } from '../utils/data';

defineProps<{
  route: RouteTypeRecord;
}>();
</script>

<template>
  <a :href="route.url" class="xl-card xl-rt-card">
    <div class="xl-rt-head">
      <span class="xl-rt-layer">{{ route.category }}</span>
      <span class="xl-badge xl-badge--observed">Documented</span>
    </div>
    <h3 class="xl-rt-name">{{ route.name }}</h3>
    <p class="xl-rt-full mono">{{ route.fullName }}</p>
    <p class="xl-rt-sum">{{ route.summary }}</p>
    <span class="xl-rt-more">查看技术定义与核实边界 →</span>
  </a>
</template>

<style scoped>
.xl-rt-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-decoration: none !important;
}
.xl-rt-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.xl-rt-layer {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--xl-accent);
}
.xl-rt-name {
  margin: 2px 0 0;
  font-size: 17px;
  color: var(--xl-text);
}
.xl-rt-card:hover .xl-rt-name { color: var(--xl-primary); }
.xl-rt-full {
  margin: 0;
  font-size: 11.5px;
  color: var(--xl-secondary);
}
.xl-rt-sum {
  margin: 4px 0 0;
  font-size: 13.5px;
  color: #475569;
  line-height: 1.55;
  flex: 1;
}
.xl-rt-more {
  font-size: 13px;
  font-weight: 600;
  color: var(--xl-primary);
  margin-top: 4px;
}
</style>
