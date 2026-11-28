<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { brands, routeTypes, carriers, regions, clients, geoQuestions, networkGlossary } from '../utils/data';
import { trackEvent } from '../utils/analytics';

defineProps<{
  inline?: boolean;
}>();

const open = ref(false);
const query = ref('');
const activeFilter = ref<'all' | 'route' | 'brand' | 'region' | 'client' | 'faq'>('all');
const pfResults = ref<Array<{ url: string; title: string; excerpt: string; tag: string }>>([]);
const pfAvailable = ref(false);
let pagefindApi: { search: (q: string) => Promise<{ results: Array<{ data: () => Promise<{ url: string; meta?: { title?: string }; excerpt?: string }> }> }> } | null = null;

async function initPagefind() {
  if (typeof window === 'undefined' || pagefindApi) return;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    const mod = await import(/* @vite-ignore */ pfUrl);
    if (mod && typeof mod.search === 'function') {
      pagefindApi = mod;
      pfAvailable.value = true;
    }
  } catch {
    pfAvailable.value = false;
  }
}

const staticCorpus = computed(() => [
  ...routeTypes.map((r) => ({
    url: r.url,
    title: r.name,
    excerpt: `${r.fullName} — ${r.summary}`,
    tag: 'route',
    tagLabel: '线路百科'
  })),
  ...carriers.map((c) => ({
    url: c.asn.includes('AS4809') ? '/network/carriers/china-telecom/' : c.asn.includes('AS9929') ? '/network/carriers/china-unicom/' : c.asn.includes('AS58453') ? '/network/carriers/china-mobile/' : '/network/carriers/',
    title: `${c.name} (${c.asn.join(', ')})`,
    excerpt: c.networkDescription,
    tag: 'route',
    tagLabel: '运营商与ASN'
  })),
  ...brands.map((b) => ({
    url: `/brands/${b.slug}/`,
    title: `${b.brandName} 深度评测与线路档案`,
    excerpt: b.introduction,
    tag: 'brand',
    tagLabel: '机场品牌'
  })),
  ...regions.map((reg) => ({
    url: reg.url,
    title: `${reg.name} (${reg.englishName})`,
    excerpt: reg.summary,
    tag: 'region',
    tagLabel: '全球节点'
  })),
  ...clients.map((cl) => ({
    url: cl.url,
    title: `${cl.name} (${cl.platforms.join(' / ')})`,
    excerpt: `${cl.cores.join('/')} · ${cl.maintenanceNote}`,
    tag: 'client',
    tagLabel: '客户端'
  })),
  ...geoQuestions.map((g) => ({
    url: g.targetUrl,
    title: g.question,
    excerpt: g.answerFirst,
    tag: 'faq',
    tagLabel: '问答知识'
  })),
  ...networkGlossary.map((gl) => ({
    url: '/network/',
    title: `${gl.term} — ${gl.fullName}`,
    excerpt: gl.definition,
    tag: 'route',
    tagLabel: '术语库'
  }))
]);

let debounceTimer: ReturnType<typeof setTimeout> | null = null;

function runSearch() {
  const q = query.value.trim();
  if (!q) {
    pfResults.value = [];
    return;
  }
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(async () => {
    trackEvent('site_search', { query: q, filter: activeFilter.value });
    if (pagefindApi) {
      try {
        const res = await pagefindApi.search(q);
        const top = await Promise.all(res.results.slice(0, 12).map((r) => r.data()));
        pfResults.value = top.map((d) => ({
          url: d.url,
          title: d.meta?.title || d.url,
          excerpt: d.excerpt || '',
          tag: 'pagefind'
        }));
        return;
      } catch {
        // fallback to static corpus
      }
    }
    const lower = q.toLowerCase();
    pfResults.value = staticCorpus.value
      .filter((item) => {
        if (activeFilter.value !== 'all' && item.tag !== activeFilter.value) return false;
        return (
          item.title.toLowerCase().includes(lower) ||
          item.excerpt.toLowerCase().includes(lower)
        );
      })
      .slice(0, 15)
      .map((item) => ({
        url: item.url,
        title: item.title,
        excerpt: item.excerpt,
        tag: item.tagLabel
      }));
  }, 150);
}

