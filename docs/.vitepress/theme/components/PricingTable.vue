<script setup lang="ts">
import { ref, computed } from 'vue';
import { getBrandPricing, billingLabel, statusLabel } from '../utils/data';

const props = defineProps<{
  brandId: string;
  defaultLimit?: number;
}>();

const plans = computed(() => getBrandPricing(props.brandId));
const showAll = ref(false);
const cycleFilter = ref<string>('all');

const filteredPlans = computed(() => {
  const list = cycleFilter.value === 'all'
    ? plans.value
    : plans.value.filter((p) => p.billingCycle === cycleFilter.value);
  if (!showAll.value && props.defaultLimit && list.length > props.defaultLimit) {
    return list.slice(0, props.defaultLimit);
  }
  return list;
});

const cycles = computed(() => Array.from(new Set(plans.value.map((p) => p.billingCycle))));
</script>

<template>
  <div v-if="plans.length" class="xl-pricing-wrap">
    <div class="xl-pricing-controls" v-if="cycles.length > 1">
      <button
        type="button"
        class="xl-tab-btn"
        :class="{ active: cycleFilter === 'all' }"
        @click="cycleFilter = 'all'"
      >
        全部周期 ({{ plans.length }})
      </button>
      <button
        v-for="c in cycles"
        :key="c"
        type="button"
        class="xl-tab-btn"
        :class="{ active: cycleFilter === c }"
        @click="cycleFilter = c"
      >
        {{ billingLabel(c) }}
      </button>
    </div>

    <div class="xl-table-scroll">
      <table class="xl-pricing-table">
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>计费周期</th>
            <th>价格</th>
            <th>折合月均</th>
            <th>流量与重置规则</th>
            <th>每GB参考</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in filteredPlans" :key="p.planId">
            <td>
              <strong>{{ p.planName }}</strong>
              <div v-if="p.lineDesc" class="xl-subtext">{{ p.lineDesc }}</div>
              <div v-if="p.discountNote" class="xl-subtext">折扣：{{ p.discountNote }}</div>
            </td>
            <td>{{ billingLabel(p.billingCycle) }}</td>
            <td class="mono">¥{{ p.priceCny }}</td>
            <td class="mono">{{ p.monthlyEquivalentCny != null ? `¥${p.monthlyEquivalentCny}/月` : '一次性' }}</td>
            <td>
              <span class="mono">{{ p.trafficGb != null ? `${p.trafficGb} GB` : (p.trafficClaimRaw || '待核实') }}</span>
              <div class="xl-subtext">{{ p.trafficResetRule }}</div>
              <div v-if="p.conflictNote" class="xl-conflict-text">⚠ {{ p.conflictNote }}</div>
            </td>
            <td class="mono">{{ p.costPerGbCny != null ? `¥${p.costPerGbCny}` : '未知' }}</td>
            <td>
              <span class="xl-badge" :class="statusLabel(p.dataStatus).cls">{{ statusLabel(p.dataStatus).text.split('·')[0] }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="defaultLimit && plans.length > defaultLimit && !showAll" class="xl-show-all">
      <button type="button" class="xl-btn xl-btn--outline" @click="showAll = true">
        展开全部 {{ plans.length }} 个套餐周期记录
      </button>
    </div>
  </div>
  <div v-else class="xl-surface">
    该品牌当前缺少可核实的完整套餐明细，本站不自行补写虚构价位。
  </div>
</template>

<style scoped>
.xl-pricing-wrap { margin: 1rem 0; }
.xl-pricing-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.xl-tab-btn {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  color: var(--xl-text);
  border-radius: 6px;
  padding: 5px 11px;
  font-size: 13px;
  cursor: pointer;
}
.xl-tab-btn.active {
  background: var(--xl-primary);
  border-color: var(--xl-primary);
  color: #FFFFFF;
}
.xl-table-scroll {
  overflow-x: auto;
}
.xl-subtext {
  font-size: 12px;
  color: var(--xl-secondary);
  margin-top: 2px;
}
.xl-conflict-text {
  font-size: 12px;
  color: #B45309;
  font-weight: 600;
  margin-top: 2px;
}
.xl-show-all {
  margin-top: 10px;
  text-align: center;
}
</style>
