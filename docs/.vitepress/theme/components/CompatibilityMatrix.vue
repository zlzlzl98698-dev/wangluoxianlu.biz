<script setup lang="ts">
import { ref, computed } from 'vue';
import { clients, compatibility } from '../utils/data';

const platformFilter = ref('all');
const brandFilter = ref('all');

const filteredClients = computed(() => {
  if (platformFilter.value === 'all') return clients;
  return clients.filter((c) => c.platforms.includes(platformFilter.value));
});

const filteredBrands = computed(() => {
  if (brandFilter.value === 'all') return compatibility;
  if (brandFilter.value === 'third-party') return compatibility.filter((c) => c.thirdPartySubscription === true);
  if (brandFilter.value === 'proprietary-only') return compatibility.filter((c) => c.thirdPartySubscription === false);
  return compatibility.filter((c) => c.thirdPartySubscription === null);
});
</script>

<template>
  <div class="xl-compat-wrap">
    <h3>一、按操作系统筛选第三方通用客户端</h3>
    <div class="xl-compat-bar">
      <button
        v-for="os in ['all', 'Windows', 'Android', 'iOS/iPadOS', 'macOS', 'Linux', 'OpenWrt']"
        :key="os"
        type="button"
        class="xl-compat-pill"
        :class="{ active: platformFilter === os }"
        @click="platformFilter = os"
      >
        {{ os === 'all' ? '全平台 (' + clients.length + ')' : os }}
      </button>
    </div>

    <div class="xl-table-scroll">
      <table>
        <thead>
          <tr>
            <th>客户端软件</th>
            <th>支持平台</th>
            <th>内核</th>
            <th>主要协议</th>
            <th>配置格式与维护说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="cl in filteredClients" :key="cl.clientId">
            <td>
              <a :href="cl.url"><strong>{{ cl.name }}</strong></a>
              <div class="xl-sub">{{ cl.paidStatus }} · {{ cl.distribution }}</div>
            </td>
            <td>{{ cl.platforms.join(' / ') }}</td>
            <td class="mono">{{ cl.cores.join(', ') }}</td>
            <td>{{ cl.protocols.join(', ') }}</td>
            <td>
              <div>{{ cl.configFormat }}</div>
              <div :class="cl.dataStatus === 'caution' ? 'xl-warn-txt' : 'xl-sub'">{{ cl.maintenanceNote }}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="margin-top: 2rem;">二、机场品牌订阅与客户端接入方式对照</h3>
    <div class="xl-compat-bar">
      <button
        v-for="opt in [
          { id: 'all', label: '全部品牌 (' + compatibility.length + ')' },
          { id: 'third-party', label: '支持第三方通用订阅' },
          { id: 'proprietary-only', label: '仅限官方专属客户端' },
          { id: 'unknown', label: '待核实接入方式' }
        ]"
        :key="opt.id"
        type="button"
        class="xl-compat-pill"
        :class="{ active: brandFilter === opt.id }"
        @click="brandFilter = opt.id"
      >
        {{ opt.label }}
      </button>
    </div>

    <div class="xl-table-scroll">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>自研客户端</th>
            <th>第三方订阅</th>
            <th>推荐兼容客户端</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in filteredBrands" :key="b.brandId">
            <td><a :href="`/brands/${b.brandId}/`"><strong>{{ b.brandName }}</strong></a></td>
            <td>{{ b.proprietaryClient === true ? '提供' : b.proprietaryClient === false ? '无' : '待核实' }}</td>
            <td>{{ b.thirdPartySubscription === true ? '支持导入' : b.thirdPartySubscription === false ? '不支持' : '待核实' }}</td>
            <td>{{ b.recommendedThirdParty.length ? b.recommendedThirdParty.join(' / ') : '—' }}</td>
            <td class="xl-sub">{{ b.notes }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.xl-compat-bar { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.xl-compat-pill {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 13px;
  cursor: pointer;
}
.xl-compat-pill.active {
  background: var(--xl-primary);
  color: #FFFFFF;
  border-color: var(--xl-primary);
}
.xl-table-scroll { overflow-x: auto; }
.xl-sub { font-size: 12px; color: var(--xl-secondary); margin-top: 2px; }
.xl-warn-txt { font-size: 12px; color: #B45309; font-weight: 600; margin-top: 2px; }
</style>
