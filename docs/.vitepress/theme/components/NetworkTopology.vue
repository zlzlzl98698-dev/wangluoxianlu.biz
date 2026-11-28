<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{
  brandId?: string;
  brandName?: string;
  mode?: 'concept' | 'observed';
}>();

const activeTab = ref<'iepl' | 'transit' | 'direct' | 'guangsu-obs'>(
  props.brandId === 'guangsu' ? 'guangsu-obs' : 'iepl'
);
const selectedRegion = ref<'all' | 'hk' | 'jp' | 'sg' | 'us'>('all');
const selectedNodeInfo = ref<{ title: string; detail: string; status: string } | null>(null);
const zoomScale = ref(1);

const topologies = {
  iepl: {
    title: 'IEPL/IPLC 跨境专线概念拓扑（技术原理示意）',
    badge: '技术原理示意 · 非单品牌实测',
    source: 'MEF EPL / ITU-T 国际专线工程架构公开资料',
    date: '2026-11-28',
    nodes: [
      { id: 'client', x: 60, y: 120, label: '用户设备', sub: 'PC / 手机 / OpenWrt', status: 'known', detail: '本地终端通过 VLESS / Trojan / Shadowsocks 封装并加密流量。' },
      { id: 'ingress', x: 240, y: 120, label: '国内接入入口', sub: '多线 BGP 机房（位置未知）', status: 'claimed', detail: '商业订阅中通常部署于广州/上海/深圳等入口节点，具体入口 IP 与机房通常不向普通订阅公开。' },
      { id: 'circuit', x: 430, y: 120, label: '跨境二层通道', sub: '品牌宣称 IEPL / IPLC', status: 'unknown', detail: '未知/待核实段：除非服务商公开运营商电路编号或双端 MTR 证据，否则无法仅靠延迟证明是否为物理 IEPL。' },
      { id: 'egress', x: 620, y: 120, label: '海外落地节点', sub: 'HK / JP / SG / US', status: 'observed', detail: '代理出口节点，决定最终出口 ASN、IP 类型（机房/商宽/住宅）与平台地区识别。' },
      { id: 'target', x: 800, y: 120, label: '目标服务', sub: 'Web / AI / 流媒体', status: 'known', detail: '实际访问目标；是否可用受落地 IP 风控与账号区域政策共同决定。' }
    ]
  },
  transit: {
    title: '公网中转（隧道转发）概念拓扑（技术原理示意）',
    badge: '技术原理示意',
    source: '公开网络路由与中继架构文档',
    date: '2026-11-28',
    nodes: [
      { id: 'client', x: 60, y: 120, label: '用户设备', sub: '客户端协议加密', status: 'known', detail: '本地发起加密连接至国内中转机。' },
      { id: 'ingress', x: 260, y: 120, label: '国内中转机', sub: 'BGP 多线服务器', status: 'claimed', detail: '利用国内机房更好的国际互联接口改善用户本地宽带直连劣质路由。' },
      { id: 'circuit', x: 450, y: 120, label: '公网加密隧道', sub: '走运营商国际公网出口', status: 'claimed', detail: '本质仍经过运营商国际公网（如 163/4837/CMI 或优化网），非物理专线隔离，晚高峰受公网负载影响。' },
      { id: 'egress', x: 640, y: 120, label: '海外落地机房', sub: '海外 VPS / 独服', status: 'observed', detail: '负责解封装并向目标互联网发起请求。' },
      { id: 'target', x: 810, y: 120, label: '目标服务', sub: '互联网服务', status: 'known', detail: '目标网站仅感知海外落地 IP。' }
    ]
  },
  direct: {
    title: '普通公网直连概念拓扑（技术原理示意）',
    badge: '技术原理示意',
    source: '公开互联网路由机制',
    date: '2026-11-28',
    nodes: [
      { id: 'client', x: 80, y: 120, label: '用户设备', sub: '家庭/移动宽带', status: 'known', detail: '直接通过本地电信/联通/移动宽带出省并进入国际出口。' },
      { id: 'isp', x: 310, y: 120, label: '本地运营商出口', sub: '163 / 4837 / CMI 或 GIA/9929', status: 'observed', detail: '可通过 MTR / Traceroute 观察去程跳点与 ASN。' },
      { id: 'egress', x: 560, y: 120, label: '海外落地节点', sub: '直连目标服务器', status: 'observed', detail: '去程与回程路由可能不对称；回程是否优化决定晚高峰体验。' },
      { id: 'target', x: 790, y: 120, label: '目标服务', sub: 'Web / AI', status: 'known', detail: '无中转节点故障风险，但极度依赖运营商直连质量。' }
    ]
  },
  'guangsu-obs': {
    title: '光速云局部观测与声明分段图（严格区分已知 ASN 与未知跨境段）',
    badge: '局部截图观测 + 未知跨境段',
    source: '2026-08-19 归档 MiaoKo 三网 62节点截图 + 品牌资料',
    date: '2026-08-19',
    nodes: [
      { id: 'client', x: 60, y: 120, label: '三网测试点', sub: '长电信 / 桂移动 / 冀联通 @2Gbps', status: 'observed', detail: '实测截图中实际观察到长沙电信、广西移动、河北联通 6线程测速；珠海联通 9Gbps 另测 VLESS 70节点。' },
      { id: 'ingress', x: 250, y: 120, label: '国内接入段', sub: '未披露入口机房 IP', status: 'unknown', detail: '未知段：截图中未展示国内接入服务器 IP 与省际路由路径。' },
      { id: 'circuit', x: 440, y: 120, label: '跨境传输段', sub: '品牌声明 IEPL / IPLC / 隧道', status: 'claimed', detail: '品牌方并存 IEPL 与 IPLC/隧道描述，无运营商端电路编号证明，按规范用虚线标注为待核实声明段。' },
      { id: 'egress', x: 635, y: 120, label: '截图观测落地 ASN', sub: 'HK AS32167 · JP/SG AS401243 · US AS138415', status: 'observed', detail: '2026-08-19 实测截图明确观测到香港 AS32167、日本/新加坡 AS401243、台湾 AS398993、美国 AS138415（商宽/机房IP）。' },
      { id: 'target', x: 820, y: 120, label: '平台解锁观测', sub: 'NF/Claude 多数可用 · Gemini 仅少数可用', status: 'observed', detail: '实测截图显示台湾 Disney+ 失败、香港 OpenAI 仅 APP、Gemini 多数失败（仅 SG/MY/TR 可用）。' }
    ]
  }
};

