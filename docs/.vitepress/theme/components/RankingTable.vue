<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, getBrandPricing, getBrandImages, statusLabel, hasPublishedReview } from '../utils/data';
import { trackEvent } from '../utils/analytics';

const props = defineProps<{
  defaultRouteFilter?: string;
  defaultRegionFilter?: string;
  showCompareTray?: boolean;
}>();

const routeFilter = ref(props.defaultRouteFilter || 'all');
const regionFilter = ref(props.defaultRegionFilter || 'all');
const clientFilter = ref('all');
const evidenceFilter = ref('all');
const sortMode = ref<'commercial' | 'monthly-asc' | 'evidence'>('commercial');
const trayIds = ref<string[]>(['guangsu', 'feimao']);

function monthlyBase(brandId: string): number {
  const m = getBrandPricing(brandId).filter((p) => p.billingCycle === 'monthly');
  if (m.length) return Math.min(...m.map((p) => p.priceCny));
  return 99999;
}

function yearlyEquivBase(brandId: string): string {
  const y = getBrandPricing(brandId).filter((p) => p.monthlyEquivalentCny != null);
  if (!y.length) return '待核实';
  return `¥${Math.min(...y.map((p) => p.monthlyEquivalentCny as number))}/月`;
}

const filteredBrands = computed(() => {
  const list = brands.filter((b) => {
    if (routeFilter.value !== 'all' && !b.claimedNetworkTypes.includes(routeFilter.value)) return false;
    if (regionFilter.value !== 'all' && !b.regions.includes(regionFilter.value)) return false;
    if (clientFilter.value === 'third-party' && b.thirdPartySubscription !== true) return false;
    if (clientFilter.value === 'proprietary' && b.thirdPartySubscription !== false) return false;
    if (evidenceFilter.value === 'measured' && getBrandImages(b.brandId).length === 0) return false;
    return true;
  });

  if (sortMode.value === 'commercial') {
    return [...list].sort((a, b) => a.displayOrder - b.displayOrder);
  }
  if (sortMode.value === 'monthly-asc') {
    return [...list].sort((a, b) => monthlyBase(a.brandId) - monthlyBase(b.brandId));
  }
  return [...list].sort((a, b) => getBrandImages(b.brandId).length - getBrandImages(a.brandId).length);
});

function onFilterChange() {
  trackEvent('ranking_filter', {
    route: routeFilter.value,
    region: regionFilter.value,
    client: clientFilter.value,
    evidence: evidenceFilter.value,
    sort: sortMode.value
  });
}

function toggleTray(id: string) {
  if (trayIds.value.includes(id)) {
    trayIds.value = trayIds.value.filter((x) => x !== id);
  } else if (trayIds.value.length < 4) {
    trayIds.value = [...trayIds.value, id];
  }
}
</script>

