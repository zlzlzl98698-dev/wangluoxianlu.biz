<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, getBrandPricing, getBrandImages, statusLabel } from '../utils/data';
import { trackEvent } from '../utils/analytics';

const props = defineProps<{
  defaultSelected?: string[];
}>();

const selectedIds = ref<string[]>(props.defaultSelected?.length ? props.defaultSelected : ['guangsu', 'feimao', 'muguang']);

const compared = computed(() =>
  selectedIds.value.map((id) => brands.find((b) => b.brandId === id)).filter((b): b is NonNullable<typeof b> => Boolean(b))
);

function toggleBrand(id: string) {
  trackEvent('route_comparison_start', { brandId: id });
  if (selectedIds.value.includes(id)) {
    if (selectedIds.value.length > 2) {
      selectedIds.value = selectedIds.value.filter((x) => x !== id);
    }
  } else if (selectedIds.value.length < 4) {
    selectedIds.value = [...selectedIds.value, id];
    trackEvent('route_comparison_complete', { compared: selectedIds.value });
  }
}

function minMonthlyPrice(brandId: string): string {
  const plans = getBrandPricing(brandId).filter((p) => p.billingCycle === 'monthly');
  if (plans.length) return `¥${Math.min(...plans.map((p) => p.priceCny))}/月`;
  const yr = getBrandPricing(brandId).filter((p) => p.monthlyEquivalentCny != null);
  if (yr.length) return `年付折合 ¥${Math.min(...yr.map((y) => y.monthlyEquivalentCny as number))}/月`;
  return '待核实';
}
</script>

<template>
  <div class="xl-cmp-wrap">
    <div class="xl-surface xl-cmp-picker">
      <div class="xl-cmp-picker-head">
        <strong>选择 2—4 个品牌进行同口径线路资料对比（已选 {{ selectedIds.length }}/4）：</strong>
      </div>
      <div class="xl-cmp-chips">
        <button
          v-for="b in brands"
          :key="b.brandId"
          type="button"
          class="xl-cmp-chip"
          :class="{ active: selectedIds.includes(b.brandId) }"
          @click="toggleBrand(b.brandId)"
        >
          {{ b.brandName }}
        </button>
      </div>
    </div>

    <div class="xl-table-scroll">
      <table>
        <thead>
          <tr>
            <th>比较维度</th>
            <th v-for="b in compared" :key="b.brandId">
              <a :href="`/brands/${b.slug}/`">{{ b.brandName }}</a>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>数据与证据状态</strong></td>
            <td v-for="b in compared" :key="b.brandId">
              <span class="xl-badge" :class="statusLabel(b.dataStatus).cls">{{ statusLabel(b.dataStatus).text }}</span>
            </td>
          </tr>
          <tr>
            <td><strong>运营起始年份</strong></td>
            <td v-for="b in compared" :key="b.brandId" class="mono">{{ b.foundedYear ? `${b.foundedYear}年` : '待核实' }}</td>
          </tr>
          <tr>
            <td><strong>品牌声明线路</strong></td>
            <td v-for="b in compared" :key="b.brandId">{{ b.routeClaimSummary }}</td>
          </tr>
          <tr>
            <td><strong>协议情况</strong></td>
            <td v-for="b in compared" :key="b.brandId">{{ b.protocols.join('、') }}</td>
          </tr>
          <tr>
            <td><strong>最低价格口径</strong></td>
            <td v-for="b in compared" :key="b.brandId" class="mono">{{ minMonthlyPrice(b.brandId) }}</td>
          </tr>
          <tr>
            <td><strong>客户端模式</strong></td>
            <td v-for="b in compared" :key="b.brandId">
              {{ b.thirdPartySubscription === true ? '支持第三方订阅' : b.thirdPartySubscription === false ? '仅官方专属端' : '待核实' }}
            </td>
          </tr>
          <tr>
            <td><strong>覆盖地区资料</strong></td>
            <td v-for="b in compared" :key="b.brandId">{{ b.regionDetailsVendor }}</td>
          </tr>
          <tr>
            <td><strong>原始测速截图</strong></td>
            <td v-for="b in compared" :key="b.brandId" class="mono">
              {{ getBrandImages(b.brandId).length ? `有 ${getBrandImages(b.brandId).length} 张原图` : '暂无原图' }}
            </td>
          </tr>
          <tr>
            <td><strong>优惠码与推广链接</strong></td>
            <td v-for="b in compared" :key="b.brandId">
              <div class="mono" v-if="b.couponCode">码：{{ b.couponCode }}</div>
              <a v-if="b.affiliateUrl" :href="b.affiliateUrl" target="_blank" rel="nofollow sponsored noopener">注册入口(推广) ↗</a>
              <span v-else>纯资料无推广</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.xl-cmp-picker { margin-bottom: 14px; }
.xl-cmp-picker-head { font-size: 14px; margin-bottom: 10px; }
.xl-cmp-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.xl-cmp-chip {
  border: 1px solid var(--xl-border);
  background: #FFFFFF;
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12.5px;
  cursor: pointer;
}
.xl-cmp-chip.active {
  background: var(--xl-primary);
  color: #FFFFFF;
  border-color: var(--xl-primary);
}
.xl-table-scroll { overflow-x: auto; }
</style>
