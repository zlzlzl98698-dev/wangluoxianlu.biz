<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { computed } from 'vue';
import SearchPanel from './components/SearchPanel.vue';
import BreadcrumbBar from './components/BreadcrumbBar.vue';

const { Layout } = DefaultTheme;
const { page, frontmatter } = useData();

const pageCategory = computed(() => {
  const rel = page.value.relativePath || '';
  const seg = rel.split('/')[0];
  const map: Record<string, string> = {
    routes: '线路百科',
    network: '运营商与拓扑',
    regions: '全球节点',
    'route-reports': '线路证据',
    compare: '线路比较',
    lab: '性能测试',
    brands: '机场品牌',
    recommend: '机场推荐',
    pricing: '价格套餐',
    vpn: 'VPN与加速器',
    clients: '客户端软件',
    services: 'AI与流媒体',
    guides: '使用教程',
    troubleshooting: '故障排查',
    risk: '风险与替代',
    tools: '实用工具'
  };
  return map[seg] || '网络线路';
});
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <div class="xl-nav-search-slot" data-pagefind-ignore="all">
        <SearchPanel />
      </div>
    </template>
    <template #doc-before>
      <div data-pagefind-ignore="all">
        <BreadcrumbBar />
        <div v-if="frontmatter.pubDate || frontmatter.updatedDate || frontmatter.verifiedAt" class="xl-doc-meta mono">
          <span v-if="frontmatter.author">作者：{{ frontmatter.author }}</span>
          <span v-if="frontmatter.pubDate">发布：{{ frontmatter.pubDate }}</span>
          <span v-if="frontmatter.updatedDate">更新：{{ frontmatter.updatedDate }}</span>
          <span v-if="frontmatter.verifiedAt">核实：{{ frontmatter.verifiedAt }}</span>
        </div>
      </div>
      <!-- Category filter tag read by Pagefind -->
      <span
        v-if="!frontmatter.noindex && page.relativePath !== 'index.md'"
        :data-pagefind-filter="`栏目:${pageCategory}`"
        class="xl-pf-marker"
      ></span>
    </template>
  </Layout>
</template>

<style scoped>
.xl-nav-search-slot {
  display: flex;
  align-items: center;
  margin-left: 10px;
}
.xl-doc-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12.5px;
  color: var(--xl-secondary);
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--xl-border);
}
.xl-pf-marker {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
