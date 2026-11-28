<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, regions, getBrandPricing, getBrandImages } from '../utils/data';
import { trackEvent } from '../utils/analytics';
import RouteCompare from './RouteCompare.vue';

const props = defineProps<{
  toolId:
    | 'route-selector'
    | 'iepl-vs-iplc'
    | 'region-selector'
    | 'route-brand-lookup'
    | 'route-compare'
    | 'traffic-multiplier'
    | 'bandwidth-converter'
    | 'download-time'
    | 'latency-compare'
    | 'packet-loss'
    | 'plan-cost'
    | 'route-checklist';
}>();

// 1. Route Selector state
const selScenario = ref<'office-ai' | 'streaming' | 'router' | 'budget'>('office-ai');
const selClient = ref<'any' | 'third-party' | 'proprietary'>('third-party');
const selBudget = ref<number>(30);

const selectorResults = computed(() => {
  trackEvent('route_selector_complete', { scenario: selScenario.value, client: selClient.value, budget: selBudget.value });
  return brands.filter((b) => {
    if (selClient.value === 'third-party' && b.thirdPartySubscription !== true) return false;
    if (selClient.value === 'proprietary' && b.thirdPartySubscription !== false) return false;
    const plans = getBrandPricing(b.brandId);
    const minMonthly = plans.filter((p) => p.billingCycle === 'monthly').map((p) => p.priceCny);
    if (minMonthly.length && Math.min(...minMonthly) > selBudget.value) return false;
    if (selScenario.value === 'router' && b.thirdPartySubscription === false) return false;
    return b.tier !== 'tier3-archive-only';
  }).slice(0, 8);
});

// 2. IEPL vs IPLC comparator state
const ieplFocus = ref<'flexibility' | 'isolation' | 'cost' | 'verification'>('flexibility');

// 3. Region selector state
const regNeed = ref<'low-latency' | 'ai' | 'streaming' | 'eu-ecom'>('low-latency');
const regMatched = computed(() => {
  const map: Record<string, string[]> = {
    'low-latency': ['hong-kong', 'taiwan', 'korea', 'japan'],
    ai: ['united-states', 'japan', 'singapore', 'taiwan'],
    streaming: ['hong-kong', 'japan', 'united-states', 'singapore'],
    'eu-ecom': ['europe', 'southeast-asia', 'united-states']
  };
  return regions.filter((r) => map[regNeed.value].includes(r.regionId));
});

// 4. Route brand lookup
const lookupQuery = ref('');
const lookupMatched = computed(() => {
  const q = lookupQuery.value.trim().toLowerCase();
  if (!q) return brands.slice(0, 12);
  return brands.filter((b) =>
    b.brandName.toLowerCase().includes(q) ||
    b.brandId.toLowerCase().includes(q) ||
    b.claimedNetworkTypes.some((t) => t.toLowerCase().includes(q)) ||
    b.protocols.some((p) => p.toLowerCase().includes(q))
  );
});

// 6. Traffic Multiplier
const quotaGb = ref(150);
const multiplier = ref(1);
const effectiveGb = computed(() => (multiplier.value > 0 ? Number((quotaGb.value / multiplier.value).toFixed(2)) : 0));

// 7. Bandwidth Converter
const bwValue = ref(100);
const bwUnit = ref<'Mbps' | 'Gbps' | 'MBps' | 'KBps'>('Mbps');
const bwMbps = computed(() => {
  if (bwUnit.value === 'Mbps') return bwValue.value;
  if (bwUnit.value === 'Gbps') return bwValue.value * 1000;
  if (bwUnit.value === 'MBps') return bwValue.value * 8;
  return (bwValue.value * 8) / 1000;
});

// 8. Download time calculator
const fileSizeGb = ref(10);
const dlSpeedMbps = ref(200);
const dlSeconds = computed(() => {
  if (dlSpeedMbps.value <= 0) return 0;
  const megabits = fileSizeGb.value * 1024 * 8;
  return Math.round(megabits / dlSpeedMbps.value);
});

// 9. Latency diff calculator
const latA = ref(25);
const latB = ref(68);
const latDiff = computed(() => Math.abs(latA.value - latB.value));

