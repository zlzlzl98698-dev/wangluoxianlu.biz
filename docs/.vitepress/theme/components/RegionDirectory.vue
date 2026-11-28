<script setup lang="ts">
import { ref, computed } from 'vue';
import { regions, brands } from '../utils/data';

const macro = ref<string>('all');

const filteredRegions = computed(() => {
  if (macro.value === 'all') return regions;
  return regions.filter((r) => r.macroRegion === macro.value);
});

function brandCountForRegion(regionId: string): number {
  return brands.filter((b) => b.regions.includes(regionId)).length;
}
</script>

<template>
  <div>
    <div class="xl-reg-filters">
      <button
        v-for="m in ['all', '东亚', '东南亚', '北美', '欧洲']"
        :key="m"
        type="button"
        class="xl-reg-pill"
        :class="{ active: macro === m }"
        @click="macro = m"
      >
        {{ m === 'all' ? '全部大区' : m }}
      </button>
    </div>

    <div class="xl-grid-4">
      <a v-for="reg in filteredRegions" :key="reg.regionId" :href="reg.url" class="xl-card xl-reg-card">
        <div class="xl-reg-top">
          <span class="xl-reg-macro">{{ reg.macroRegion }}</span>
          <span class="mono xl-reg-count">{{ brandCountForRegion(reg.regionId) }} 品牌提及</span>
        </div>
        <h3>{{ reg.name }}</h3>
        <div class="mono xl-reg-en">{{ reg.englishName }}</div>
        <p class="xl-reg-lat">{{ reg.latencyContext }}</p>
        <span class="xl-reg-go">地区节点与历史测试 →</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.xl-reg-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.xl-reg-pill {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  border-radius: 999px;
  padding: 5px 13px;
  font-size: 13px;
  cursor: pointer;
}
.xl-reg-pill.active {
  background: var(--xl-primary);
  color: #FFFFFF;
  border-color: var(--xl-primary);
}
.xl-reg-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  text-decoration: none !important;
}
.xl-reg-top {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
}
.xl-reg-macro { color: var(--xl-accent); font-weight: 600; }
.xl-reg-count { color: var(--xl-secondary); }
.xl-reg-card h3 { margin: 2px 0 0; font-size: 16.5px; color: var(--xl-text); }
.xl-reg-card:hover h3 { color: var(--xl-primary); }
.xl-reg-en { font-size: 11.5px; color: var(--xl-secondary); }
.xl-reg-lat { font-size: 12.5px; color: #475569; line-height: 1.5; margin: 4px 0 0; flex: 1; }
.xl-reg-go { font-size: 12.5px; font-weight: 600; color: var(--xl-primary); margin-top: 4px; }
</style>
