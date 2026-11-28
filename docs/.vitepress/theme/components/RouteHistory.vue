<script setup lang="ts">
import { computed } from 'vue';
import { routeHistory, getBrandById } from '../utils/data';

const props = defineProps<{
  brandId?: string;
}>();

const records = computed(() =>
  props.brandId ? routeHistory.filter((h) => h.brandId === props.brandId) : routeHistory
);
</script>

<template>
  <div v-if="records.length" class="xl-surface xl-history-box">
    <h4 class="xl-history-title">线路与客户端变更历史档案（Route History）</h4>
    <ul class="xl-history-list">
      <li v-for="(item, idx) in records" :key="idx">
        <span class="mono xl-hist-date">{{ item.date }}</span>
        <strong>{{ getBrandById(item.brandId)?.brandName || item.brandId }}：</strong>
        <span>{{ item.event }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.xl-history-box {
  margin: 1rem 0;
}
.xl-history-title {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 700;
}
.xl-history-list {
  margin: 0;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.65;
}
.xl-hist-date {
  color: var(--xl-primary);
  font-weight: 600;
  margin-right: 8px;
}
</style>
