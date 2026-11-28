<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';

const { page, frontmatter } = useData();

const SECTION_LABELS: Record<string, { title: string; url: string }> = {
  recommend: { title: '机场推荐', url: '/recommend/' },
  pricing: { title: '价格与套餐', url: '/pricing/' },
  brands: { title: '机场品牌', url: '/brands/' },
  reviews: { title: '独立评测中心', url: '/reviews/' },
  vpn: { title: 'VPN与加速器', url: '/vpn/' },
  clients: { title: '客户端软件', url: '/clients/' },
  services: { title: 'AI与流媒体', url: '/services/' },
  network: { title: '线路与节点', url: '/network/' },
  routes: { title: '线路百科', url: '/routes/' },
  regions: { title: '全球节点', url: '/regions/' },
  'route-reports': { title: '线路证据档案', url: '/route-reports/' },
  compare: { title: '线路比较', url: '/compare/' },
  lab: { title: '性能测试', url: '/lab/' },
  guides: { title: '使用教程', url: '/guides/' },
  troubleshooting: { title: '故障排查', url: '/troubleshooting/' },
  risk: { title: '风险与替代', url: '/risk/' },
  tools: { title: '实用工具', url: '/tools/' }
};

const SUB_LABELS: Record<string, { title: string; url: string }> = {
  'network/carriers': { title: '运营商骨干网', url: '/network/carriers/' },
  'routes/iepl': { title: 'IEPL 专线', url: '/routes/iepl/' },
  'compare/brands': { title: '品牌横向对比', url: '/compare/brands/' }
};

const crumbs = computed(() => {
  const rel = page.value.relativePath;
  if (!rel || rel === 'index.md') return [];
  const segs = rel.replace(/index\.md$/, '').replace(/\.md$/, '').split('/').filter(Boolean);
  const items: Array<{ label: string; url?: string }> = [{ label: '首页', url: '/' }];
  if (segs.length > 0 && SECTION_LABELS[segs[0]]) {
    const sec = SECTION_LABELS[segs[0]];
    if (segs.length === 1) {
      items.push({ label: sec.title });
    } else {
      items.push({ label: sec.title, url: sec.url });
      const subKey = `${segs[0]}/${segs[1]}`;
      if (segs.length >= 3 && SUB_LABELS[subKey]) {
        items.push({ label: SUB_LABELS[subKey].title, url: SUB_LABELS[subKey].url });
      }
      items.push({ label: (frontmatter.value.title as string) || segs[segs.length - 1] });
    }
  } else {
    items.push({ label: (frontmatter.value.title as string) || segs[segs.length - 1] || '页面' });
  }
  return items;
});
</script>

<template>
  <nav v-if="crumbs.length > 1" class="xl-breadcrumb" aria-label="面包屑导航">
    <template v-for="(c, idx) in crumbs" :key="idx">
      <a v-if="c.url" :href="c.url" class="xl-crumb-link">{{ c.label }}</a>
      <span v-else class="xl-crumb-current">{{ c.label }}</span>
      <span v-if="idx < crumbs.length - 1" class="xl-crumb-sep">/</span>
    </template>
  </nav>
</template>

<style scoped>
.xl-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--xl-secondary);
  margin-bottom: 14px;
}
.xl-crumb-link {
  color: var(--xl-secondary);
  text-decoration: none;
}
.xl-crumb-link:hover {
  color: var(--xl-primary);
  text-decoration: underline;
}
.xl-crumb-current {
  color: var(--xl-text);
  font-weight: 500;
}
.xl-crumb-sep {
  color: #CBD5E1;
}
</style>
