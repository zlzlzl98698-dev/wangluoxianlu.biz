<script setup lang="ts">
import { ref, computed } from 'vue';
import { useData } from 'vitepress';

export interface SubNavItem {
  text: string;
  link: string;
}

const props = defineProps<{
  text: string;
  link: string;
  activeMatch?: string;
  items: SubNavItem[];
  screenMenu?: boolean;
}>();

const { page } = useData();
const open = ref(false);
let closeTimer: ReturnType<typeof setTimeout> | null = null;

const isActive = computed(() => {
  const rel = '/' + page.value.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '');
  if (props.activeMatch) {
    return new RegExp(props.activeMatch).test(rel);
  }
  return rel.startsWith(props.link);
});

function onMouseEnter() {
  if (props.screenMenu) return;
  if (closeTimer) clearTimeout(closeTimer);
  open.value = true;
}

function onMouseLeave() {
  if (props.screenMenu) return;
  closeTimer = setTimeout(() => {
    open.value = false;
  }, 140);
}

function toggleOpen() {
  open.value = !open.value;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    open.value = false;
  } else if (e.key === 'ArrowDown' && !open.value) {
    e.preventDefault();
    open.value = true;
  }
}
</script>

<template>
  <!-- Mobile Screen Menu -->
  <div v-if="screenMenu" class="xl-mob-group">
    <div class="xl-mob-row">
      <a :href="link" class="xl-mob-link" :class="{ active: isActive }">{{ text }}</a>
      <button
        type="button"
        class="xl-mob-toggle"
        :aria-expanded="open"
        :aria-label="`展开 ${text} 子菜单`"
        @click="toggleOpen"
      >
        <span :class="{ rotated: open }">▾</span>
      </button>
    </div>
    <div v-show="open" class="xl-mob-items">
      <a
        v-for="sub in items"
        :key="sub.link"
        :href="sub.link"
        class="xl-mob-sublink"
      >
        {{ sub.text }}
      </a>
    </div>
  </div>

  <!-- Desktop Nav Item: direct clickable parent link + independent hover/click/keyboard menu trigger -->
  <div
    v-else
    class="xl-nav-group"
    :class="{ active: isActive, open }"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @keydown="onKeydown"
  >
    <div class="xl-nav-trigger">
      <a :href="link" class="xl-nav-parent-link" :class="{ active: isActive }">
        {{ text }}
      </a>
      <button
        type="button"
        class="xl-nav-caret"
        :aria-expanded="open"
        :aria-haspopup="true"
        :aria-label="`打开 ${text} 下拉菜单`"
        @click.stop="toggleOpen"
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path fill="currentColor" d="M4.2 5.8L8 9.6l3.8-3.8 1.1 1.1L8 11.8 3.1 6.9z"/>
        </svg>
      </button>
    </div>
    <div v-show="open" class="xl-nav-dropdown" role="menu">
      <a
        v-for="sub in items"
        :key="sub.link"
        :href="sub.link"
        class="xl-nav-dropitem"
        role="menuitem"
        @click="open = false"
      >
        {{ sub.text }}
      </a>
    </div>
  </div>
</template>

<style scoped>
.xl-nav-group {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: var(--vp-nav-height);
}

.xl-nav-trigger {
  display: inline-flex;
  align-items: center;
  padding: 0 3px;
  gap: 1px;
}

.xl-nav-parent-link {
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  text-decoration: none;
  white-space: nowrap;
  padding: 4px 2px;
  border-radius: 6px;
  transition: color 0.15s ease;
}

@media (max-width: 1260px) {
  .xl-nav-trigger {
    padding: 0 2px;
  }
  .xl-nav-parent-link {
    font-size: 12px;
    padding: 4px 1px;
  }
  .xl-nav-caret {
    padding: 3px 1px;
  }
}

.xl-nav-parent-link:hover,
.xl-nav-parent-link.active {
  color: var(--xl-primary);
  font-weight: 600;
}

.xl-nav-caret {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--xl-secondary);
  cursor: pointer;
  padding: 4px 2px;
  border-radius: 4px;
}

.xl-nav-caret:hover,
.xl-nav-caret:focus-visible {
  color: var(--xl-primary);
  background: var(--xl-primary-soft);
}

.xl-nav-dropdown {
  position: absolute;
  top: calc(var(--vp-nav-height) - 6px);
  left: 0;
  min-width: 196px;
  background: #FFFFFF;
  border: 1px solid var(--xl-border);
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(24, 38, 56, 0.10);
  padding: 8px;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.xl-nav-dropitem {
  display: block;
  padding: 7px 10px;
  font-size: 13.5px;
  color: var(--xl-text);
  text-decoration: none;
  border-radius: 6px;
  white-space: nowrap;
}

.xl-nav-dropitem:hover,
.xl-nav-dropitem:focus-visible {
  background: var(--xl-surface);
  color: var(--xl-primary);
}

/* Mobile screen menu */
.xl-mob-group {
  border-bottom: 1px solid var(--xl-border);
  padding: 6px 0;
}
.xl-mob-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.xl-mob-link {
  font-size: 15px;
  font-weight: 600;
  color: var(--xl-text);
  text-decoration: none;
  padding: 8px 0;
  flex: 1;
}
.xl-mob-link.active {
  color: var(--xl-primary);
}
.xl-mob-toggle {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  border-radius: 6px;
  width: 32px;
  height: 32px;
  cursor: pointer;
  color: var(--xl-text);
}
.xl-mob-toggle span {
  display: inline-block;
  transition: transform 0.15s ease;
}
.xl-mob-toggle span.rotated {
  transform: rotate(180deg);
}
.xl-mob-items {
  display: flex;
  flex-direction: column;
  padding: 4px 0 6px 12px;
  gap: 4px;
}
.xl-mob-sublink {
  font-size: 14px;
  color: var(--xl-secondary);
  text-decoration: none;
  padding: 5px 0;
}
.xl-mob-sublink:hover {
  color: var(--xl-primary);
}
</style>
