<script setup lang="ts">
import { ref, computed } from 'vue';
import { getBrandById, getBrandTests, getBrandImages, statusLabel } from '../utils/data';

const props = defineProps<{
  brandId: string;
}>();

const brand = computed(() => getBrandById(props.brandId));
const tests = computed(() => getBrandTests(props.brandId));
const images = computed(() => getBrandImages(props.brandId));
const lightboxImg = ref<{ src: string; alt: string; caption: string } | null>(null);

const chartTest = computed(() => tests.value.find((t) => Array.isArray((t as any).regionBars) && (t as any).regionBars.length > 0));
const chartBars = computed(() => ((chartTest.value as any)?.regionBars || []) as Array<{ region: string; rttMs: number; speedMBs: number }>);
const maxSpeedBar = computed(() => Math.max(100, ...chartBars.value.map((b) => b.speedMBs)));
const maxRttBar = computed(() => Math.max(200, ...chartBars.value.map((b) => b.rttMs)));
</script>

<template>
  <section v-if="brand" class="xl-observatory">
    <div class="xl-perf-head">
      <div>
        <span class="xl-badge" :class="tests.length ? 'xl-badge--measured' : 'xl-badge--vendor'">
          {{ tests.length ? 'Measured Data · 保留历史实测档案' : 'Not Tested · 暂无独立测速截图' }}
        </span>
        <h3>{{ brand.brandName }} · Performance Monitoring Report（历史测速证据）</h3>
      </div>
      <span class="mono xl-perf-sub">记录条数：{{ tests.length }} · 原始图片：{{ images.length }}</span>
    </div>

    <div v-if="tests.length === 0" class="xl-obs-card">
      <p class="xl-perf-empty">
        当前资料库尚未收录 <strong>{{ brand.brandName }}</strong> 的原始测速 PNG 或后续独立实测截图。
        依据本站审计原则，不展示虚构延迟或模拟速率进度条，也不使用设计样式模板数据填充。
      </p>
    </div>

    <div v-else class="xl-perf-list">
      <div v-for="t in tests" :key="t.testId" class="xl-obs-card xl-perf-card">
        <div class="xl-perf-row-top">
          <span class="xl-badge" :class="statusLabel(t.dataStatus).cls">{{ statusLabel(t.dataStatus).text }}</span>
          <span class="mono xl-perf-date">{{ t.testDate }} ({{ t.timezone }})</span>
        </div>
        <div class="xl-perf-grid mono">
          <div><span>测试地点 / 运营商</span><strong>{{ t.testLocation }} · {{ t.isp }}</strong></div>
          <div><span>后端基准</span><strong>{{ t.baselineBandwidth || '未标明' }}</strong></div>
          <div><span>测试工具 / 协议</span><strong>{{ t.testTool }} · {{ t.protocol }}</strong></div>
          <div><span>时段特征</span><strong>{{ t.peakPeriod === true ? '晚间/晚高峰时段' : t.peakPeriod === false ? '非晚高峰时段' : '以截图为准' }}</strong></div>
        </div>
        <p v-if="t.latencyNote" class="xl-perf-note"><strong>延迟观测：</strong>{{ t.latencyNote }}</p>
        <p v-if="t.speedNote" class="xl-perf-note"><strong>速率观测：</strong>{{ t.speedNote }}</p>
        <p class="xl-perf-limit"><strong>局限声明：</strong>{{ t.limitations }}</p>
      </div>
    </div>

    <!-- Observatory SVG Regional Speed & Latency Chart (driven strictly by verified screenshot observations) -->
    <div v-if="chartBars.length" class="xl-obs-card xl-svg-chart-box">
      <div class="xl-chart-head">
        <strong>历史截图分地区代表值可视化（{{ chartTest?.testDate }} · {{ chartTest?.isp }} {{ chartTest?.baselineBandwidth }}）</strong>
        <span class="mono">单位：MB/s & ms · 仅反映当次单张截图样本</span>
      </div>
      <div class="xl-chart-rows">
        <div v-for="row in chartBars" :key="row.region" class="xl-chart-row">
          <span class="xl-cr-label">{{ row.region }}</span>
          <div class="xl-cr-bars">
            <div class="xl-cr-track">
              <div class="xl-cr-fill xl-cr-fill--spd" :style="{ width: Math.min(100, Math.round((row.speedMBs / maxSpeedBar) * 100)) + '%' }"></div>
            </div>
            <span class="mono xl-cr-val">{{ row.speedMBs }} MB/s</span>
          </div>
          <div class="xl-cr-bars">
            <div class="xl-cr-track">
              <div class="xl-cr-fill xl-cr-fill--rtt" :style="{ width: Math.min(100, Math.round((row.rttMs / maxRttBar) * 100)) + '%' }"></div>
            </div>
            <span class="mono xl-cr-val">{{ row.rttMs }} ms</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Original Images Gallery with Zoom -->
    <div v-if="images.length" class="xl-img-grid">
      <figure v-for="img in images" :key="img.imageId" class="xl-obs-card xl-img-fig">
        <button
          type="button"
          class="xl-img-trigger"
          @click="lightboxImg = { src: img.publicPath, alt: img.alt, caption: img.caption }"
        >
          <img :src="img.publicPath" :alt="img.alt" loading="lazy" width="560" height="700" />
          <span class="xl-img-zoom-hint">点击放大查看原图 🔍</span>
        </button>
        <figcaption class="xl-img-cap">{{ img.caption }}</figcaption>
      </figure>
    </div>

    <Teleport to="body">
      <div v-if="lightboxImg" class="xl-lb-backdrop" @click.self="lightboxImg = null">
        <div class="xl-lb-dialog">
          <div class="xl-lb-bar">
            <span>{{ lightboxImg.alt }}</span>
            <button type="button" class="xl-btn xl-btn--outline" @click="lightboxImg = null">关闭</button>
          </div>
          <div class="xl-lb-img-wrap">
            <img :src="lightboxImg.src" :alt="lightboxImg.alt" />
          </div>
          <p class="xl-lb-cap">{{ lightboxImg.caption }}</p>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.xl-perf-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 14px;
}
.xl-perf-head h3 {
  margin: 8px 0 0;
  font-size: 16.5px;
}
.xl-perf-sub {
  font-size: 12.5px;
  color: var(--xl-obs-muted);
}
.xl-perf-empty {
  margin: 0;
  font-size: 13.5px;
  color: var(--xl-obs-muted);
  line-height: 1.65;
}
.xl-perf-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.xl-perf-row-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.xl-perf-date {
  font-size: 12.5px;
  color: #38BDF8;
}
.xl-perf-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 10px;
}
@media (max-width: 768px) {
  .xl-perf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.xl-perf-grid div {
  background: rgba(15, 23, 42, 0.55);
  border: 1px solid var(--xl-obs-border);
  border-radius: 6px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.xl-perf-grid span { font-size: 11px; color: var(--xl-obs-muted); }
.xl-perf-grid strong { font-size: 12.5px; color: #F8FAFC; }
.xl-perf-note {
  margin: 4px 0;
  font-size: 13px;
  color: var(--xl-obs-text);
}
.xl-perf-limit {
  margin: 6px 0 0;
  font-size: 12px;
  color: #FCD34D;
}
.xl-svg-chart-box {
  margin-top: 14px;
}
.xl-chart-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
  color: #F8FAFC;
  margin-bottom: 12px;
}
.xl-chart-head span { font-size: 11.5px; color: var(--xl-obs-muted); }
.xl-chart-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.xl-chart-row {
  display: grid;
  grid-template-columns: 76px 1fr 1fr;
  gap: 12px;
  align-items: center;
}
@media (max-width: 640px) {
  .xl-chart-row { grid-template-columns: 1fr; gap: 4px; }
}
.xl-cr-label { font-size: 12.5px; font-weight: 600; color: #E2E8F0; }
.xl-cr-bars { display: flex; align-items: center; gap: 8px; }
.xl-cr-track { flex: 1; height: 8px; background: rgba(30, 41, 59, 0.9); border-radius: 999px; overflow: hidden; }
.xl-cr-fill { height: 100%; border-radius: 999px; }
.xl-cr-fill--spd { background: linear-gradient(90deg, #087F8C, #10B981); }
.xl-cr-fill--rtt { background: linear-gradient(90deg, #3346A8, #38BDF8); }
.xl-cr-val { font-size: 11.5px; min-width: 72px; color: #CBD5E1; text-align: right; }
.xl-img-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
  margin-top: 14px;
}
.xl-img-fig {
  margin: 0;
  padding: 10px;
}
.xl-img-trigger {
  position: relative;
  display: block;
  width: 100%;
  background: #020617;
  border: none;
  padding: 0;
  border-radius: 6px;
  overflow: hidden;
  cursor: zoom-in;
}
.xl-img-trigger img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  object-position: top;
  display: block;
}
.xl-img-zoom-hint {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(11, 19, 36, 0.85);
  color: #F8FAFC;
  font-size: 11.5px;
  padding: 3px 8px;
  border-radius: 4px;
}
.xl-img-cap {
  margin-top: 8px;
  font-size: 12px;
  color: var(--xl-obs-muted);
  line-height: 1.5;
}
.xl-lb-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(2, 6, 23, 0.86);
  z-index: 250;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.xl-lb-dialog {
  background: #0F172A;
  color: #F8FAFC;
  border: 1px solid #334155;
  border-radius: 12px;
  max-width: 960px;
  width: 100%;
  max-height: 92vh;
  display: flex;
  flex-direction: column;
  padding: 14px;
}
.xl-lb-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
}
.xl-lb-img-wrap {
  overflow: auto;
  flex: 1;
  text-align: center;
}
.xl-lb-img-wrap img {
  max-width: 100%;
  height: auto;
}
.xl-lb-cap {
  margin: 10px 0 0;
  font-size: 12.5px;
  color: #94A3B8;
}
</style>
