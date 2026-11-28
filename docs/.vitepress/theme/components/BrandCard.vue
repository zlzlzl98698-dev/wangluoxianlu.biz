<script setup lang="ts">
import { computed } from 'vue';
import { getBrandById, getBrandPricing, statusLabel, hasPublishedReview } from '../utils/data';

const props = defineProps<{
  brandId: string;
}>();

const brand = computed(() => getBrandById(props.brandId));
const plans = computed(() => getBrandPricing(props.brandId));
const hasReview = computed(() => hasPublishedReview(props.brandId));

const entryPrice = computed(() => {
  const monthly = plans.value.filter((p) => p.billingCycle === 'monthly');
  if (monthly.length) {
    const min = Math.min(...monthly.map((m) => m.priceCny));
    return `¥${min}/月起`;
  }
  const yearly = plans.value.filter((p) => p.monthlyEquivalentCny != null);
  if (yearly.length) {
    const min = Math.min(...yearly.map((y) => y.monthlyEquivalentCny as number));
    return `年付折合 ¥${min}/月起`;
  }
  return '待核实';
});
</script>

<template>
  <article v-if="brand" class="xl-card xl-brand-card">
    <div class="xl-bc-top">
      <div class="xl-bc-identity">
        <img
          v-if="brand.logo"
          :src="brand.logo"
          :alt="`${brand.brandName} Logo`"
          width="42"
          height="42"
          class="xl-bc-logo"
          loading="lazy"
        />
        <div v-else class="xl-bc-fallback" :style="{ background: brand.accentColor }">
          {{ brand.brandName.slice(0, 2) }}
        </div>
        <div>
          <h3 class="xl-bc-name">
            <a :href="`/brands/${brand.slug}/`">{{ brand.brandName }}</a>
          </h3>
          <span class="xl-bc-year mono">{{ brand.foundedYear ? `${brand.foundedYear}年记录` : '年份待核实' }} · {{ entryPrice }}</span>
        </div>
      </div>
      <span class="xl-badge" :class="statusLabel(brand.dataStatus).cls">
        {{ statusLabel(brand.dataStatus).text.split('·')[0].trim() }}
      </span>
    </div>

    <p class="xl-bc-desc">{{ brand.introduction.slice(0, 96) }}{{ brand.introduction.length > 96 ? '…' : '' }}</p>

    <div class="xl-bc-tags">
      <span v-for="rt in brand.claimedNetworkTypes" :key="rt" class="xl-mini-tag">{{ rt.toUpperCase() }}</span>
      <span v-if="brand.thirdPartySubscription === true" class="xl-mini-tag">支持第三方订阅</span>
      <span v-else-if="brand.thirdPartySubscription === false" class="xl-mini-tag">专属客户端</span>
    </div>

    <div class="xl-bc-actions">
      <a :href="`/brands/${brand.slug}/`" class="xl-btn xl-btn--outline">套餐档案 →</a>
      <a v-if="hasReview" :href="`/reviews/${brand.slug}/`" class="xl-btn xl-btn--outline">独立评测</a>
      <a
        v-if="brand.affiliateUrl"
        :href="brand.affiliateUrl"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="xl-bc-ext"
      >
        注册入口(推广) ↗
      </a>
    </div>
  </article>
</template>

<style scoped>
.xl-brand-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}
.xl-bc-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}
.xl-bc-identity {
  display: flex;
  align-items: center;
  gap: 10px;
}
.xl-bc-logo {
  width: 42px;
  height: 42px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid var(--xl-border);
}
.xl-bc-fallback {
  width: 42px;
  height: 42px;
  border-radius: 8px;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
}
.xl-bc-name {
  margin: 0;
  font-size: 16px;
}
.xl-bc-name a {
  color: var(--xl-text);
  text-decoration: none;
}
.xl-bc-name a:hover { color: var(--xl-primary); }
.xl-bc-year {
  font-size: 12px;
  color: var(--xl-secondary);
}
.xl-bc-desc {
  margin: 0;
  font-size: 13.5px;
  color: #475569;
  line-height: 1.55;
}
.xl-bc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.xl-mini-tag {
  font-size: 11.5px;
  padding: 2px 8px;
  border-radius: 5px;
  background: var(--xl-surface);
  border: 1px solid var(--xl-border);
  color: var(--xl-text);
}
.xl-bc-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
}
.xl-bc-ext {
  font-size: 12.5px;
  color: var(--xl-primary);
  text-decoration: none;
  font-weight: 600;
}
.xl-bc-ext:hover { text-decoration: underline; }
</style>
