<script setup lang="ts">
import { ref, computed } from 'vue';
import { nodeInventory, getBrandById, statusLabel } from '../utils/data';

const props = defineProps<{
  regionId?: string;
  brandId?: string;
}>();

const regionFilter = ref(props.regionId || 'all');

const rows = computed(() => {
  return nodeInventory.filter((n) => {
    if (props.brandId && n.brandId !== props.brandId) return false;
    if (regionFilter.value !== 'all' && n.regionId !== regionFilter.value) return false;
    return true;
  });
});
</script>

<template>
  <div>
    <div v-if="!regionId" class="xl-ni-bar">
      <label>
        地区筛选：
        <select v-model="regionFilter" class="xl-select">
          <option value="all">全部已收录地区</option>
          <option value="hong-kong">香港</option>
          <option value="japan">日本</option>
          <option value="singapore">新加坡</option>
          <option value="taiwan">台湾</option>
          <option value="united-states">美国</option>
          <option value="korea">韩国</option>
        </select>
      </label>
    </div>

    <div class="xl-table-scroll">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>地区 / 节点标签</th>
            <th>声明线路</th>
            <th>核实状态</th>
            <th>观测 ASN / 上游声明</th>
            <th>协议</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in rows" :key="i">
            <td>
              <a :href="`/brands/${row.brandId}/`">{{ getBrandById(row.brandId)?.brandName || row.brandId }}</a>
            </td>
            <td>
              <strong>{{ row.country }}</strong> · {{ row.nodeLabel }}
            </td>
            <td class="mono">{{ row.claimedRouteType.toUpperCase() }}</td>
            <td>
              <span class="xl-badge" :class="statusLabel(row.dataStatus).cls">{{ statusLabel(row.dataStatus).text.split('·')[0] }}</span>
            </td>
            <td class="mono">{{ row.asnObserved || row.carrierClaim || '未披露' }}</td>
            <td>{{ row.protocol }}</td>
          </tr>
          <tr v-if="rows.length === 0">
            <td colspan="6">当前筛选条件下暂无细化至节点/ASN 的公开记录；仅在地区汇总层级保留品牌覆盖声明。</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.xl-ni-bar { margin-bottom: 10px; font-size: 14px; }
.xl-table-scroll { overflow-x: auto; }
</style>