<template>
  <div class="xl-rank-wrap">
    <div class="xl-surface xl-rank-notice">
      <strong>排序与透明度声明：</strong>
      默认「商业展示序」将主推品牌<strong>光速云</strong>列于第 1 位及第一梯队顺序展示，<strong>不代表客观网络性能排名</strong>。
      因各品牌测试时间与后端不一致，本站不编造虚构总分；点击「有实测原图优先」或「月付价格从低到高」可按客观证据或价格口径重排。
    </div>

    <div class="xl-rank-filters">
      <select v-model="routeFilter" class="xl-select" @change="onFilterChange" aria-label="按声明线路筛选">
        <option value="all">全部声明线路</option>
        <option value="iepl">IEPL 专线声明</option>
        <option value="iplc">IPLC 专线声明</option>
        <option value="bgp">BGP 多线声明</option>
        <option value="three-net-optimization">三网优化声明</option>
        <option value="transit">中转优化</option>
      </select>

      <select v-model="regionFilter" class="xl-select" @change="onFilterChange" aria-label="按覆盖地区筛选">
        <option value="all">全部节点地区</option>
        <option value="hong-kong">香港节点</option>
        <option value="japan">日本节点</option>
        <option value="singapore">新加坡节点</option>
        <option value="taiwan">台湾节点</option>
        <option value="united-states">美国节点</option>
        <option value="korea">韩国节点</option>
      </select>

      <select v-model="clientFilter" class="xl-select" @change="onFilterChange" aria-label="按客户端模式筛选">
        <option value="all">全部客户端方式</option>
        <option value="third-party">支持第三方订阅 (Clash/小火箭)</option>
        <option value="proprietary">仅官方专属客户端</option>
      </select>

      <select v-model="evidenceFilter" class="xl-select" @change="onFilterChange" aria-label="按实测证据筛选">
        <option value="all">全部证据状态</option>
        <option value="measured">仅看留有实测截图原图</option>
      </select>

      <select v-model="sortMode" class="xl-select" @change="onFilterChange" aria-label="排序方式">
        <option value="commercial">商业展示序（主推光速云）</option>
        <option value="evidence">按实测截图数量降序</option>
        <option value="monthly-asc">按月付起步价从低到高</option>
      </select>
    </div>

    <div class="xl-table-scroll">
      <table>
        <thead>
          <tr>
            <th>序 / 品牌</th>
            <th>声明线路与协议</th>
            <th>月付起步 / 最低折合</th>
            <th>客户端方式</th>
            <th>证据状态</th>
            <th>对比 / 入口</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(b, idx) in filteredBrands" :key="b.brandId">
            <td>
              <div class="xl-rk-brand">
                <span class="mono xl-rk-num">{{ String(idx + 1).padStart(2, '0') }}</span>
                <div>
                  <a :href="`/brands/${b.slug}/`"><strong>{{ b.brandName }}</strong></a>
                  <span v-if="b.brandId === 'guangsu'" class="xl-badge xl-badge--vendor" style="margin-left: 6px;">主推展示</span>
                  <div class="xl-sub">{{ b.foundedYear ? `${b.foundedYear}年记录` : '年份待核实' }}</div>
                </div>
              </div>
            </td>
            <td>
              <div>{{ (b.claimedNetworkTypes || []).join(' / ').toUpperCase() || '未明确' }}</div>
              <div class="xl-sub">{{ b.protocols.join(' · ') }}</div>
            </td>
            <td class="mono">
              <div>{{ monthlyBase(b.brandId) < 99999 ? `月付 ¥${monthlyBase(b.brandId)} 起` : '无独立月付记录' }}</div>
              <div class="xl-sub">最低折合 {{ yearlyEquivBase(b.brandId) }}</div>
            </td>
            <td>
              {{ b.thirdPartySubscription === true ? '支持第三方订阅' : b.thirdPartySubscription === false ? '仅专属客户端' : '待核实' }}
            </td>
            <td>
              <span class="xl-badge" :class="statusLabel(b.dataStatus).cls">{{ statusLabel(b.dataStatus).text.split('·')[0] }}</span>
              <div class="xl-sub mono">原图：{{ getBrandImages(b.brandId).length }} 张</div>
            </td>
            <td>
              <div class="xl-rk-actions">
                <a v-if="hasPublishedReview(b.brandId)" :href="`/reviews/${b.slug}/`" class="xl-rk-aff" style="color: var(--xl-text);">
                  独立评测 →
                </a>
                <button type="button" class="xl-mini-btn" @click="toggleTray(b.brandId)">
                  {{ trayIds.includes(b.brandId) ? '✓ 已加对比' : '+ 对比' }}
                </button>
                <a
                  v-if="b.affiliateUrl"
                  :href="b.affiliateUrl"
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  class="xl-rk-aff"
                >
                  推广入口 ↗
                </a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showCompareTray !== false && trayIds.length >= 2" class="xl-tray">
      <div>
        <strong>已选对比品牌（{{ trayIds.length }}/4）：</strong>
        <span>{{ trayIds.map((id) => brands.find((x) => x.brandId === id)?.brandName).join(' vs ') }}</span>
      </div>
      <a href="/compare/brands/" class="xl-btn xl-btn--primary">进入多品牌对比中心 →</a>
    </div>
  </div>
</template>

<style scoped>
.xl-rank-notice { font-size: 13.5px; margin-bottom: 12px; line-height: 1.6; }
.xl-rank-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.xl-table-scroll { overflow-x: auto; }
.xl-rk-brand { display: flex; align-items: center; gap: 10px; }
.xl-rk-num { color: var(--xl-secondary); font-weight: 700; }
.xl-sub { font-size: 12px; color: var(--xl-secondary); margin-top: 2px; }
.xl-rk-actions { display: flex; flex-direction: column; gap: 4px; align-items: flex-start; }
.xl-mini-btn {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  border-radius: 5px;
  padding: 3px 8px;
  font-size: 12px;
  cursor: pointer;
}
.xl-rk-aff { font-size: 12px; font-weight: 600; color: var(--xl-primary); }
.xl-tray {
  margin-top: 14px;
  padding: 12px 16px;
  background: var(--xl-surface);
  border: 1px solid var(--xl-primary);
  border-radius: 10px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
}
</style>
