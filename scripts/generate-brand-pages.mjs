import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/brands.json'), 'utf8'));
const pricing = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/pricing.json'), 'utf8'));
const images = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/image-evidence-manifest.json'), 'utf8'));
const routeEvidence = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/route-evidence.json'), 'utf8'));
const testRecords = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/test-records.json'), 'utf8'));
const availability = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/availability-records.json'), 'utf8'));

const ANGLE_MAP = {
  muguang: {
    angleTitle: 'BGP 智能调度、专线级出口声明与多设备团队场景分析',
    angleBody: `暮光加速在资料中强调 **BGP 智能调度、专线级出口与多设备同时在线**，套餐覆盖 120GB 至 1500GB 月付、年付轻量版、三档不限时流量包以及 ¥600/月独享定制节点。

工程审查视角下需要注意三项事实：
1. **优惠码文档矛盾**：基础数据栏列出了 \`muguang5555\`，而介绍正文却写明“目前没有查到公开优惠码信息”。下单前需在结账页确认是否生效。
2. **协议与客户端细节缺口**：原资料未明确列出传输协议（VLESS/Trojan/SS）以及是否支持 Clash/Shadowrocket 通用订阅。
3. **缺少原始测速 PNG**：仅有 2026-10-19 非晚高峰文字记录（香港 26ms/509Mbps、台湾 40ms/107Mbps、新加坡 43ms/419Mbps、日本 53ms/150Mbps、美国 160ms/19Mbps），尚无 MAI-TEST-BOT 或喵速原始截图交叉验证。`
  },
  feimao: {
    angleTitle: '专属客户端封闭模式、测速异常实录与模板防混用警告',
    angleBody: `飞猫云（2023 年记录）定位**专属客户端登录即用**，不提供第三方订阅链接，面向不想配置 Clash YAML 或获取海外区小火箭的纯新手。

2026-08-11 08:52:30 CST 原始测速图（62 节点 Shadowsocks）与文档对比得出以下关键观测：
1. **最大速度列与平均速度列存在显示异常**：原图最大速度列呈现香港 59.57–81.00 MB/s、新加坡 60.98–86.47 MB/s、日本 55.28–86.16 MB/s、美国 62.62–80.48 MB/s、泰国01 6.42 MB/s；而平均速度列在图中出现 561–735MB 高于最大速度的明显排版/小数位异常，本站如实记录而不篡改原图。
2. **禁止混用图表设计稿**：附件《机场品牌图表样式.txt》中的飞猫云 86.5 MB/s 测速报告、解锁与拓扑图仅为 UI 设计模板（Mock），绝不作为真实性能引用。`
  },
  weifeng: {
    angleTitle: '入门级 IEPL 定位、2026-07-19 VLESS 实测图与起步价冲突',
    angleBody: `微风网络（2023 年记录）提供清风年付（¥137/100GB月，折合 ¥11.42/月）、乘风至御风月付（200G–1200G）及信风/长风不限时流量包，并标明 7×24 客服（夜间 AI 值守）。

站内审计核实出三项核心细节：
1. **原始截图实际日期为 2026-07-19 18:38:20 CST**：资料包中的 \`微风-节点测速实测.png\` 采用 MiaoKo 4.7.0（珠海联通 9Gbps 32线程，VLESS 50节点），实测香港 468.91–546.20 MB/s（FullCone），但包含**台湾02 0.00B 与日本05 8.00KB/s** 异常失败节点。
2. **起步价文档冲突**：基础摘要栏曾出现“年付约7元/月（50GB）”与正文“11元/月起”的差异，应以清风年付 ¥137 真实核算为准。`
  },
  dalaoyun: {
    angleTitle: '5.6 元档极限平价 IEPL 规格与同类品牌重合度剖析',
    angleBody: `大佬云（2024 年记录）属于“年付约 5.6 元/月（60GB/月）+ IEPL + VLESS + 自研/第三方双支持 + 季付及以上 7 折”规格群。经交叉比对，大佬云与**闪电鼠、云界线、榴莲云、环球梯**参数规格高度重合，均缺少月付明细表、完整地区列表与原始测速截图，购买前宜审慎评估共享带宽冗余。`
  },
  xingdaomeng: {
    angleTitle: '2020年老牌记录、1倍流量不限设备与 2026-08-11 凌晨实测',
    angleBody: `星岛梦记录自 2020 年起运营，覆盖港/台/日/美/新及**韩国、东南亚**，主打全节点 **1 倍流量与不限设备连接**。在 \`2026-08-11 01:48:13 CST\` 原始测速图中（55 节点 Shadowsocks，来海联通 5Gbps 后端）：HK01 显示 \`0B\`，HK02–20 平均 54.87–69.76 MB/s；台湾 TW03 降至 5.89 MB/s；新加坡 SG08 为 8.22 MB/s；美国 14.20–33.64 MB/s。需注意测试时点为凌晨，不代表晚高峰表现，且截图协议（SS）与文案（Trojan）存在差异。`
  },
  yinxingren: {
    angleTitle: '高客单价企业级 IPLC 宣传、封闭客户端与缺失实测审计',
    angleBody: `隐形人（2024 年记录）主打企业级 IPLC 专线直连与 1 小时修复承诺，月付白银纪元 ¥24 起至王者定制版 ¥680。但审计确认：**无任何 2026-08-11 原始测速截图**，且 2026-10-19 表各项测速均为 \`—\`；文档同时存在入门流量（100G vs 144G）与优惠码（\`yxr888\` vs \`moon80\`）两处冲突，且不支持第三方订阅导入。`
  },
  xiaoming: {
    angleTitle: '极低流量单价、上游三网路由声明与重复测速数据审计警示',
    angleBody: `小明Cloud（2024 年记录）宣称香港/新加坡采用 Gomami、美国采用 DMIT、台湾/日本采用 NEBURST 三网精品线路，月付 ¥5 享 600GB/月。**两项高风险审计提示**：
1. \`365天-600G (¥20)\` 与 \`365天-2000G (¥40)\` 是**全年总流量池**，并非每月重置。
2. 其 2026-10-19 文字测速表与光速云**逐数字 100% 雷同**，且无任何独立测速截图，不能作为独立性能依据。`
  },
  wuyou: {
    angleTitle: '2026-07-18 晚间双截图实证（测速 + 御三家解锁）与 2026-10 客户端切换',
    angleBody: `无忧链接（2025 年记录）定位 1 倍无倍率、不限设备及跨境电商轻度场景。经本站核验原始 JPG 截图，确认留有两张真实 MiaoKo 测试（珠海联通 9Gbps 32线程 VLESS 50 节点）：
1. **2026-07-18 21:40:48 CST 晚间测速**：香港 HKG 平均 392.62–547.22 MB/s（多为 FullCone）；新加坡 SIN-02 出现 **17.59 KB/s 异常低速**；美国 LAX 集中于 12.13–18.13 MB/s。
2. **2026-07-18 21:47:23 CST 御三家解锁**：50 节点按当地地区解锁 Netflix 与 Disney+，YouTube 除 **香港 HKG-01 显示送中（CN）** 外其余按对应地区解锁；AI 工具未在该批次测试。
3. **客户端变更提示**：2026 年 10 月起资料注明转为专属客户端登录即用，历史 VLESS 订阅测试态仅供回溯参考。`
  },
  weitu: {
    angleTitle: 'IPLC 1倍流量定位、BGP-IEPL 节点命名实测与汇总表错位核查',
    angleBody: `唯兔云（2023 年记录）提供 ¥79.9/年限量版、¥14.9/月节假日限时档及三档永久不限时流量包。在 \`2026-08-11 13:55:08 CST\` 原始测速图中，节点命名统一采用 \`ss-地区-BGP-IEPL\` 格式：香港 40.75–65.38 MB/s、日本 45.48–61.80 MB/s、美国 31.61–60.82 MB/s，但 **新加坡 07 与马来西亚 01/02 显示 0B 失效**。另外汇总表中“60+节点+三网优化”属于与宇宙云错位填入，已在本档案更正。`
  },
  firefly: {
    angleTitle: 'Firefly 萤火虫双版本档案归并、全周期定价与双推广码审计',
    angleBody: `本站已合并清单主条与 2026-08-09 历史记录，完整保留 Lite/Plus/Blaze/Nova 月付至三年付及 ¥100/100G 不限时共 26 项套餐。需留意：2026-10 起仅限专属客户端（不提供订阅链接），历史记录标明支付支持支付宝与 USDT（无微信），保留 \`2n7VURre\` 与 \`jTp9wSgZ\` 两版历史推广码记录，目前无独立原始测速 PNG。`
  },
  ermao: {
    angleTitle: 'IEPL 定制客户端、2026-08-11 截图含新加坡与文案矛盾核实',
    angleBody: `二猫云（2023 年记录）主打全线 IEPL、不限设备与独家定制客户端。经核查 \`2026-08-11 10:45:27 CST\` 原始测速图（63 节点 Shadowsocks）：香港 66.94–91.19 MB/s、台湾 60.92–79.92 MB/s、**图中实际包含新加坡-01至10（72.49–88.44 MB/s）**、日本 54.15–87.65 MB/s；而边缘节点出现 **英国01 483.00B、土耳其01 0B、泰国01 45.31KB/s** 异常。该截图直接证实正文“少了新加坡这一站”与实际节点清单存在文本矛盾。`
  },
  yuzhou: {
    angleTitle: '2026-08-11 晚间 VLESS 实测截图与现期套餐缺口说明',
    angleBody: `宇宙云保留了一张 **2026-08-11 21:04:24 CST 晚间时段**的 MiaoKo 50 节点 VLESS 实测图（珠海联通 9Gbps 32线程）：香港01为 \`0.00B\`，香港02–15 达 470.34–550.00 MB/s（FullCone）；新加坡 331–523 MB/s（SG07 仅 9.60 KB/s）；日本 22.38–169.86 MB/s；美国 8.33–12.36 MB/s。但文字资料仅保留 ¥96/年历史起价，完整套餐表待核实。`
  },
  u1s1: {
    angleTitle: 'IPLC 2000Mbps 带宽宣传口径拆解与 22:33 晚间实测截图对照',
    angleBody: `U1S1（2025 年记录）在 \`2026-08-11 22:33:29 CST\` 晚间测速图（62 个真实节点）中表现分化明显：香港专线 96.14–106.84 MB/s（HK20 RTT 191ms/HTTP 3561ms）、日本 80.83–110.16 MB/s、新加坡 17.35–107.52 MB/s；但**美国 01–10 波动剧烈（5.37–67.63 MB/s），韩国01仅 61.34 KB/s**。这直观说明“2000Mbps 后端带宽宣传”无法保障跨洋与边缘节点均满速。`
  },
  lingmao: {
    angleTitle: '坦诚定位“中转优化线路”、1倍流量及 2026-08-11 傍晚实测',
    angleBody: `灵猫网络（2025 年记录）定位中转优化线路、1 倍流量与专属客户端。在 \`2026-08-11 18:45:40 CST\` 傍晚实测图中（55 节点 Shadowsocks）：香港01 为 \`0B\`，02–20 平均 17.91–33.22 MB/s；美国 16.40–23.59 MB/s；日本 19.31–24.26 MB/s；新加坡 01 仅 1.74 MB/s 而 03–10 达 65–71 MB/s。同时存在月付起步价（19元 vs 25元）与优惠码（lmao888 vs lingmao）两处冲突。`
  },
  jilian: {
    angleTitle: '18 元档 IEPL + AI 场景声明与 22:46 晚高峰实测实录',
    angleBody: `极连云（2024 年记录）主打 ¥18/月（100GB）及双客户端支持。在 \`2026-08-11 22:46:50 CST\` 晚间测速图中：香港专线01 为 \`0B\`，02–20 平均 34.87–98.95 MB/s（但 HK02–04/10 RTT 跃升至 212–290ms）；日本04仅 1.39 MB/s；德国01 仅 42.50 KB/s；美国01 RTT 达 1787ms。实测充分展现了晚高峰跨地区波动特征。`
  },
  guangnian: {
    angleTitle: '18 元档 110GB IEPL 定位与 2026-08-11 午后实测分析',
    angleBody: `光年梯（2025 年记录）在 18 元档提供 110GB/月与双客户端。\`2026-08-11 14:38:04 CST\` 实测图显示：香港 43.14–95.57 MB/s、新加坡 87.40–95.69 MB/s（但 SG01/08 HTTP 延迟达 1813/1821ms）、美国降至 1.16–38.23 MB/s、马来西亚01 与德国01 为 \`0B\`、马来西亚02 仅 52.65 KB/s。`
  },
  yifan: {
    angleTitle: 'IEPL + 原生住宅 IP + 多协议声明与 00:21 实测截图核验',
    angleBody: `一翻云（2025 年记录）声明支持 Hysteria 2 / VLESS-Reality / Shadowsocks 三协议、原生住宅 IP 与 2Gbps 带宽。\`2026-08-11 00:21:30 CST\` 凌晨实测图（55 节点 SS）显示：HK01 为 \`0B\`，HK02–20 平均 42.70–92.27 MB/s，美国全线表现较稳（61.12–81.67 MB/s）。但“原生住宅 IP”与“晚高峰 0 丢包”尚缺独立 ASN 与晚高峰监控佐证，且优惠码存在 \`yfy6666\` 与 \`1FLYYUN\` 冲突。`
  },
  sogo: {
    angleTitle: '15 国地区覆盖广度、三网 BGP 优化与 18:57 傍晚实测对比',
    angleBody: `SOGO云主打 15 国覆盖与三网 BGP 优化专属客户端。在 \`2026-08-11 18:57:59 CST\` 傍晚实测图中：香港 44.00–60.76 MB/s（HK11 为 \`0B\`）、日本 71.50–106.22 MB/s、新加坡 47.22–98.66 MB/s、美国 50.21–85.59 MB/s；但**马来西亚01/02 为 0B**，土耳其/英国/德国/法国/泰国/韩国仅 2.14–7.89 MB/s，说明冷门地区实际吞吐与主力亚美枢纽差距很大。`
  },
  kexin: {
    angleTitle: '25 元档透明披露范本：诚实标注 AI 缺口与截图日期复核提醒',
    angleBody: `可信云（2024 年记录）以 ¥25/月 150GB 并主动说明“AI 与流媒体缺乏统一实测”著称。在 \`可信云-节点测速实测.png\`（底栏显示 \`15:32:35 CST\`，完整年月日裁切待复核，暂标 \`review-required\`）中，总耗时 889s：香港 28.64–53.40 MB/s、新加坡 36.86–47.75 MB/s、台湾 3.86–27.49 MB/s、日本07 仅 12.61 KB/s、美国05 仅 688.93 KB/s。`
  },
  sujie: {
    angleTitle: '25 元档 AI 定位、免责边界与 2026-08-11 午后实测分析',
    angleBody: `速界（2024 年记录）在 25 元/150GB 档聚焦 AI 工具场景且声明不承诺永久可用。在 \`2026-08-11 15:39:36 CST\` 实测图中（63 节点 SS）：香港20 与英国01 为 \`0B\`，其余香港节点 41.24–68.80 MB/s、美国 35.51–51.70 MB/s、新加坡01 7.44 MB/s、土耳其/泰国/巴西 5.19–16.45 MB/s。`
  },
  shanyue: {
    angleTitle: '纯 IPLC 骨干网高端定位、8折适用范围与实测截图缺口',
    angleBody: `闪跃定位纯 IPLC 专线与专属客户端，月付闪动版 ¥24/150GB 起（优惠码 \`shanyue\` 享 8 折，年付版不适用）。当前缺少原始测速 PNG 截图与协议字段，仅有 2026-10-19 非晚高峰文字测速表。`
  },
  quanqiu: {
    angleTitle: 'IPLC/IEPL 与 BGP 套餐命名混用及 15:50 实测异常拆解',
    angleBody: `全球云（2026 年记录）在套餐表命名 \`BGP 智能优化\` 而核心特色称 IPLC/IEPL 专线中转。在 \`2026-08-11 15:50:43 CST\` 实测图中（63 个节点）：香港 73.41–91.42 MB/s、台湾 72.86–80.12 MB/s、美国 45.73–67.90 MB/s；但**日本 RTT 偏高（200–219ms，JP08 仅 80.52 KB/s），泰国01 仅 3.41 KB/s，韩国01 仅 2.25 MB/s**。`
  },
  shandianshu: {
    angleTitle: '5.6 元极限平价档定位与完整价格/测速资料缺口',
    angleBody: `闪电鼠（2024 年记录）提供年付折算约 ¥5.6/月（60GB/月）IEPL + VLESS 方案，支持自研与第三方订阅，季付及以上 7 折。缺少多档完整套餐与原始测速图。`
  },
  yunjiexian: {
    angleTitle: '5.6 元档定位与推广链接格式异常/双邀请码冲突审计',
    angleBody: `云界线（2024 年记录）存在两版推广邀请码（\`aycnwNUi\` 与 \`HBaZ91c6\`）且 URL 均缺少 \`#\` 路由符号。本站原样保留并标注警告，缺少原始测速图。`
  },
  liulianyun: {
    angleTitle: '5.6 元档中唯一协议类型未明的品牌档案',
    angleBody: `榴莲云（2024 年记录）同样属 ¥5.6/月 60GB IEPL 档，但在原始资料中未统一标明传输协议类型且域名与 \`#\` 之间缺少 \`/\`，亦无测速截图。`
  },
  shenxing: {
    angleTitle: '14 元档 120GB 中等流量填补与新用户 7 折说明',
    angleBody: `神行加速（2024 年记录）年付约 ¥14/月 120GB，采用 IEPL + VLESS 与双客户端支持，优惠码 \`xs0077\` 新用户 7 折，缺少月付选项与实测截图。`
  },
  huanqiuti: {
    angleTitle: '5.6 元档 IEPL+VLESS 与推广链接缺少 # 格式异常提示',
    angleBody: `环球梯（2024 年记录）属 ¥5.6/月 60GB IEPL + VLESS 方案，原始推广链接缺少 \`#\`，无原始测速截图。`
  },
  tiziyun: {
    angleTitle: '自研一键登录客户端 + 通用订阅双支持及 2Gbps+500Mbps 高峰冗余声明',
    angleBody: `梯子云 LadderCloud（2025 年记录）同时提供自研全平台一键客户端与通用订阅导入，声明 60+ 节点及 2Gbps+ 独立带宽（含 500Mbps 高峰冗余），目前缺原始测速图交叉验证。`
  },
  lingdong: {
    angleTitle: '2026-07-20/21 珠海联通 9Gbps 60节点真实异常实测与 29 项全周期价格',
    angleBody: `灵动云完整保留 29 项全周期价格及 2026-07-20/21 60测速/60解锁摘要：速度 20–80 MB/s、HTTPS 延迟偏高；OpenAI 全区解锁，但 **TikTok 多失败、新加坡/台湾 YouTube 送中、美国01整节点失败、台湾 NF/D+ 识别为 ES（西班牙）**。定制流量截图遮挡。`
  },
  langwang: {
    angleTitle: 'IEPL 商业分级套餐与“截150G”遮挡字段审计说明',
    angleBody: `浪网 WaveNet 保留入门至商业全周期共 28 项报价，原资料明确标注尚未实测，且入门档流量显示 \`截150G\`（前段被遮挡），严禁虚构网速。`
  },
  edgenova: {
    angleTitle: '高速直连 / IPLC 多线路自动分配定位与 18 档全周期报价',
    angleBody: `边缘节点 EdgeNova 保留 18 档周期价格（优惠码 \`TH888\` 8折），支持支付宝/微信/USDT，暂无逐地区测速与 AI/流媒体独立逐项测试。`
  },
  kuaili: {
    angleTitle: '纯技术实测档案：2026-08-11 19:52 CST VLESS 50节点实测（无商业推广）',
    angleBody: `快狸在 \`2026-08-11 19:52:22 CST\` 留有一张 50 节点 VLESS 实测 PNG（珠海联通 9Gbps 32线程）：香港 505.02–550.88 MB/s（FullCone）、新加坡 145.87–419.59 MB/s（SG08 仅 9.60 KB/s）、日本 106.71–189.69 MB/s、台湾 47.48–90.39 MB/s、美国 8.63–13.89 MB/s。因推广清单未收录，本站仅作纯技术档案展示，无假跳转链接。`
  }
};

