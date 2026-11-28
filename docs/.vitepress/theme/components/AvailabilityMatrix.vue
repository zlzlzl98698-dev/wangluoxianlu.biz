<script setup lang="ts">
import { computed } from 'vue';
import { getBrandById, getBrandAvailability, statusLabel } from '../utils/data';

const props = defineProps<{
  brandId: string;
}>();

const brand = computed(() => getBrandById(props.brandId));
const records = computed(() => getBrandAvailability(props.brandId));
</script>

<template>
  <section v-if="brand" class="xl-observatory">
    <div class="xl-av-head">
      <div>
        <span class="xl-badge" :class="records.length ? 'xl-badge--measured' : 'xl-badge--review'">
          {{ records.length ? 'Observed Matrix · 含截图或历史解锁记录' : 'Not Tested · 尚无独立 AI/流媒体测试' }}
        </span>
        <h3>{{ brand.brandName }} · Service Availability Matrix（AI 与流媒体可用性）</h3>
      </div>
    </div>

    <div v-if="records.length === 0" class="xl-obs-card">
      <p class="xl-av-empty">
        当前尚未获得 <strong>{{ brand.brandName }}</strong> 的独立逐节点 AI / 流媒体实测截图（2026-08-11 测速包仅测试延迟与速度，不测解锁）。
        品牌宣传支持情况请以文字档案中标注的「品牌资料声明」为准，切勿自动视为全节点已实测解锁。
      </p>
    </div>

    <div v-else class="xl-av-list">
      <div v-for="(rec, idx) in records" :key="idx" class="xl-obs-card">
        <div class="xl-av-meta">
          <span class="xl-badge" :class="statusLabel(rec.dataStatus).cls">{{ statusLabel(rec.dataStatus).text }}</span>
          <span class="mono">测试/归档日期：{{ rec.testedAt }} · 来源：{{ rec.source }}</span>
        </div>
        <div class="xl-av-grid">
          <div v-for="(val, key) in rec.summary" :key="key" class="xl-av-cell">
            <span class="xl-av-key">{{ key }}</span>
            <p class="xl-av-val">{{ val }}</p>
          </div>
        </div>
        <p v-if="rec.conflictWithVendorClaim" class="xl-av-warn">
          <strong>实测与宣传差异提示：</strong>{{ rec.conflictWithVendorClaim }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.xl-av-head h3 {
  margin: 8px 0 12px;
  font-size: 16.5px;
}
.xl-av-empty {
  margin: 0;
  font-size: 13.5px;
  color: var(--xl-obs-muted);
  line-height: 1.65;
}
.xl-av-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.xl-av-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  font-size: 12px;
  color: #38BDF8;
  margin-bottom: 10px;
}
.xl-av-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 10px;
}
.xl-av-cell {
  background: rgba(15, 23, 42, 0.55);
  border: 1px solid var(--xl-obs-border);
  border-radius: 6px;
  padding: 10px;
}
.xl-av-key {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: #38BDF8;
  margin-bottom: 4px;
}
.xl-av-val {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--xl-obs-text);
}
.xl-av-warn {
  margin: 10px 0 0;
  font-size: 12.5px;
  color: #FCD34D;
  line-height: 1.55;
}
</style>
