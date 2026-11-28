<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { getBrandById, getBrandPricing, getBrandImages, statusLabel, hasPublishedReview } from '../utils/data';
import { trackEvent } from '../utils/analytics';
import SourceNote from './SourceNote.vue';
import AffiliateCTA from './AffiliateCTA.vue';
import PricingTable from './PricingTable.vue';
import RouteEvidence from './RouteEvidence.vue';
import RouteHistory from './RouteHistory.vue';
import PerformanceReport from './PerformanceReport.vue';
import AvailabilityMatrix from './AvailabilityMatrix.vue';

const props = defineProps<{
  brandId: string;
  mode?: 'brand' | 'review';
}>();

const brand = computed(() => getBrandById(props.brandId));
const plans = computed(() => getBrandPricing(props.brandId));
const imgs = computed(() => getBrandImages(props.brandId));
const badge = computed(() => statusLabel(brand.value?.dataStatus || 'vendor'));
const isReviewMode = computed(() => props.mode === 'review');
const reviewAvailable = computed(() => hasPublishedReview(props.brandId));

onMounted(() => {
  if (brand.value) {
    trackEvent(isReviewMode.value ? 'review_view' : 'brand_view', {
      brandId: brand.value.brandId,
      brandName: brand.value.brandName
    });
  }
});
</script>

<template>
  <div v-if="brand" class="xl-brand-shell">
    <!-- Infrastructure Service Snapshot -->
    <section class="xl-observatory xl-snapshot">
      <div class="xl-snap-head">
        <div class="xl-snap-id">
          <img
            v-if="brand.logo"
            :src="brand.logo"
            :alt="`${brand.brandName} Logo`"
            width="56"
            height="56"
            class="xl-snap-logo"
          />
          <div>
            <span class="xl-badge" :class="badge.cls">{{ badge.text }}</span>
            <h2 class="xl-snap-title">{{ brand.brandName }} · Infrastructure Service Snapshot</h2>
          </div>
        </div>
        <div class="mono xl-snap-dates">
          <div>核实日期：{{ brand.verifiedAt }}</div>
          <div>更新日期：{{ brand.updatedAt }}</div>
        </div>
      </div>

      <div class="xl-snap-metrics mono">
        <div class="xl-obs-card">
          <span>起始记录</span>
          <strong>{{ brand.foundedYear ? `${brand.foundedYear} 年` : '待核实' }}</strong>
        </div>
        <div class="xl-obs-card">
          <span>声明线路</span>
          <strong>{{ brand.claimedNetworkTypes.length ? brand.claimedNetworkTypes.join(' / ').toUpperCase() : '未明确' }}</strong>
        </div>
        <div class="xl-obs-card">
          <span>套餐收录</span>
          <strong>{{ plans.length }} 个周期条目</strong>
        </div>
        <div class="xl-obs-card">
          <span>实测原图</span>
          <strong>{{ imgs.length }} 张原始截图</strong>
        </div>
        <div class="xl-obs-card">
          <span>客户端兼容</span>
          <strong>{{ brand.thirdPartySubscription === true ? '自研/第三方订阅' : brand.thirdPartySubscription === false ? '仅专属端' : '待核实' }}</strong>
        </div>
      </div>
      <div class="xl-snap-dates" style="margin-top: 10px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
        <a v-if="isReviewMode" :href="`/brands/${brand.slug}/`" class="xl-btn xl-btn--primary">
          查看 {{ brand.brandName }} 套餐报价与官方注册入口 →
        </a>
        <a v-else-if="reviewAvailable" :href="`/reviews/${brand.slug}/`" class="xl-btn xl-btn--outline" style="color: #E2E8F0; border-color: rgba(255,255,255,0.28);">
          阅读 {{ brand.brandName }} 独立深度评测报告 →
        </a>
        <a v-if="isReviewMode" href="/reviews/" class="xl-btn xl-btn--outline" style="color: #E2E8F0; border-color: rgba(255,255,255,0.28);">
          全部品牌独立评测库
        </a>
      </div>
    </section>

    <SourceNote
      :data-status="brand.dataStatus"
      :verified-at="brand.verifiedAt"
      :source="brand.sources.join('、')"
      :limitations="brand.limitations.join('；')"
    />

    <AffiliateCTA :brand-id="brand.brandId" />

    <h2>完整套餐价格与计费规则</h2>
    <PricingTable :brand-id="brand.brandId" :default-limit="6" />

    <h2>网络线路证据档案</h2>
    <RouteEvidence :brand-id="brand.brandId" />
    <RouteHistory :brand-id="brand.brandId" />

    <h2>历史节点测速与原始图片证据</h2>
    <PerformanceReport :brand-id="brand.brandId" />

    <h2>AI 与流媒体可用性矩阵</h2>
    <AvailabilityMatrix :brand-id="brand.brandId" />
  </div>
</template>

<style scoped>
.xl-snap-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}
.xl-snap-id {
  display: flex;
  align-items: center;
  gap: 12px;
}
.xl-snap-logo {
  width: 56px;
  height: 56px;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid var(--xl-obs-border);
}
.xl-snap-title {
  margin: 6px 0 0 !important;
  border: none !important;
  padding: 0 !important;
  color: #F8FAFC !important;
  font-size: 18px !important;
}
.xl-snap-dates {
  font-size: 12px;
  color: var(--xl-obs-muted);
}
.xl-snap-metrics {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
}
@media (max-width: 900px) {
  .xl-snap-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.xl-snap-metrics span {
  display: block;
  font-size: 11px;
  color: var(--xl-obs-muted);
}
.xl-snap-metrics strong {
  display: block;
  margin-top: 4px;
  font-size: 13.5px;
  color: #F8FAFC;
}
</style>