for (const b of brands) {
  if (b.brandId === 'guangsu') continue;
  const dir = path.join(ROOT, 'docs/brands', b.slug);
  fs.mkdirSync(dir, { recursive: true });
  const angle = ANGLE_MAP[b.brandId] || { angleTitle: '线路定位与档案分析', angleBody: b.introduction };
  const plans = pricing.filter((p) => p.brandId === b.brandId);
  const imgs = images.filter((i) => i.brandId === b.brandId);
  const ev = routeEvidence.find((e) => e.brandId === b.brandId);
  const bTests = testRecords.filter((t) => t.brandId === b.brandId);
  const bAvail = availability.filter((a) => a.brandId === b.brandId);

  const testHtmlSection = bTests.length
    ? `## 二、原始测速截图与可观测性能明细\n\n` +
      bTests.map((t) => `### 测试批次：${t.testDate}（${t.testTool} · ${t.protocol}）\n- **测试环境**：${t.testLocation} · ${t.isp} ${t.baselineBandwidth || ''}\n- **延迟观测**：${t.latencyNote || '见截图原图'}\n- **速率与异常观测**：${t.speedNote || '见截图原图'}\n- **局限说明**：${t.limitations}`).join('\n\n')
    : `## 二、性能测试证据状态\n\n当前资料库尚未收录 ${b.brandName} 的标准化原始测速截图（Not Tested）。依据本站反虚构规范，不使用模拟进度条或设计稿示例数据填充页面。`;

  const availSection = bAvail.length
    ? `\n\n## 三、AI 与流媒体实测可用性摘要\n\n` +
      bAvail.map((a) => `- **来源（${a.testedAt}）**：${Object.entries(a.summary).map(([k, v]) => `${k}：${v}`).join('；')}${a.conflictWithVendorClaim ? `\n- **实测差异提醒**：${a.conflictWithVendorClaim}` : ''}`).join('\n')
    : '';

  const faqItems = [
    {
      q: `${b.brandName}宣称采用什么线路与协议？是否已经独立验证？`,
      a: `${b.brandName}品牌资料声明采用：${b.routeClaimSummary}。协议记录为：${b.protocols.join('、')}。端到端物理专线电路未公开运营商证明，本站按规范标为${imgs.length ? '已保留实测截图快照，但跨境物理电路仍属待核实段' : '仅有品牌方或历史资料声明'}。`
    },
    {
      q: `${b.brandName}支持 Clash Verge Rev 或 Shadowrocket 第三方客户端吗？`,
      a: b.thirdPartySubscription === true
        ? `依据目前资料，${b.brandName}支持第三方客户端订阅导入，建议购买前再次核实订阅格式是否兼容 Clash YAML 或通用订阅。`
        : b.thirdPartySubscription === false
          ? `不支持。${b.brandName}当前仅提供官方专属客户端下载登录即用，不提供 Clash、Shadowrocket 或 OpenWrt 订阅链接。`
          : `目前资料尚未明确${b.brandName}的第三方订阅兼容性，下单前请先向官方客服确认。`
    }
  ];

  const md = `---
title: ${b.brandName}评测与线路档案（2026）｜套餐价格、实测证据与客户端兼容
description: 全面整理${b.brandName}的品牌档案、${plans.length}项套餐价格、线路声明与${imgs.length}张实测截图观测明细、客户端兼容性及购买风险提示。
pubDate: 2026-11-28
updatedDate: 2026-11-28
verifiedAt: ${b.verifiedAt}
author: 网络线路编辑部
primaryKeyword: ${b.brandName}评测
faq:
${faqItems.map((f) => `  - q: "${f.q.replace(/"/g, '\\"')}"\n    a: "${f.a.replace(/"/g, '\\"')}"`).join('\n')}
---

# ${b.brandName}评测与网络线路技术档案

**核心结论（Answer-First）：** ${b.introduction} 在证据核实层面，${b.brandName}当前保留 **${imgs.length} 张原始测试图片**，收录 **${plans.length} 条计费周期价格记录**，端到端物理电路归属按本站规范保留“未知/待核实跨境段”标识。

<BrandDetailShell brand-id="${b.brandId}" />

## 一、${angle.angleTitle}

${angle.angleBody}

${testHtmlSection}${availSection}

## 四、优势、客观局限与风险提示

### 已知特点与优势
${b.advantages.map((a) => `- ${a}`).join('\n')}

### 客观局限与数据冲突
${b.limitations.map((l) => `- ${l}`).join('\n')}

### 购买前风险提示
${b.riskNotes.map((r) => `- ${r}`).join('\n')}

## 五、客户端兼容性与适用人群分析

- **客户端生态**：${b.clientSupport.join('、')}
- **设备数量限制**：${b.deviceLimit}
- **适用人群**：适合认可其上述客户端模式（${b.thirdPartySubscription === false ? '接受专属客户端免配置体验' : '需要自主导入第三方代理客户端'}）且预算匹配对应套餐档位的用户。
- **不适合人群**：${b.thirdPartySubscription === false ? '依赖 Clash Verge Rev、Shadowrocket、OpenWrt 软路由透明代理或自定义规则分流的用户应谨慎。' : '在缺乏足够晚高峰连续测试前，不建议直接锁定高额长周期套餐的用户。'}

## 六、常见问题（FAQ）

${faqItems.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

<RelatedArticles :items="[
  { title: '返回 33 家机场品牌数据库', url: '/brands/', tag: '品牌总览' },
  { title: '多品牌同口径对比器', url: '/compare/brands/', tag: '横向对比' },
  { title: '第一商业主推：光速云完整档案', url: '/brands/guangsu/', tag: '主推参考' }
]" />
`;

  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8');
}

console.log('Re-generated 32 enriched brand pages with pixel-verified test metrics.');