const currentTopo = computed(() => topologies[activeTab.value]);

const regionHighlight = computed(() => {
  const map: Record<string, string> = {
    all: '当前展示全部核心区域逻辑',
    hk: '香港焦点：光速云 2026-08-19 观测落地 AS32167（长沙电信 TLS RTT 20–31ms）',
    jp: '日本焦点：光速云 2026-08-19 观测落地 AS401243（注册地 US、广播于日本）',
    sg: '新加坡焦点：光速云 2026-08-19 观测落地 AS401243（唯一稳定通过 Gemini 测试区域之一）',
    us: '美国焦点：光速云 2026-08-19 观测落地 AS138415（受跨太平洋物理距限制 RTT 204–221ms）'
  };
  return map[selectedRegion.value];
});

function selectNode(node: { label: string; detail: string; status: string }) {
  selectedNodeInfo.value = { title: node.label, detail: node.detail, status: node.status };
}
</script>

<template>
  <div class="xl-observatory xl-topo-wrap">
    <div class="xl-topo-header">
      <div>
        <span class="xl-badge xl-badge--observed">{{ currentTopo.badge }}</span>
        <h3 class="xl-topo-title">{{ currentTopo.title }}</h3>
      </div>
      <div class="xl-topo-controls">
        <button
          v-for="tab in [
            { id: 'iepl', label: 'IEPL/IPLC 原理' },
            { id: 'transit', label: '公网中转原理' },
            { id: 'direct', label: '直连架构原理' },
            { id: 'guangsu-obs', label: '光速云观测分段' }
          ]"
          :key="tab.id"
          type="button"
          class="xl-topo-tab"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id as any; selectedNodeInfo = null"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <div class="xl-topo-toolbar">
      <div class="xl-topo-regions">
        <span>地区焦点：</span>
        <button
          v-for="reg in [
            { id: 'all', label: '全部' },
            { id: 'hk', label: '香港' },
            { id: 'jp', label: '日本' },
            { id: 'sg', label: '新加坡' },
            { id: 'us', label: '美国' }
          ]"
          :key="reg.id"
          type="button"
          class="xl-topo-pill"
          :class="{ active: selectedRegion === reg.id }"
          @click="selectedRegion = reg.id as any"
        >
          {{ reg.label }}
        </button>
      </div>
      <div class="xl-topo-zoom">
        <button type="button" class="xl-topo-pill" @click="zoomScale = Math.max(0.8, Number((zoomScale - 0.1).toFixed(1)))">-</button>
        <span class="mono">{{ Math.round(zoomScale * 100) }}%</span>
        <button type="button" class="xl-topo-pill" @click="zoomScale = Math.min(1.3, Number((zoomScale + 0.1).toFixed(1)))">+</button>
      </div>
    </div>

    <p class="xl-topo-region-note">{{ regionHighlight }}</p>

    <div class="xl-topo-canvas-scroll">
      <svg
        viewBox="0 0 920 220"
        class="xl-topo-svg"
        :style="{ transform: `scale(${zoomScale})`, transformOrigin: 'left center' }"
        role="img"
        aria-label="网络路径拓扑观察图"
      >
        <defs>
          <marker id="arrow-solid" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
          </marker>
          <marker id="arrow-dashed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
          </marker>
        </defs>

        <!-- Links between sequential nodes -->
        <template v-for="(node, idx) in currentTopo.nodes" :key="'link-' + node.id">
          <line
            v-if="idx < currentTopo.nodes.length - 1"
            :x1="node.x + 68"
            :y1="node.y"
            :x2="currentTopo.nodes[idx + 1].x - 68"
            :y2="currentTopo.nodes[idx + 1].y"
            :stroke="currentTopo.nodes[idx + 1].status === 'observed' || currentTopo.nodes[idx + 1].status === 'known' ? '#10B981' : '#F59E0B'"
            stroke-width="2.5"
            :stroke-dasharray="currentTopo.nodes[idx + 1].status === 'claimed' || currentTopo.nodes[idx + 1].status === 'unknown' ? '7 5' : undefined"
            :marker-end="currentTopo.nodes[idx + 1].status === 'observed' || currentTopo.nodes[idx + 1].status === 'known' ? 'url(#arrow-solid)' : 'url(#arrow-dashed)'"
          />
        </template>

        <!-- Nodes -->
        <g
          v-for="node in currentTopo.nodes"
          :key="node.id"
          class="xl-svg-node"
          @click="selectNode(node)"
        >
          <rect
            :x="node.x - 66"
            :y="node.y - 40"
            width="132"
            height="80"
            rx="10"
            fill="#111C33"
            :stroke="node.status === 'observed' ? '#10B981' : node.status === 'known' ? '#38BDF8' : node.status === 'claimed' ? '#F59E0B' : '#EF4444'"
            stroke-width="1.8"
          />
          <circle
            :cx="node.x - 50"
            :cy="node.y - 22"
            r="4"
            :fill="node.status === 'observed' ? '#10B981' : node.status === 'known' ? '#38BDF8' : node.status === 'claimed' ? '#F59E0B' : '#EF4444'"
          />
          <text :x="node.x" y="99" text-anchor="middle" fill="#F8FAFC" font-size="12.5" font-weight="700">
            {{ node.label }}
          </text>
          <text :x="node.x" y="122" text-anchor="middle" fill="#94A3B8" font-size="10.2">
            {{ node.sub.slice(0, 18) }}
          </text>
          <text :x="node.x" y="144" text-anchor="middle" :fill="node.status === 'unknown' ? '#FCA5A5' : '#64748B'" font-size="9.5">
            {{ node.status === 'observed' ? '实线·已观测' : node.status === 'known' ? '已知端点' : node.status === 'claimed' ? '虚线·品牌声明' : '未知·未披露' }}
          </text>
        </g>
      </svg>
    </div>

    <div v-if="selectedNodeInfo" class="xl-obs-card xl-topo-inspector">
      <strong>节点说明 · {{ selectedNodeInfo.title }}</strong>
      <p>{{ selectedNodeInfo.detail }}</p>
    </div>
    <div v-else class="xl-topo-hint">
      提示：点击上方任意拓扑节点可查看该路径节段的技术定义与证据边界说明。
    </div>

    <div class="xl-topo-legend">
      <span><i class="xl-leg-line xl-leg-solid"></i> 实线：已知端点或截图已观测节段</span>
      <span><i class="xl-leg-line xl-leg-dashed"></i> 虚线：来源声明但未经独立电路核实</span>
      <span><i class="xl-dot xl-dot--err"></i> 未知段：显式标注未披露路径</span>
      <span class="mono">来源：{{ currentTopo.source }} · 日期：{{ currentTopo.date }}</span>
    </div>
  </div>
