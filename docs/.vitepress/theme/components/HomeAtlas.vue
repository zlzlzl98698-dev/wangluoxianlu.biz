<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  brands,
  routeTypes,
  carriers,
  regions,
  testRecords,
  geoQuestions,
  getBrandPricing,
  getBrandImages,
  statusLabel
} from '../utils/data';
import BrandCard from './BrandCard.vue';
import RankingTable from './RankingTable.vue';
import CompatibilityMatrix from './CompatibilityMatrix.vue';
import NetworkTopology from './NetworkTopology.vue';
import AffiliateCTA from './AffiliateCTA.vue';

const archiveFilter = ref<'all' | 'measured' | 'claimed' | 'conflict'>('all');
const brandSearch = ref('');

const filteredArchive = computed(() => {
  return brands.filter((b) => {
    const imgs = getBrandImages(b.brandId).length;
    if (archiveFilter.value === 'measured') return imgs > 0;
    if (archiveFilter.value === 'claimed') return imgs === 0 && b.dataStatus !== 'conflict';
    if (archiveFilter.value === 'conflict') return b.dataStatus === 'conflict';
    return true;
  }).slice(0, 12);
});

const filteredBrandsList = computed(() => {
  const q = brandSearch.value.trim().toLowerCase();
  const ordered = [...brands].sort((a, b) => a.displayOrder - b.displayOrder);
  if (!q) return ordered;
  return ordered.filter((b) =>
    b.brandName.toLowerCase().includes(q) ||
    b.claimedNetworkTypes.some((r) => r.toLowerCase().includes(q)) ||
    b.protocols.some((p) => p.toLowerCase().includes(q))
  );
});

const guangsu = computed(() => brands.find((b) => b.brandId === 'guangsu')!);
const guangsuPlans = computed(() => getBrandPricing('guangsu').slice(0, 5));
</script>

