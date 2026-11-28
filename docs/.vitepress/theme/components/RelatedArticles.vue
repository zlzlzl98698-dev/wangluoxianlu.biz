<script setup lang="ts">
export interface RelatedLink {
  title: string;
  url: string;
  tag?: string;
  desc?: string;
}

defineProps<{
  heading?: string;
  items: RelatedLink[];
}>();
</script>

<template>
  <section v-if="items && items.length" class="xl-related">
    <h3 class="xl-related-title">{{ heading || '延伸阅读与下一步' }}</h3>
    <div class="xl-grid-3">
      <a v-for="item in items" :key="item.url" :href="item.url" class="xl-card xl-related-card">
        <span v-if="item.tag" class="xl-related-tag">{{ item.tag }}</span>
        <strong class="xl-related-name">{{ item.title }}</strong>
        <span v-if="item.desc" class="xl-related-desc">{{ item.desc }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.xl-related {
  margin-top: 2.2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--xl-border);
}
.xl-related-title {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 700;
}
.xl-related-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-decoration: none !important;
}
.xl-related-tag {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--xl-accent);
}
.xl-related-name {
  font-size: 14.5px;
  color: var(--xl-text);
}
.xl-related-card:hover .xl-related-name {
  color: var(--xl-primary);
}
.xl-related-desc {
  font-size: 12.5px;
  color: var(--xl-secondary);
  line-height: 1.5;
}
</style>