</template>

<style scoped>
.xl-topo-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}
.xl-topo-title {
  margin: 8px 0 0 !important;
  font-size: 16px;
}
.xl-topo-controls, .xl-topo-toolbar, .xl-topo-regions, .xl-topo-zoom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.xl-topo-toolbar {
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 12.5px;
  color: var(--xl-obs-muted);
}
.xl-topo-tab, .xl-topo-pill {
  background: var(--xl-obs-surface);
  color: var(--xl-obs-text);
  border: 1px solid var(--xl-obs-border);
  border-radius: 6px;
  padding: 5px 10px;
  font-size: 12.5px;
  cursor: pointer;
}
.xl-topo-tab.active, .xl-topo-pill.active {
  background: var(--xl-primary);
  border-color: #6366F1;
  color: #FFFFFF;
}
.xl-topo-region-note {
  font-size: 12.5px;
  color: #38BDF8;
  margin: 0 0 10px;
}
.xl-topo-canvas-scroll {
  overflow-x: auto;
  padding: 6px 0;
}
.xl-topo-svg {
  width: 100%;
  min-width: 720px;
  height: auto;
  display: block;
}
.xl-svg-node {
  cursor: pointer;
}
.xl-svg-node:hover rect {
  filter: brightness(1.15);
}
.xl-topo-inspector {
  margin-top: 10px;
  font-size: 13.5px;
}
.xl-topo-inspector p {
  margin: 6px 0 0;
  color: var(--xl-obs-muted);
}
.xl-topo-hint {
  font-size: 12.5px;
  color: var(--xl-obs-muted);
  margin-top: 8px;
}
.xl-topo-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--xl-obs-border);
  font-size: 12px;
  color: var(--xl-obs-muted);
}
.xl-leg-line {
  display: inline-block;
  width: 20px;
  height: 0;
  vertical-align: middle;
  margin-right: 4px;
}
.xl-leg-solid { border-top: 2px solid #10B981; }
.xl-leg-dashed { border-top: 2px dashed #F59E0B; }
</style>