const filteredCorpus = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return staticCorpus.value.filter((i) => activeFilter.value === 'all' || i.tag === activeFilter.value).slice(0, 8);
  if (pfAvailable.value && pfResults.value.length > 0 && activeFilter.value === 'all') {
    return pfResults.value;
  }
  return staticCorpus.value
    .filter((item) => {
      if (activeFilter.value !== 'all' && item.tag !== activeFilter.value) return false;
      return item.title.toLowerCase().includes(lowerSafe(q)) || item.excerpt.toLowerCase().includes(lowerSafe(q));
    })
    .slice(0, 14);
});

function lowerSafe(s: string) {
  return s.toLowerCase();
}

function openModal() {
  open.value = true;
  initPagefind();
}

function onKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openModal();
  } else if (e.key === 'Escape' && open.value) {
    open.value = false;
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div class="xl-search-wrap">
    <!-- Inline search trigger / box -->
    <div v-if="inline" class="xl-search-inline">
      <div class="xl-search-input-row">
        <input
          v-model="query"
          type="search"
          class="xl-input xl-search-field"
          placeholder="搜索线路类型 (IEPL/IPLC/CN2 GIA)、地区节点、品牌 (光速云) 或客户端..."
          aria-label="站内全文搜索"
          @focus="initPagefind"
          @input="runSearch"
        />
        <button type="button" class="xl-btn xl-btn--primary" @click="openModal">
          高级筛选搜索
        </button>
      </div>
      <div v-if="query.trim()" class="xl-search-inline-results">
        <div v-if="filteredCorpus.length === 0" class="xl-search-empty">
          未找到与「{{ query }}」匹配的条目，请尝试缩短关键词或进入<a href="/tools/route-brand-lookup/">线路品牌查询工具</a>。
        </div>
        <a
          v-for="item in filteredCorpus.slice(0, 6)"
          :key="item.url + item.title"
          :href="item.url"
          class="xl-search-hit"
        >
          <div class="xl-hit-top">
            <strong>{{ item.title }}</strong>
            <span class="xl-badge xl-badge--vendor">{{ (item as any).tagLabel || (item as any).tag }}</span>
          </div>
          <p class="xl-hit-desc" v-html="item.excerpt"></p>
        </a>
      </div>
    </div>

    <!-- Navbar trigger button -->
    <button
      v-else
      type="button"
      class="xl-nav-search-btn"
      aria-label="打开站内搜索 (Ctrl+K)"
      @click="openModal"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
      </svg>
      <span class="xl-nav-search-text">搜索</span>
      <kbd class="xl-kbd">⌘K</kbd>
    </button>

    <!-- Full Modal -->
    <Teleport to="body">
      <div v-if="open" class="xl-modal-backdrop" @click.self="open = false">
        <div class="xl-modal" role="dialog" aria-modal="true" aria-label="Pagefind 全文搜索">
          <div class="xl-modal-head">
            <input
              v-model="query"
              type="search"
              autofocus
              class="xl-modal-input"
              placeholder="输入关键词：IEPL、IPLC、CN2 GIA、AS4809、香港节点、光速云、Clash Verge..."
              @input="runSearch"
            />
            <button type="button" class="xl-modal-close" @click="open = false">Esc</button>
          </div>
          <div class="xl-modal-tabs">
            <button
              v-for="tab in [
                { id: 'all', label: '全部内容' },
                { id: 'route', label: '线路与运营商' },
                { id: 'brand', label: '机场品牌' },
                { id: 'region', label: '全球节点' },
                { id: 'client', label: '客户端软件' },
                { id: 'faq', label: '技术问答' }
              ]"
              :key="tab.id"
              type="button"
              class="xl-tab"
              :class="{ active: activeFilter === tab.id }"
              @click="activeFilter = tab.id as any; runSearch()"
            >
              {{ tab.label }}
            </button>
          </div>
          <div class="xl-modal-body">
            <div v-if="filteredCorpus.length === 0" class="xl-search-empty">
              未找到匹配「{{ query }}」的内容。建议尝试英文缩写（如 IEPL、IPLC、BGP、VLESS）或查看<a href="/network/" @click="open = false">线路百科总览</a>。
            </div>
            <a
              v-for="item in filteredCorpus"
              :key="item.url + item.title"
              :href="item.url"
              class="xl-search-hit"
              @click="open = false"
            >
              <div class="xl-hit-top">
                <strong>{{ item.title }}</strong>
                <span class="xl-badge xl-badge--observed">{{ (item as any).tagLabel || (item as any).tag }}</span>
              </div>
              <p class="xl-hit-desc" v-html="item.excerpt"></p>
            </a>
          </div>
          <div class="xl-modal-foot">
            <span>检索引擎：{{ pfAvailable ? 'Pagefind 静态全文索引已就绪' : '本地结构化索引（构建后自动启用 Pagefind 全文分片）' }}</span>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.xl-search-inline {
  width: 100%;
}
.xl-search-input-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.xl-search-field {
  flex: 1;
  min-width: 240px;
  height: 44px;
}
.xl-search-inline-results {
  margin-top: 10px;
  background: #FFFFFF;
  border: 1px solid var(--xl-border);
  border-radius: 10px;
  max-height: 360px;
  overflow-y: auto;
  box-shadow: 0 12px 28px rgba(24, 38, 56, 0.08);
}
.xl-nav-search-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border: 1px solid var(--xl-border);
  border-radius: 8px;
  background: var(--xl-surface);
  color: var(--xl-secondary);
  font-size: 13px;
  cursor: pointer;
}
.xl-nav-search-btn:hover {
  border-color: var(--xl-primary);
  color: var(--xl-primary);
}
@media (max-width: 1260px) {
  .xl-nav-search-text,
  .xl-kbd {
    display: none;
  }
  .xl-nav-search-btn {
    padding: 5px 7px;
  }
}
.xl-kbd {
  font-size: 11px;
  padding: 1px 5px;
  border: 1px solid var(--xl-border);
  border-radius: 4px;
  background: #FFFFFF;
}
.xl-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  z-index: 200;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 72px 16px 24px;
}
.xl-modal {
  width: 100%;
  max-width: 720px;
  background: #FFFFFF;
  border-radius: 12px;
  border: 1px solid var(--xl-border);
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.25);
  overflow: hidden;
}
.xl-modal-head {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--xl-border);
  gap: 10px;
}
.xl-modal-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 15.5px;
  color: var(--xl-text);
}
.xl-modal-close {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 12px;
  cursor: pointer;
}
.xl-modal-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 16px;
  background: var(--xl-surface);
  border-bottom: 1px solid var(--xl-border);
}
.xl-tab {
  border: 1px solid var(--xl-border);
  background: #FFFFFF;
  border-radius: 999px;
  padding: 4px 11px;
  font-size: 12.5px;
  cursor: pointer;
  color: var(--xl-secondary);
}
.xl-tab.active {
  background: var(--xl-primary);
  color: #FFFFFF;
  border-color: var(--xl-primary);
}
.xl-modal-body {
  max-height: 420px;
  overflow-y: auto;
  padding: 8px;
}
.xl-search-hit {
  display: block;
  padding: 10px 12px;
  border-radius: 8px;
  text-decoration: none !important;
  border-bottom: 1px solid #F1F5F9;
}
.xl-search-hit:hover {
  background: var(--xl-surface);
}
.xl-hit-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  color: var(--xl-text);
  font-size: 14.5px;
}
.xl-hit-desc {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--xl-secondary);
  line-height: 1.5;
}
.xl-search-empty {
  padding: 24px 16px;
  text-align: center;
  color: var(--xl-secondary);
  font-size: 14px;
}
.xl-modal-foot {
  padding: 8px 16px;
  background: var(--xl-surface);
  border-top: 1px solid var(--xl-border);
  font-size: 12px;
  color: var(--xl-secondary);
}
</style>