// 10. Packet loss calculator
const pkSent = ref(100);
const pkRecv = ref(97);
const pkLossPct = computed(() => {
  if (pkSent.value <= 0) return 0;
  const lost = Math.max(0, pkSent.value - Math.min(pkSent.value, pkRecv.value));
  return Number(((lost / pkSent.value) * 100).toFixed(2));
});

// 11. Plan cost calculator
const planPrice = ref(99);
const planMonths = ref(12);
const planMonthlyGb = ref(69);
const planYearlyTotalMode = ref(false);
const monthlyCostCalc = computed(() => (planMonths.value > 0 ? Number((planPrice.value / planMonths.value).toFixed(2)) : 0));
const totalGbCalc = computed(() => (planYearlyTotalMode.value ? planMonthlyGb.value : planMonthlyGb.value * planMonths.value));
const perGbCalc = computed(() => (totalGbCalc.value > 0 ? Number((planPrice.value / totalGbCalc.value).toFixed(3)) : 0));

// 12. Route evidence checklist
const checks = ref({
  hasContractOrAsn: false,
  hasMultiIspTest: false,
  hasPeakHourSample: false,
  hasProtocolMatch: false,
  hasMonthlyTrial: false
});
const checkScore = computed(() => Object.values(checks.value).filter(Boolean).length);

function markComplete(extra: Record<string, unknown> = {}) {
  trackEvent('tool_complete', { toolId: props.toolId, ...extra });
}
</script>

