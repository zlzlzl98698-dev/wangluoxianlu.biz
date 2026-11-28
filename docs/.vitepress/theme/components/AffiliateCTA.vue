<script setup lang="ts">
import { computed } from 'vue';
import { getBrandById, getBrandAffiliate } from '../utils/data';
import { trackEvent } from '../utils/analytics';

const props = defineProps<{
  brandId: string;
  label?: string;
  compact?: boolean;
}>();

const brand = computed(() => getBrandById(props.brandId));
const aff = computed(() => getBrandAffiliate(props.brandId));

function handleClick() {
  trackEvent('affiliate_click', {
    brandId: props.brandId,
    brandName: brand.value?.brandName,
    url: aff.value?.affiliateUrl
  });
}
</script>

<template>
  <div v-if="aff && aff.affiliateUrl" class="xl-cta" :class="{ 'xl-cta--compact': compact }">
    <div class="xl-cta-main">
      <div class="xl-cta-meta">
        <span class="xl-cta-title">{{ label || `前往 ${brand?.brandName} 注册入口` }}</span>
        <span v-if="aff.couponCode" class="xl-cta-coupon mono">
          优惠码：{{ aff.couponCode }}
        </span>
      </div>
      <a
        :href="aff.affiliateUrl"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="xl-btn xl-btn--primary"
        @click="handleClick"
      >
        访问品牌注册页 ↗
      </a>
    </div>
    <p class="xl-cta-disclosure">
      {{ aff.disclosureText }}
      <span v-if="aff.couponRestrictions"> 优惠限制：{{ aff.couponRestrictions }}</span>
      <span v-if="aff.urlFormatAnomaly" class="xl-cta-warn">
        （注：该品牌原始推广链接格式与常规 hash 路由不同，点击前请确认页面正常打开。）
      </span>
    </p>
  </div>
  <div v-else class="xl-surface xl-cta-none">
    <strong>纯资料档案说明：</strong>{{ brand?.brandName || brandId }} 当前未提供合作推广注册链接，本站仅保留技术档案，不设假跳转入口。
  </div>
</template>

<style scoped>
.xl-cta {
  background: #F8FAFC;
  border: 1px solid var(--xl-border);
  border-left: 4px solid var(--xl-primary);
  border-radius: 10px;
  padding: 16px 18px;
  margin: 1.2rem 0;
}
.xl-cta--compact {
  padding: 12px 14px;
}
.xl-cta-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.xl-cta-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.xl-cta-title {
  font-weight: 700;
  font-size: 15.5px;
  color: var(--xl-text);
}
.xl-cta-coupon {
  font-size: 13px;
  color: var(--xl-accent);
  font-weight: 600;
}
.xl-cta-disclosure {
  margin: 10px 0 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--xl-secondary);
}
.xl-cta-warn {
  color: #B45309;
  font-weight: 500;
}
.xl-cta-none {
  font-size: 13.5px;
  color: var(--xl-secondary);
  margin: 1rem 0;
}
</style>