<template>
  <div class="xl-home-atlas" data-pagefind-body>
    <!-- 2. 线路类型快速入口 -->
    <section class="xl-sec">
      <div class="xl-sec-head">
        <h2>线路类型与骨干网络快速入口</h2>
        <a href="/routes/">查看全部线路百科 →</a>
      </div>
      <div class="xl-quick-chips">
        <a v-for="item in [
          { name: 'IEPL 专线', url: '/routes/iepl/', tag: '二层专线' },
          { name: 'IPLC 专线', url: '/routes/iplc/', tag: '点对点电路' },
          { name: 'BGP 线路', url: '/routes/bgp/', tag: '三层路由' },
          { name: 'CN2 GIA', url: '/network/carriers/cn2-gia/', tag: 'AS4809 精品' },
          { name: 'CMI / CMIN2', url: '/network/carriers/cmin2/', tag: '移动国际网' },
          { name: '三网优化', url: '/network/carriers/', tag: '组合策略' },
          { name: '直连线路', url: '/routes/direct-vs-transit/', tag: '公网直连' },
          { name: '中转线路', url: '/routes/direct-vs-transit/', tag: '中继转发' }
        ]" :key="item.name" :href="item.url" class="xl-qchip">
          <strong>{{ item.name }}</strong>
          <span>{{ item.tag }}</span>
        </a>
      </div>
    </section>

    <!-- 3. 九宫格核心专题 -->
    <section class="xl-sec xl-sec--alt">
      <div class="xl-sec-head">
        <h2>九大核心技术专题导航</h2>
        <span class="xl-sec-sub">覆盖技术原理、节点资源、证据档案与商业选择</span>
      </div>
      <div class="xl-grid-3">
        <a v-for="box in [
          { title: '专线百科', url: '/routes/', desc: 'IEPL、IPLC、BGP、直连与中转工作原理、费用构成与核实方法。' },
          { title: '运营商线路', url: '/network/carriers/', desc: '电信163/CN2 GIA、联通4837/9929、移动CMI/CMIN2与ASN实测观测。' },
          { title: '全球节点', url: '/regions/', desc: '香港、日本、新加坡、台湾、美国、韩国、欧洲与东南亚地区数据库。' },
          { title: '线路比较', url: '/compare/', desc: 'IEPL vs IPLC、CN2 GT vs GIA、地区延迟与机场品牌同口径对照。' },
          { title: '专线机场', url: '/recommend/', desc: '按线路声明、实测截图、客户端与预算多条件筛选服务商。' },
          { title: '机场品牌', url: '/brands/', desc: '33家机场品牌独立档案、全周期套餐原表与客观局限披露。' },
          { title: '网络测速', url: '/lab/', desc: '2026-08-11 16家原始PNG批次与 2026-08-19 光速云三网实测分析。' },
          { title: '客户端', url: '/clients/', desc: 'Windows/Android/iOS/macOS/Linux/OpenWrt 通用客户端与兼容性矩阵。' },
          { title: '故障排查', url: '/troubleshooting/', desc: '节点超时、晚高峰卡顿、DNS错误、订阅失败与虚假专线核查。' }
        ]" :key="box.title" :href="box.url" class="xl-card xl-hub-card">
          <h3>{{ box.title }}</h3>
          <p>{{ box.desc }}</p>
        </a>
      </div>
    </section>

    <!-- 4. 全球节点地区索引 -->
    <section class="xl-sec">
      <div class="xl-sec-head">
        <h2>全球节点地区索引</h2>
        <a href="/regions/">进入全球节点数据库 →</a>
      </div>
      <div class="xl-grid-4">
        <a v-for="reg in regions" :key="reg.regionId" :href="reg.url" class="xl-card xl-reg-mini">
          <span class="xl-reg-m">{{ reg.macroRegion }}</span>
          <strong>{{ reg.name }}</strong>
          <span class="mono xl-reg-e">{{ reg.englishName }}</span>
        </a>
      </div>
    </section>

    <!-- 5. 线路技术关系图（概念层级分离） -->
    <section class="xl-sec xl-sec--alt">
      <div class="xl-sec-head">
        <h2>网络层级关系：不混淆电路、路由、协议与 IP</h2>
        <a href="/network/topology/">打开完整网络拓扑系统 →</a>
      </div>
      <div class="xl-grid-4">
        <div class="xl-card">
          <span class="xl-badge xl-badge--observed">Layer 1/2 传输电路</span>
          <h3>IEPL / IPLC / 公网</h3>
          <p>决定跨境物理或二层通道隔离度，普通代理用户通常无法仅凭延迟独立证实。</p>
        </div>
        <div class="xl-card">
          <span class="xl-badge xl-badge--observed">Layer 3 路由与运营商</span>
          <h3>BGP / CN2 GIA / 9929</h3>
          <p>控制去程与回程选路，可通过 ASN（如 AS4809/AS9929）与 MTR 观察部分跳点。</p>
        </div>
        <div class="xl-card">
          <span class="xl-badge xl-badge--vendor">应用层代理协议</span>
          <h3>VLESS / Trojan / SS</h3>
          <p>客户端与节点之间的加密握手协议；使用 VLESS 不代表底层一定部署了 IEPL。</p>
        </div>
        <div class="xl-card">
          <span class="xl-badge xl-badge--vendor">出口 IP 与客户端</span>
          <h3>原生/商宽 IP & 软件</h3>
          <p>影响流媒体与 AI 风控；实测中不少宣称原生 IP 的节点在 ASN 栏显示为商宽/机房 IP。</p>
        </div>
      </div>
      <NetworkTopology />
    </section>

    <!-- 6. IEPL 与 IPLC 核心比较 -->
    <section class="xl-sec">
      <div class="xl-sec-head">
        <h2>IEPL 与 IPLC 核心技术比较</h2>
        <a href="/compare/iepl-vs-iplc/">阅读完整对比分析 →</a>
      </div>
      <div class="xl-table-scroll">
        <table>
          <thead>
            <tr>
              <th>比较维度</th>
              <th>IEPL（国际以太网专线）</th>
              <th>IPLC（国际私人租用线路）</th>
              <th>普通 BGP / 隧道中转</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>技术本质</strong></td>
              <td>基于以太网帧透传的二层跨境专网</td>
              <td>传统点对点 TDM/SDH/OTN 私有电路</td>
              <td>三层公网 BGP 路由或加密隧道转发</td>
            </tr>
            <tr>
              <td><strong>典型业务</strong></td>
              <td>云数据中心互联、多分支企业以太网</td>
              <td>银行/金融高频交易、固定点对点专网</td>
              <td>通用互联网接入、多线容灾与中继加速</td>
            </tr>
            <tr>
              <td><strong>商业机场常见问题</strong></td>
              <td colspan="2">用户购入的是“多租户共享复用入口”，真实速度受入口带宽与同时在线人数限制</td>
              <td>易受晚高峰国际公网出口拥塞与 QoS 波动影响</td>
            </tr>
            <tr>
              <td><strong>核实门槛</strong></td>
              <td colspan="2">仅凭延迟、IP 归属或节点名称均无法独立证伪/证实</td>
              <td>可通过端到端 Traceroute 观测主要公网 ASN</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 7. 运营商网络知识库 -->
    <section class="xl-sec xl-sec--alt">
      <div class="xl-sec-head">
        <h2>运营商骨干网与实测观测 ASN 库</h2>
        <a href="/network/carriers/">查看全部运营商与 ASN →</a>
      </div>
      <div class="xl-grid-3">
        <div v-for="c in carriers.slice(0, 6)" :key="c.carrierId" class="xl-card">
          <div class="xl-c-top">
            <strong>{{ c.name }}</strong>
            <span class="mono xl-c-asn">{{ c.asn.join(' / ') }}</span>
          </div>
          <p class="xl-c-desc">{{ c.networkDescription }}</p>
        </div>
      </div>
    </section>

    <!-- 8. 网络线路档案库 -->
    <section class="xl-sec">
      <div class="xl-sec-head">
        <h2>网络线路证据档案库（按证据状态筛选）</h2>
        <a href="/route-reports/">查看全部 33 家线路档案 →</a>
      </div>
      <div class="xl-filter-row">
        <button v-for="f in [
          { id: 'all', label: '全部档案' },
          { id: 'measured', label: '含实测截图证据' },
          { id: 'claimed', label: '仅有品牌声明/历史资料' },
          { id: 'conflict', label: '存在数据冲突' }
        ]" :key="f.id" type="button" class="xl-pill" :class="{ active: archiveFilter === f.id }" @click="archiveFilter = f.id as any">
          {{ f.label }}
        </button>
      </div>
      <div class="xl-grid-4">
        <a v-for="b in filteredArchive" :key="b.brandId" :href="`/brands/${b.slug}/`" class="xl-card xl-arch-item">
          <div class="xl-arch-top">
            <strong>{{ b.brandName }}</strong>
            <span class="xl-badge" :class="statusLabel(b.dataStatus).cls">{{ statusLabel(b.dataStatus).text.split('·')[0] }}</span>
          </div>
          <p>{{ b.routeClaimSummary.slice(0, 56) }}…</p>
          <span class="mono xl-arch-meta">截图 {{ getBrandImages(b.brandId).length }} 张 · 协议 {{ b.protocols[0] }}</span>
        </a>
      </div>
    </section>

    <!-- 9. 历史性能报告 -->
    <section class="xl-sec xl-sec--alt">
      <div class="xl-sec-head">
        <h2>历史测速与可用性实测报告</h2>
        <a href="/lab/">进入性能测试实验室 →</a>
      </div>
      <div class="xl-observatory">
        <p class="xl-obs-lead">
          本站严格保留原始测试批次日期、测试后端（如珠海联通 5Gbps/9Gbps、长沙电信 2Gbps、广西移动 2Gbps、河北联通 2Gbps）及失败节点记录，不将单日不同时刻的快照直接排座次。
        </p>
        <div class="xl-grid-3">
          <div v-for="t in testRecords.slice(0, 6)" :key="t.testId" class="xl-obs-card">
            <span class="xl-badge" :class="statusLabel(t.dataStatus).cls">{{ statusLabel(t.dataStatus).text.split('·')[0] }}</span>
            <h4 style="margin: 8px 0 4px;">{{ t.brandName }}</h4>
            <div class="mono" style="font-size: 12px; color: #38BDF8;">{{ t.testDate }}</div>
            <p style="font-size: 12.5px; color: #CBD5E1; margin: 6px 0 0;">
              {{ t.isp }} {{ t.baselineBandwidth }} · {{ t.protocol }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 10. 专线机场排行榜（筛选器） -->
    <section class="xl-sec">
      <div class="xl-sec-head">
        <h2>专线与机场资料筛选对比表</h2>
        <a href="/recommend/rankings/">打开完整排行榜系统 →</a>
      </div>
      <RankingTable />
    </section>

    <!-- 11. 主推光速云品牌专项展示 -->
    <section class="xl-sec xl-sec--alt">
      <div class="xl-sec-head">
        <h2>第一商业主推品牌：光速云专项档案</h2>
        <a href="/brands/guangsu/">查看万字深度评测与三网截图 →</a>
      </div>
      <div class="xl-card xl-gs-feature">
        <div class="xl-gs-top">
          <div class="xl-gs-id">
            <img :src="guangsu.logo!" alt="光速云 Logo" width="60" height="60" loading="lazy" />
            <div>
              <span class="xl-badge xl-badge--observed">商业主推 · 2020年记录 · 6张实测截图</span>
              <h3>光速云（IEPL/IPLC 定位 · 自研+第三方订阅）</h3>
            </div>
          </div>
          <a href="/brands/guangsu/route-report/" class="xl-btn xl-btn--outline">线路证据专题 →</a>
        </div>
        <p>{{ guangsu.introduction }}</p>
        <div class="xl-table-scroll">
          <table>
            <thead><tr><th>主要套餐</th><th>周期</th><th>价格</th><th>流量</th><th>说明</th></tr></thead>
            <tbody>
              <tr v-for="p in guangsuPlans" :key="p.planId">
                <td><strong>{{ p.planName }}</strong></td>
                <td>{{ p.billingCycle }}</td>
                <td class="mono">¥{{ p.priceCny }}</td>
                <td class="mono">{{ p.trafficGb }} GB</td>
                <td>{{ p.trafficResetRule }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <AffiliateCTA brand-id="guangsu" label="前往光速云注册（优惠码 AMM）" />
      </div>
    </section>

    <!-- 12. 全部机场品牌数据库 -->
    <section class="xl-sec">
      <div class="xl-sec-head">
        <h2>全部机场品牌数据库（{{ brands.length }} 家）</h2>
        <input v-model="brandSearch" type="search" class="xl-input" placeholder="快速过滤品牌名、协议或线路..." aria-label="过滤机场品牌" />
      </div>
      <div class="xl-grid-3">
        <BrandCard v-for="b in filteredBrandsList" :key="b.brandId" :brand-id="b.brandId" />
      </div>
    </section>

    <!-- 13. 客户端兼容性查询 -->
    <section class="xl-sec xl-sec--alt">
      <div class="xl-sec-head">
        <h2>客户端与品牌订阅兼容性矩阵</h2>
        <a href="/clients/">进入六大平台客户端库 →</a>
      </div>
      <CompatibilityMatrix />
    </section>

    <!-- 14. AI 与流媒体可用性 -->
    <section class="xl-sec">
      <div class="xl-sec-head">
        <h2>AI 工具与流媒体可用性专题</h2>
        <a href="/services/">查看完整平台与地区测试说明 →</a>
      </div>
      <div class="xl-grid-3">
        <a href="/services/chatgpt/" class="xl-card xl-hub-card"><h3>ChatGPT / Claude / Gemini</h3><p>基于 2026-08-19 实测截图，揭示香港仅APP、Gemini 仅新加坡等少量节点可用的真实差异。</p></a>
        <a href="/services/netflix/" class="xl-card xl-hub-card"><h3>Netflix / Disney+ / YouTube</h3><p>记录台湾节点 Disney+ 失败、SG/TW 出现 YouTube 送中(CN) 等真实跨区识别现象。</p></a>
        <a href="/services/tiktok/" class="xl-card xl-hub-card"><h3>TikTok 跨区与运营说明</h3><p>收录光速云 70节点及灵动云 60节点 TikTok 失败记录，不承诺任意节点必然可用。</p></a>
      </div>
    </section>

    <!-- 15. 十二大线路实用工具 -->
    <section class="xl-sec xl-sec--alt">
      <div class="xl-sec-head">
        <h2>12 个网络线路实用工具</h2>
        <a href="/tools/">进入实用工具中心 →</a>
      </div>
      <div class="xl-grid-4">
        <a v-for="tool in [
          ['网络线路选择助手', '/tools/route-selector/'],
          ['IEPL 与 IPLC 比较器', '/tools/iepl-vs-iplc/'],
          ['地区节点选择助手', '/tools/region-selector/'],
          ['线路品牌查询', '/tools/route-brand-lookup/'],
          ['多品牌线路比较器', '/tools/route-compare/'],
          ['线路倍率计算器', '/tools/traffic-multiplier/'],
          ['带宽单位转换器', '/tools/bandwidth-converter/'],
          ['理论下载时间计算器', '/tools/download-time/'],
          ['延迟差异计算器', '/tools/latency-compare/'],
          ['丢包率计算器', '/tools/packet-loss/'],
          ['套餐成本计算器', '/tools/plan-cost/'],
          ['线路证据检查清单', '/tools/route-checklist/']
        ]" :key="tool[1]" :href="tool[1]" class="xl-card xl-tool-mini">
          <strong>{{ tool[0] }}</strong>
          <span>立即使用 →</span>
        </a>
      </div>
    </section>

    <!-- 16 & 17. 最新技术文章、故障诊断与风险知识 -->
    <section class="xl-sec">
      <div class="xl-grid-2">
        <div class="xl-surface">
          <h3>最新深度百科与品牌研究</h3>
          <ul class="xl-link-list">
            <li><a href="/routes/iepl/evidence/">如何核实机场宣称的 IEPL 专线是否属实？</a></li>
            <li><a href="/compare/network/cn2-gt-vs-gia/">CN2 GT 与 CN2 GIA 架构及晚高峰差异详解</a></li>
            <li><a href="/brands/xiaoming/">小明Cloud 深度评测：365天总流量陷阱与重复测速审计</a></li>
            <li><a href="/brands/lingdong/">灵动云档案：60测速/60解锁真实异常全记录</a></li>
            <li><a href="/guides/how-to-read-speedtest/">如何看懂 MAI-TEST-BOT 与喵速测速截图指标？</a></li>
          </ul>
        </div>
        <div class="xl-surface">
          <h3>故障排查与消费避坑重点</h3>
          <ul class="xl-link-list">
            <li><a href="/troubleshooting/high-latency/">节点延迟突然升高：本地宽带、入口还是落地原因？</a></li>
            <li><a href="/troubleshooting/peak-hour-slowdown/">晚高峰卡顿诊断：从 BDP、丢包与复用比排查</a></li>
            <li><a href="/risk/fake-iepl-claims/">虚假专线与“原生住宅 IP”宣传常见话术拆解</a></li>
            <li><a href="/risk/refund-and-annual-risks/">为何新手应警惕低价三年付与不可退款规则？</a></li>
            <li><a href="/risk/client-download-security/">客户端下载安全：NekoBox Google Play 仿冒警告与校验</a></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 18. FAQ、编辑标准、来源说明与 Footer -->
    <section class="xl-sec xl-sec--alt">
      <div class="xl-sec-head">
        <h2>常见问题（Answer-First FAQ）与编辑标准</h2>
        <a href="/editorial-standards/">查看完整编辑与核实标准 →</a>
      </div>
      <div class="xl-grid-2">
        <div v-for="q in geoQuestions.slice(0, 6)" :key="q.qId" class="xl-card">
          <h3 style="margin-top: 0; font-size: 15.5px;">{{ q.question }}</h3>
          <p style="font-size: 13.5px; color: #475569; margin: 6px 0;">{{ q.answerFirst }}</p>
          <a :href="q.targetUrl" style="font-size: 13px; font-weight: 600;">阅读详文 →</a>
        </div>
      </div>

      <footer class="xl-site-footer" data-pagefind-ignore="all">
        <div class="xl-footer-cols">
          <div>
            <strong>网络线路 (wangluoxianlu.biz)</strong>
            <p>独立中文网络线路技术百科、全球节点数据库与商业服务透明度档案。推广链接均有明确披露，绝不以推广关系替代技术核实。</p>
          </div>
          <div>
            <strong>核心栏目</strong>
            <div class="xl-footer-links">
              <a href="/recommend/">机场推荐</a>
              <a href="/pricing/">价格套餐</a>
              <a href="/brands/">机场品牌</a>
              <a href="/vpn/">VPN与加速器</a>
              <a href="/clients/">客户端</a>
              <a href="/services/">AI与流媒体</a>
              <a href="/network/">线路与节点</a>
              <a href="/guides/">使用教程</a>
              <a href="/troubleshooting/">故障排查</a>
              <a href="/risk/">风险与替代</a>
            </div>
          </div>
          <div>
            <strong>规范与治理</strong>
            <div class="xl-footer-links">
              <a href="/about/">关于本站</a>
              <a href="/editorial-standards/">编辑标准</a>
              <a href="/verification-methodology/">线路核实方法</a>
              <a href="/data-sources/">数据来源说明</a>
              <a href="/affiliate-disclosure/">推广披露</a>
              <a href="/privacy/">隐私政策</a>
              <a href="/terms/">使用条款</a>
              <a href="/corrections/">数据更正入口</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  </div>
</template>

<style scoped>
.xl-home-atlas { width: 100%; }
.xl-sec {
  max-width: 1360px;
  margin: 0 auto;
  padding: 36px 24px;
}
.xl-sec--alt {
  background: var(--xl-surface);
  max-width: 100%;
  border-top: 1px solid var(--xl-border);
  border-bottom: 1px solid var(--xl-border);
}
.xl-sec--alt > * {
  max-width: 1360px;
  margin-left: auto;
  margin-right: auto;
}
.xl-sec-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.xl-sec-head h2 {
  margin: 0;
  font-size: 1.45rem;
  font-weight: 700;
  border: none;
  padding: 0;
}
.xl-sec-sub { font-size: 13.5px; color: var(--xl-secondary); }
.xl-quick-chips {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}
@media (max-width: 768px) {
  .xl-quick-chips { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.xl-qchip {
  background: #FFFFFF;
  border: 1px solid var(--xl-border);
  border-radius: 10px;
  padding: 12px 14px;
  text-decoration: none !important;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.xl-qchip:hover { border-color: var(--xl-primary); }
.xl-qchip strong { color: var(--xl-text); font-size: 14.5px; }
.xl-qchip span { font-size: 12px; color: var(--xl-accent); font-weight: 600; }
.xl-hub-card { text-decoration: none !important; }
.xl-hub-card h3 { margin: 0 0 6px; font-size: 16.5px; color: var(--xl-text); }
.xl-hub-card:hover h3 { color: var(--xl-primary); }
.xl-hub-card p { margin: 0; font-size: 13.5px; color: var(--xl-secondary); line-height: 1.55; }
.xl-reg-mini { text-decoration: none !important; display: flex; flex-direction: column; gap: 3px; }
.xl-reg-m { font-size: 11.5px; color: var(--xl-accent); font-weight: 600; }
.xl-reg-mini strong { font-size: 16px; color: var(--xl-text); }
.xl-reg-e { font-size: 12px; color: var(--xl-secondary); }
.xl-table-scroll { overflow-x: auto; }
.xl-c-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.xl-c-asn { font-size: 12px; color: var(--xl-primary); }
.xl-c-desc { margin: 8px 0 0; font-size: 13px; color: #475569; line-height: 1.55; }
.xl-filter-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.xl-pill {
  border: 1px solid var(--xl-border);
  background: var(--xl-surface);
  border-radius: 999px;
  padding: 5px 13px;
  font-size: 13px;
  cursor: pointer;
}
.xl-pill.active { background: var(--xl-primary); color: #FFFFFF; border-color: var(--xl-primary); }
.xl-arch-item { text-decoration: none !important; display: flex; flex-direction: column; gap: 6px; }
.xl-arch-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; color: var(--xl-text); }
.xl-arch-item p { margin: 0; font-size: 12.5px; color: #475569; line-height: 1.5; flex: 1; }
.xl-arch-meta { font-size: 11.5px; color: var(--xl-secondary); }
.xl-obs-lead { margin: 0 0 14px; font-size: 13.5px; color: var(--xl-obs-muted); }
.xl-gs-feature { background: #FFFFFF; }
.xl-gs-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 10px; }
.xl-gs-id { display: flex; align-items: center; gap: 12px; }
.xl-gs-id img { border-radius: 10px; border: 1px solid var(--xl-border); object-fit: cover; }
.xl-gs-id h3 { margin: 4px 0 0; font-size: 18px; }
.xl-tool-mini { text-decoration: none !important; display: flex; justify-content: space-between; align-items: center; }
.xl-tool-mini strong { font-size: 14px; color: var(--xl-text); }
.xl-tool-mini span { font-size: 12.5px; color: var(--xl-primary); font-weight: 600; }
.xl-link-list { margin: 10px 0 0; padding-left: 18px; line-height: 1.9; font-size: 14px; }
.xl-site-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--xl-border);
}
.xl-footer-cols {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr;
  gap: 24px;
  font-size: 13.5px;
}
@media (max-width: 768px) {
  .xl-footer-cols { grid-template-columns: 1fr; }
}
.xl-footer-cols p { color: var(--xl-secondary); line-height: 1.6; margin: 8px 0 0; }
.xl-footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin-top: 8px;
}
.xl-footer-links a {
  color: var(--xl-secondary);
  text-decoration: none;
}
.xl-footer-links a:hover { color: var(--xl-primary); text-decoration: underline; }
</style>
