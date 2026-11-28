<script setup lang="ts">
import { statusLabel } from '../utils/data';

const props = defineProps<{
  dataStatus?: string;
  source?: string;
  verifiedAt?: string;
  limitations?: string;
}>();

const badge = statusLabel(props.dataStatus || 'documented');
</script>

<template>
  <aside class="xl-source-note">
    <div class="xl-source-top">
      <span class="xl-badge" :class="badge.cls">{{ badge.text }}</span>
      <span v-if="verifiedAt" class="xl-source-date mono">核实日期：{{ verifiedAt }}</span>
    </div>
    <p v-if="source" class="xl-source-line"><strong>资料来源：</strong>{{ source }}</p>
    <p v-if="limitations" class="xl-source-line"><strong>适用范围与局限：</strong>{{ limitations }}</p>
    <slot />
  </aside>
</template>

<style scoped>
.xl-source-note {
  background: var(--xl-surface);
  border: 1px solid var(--xl-border);
  border-left: 3px solid var(--xl-accent);
  border-radius: 8px;
  padding: 12px 16px;
  margin: 1rem 0;
  font-size: 13.5px;
  color: var(--xl-text);
}
.xl-source-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}
.xl-source-date {
  font-size: 12.5px;
  color: var(--xl-secondary);
}
.xl-source-line {
  margin: 4px 0 0;
  line-height: 1.6;
  color: #334155;
}
</style>