<template>
  <div class="xl-tool-box">
    <!-- 1. Route Selector -->
    <div v-if="toolId === 'route-selector'" class="xl-card">
      <h3>网络线路与产品资料筛选助手</h3>
      <p class="xl-tool-note">声明：本工具基于已录入品牌声明与历史实测档案进行规则筛选，不执行远程网络探测，也不构成绝对排名。</p>
      <div class="xl-grid-3">
        <label class="xl-field-lbl">使用场景
          <select v-model="selScenario" class="xl-select">
            <option value="office-ai">跨境办公 / AI 工具访问</option>
            <option value="streaming">海外流媒体观看</option>
            <option value="router">软路由 / Clash 通用配置</option>
            <option value="budget">极简预算入门</option>
          </select>
        </label>
        <label class="xl-field-lbl">客户端需求
          <select v-model="selClient" class="xl-select">
            <option value="any">不限（专属或第三方均可）</option>
            <option value="third-party">必须支持第三方订阅 (Clash/小火箭)</option>
            <option value="proprietary">希望下载专属客户端即用</option>
          </select>
        </label>
        <label class="xl-field-lbl">月付预算上限（元/月）
          <input v-model.number="selBudget" type="number" min="5" max="1000" class="xl-input" />
        </label>
      </div>
      <div class="xl-tool-res">
        <strong>符合条件档案（{{ selectorResults.length }} 项）：</strong>
        <ul>
          <li v-for="b in selectorResults" :key="b.brandId">
            <a :href="`/brands/${b.slug}/`"><strong>{{ b.brandName }}</strong></a>
            — 声明：{{ b.claimedNetworkTypes.join('/').toUpperCase() || '未明确' }} · 原始实测图：{{ getBrandImages(b.brandId).length }} 张
          </li>
        </ul>
      </div>
    </div>

    <!-- 2. IEPL vs IPLC -->
    <div v-else-if="toolId === 'iepl-vs-iplc'" class="xl-card">
      <h3>IEPL 与 IPLC 技术条件对比器</h3>
      <div class="xl-tool-tabs">
        <button type="button" class="xl-tab-btn" :class="{ active: ieplFocus === 'flexibility' }" @click="ieplFocus = 'flexibility'">架构与扩展性</button>
        <button type="button" class="xl-tab-btn" :class="{ active: ieplFocus === 'isolation' }" @click="ieplFocus = 'isolation'">隔离与抖动特征</button>
        <button type="button" class="xl-tab-btn" :class="{ active: ieplFocus === 'cost' }" @click="ieplFocus = 'cost'">商业定价影响</button>
        <button type="button" class="xl-tab-btn" :class="{ active: ieplFocus === 'verification' }" @click="ieplFocus = 'verification'">普通用户核实限制</button>
      </div>
      <div class="xl-surface">
        <p v-if="ieplFocus === 'flexibility'"><strong>IEPL（国际以太网专线）</strong>基于二层以太网透传与灵活速率分级，更适合数据中心互联与多节点调度；<strong>IPLC（国际私人租用线路）</strong>偏传统点对点 TDM/OTN 电路，开通与扩容周期较长。</p>
        <p v-else-if="ieplFocus === 'isolation'">理论上 <strong>IPLC</strong> 具备固定物理/时隙路径，抖动极小；<strong>IEPL</strong> 虽属二层隔离，但实际商业机场往往将多个用户复用在同一条专线入口上，最终体验仍受总并发与入口带宽限制。</p>
        <p v-else-if="ieplFocus === 'cost'">两者均显著高于普通 BGP 公网带宽。当看到 ¥5.6/月 甚至更低价格宣称“全节点不限速 IEPL/IPLC”时，应充分意识其背后可能存在高复用或混合公网中转。</p>
        <p v-else><strong>共同核实限制：</strong>代理客户端看到的延迟、下载速度与落地 ASN 均无法直接证明国内到海外这一段究竟是真 IEPL、真 IPLC 还是普通公网隧道。</p>
      </div>
    </div>

    <!-- 3. Region selector -->
    <div v-else-if="toolId === 'region-selector'" class="xl-card">
      <h3>全球节点地区选择助手</h3>
      <label class="xl-field-lbl">主要业务需求：
        <select v-model="regNeed" class="xl-select" @change="markComplete({ regNeed })">
          <option value="low-latency">最低跨境延迟 / 亚太实时交互</option>
          <option value="ai">OpenAI / Claude / Gemini 原生可用环境</option>
          <option value="streaming">Netflix / Disney+ / YouTube 流媒体</option>
          <option value="eu-ecom">欧洲 / 东南亚跨境电商站点</option>
        </select>
      </label>
      <div class="xl-grid-2" style="margin-top: 12px;">
        <a v-for="r in regMatched" :key="r.regionId" :href="r.url" class="xl-surface" style="text-decoration: none; color: inherit;">
          <strong>{{ r.name }} ({{ r.englishName }})</strong>
          <p style="font-size: 13px; margin: 6px 0 0;">{{ r.latencyContext }}</p>
          <p style="font-size: 12.5px; color: var(--xl-secondary); margin: 4px 0 0;">注意：{{ r.serviceNotes }}</p>
        </a>
      </div>
    </div>

    <!-- 4. Brand lookup -->
    <div v-else-if="toolId === 'route-brand-lookup'" class="xl-card">
      <h3>线路与机场品牌快速查询</h3>
      <input v-model="lookupQuery" type="search" class="xl-input" style="width: 100%; margin-bottom: 12px;" placeholder="输入品牌名（如 光速云、灵动云）、线路（IEPL、IPLC、三网优化）或协议（VLESS）..." />
      <div class="xl-table-scroll">
        <table>
          <thead><tr><th>品牌</th><th>声明线路</th><th>协议</th><th>截图证据</th><th>档案</th></tr></thead>
          <tbody>
            <tr v-for="b in lookupMatched" :key="b.brandId">
              <td><strong>{{ b.brandName }}</strong></td>
              <td>{{ b.claimedNetworkTypes.join(', ').toUpperCase() || '未标注' }}</td>
              <td>{{ b.protocols.join(' / ') }}</td>
              <td class="mono">{{ getBrandImages(b.brandId).length }} 张</td>
              <td><a :href="`/brands/${b.slug}/`">查看详情 →</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 5. Multi-brand compare -->
    <div v-else-if="toolId === 'route-compare'">
      <RouteCompare />
    </div>

    <!-- 6. Traffic multiplier -->
    <div v-else-if="toolId === 'traffic-multiplier'" class="xl-card">
      <h3>线路倍率实际可用流量计算器</h3>
      <div class="xl-grid-2">
        <label class="xl-field-lbl">套餐标称流量（GB）<input v-model.number="quotaGb" type="number" min="1" class="xl-input" @input="markComplete()" /></label>
        <label class="xl-field-lbl">目标节点倍率（如 1 / 1.5 / 2 / 3）<input v-model.number="multiplier" type="number" min="0.1" step="0.1" class="xl-input" @input="markComplete()" /></label>
      </div>
      <div class="xl-surface" style="margin-top: 12px;">
        <strong>实际可传输原始数据量：</strong>
        <span class="mono xl-big-num">{{ effectiveGb }} GB</span>
        <p class="xl-tool-note">计算公式：实际可用流量 = 套餐额度 ÷ 节点倍率。</p>
      </div>
    </div>

    <!-- 7. Bandwidth converter -->
    <div v-else-if="toolId === 'bandwidth-converter'" class="xl-card">
      <h3>网络带宽单位换算器（Mbps / Gbps / MB/s）</h3>
      <div class="xl-grid-2">
        <label class="xl-field-lbl">输入数值<input v-model.number="bwValue" type="number" min="0" class="xl-input" @input="markComplete()" /></label>
        <label class="xl-field-lbl">输入单位
          <select v-model="bwUnit" class="xl-select">
            <option value="Mbps">Mbps（兆比特/秒）</option>
            <option value="Gbps">Gbps（吉比特/秒）</option>
            <option value="MBps">MB/s（兆字节/秒，测速软件常见）</option>
            <option value="KBps">KB/s（千字节/秒）</option>
          </select>
        </label>
      </div>
      <div class="xl-grid-4 mono" style="margin-top: 12px;">
        <div class="xl-surface"><span>Mbps</span><strong class="xl-big-num">{{ bwMbps.toFixed(2) }}</strong></div>
        <div class="xl-surface"><span>Gbps</span><strong class="xl-big-num">{{ (bwMbps / 1000).toFixed(4) }}</strong></div>
        <div class="xl-surface"><span>MB/s</span><strong class="xl-big-num">{{ (bwMbps / 8).toFixed(2) }}</strong></div>
        <div class="xl-surface"><span>KB/s</span><strong class="xl-big-num">{{ ((bwMbps / 8) * 1000).toFixed(0) }}</strong></div>
      </div>
    </div>

    <!-- 8. Download time -->
    <div v-else-if="toolId === 'download-time'" class="xl-card">
      <h3>理论下载耗时计算器</h3>
      <div class="xl-grid-2">
        <label class="xl-field-lbl">文件大小（GB，按 1024MB 计）<input v-model.number="fileSizeGb" type="number" min="0.1" step="0.5" class="xl-input" /></label>
        <label class="xl-field-lbl">有效稳定下载带宽（Mbps）<input v-model.number="dlSpeedMbps" type="number" min="1" class="xl-input" /></label>
      </div>
      <div class="xl-surface" style="margin-top: 12px;">
        <strong>理想无协议开销理论耗时：</strong>
        <span class="mono xl-big-num">{{ Math.floor(dlSeconds / 60) }} 分 {{ dlSeconds % 60 }} 秒</span>
        <p class="xl-tool-note">真实下载还会受到 TLS 握手、TCP 窗口（高 RTT 如美国节点会受 BDP 限制）与服务端限速影响。</p>
      </div>
    </div>

    <!-- 9. Latency diff -->
    <div v-else-if="toolId === 'latency-compare'" class="xl-card">
      <h3>节点延迟差异计算器</h3>
      <div class="xl-grid-2">
        <label class="xl-field-lbl">样本 A 延迟（ms）<input v-model.number="latA" type="number" min="0" class="xl-input" /></label>
        <label class="xl-field-lbl">样本 B 延迟（ms）<input v-model.number="latB" type="number" min="0" class="xl-input" /></label>
      </div>
      <div class="xl-surface" style="margin-top: 12px;">
        <strong>绝对差值：</strong><span class="mono xl-big-num">{{ latDiff }} ms</span>
        <p class="xl-tool-note">提醒：请仅在同测速工具、同协议口径（同为 TLS RTT 或同为 ICMP Ping）下比较两个延迟样本。</p>
      </div>
    </div>

    <!-- 10. Packet loss -->
    <div v-else-if="toolId === 'packet-loss'" class="xl-card">
      <h3>网络丢包率计算器</h3>
      <div class="xl-grid-2">
        <label class="xl-field-lbl">发送数据包总数（Sent）<input v-model.number="pkSent" type="number" min="1" class="xl-input" /></label>
        <label class="xl-field-lbl">成功接收包数（Received）<input v-model.number="pkRecv" type="number" min="0" class="xl-input" /></label>
      </div>
      <div class="xl-surface" style="margin-top: 12px;">
        <strong>计算丢包率：</strong>
        <span class="mono xl-big-num">{{ pkLossPct }}%</span>
        <p class="xl-tool-note">正常线路通常低于 0.5%；连续超过 2%–5% 将明显诱发网页重传卡顿或实时语音断续。</p>
      </div>
    </div>

    <!-- 11. Plan cost -->
    <div v-else-if="toolId === 'plan-cost'" class="xl-card">
      <h3>套餐折算月价与每 GB 成本计算器</h3>
      <div class="xl-grid-3">
        <label class="xl-field-lbl">套餐总支付价（元）<input v-model.number="planPrice" type="number" min="1" class="xl-input" /></label>
        <label class="xl-field-lbl">有效月数（月付=1，年付=12）<input v-model.number="planMonths" type="number" min="1" class="xl-input" /></label>
        <label class="xl-field-lbl">{{ planYearlyTotalMode ? '整周期总流量（GB）' : '每月重置流量（GB）' }}<input v-model.number="planMonthlyGb" type="number" min="1" class="xl-input" /></label>
      </div>
      <label style="display: inline-flex; align-items: center; gap: 8px; margin-top: 10px; font-size: 13.5px;">
        <input v-model="planYearlyTotalMode" type="checkbox" />
        该套餐为「全年总流量包」（如小明Cloud 365天套餐，非每月重置）
      </label>
      <div class="xl-grid-3 mono" style="margin-top: 12px;">
        <div class="xl-surface"><span>折合月均成本</span><strong class="xl-big-num">¥{{ monthlyCostCalc }}/月</strong></div>
        <div class="xl-surface"><span>周期总可用流量</span><strong class="xl-big-num">{{ totalGbCalc }} GB</strong></div>
        <div class="xl-surface"><span>每 GB 单价</span><strong class="xl-big-num">¥{{ perGbCalc }}/GB</strong></div>
      </div>
    </div>

    <!-- 12. Route evidence checklist -->
    <div v-else-if="toolId === 'route-checklist'" class="xl-card">
      <h3>专线声明与线路证据核查清单</h3>
      <p class="xl-tool-note">逐项勾选您已确认的证据项，评估当前信息距离“可信判断”的完备程度：</p>
      <div class="xl-chk-list">
        <label><input v-model="checks.hasContractOrAsn" type="checkbox" /> 已确认不仅靠节点名称判断，且检查了落地 ASN 与 IP 类型</label>
        <label><input v-model="checks.hasMultiIspTest" type="checkbox" /> 已查看与自己本地运营商（电信/联通/移动）一致的测试记录</label>
        <label><input v-model="checks.hasPeakHourSample" type="checkbox" /> 已观察 20:00–23:00 晚高峰时段表现，而非只看凌晨/下午单次图</label>
        <label><input v-model="checks.hasProtocolMatch" type="checkbox" /> 已确认所需客户端与品牌实际协议一致（如 Clash/小火箭是否受支持）</label>
        <label><input v-model="checks.hasMonthlyTrial" type="checkbox" /> 先通过小额月付试错，未在无独立证据前直接购买高额三年付</label>
      </div>
      <div class="xl-surface" style="margin-top: 12px;">
        <strong>核查完成度：</strong><span class="mono xl-big-num">{{ checkScore }} / 5</span>
        <p class="xl-tool-note">{{ checkScore >= 4 ? '已具备较理性的决策前提，仍建议关注退款与续费规则。' : '建议先补齐剩余核查项再决定是否长期投入。' }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.xl-tool-box { margin: 1rem 0; }
.xl-tool-note { font-size: 13px; color: var(--xl-secondary); margin: 6px 0 12px; }
.xl-field-lbl { display: flex; flex-direction: column; gap: 5px; font-size: 13.5px; font-weight: 600; }
.xl-tool-res { margin-top: 14px; font-size: 14px; }
.xl-tool-res ul { margin: 8px 0 0; padding-left: 18px; }
.xl-tool-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.xl-tab-btn {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  border-radius: 6px;
  padding: 5px 11px;
  font-size: 13px;
  cursor: pointer;
}
.xl-tab-btn.active { background: var(--xl-primary); color: #FFFFFF; border-color: var(--xl-primary); }
.xl-big-num { display: block; font-size: 20px; color: var(--xl-primary); margin-top: 4px; }
.xl-table-scroll { overflow-x: auto; }
.xl-chk-list { display: flex; flex-direction: column; gap: 10px; font-size: 14px; }
.xl-chk-list label { display: flex; align-items: center; gap: 8px; cursor: pointer; }
</style>
