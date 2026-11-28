import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'data');
const KW_DIR = path.join(DATA_DIR, 'keywords');
fs.mkdirSync(KW_DIR, { recursive: true });

const brands = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'brands.json'), 'utf8'));
const baseKeywords = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'keyword-database.json'), 'utf8'));

const REVIEWED_SLUGS = new Set([
  'guangsu', 'muguang', 'feimao', 'weifeng', 'dalaoyun', 'xingdaomeng',
  'yinxingren', 'xiaoming', 'wuyou', 'weitu', 'firefly'
]);

/**
 * 全部升级的现有三级文章 + 新增高优先级 P0 长尾文章 + 品牌对比页 + 品牌评测/商业页任务映射
 * 每项严格包含第 4.4 节要求全部字段：
 * keyword, primaryKeyword, secondaryKeywords, longTailQuestions, searchIntent, audience,
 * contentType, parentTopic, parentCluster, targetUrl, articleTitle, contentOutline,
 * existingUrl, relatedArticles, relatedBrands, conversionIntent, contentPriority,
 * contentStatus, sourceRequirements, lastReviewedAt
 */
const ARTICLE_TASKS = [
  // ① 推荐集群 (P0 新增 + 既有)
  {
    keyword: '同价位机场怎么比较',
    primaryKeyword: '同价位机场如何比较',
    secondaryKeywords: ['25元机场对比', '同价格机场怎么选', '机场对比看什么'],
    longTailQuestions: ['两家都是25元月付，应该优先看延迟、倍率还是客户端？', '怎么剔除虚高宣传比较同价位品牌？'],
    searchIntent: 'Commercial Investigation',
    audience: '预算明确、在2–3家同价位品牌间犹豫的购买前用户',
    contentType: 'comparison-guide',
    parentTopic: '/recommend/',
    parentCluster: '/recommend/cost-effective/',
    targetUrl: '/recommend/articles/how-to-compare-same-price-airports/',
    articleTitle: '同价位机场怎么比较？从单GB成本、倍率、实测与设备数四步对比（2026）',
    contentOutline: ['直接结论', '一、同口径单GB折算', '二、倍率与设备并发权衡', '三、实测截图与时间窗对标', '四、¥20-¥25主流品牌实例对照', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/recommend/cost-effective/', '/compare/brands/', '/pricing/value/'],
    relatedBrands: ['guangsu', 'feimao', 'weifeng', 'wuyou'],
    conversionIntent: 'compare-to-review',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'pricing.json / test-records.json / brands.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: '机场节点数量越多越好吗',
    primaryKeyword: '机场节点数量越多越好吗',
    secondaryKeywords: ['节点数量与稳定性', '20个节点够用吗', '机场有效节点占比'],
    longTailQuestions: ['60个节点和20个节点实际体验差在哪里？', '为什么测速图里常有01/02或边缘国家0B失效？'],
    searchIntent: 'Informational',
    audience: '看宣传节点数量挑机场的新手用户',
    contentType: 'knowledge-guide',
    parentTopic: '/recommend/',
    parentCluster: '/recommend/rankings/',
    targetUrl: '/recommend/articles/node-count-vs-actual-quality/',
    articleTitle: '机场节点数量越多越好吗？从 23 条实测看有效可用率与真实冗余',
    contentOutline: ['直接结论', '一、同质化虚标节点常见手法', '二、实测数据中高频失效节点特征', '三、真正决定冗余的三项硬指标', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/recommend/rankings/', '/recommend/stable/', '/lab/latency/'],
    relatedBrands: ['guangsu', 'sogo', 'xingdaomeng'],
    conversionIntent: 'educate-to-evaluate',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'test-records.json / brands.json',
    lastReviewedAt: '2026-11-28'
  },

  // ② 价格与套餐集群
  {
    keyword: '20元以内月付机场怎么选',
    primaryKeyword: '20元以内月付机场选择条件',
    secondaryKeywords: ['20元以下真月付', '便宜月付机场限制', '15元月付机场'],
    longTailQuestions: ['20元以内的月付档通常在倍率或客户端上有什么限制？', '如何区分真正20元内月付与“年付折合月均”？'],
    searchIntent: 'Commercial Investigation',
    audience: '月预算控制在¥20以内的务实用户',
    contentType: 'pricing-guide',
    parentTopic: '/pricing/',
    parentCluster: '/pricing/cheap/',
    targetUrl: '/pricing/articles/under-20-yuan-monthly-guide/',
    articleTitle: '20元以内月付机场怎么选？门槛条件、真月付清单与成本陷阱（2026）',
    contentOutline: ['预算结论', '一、真月付vs年折算识破', '二、¥14-¥20在库真月付品牌对比', '三、客户端自由度与倍率取舍', '四、购买建议与风险边界', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/pricing/cheap/', '/pricing/monthly-vs-annual/', '/reviews/weitu/', '/reviews/wuyou/'],
    relatedBrands: ['weitu', 'wuyou', 'xiaoming', 'guangsu'],
    conversionIntent: 'pricing-to-brand',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'pricing.json / brands.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: '100GB与300GB和500GB套餐怎么选',
    primaryKeyword: '100GB、300GB与500GB机场流量怎么选',
    secondaryKeywords: ['100GB流量够用吗', '看4K视频每月多少流量', '机场流量估算'],
    longTailQuestions: ['日常查资料+偶尔看1080P每月消耗多少GB？', '什么时候应该买100GB而不是多花钱升300GB？'],
    searchIntent: 'Commercial Investigation',
    audience: '不确定该买哪一档流量包的机场买家',
    contentType: 'pricing-guide',
    parentTopic: '/pricing/',
    parentCluster: '/pricing/high-traffic/',
    targetUrl: '/pricing/articles/100gb-vs-300gb-vs-500gb/',
    articleTitle: '100GB、300GB 与 500GB 套餐够用多久？不同上网强度的真实消耗测算',
    contentOutline: ['快速对照表', '一、网页/AI/4K/下载耗流模型', '二、流量倍率对可用额度的折减', '三、全库主流阶梯档位成本对标', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/pricing/high-traffic/', '/pricing/value/', '/network/multipliers/'],
    relatedBrands: ['guangsu', 'weifeng', 'muguang'],
    conversionIntent: 'calculator-to-plan',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'pricing.json / network-glossary.json',
    lastReviewedAt: '2026-11-28'
  },

  // ③ 品牌治理与模式识别
  {
    keyword: '如何核实机场官网和运营时间',
    primaryKeyword: '如何核实机场官网真伪与运营年限',
    secondaryKeywords: ['假冒机场官网辨别', '怎么查机场开多久了', '防钓鱼镜像域名'],
    longTailQuestions: ['搜索引擎里的机场官网为什么经常是高仿站？', '新开业半年与2020年老牌在核验上差在哪里？'],
    searchIntent: 'Troubleshooting',
    audience: '担心搜到假官网或高风险短命机场的用户',
    contentType: 'verification-guide',
    parentTopic: '/brands/',
    parentCluster: '/brands/official-sites/',
    targetUrl: '/brands/articles/verify-founded-year-and-official-domain/',
    articleTitle: '如何判断机场官网是否真实及运营时间真伪？五步防伪核查方法',
    contentOutline: ['核心答案', '一、山寨钓鱼官网的四个典型破绽', '二、开业年份如何与历史记录交叉比对', '三、本库缺域名与历史记录说明', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/brands/official-sites/', '/risk/brand-status/', '/risk/client-download-security/'],
    relatedBrands: ['guangsu', 'xingdaomeng', 'kuaili'],
    conversionIntent: 'verify-to-official',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'brands.json / affiliate-links.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: '自研客户端和第三方客户端哪个好',
    primaryKeyword: '自研专属客户端与第三方订阅机场优缺点对比',
    secondaryKeywords: ['机场专属客户端限制', '不支持Clash的机场能买吗', '通用订阅链接重要性'],
    longTailQuestions: ['全封闭专属客户端在软路由和iOS端有哪些麻烦？', '新手买双持（兼顾自研与Clash）品牌有什么好处？'],
    searchIntent: 'Comparison',
    audience: '纠结买极简自研端还是开放第三方订阅的用户',
    contentType: 'comparison-guide',
    parentTopic: '/brands/',
    parentCluster: '/brands/reviews/',
    targetUrl: '/brands/articles/proprietary-client-vs-third-party-pros-cons/',
    articleTitle: '自研专属客户端 vs 第三方通用订阅：新手易用性与长期自由度深度比较',
    contentOutline: ['比较结论', '一、核心能力十维对比表', '二、11家一线品牌的端侧阵营划分', '三、不同设备生态与换机场迁移成本', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/brands/reviews/', '/recommend/beginner/', '/clients/'],
    relatedBrands: ['guangsu', 'feimao', 'wuyou', 'xingdaomeng'],
    conversionIntent: 'compare-to-brand',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'brands.json / clients.json',
    lastReviewedAt: '2026-11-28'
  },

  // ④ VPN与加速器
  {
    keyword: 'VPN协议对比WireGuard与VLESS',
    primaryKeyword: 'WireGuard、OpenVPN与VLESS/Shadowsocks协议核心区别',
    secondaryKeywords: ['VPN协议哪个快', '为什么国际VPN在内地容易断', '传输协议特征对比'],
    longTailQuestions: ['WireGuard速度很快为什么在复杂跨境环境下仍频繁被限？', 'VLESS/Trojan与传统IPSec相比解决什么痛点？'],
    searchIntent: 'Informational',
    audience: '想搞懂底层加密传输协议差异的技术使用者',
    contentType: 'knowledge-guide',
    parentTopic: '/vpn/',
    parentCluster: '/vpn/vs-airport/',
    targetUrl: '/vpn/articles/vpn-protocols-comparison/',
    articleTitle: 'WireGuard、OpenVPN 与 VLESS/Shadowsocks 协议层核心差异全解',
    contentOutline: ['概念结论', '一、三代传输协议栈定位比较', '二、抗主动探测、开销与移动端漫游', '三、协议只是环节之一：不等于专线本身', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/vpn/vs-airport/', '/vpn/reviews/', '/routes/iepl/'],
    relatedBrands: ['guangsu', 'weifeng', 'wuyou'],
    conversionIntent: 'educate-only',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'clients.json / vpn-products.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: 'VPN与代理客户端能同时运行吗',
    primaryKeyword: 'VPN、游戏加速器与代理客户端能否同时运行与冲突排查',
    secondaryKeywords: ['加速器与Clash冲突', '公司VPN和梯子冲突', '双TUN路由打架'],
    longTailQuestions: ['同时打开企业VPN和Clash TUN为什么会全部断网？', '如何靠端口分流或进程白名单实现有限共存？'],
    searchIntent: 'How-to',
    audience: '同时开公司内网VPN/游戏加速器和代理客户端的办公及玩家用户',
    contentType: 'howto-guide',
    parentTopic: '/vpn/',
    parentCluster: '/vpn/accelerator/',
    targetUrl: '/vpn/articles/vpn-and-proxy-coexistence-conflict/',
    articleTitle: 'VPN、游戏加速器与代理客户端能同时开吗？路由表接管冲突与解决思路',
    contentOutline: ['适用与结论', '一、系统代理 vs 虚拟网卡TUN为什么冲突', '二、公司内网VPN并存绕过步骤', '三、游戏加速器与节点职责边界', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/vpn/accelerator/', '/guides/tun-and-fake-ip/', '/troubleshooting/proxy-and-startup/'],
    relatedBrands: [],
    conversionIntent: 'solve-to-guides',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'clients.json',
    lastReviewedAt: '2026-11-28'
  },

  // ⑤ 客户端软件
  {
    keyword: 'Clash Verge Rev TUN模式怎么设置',
    primaryKeyword: 'Clash Verge Rev TUN模式开启与Service Mode故障修复',
    secondaryKeywords: ['Clash Verge TUN无法开启', 'Service Mode安装失败', 'UWP应用不走代理'],
    longTailQuestions: ['为什么开了系统代理，终端命令或部分桌面软件仍不走节点？', '安装 Service Mode 服务提示失败怎么办？'],
    searchIntent: 'How-to',
    audience: '使用 Windows/macOS Clash Verge Rev 需要接管全流量的用户',
    contentType: 'howto-guide',
    parentTopic: '/clients/',
    parentCluster: '/clients/clash-verge-rev/',
    targetUrl: '/clients/articles/clash-verge-rev-tun-setup/',
    articleTitle: 'Clash Verge Rev TUN 模式与 Service Mode 开启实操指南与权限排障',
    contentOutline: ['适用前提', '一、TUN模式原理与开启前置条件', '二、Service Mode安装与内核授权步骤', '三、验证接管成功与常见回退操作', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/clients/clash-verge-rev/', '/guides/tun-and-fake-ip/', '/troubleshooting/proxy-and-startup/'],
    relatedBrands: ['guangsu', 'xingdaomeng', 'weitu'],
    conversionIntent: 'tutorial-to-client',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'clients.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: 'Mihomo与原版Clash区别及迁移方案',
    primaryKeyword: 'Mihomo与停更原版Clash区别及安全迁移客户端方案',
    secondaryKeywords: ['Clash for Windows停更怎么办', 'Clash Meta内核升级', '安全替代Clash客户端'],
    longTailQuestions: ['2023年底停更的原版Clash为什么建议立即更换？', '旧配置文件可以直接导入Mihomo客户端吗？'],
    searchIntent: 'How-to',
    audience: '仍在使用停更旧版 Clash 客户端寻找现代升级方案的用户',
    contentType: 'howto-guide',
    parentTopic: '/clients/',
    parentCluster: '/clients/mihomo/',
    targetUrl: '/clients/articles/mihomo-vs-legacy-clash-migration/',
    articleTitle: 'Mihomo (Clash.Meta) 与停更原版 Clash 有什么区别？安全迁移客户端指南',
    contentOutline: ['直接结论', '一、旧版Clash内核安全隐患与协议断层', '二、Mihomo新增能力与YAML语法兼容点', '三、桌面/移动/路由器对应迁移映射', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/clients/mihomo/', '/clients/clash-verge-rev/', '/risk/client-download-security/'],
    relatedBrands: [],
    conversionIntent: 'tutorial-only',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'clients.json',
    lastReviewedAt: '2026-11-28'
  },

  // ⑥ AI与流媒体
  {
    keyword: '同一机场不同节点AI解锁差异原因',
    primaryKeyword: '为什么同一机场不同节点的ChatGPT与Gemini解锁结果不同',
    secondaryKeywords: ['香港节点AI受限', '同机场新加坡可用日本失败', '送中漂移原理'],
    longTailQuestions: ['同一家机场为什么香港01不行、新加坡01却能解锁Gemini？', '出现YouTube送中或Netflix地区漂移是谁的锅？'],
    searchIntent: 'Informational',
    audience: '对同一机场内不同节点解锁状态感到困惑的AI/流媒体用户',
    contentType: 'knowledge-guide',
    parentTopic: '/services/',
    parentCluster: '/services/compatibility/',
    targetUrl: '/services/articles/why-same-brand-nodes-differ-ai/',
    articleTitle: '为什么同一品牌不同节点的 ChatGPT / Gemini 与流媒体解锁结果截然不同？',
    contentOutline: ['核心答案', '一、后端多ASN落地与IP库更新错位', '二、光速云/无忧/灵动2026实测原始差异拆解', '三、利用分流策略组锁定专属AI出口', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/services/compatibility/', '/services/chatgpt/', '/services/gemini/', '/guides/routing-rules/'],
    relatedBrands: ['guangsu', 'wuyou', 'lingdong'],
    conversionIntent: 'diagnose-to-matrix',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'availability-records.json / test-records.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: 'Netflix自制剧与非自制全剧库区别',
    primaryKeyword: 'Netflix仅解锁自制剧与完整非自制全剧库判定区别',
    secondaryKeywords: ['奈飞自制剧怎么看出来', '流媒体解锁完整度检测', 'Disney+地区漂移'],
    longTailQuestions: ['能打开Netflix官网片头就代表解锁了完整片库吗？', '哪些特征说明当前节点IP仅能看自制剧？'],
    searchIntent: 'Informational',
    audience: '测试Netflix/Disney+片库完整度的影视订阅用户',
    contentType: 'knowledge-guide',
    parentTopic: '/services/',
    parentCluster: '/services/netflix/',
    targetUrl: '/services/articles/netflix-originals-vs-full-library/',
    articleTitle: 'Netflix 原创自制剧 vs 地区完整剧库：解锁判定标准与实测异常现象',
    contentOutline: ['核心判定方法', '一、自制剧(Originals)与版权分销剧库机制', '二、实测中的地区漂移与常见误区(含台→英/西班牙实录)', '三、选节点与自测片名检查清单', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/services/netflix/', '/services/compatibility/', '/regions/taiwan/'],
    relatedBrands: ['guangsu', 'wuyou', 'lingdong'],
    conversionIntent: 'educate-to-compatibility',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'availability-records.json',
    lastReviewedAt: '2026-11-28'
  },

  // ⑦ 线路与节点 (含既有升级 + 新增 P0)
  {
    keyword: '三网测试机场结果差异原因',
    primaryKeyword: '为什么电信、联通、移动测同一条机场线路结果差距巨大',
    secondaryKeywords: ['广东电信vs河北联通实测差', '国内跨网延迟暴增', '运营商出海回程区别'],
    longTailQuestions: ['为什么南方电信HTTPS 90ms，北方联通实测同一批香港专线变成1200ms+？', '单线入口与三网BGP入口在晚高峰差在哪？'],
    searchIntent: 'Informational',
    audience: '不理解为什么别人说快的机场自己用却卡的用户',
    contentType: 'knowledge-guide',
    parentTopic: '/network/',
    parentCluster: '/network/carriers/',
    targetUrl: '/network/articles/carrier-differences-telecom-unicom-cmcc/',
    articleTitle: '为什么电信、联通、移动测试同一条机场线路结果差距巨大？跨省跨网机制解析',
    contentOutline: ['核心答案', '一、光速云2026-08-19长沙电信/广西移动/河北联通同批对比实证', '二、第一段省网跨网与海缆入口拥塞', '三、不同宽带用户的真实排查与选型应对', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/network/carriers/', '/brands/guangsu/route-report/', '/lab/peak-hour-testing/'],
    relatedBrands: ['guangsu'],
    conversionIntent: 'educate-to-audit',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'test-records.json / carriers.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: '低延迟是否代表下载速度快',
    primaryKeyword: '节点延迟低是否一定代表下载速度快？BDP与丢包实测拆解',
    secondaryKeywords: ['延迟20ms为什么看视频卡', '单线程vs多线程测速水分', '带宽延迟积BDP'],
    longTailQuestions: ['为什么香港25ms延迟看4K反而卡顿，日本90ms却极流畅？', '测试图里32线程跑500MB/s对单线程看视频有什么误导？'],
    searchIntent: 'Informational',
    audience: '被低Ping绿字误导或困惑于高速截图真实体验的用户',
    contentType: 'knowledge-guide',
    parentTopic: '/network/',
    parentCluster: '/lab/latency/',
    targetUrl: '/network/articles/latency-vs-throughput-bandwidth/',
    articleTitle: '延迟低是否一定下载速度快？从 BDP 带宽延迟积、隐性丢包与线程数拆解真相',
    contentOutline: ['直接结论', '一、延迟(ms)与带宽(Mbps)的物理分工', '二、隐性丢包如何在高BDP链路腰斩吞吐', '三、6线程与32线程测速图的实际阅读口径', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/lab/latency/', '/guides/how-to-read-speedtest/', '/tools/latency-compare/'],
    relatedBrands: ['guangsu', 'weifeng', 'u1s1'],
    conversionIntent: 'educate-to-tools',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'test-records.json',
    lastReviewedAt: '2026-11-28'
  },

  // ⑧ 使用教程
  {
    keyword: '如何确认代理设置已经生效',
    primaryKeyword: '如何确认Clash与Shadowrocket代理分流规则已经真正生效',
    secondaryKeywords: ['检查当前出口IP', '怎么看网页走的直连还是节点', '分流生效验证'],
    longTailQuestions: ['节点列表变成绿色就代表浏览器一定在走代理了吗？', '怎么直观核对“国内网站直连、ChatGPT走日本节点”？'],
    searchIntent: 'How-to',
    audience: '首次导入订阅配置完成需要验证分流效果的新手用户',
    contentType: 'howto-guide',
    parentTopic: '/guides/',
    parentCluster: '/guides/routing-rules/',
    targetUrl: '/guides/articles/verify-proxy-effective-checklist/',
    articleTitle: '如何确认代理与分流设置已经真正生效？从 Connections 日志到双 IP 验证四步法',
    contentOutline: ['适用环境', '一、先看客户端Connections实时连接日志', '二、国内直连IP与海外代理IP交叉核验', '三、浏览器扩展接管冲突与缓存清理', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/guides/routing-rules/', '/guides/dns-config/', '/troubleshooting/dns-and-connected-no-internet/'],
    relatedBrands: [],
    conversionIntent: 'tutorial-only',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'clients.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: '订阅更新后节点为空怎么办',
    primaryKeyword: '订阅更新成功但节点列表为空或显示Expired怎么排查',
    secondaryKeywords: ['订阅返回200但没节点', 'UA格式不兼容节点不显示', 'Clash节点列表消失'],
    longTailQuestions: ['为什么明明更新成功没报错，节点列表却一个不剩？', 'V2Ray链接直接当Clash订阅导入会发生什么？'],
    searchIntent: 'Troubleshooting',
    audience: '遇到“更新无报错但零节点”的订阅故障用户',
    contentType: 'troubleshooting-guide',
    parentTopic: '/guides/',
    parentCluster: '/guides/subscription/',
    targetUrl: '/guides/articles/subscription-update-empty-nodes-fix/',
    articleTitle: '订阅更新成功但节点列表为空或仅剩提示节点怎么解决？五项原因定位',
    contentOutline: ['症状快速判断', '一、订阅格式与目标客户端内核不匹配', '二、机场账号到期、流量用尽或IP风控锁死', '三、User-Agent伪装与防拦截面板行为', '四、按步骤恢复与核验', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/guides/subscription/', '/troubleshooting/subscription-failed/', '/troubleshooting/node-timeout/'],
    relatedBrands: [],
    conversionIntent: 'troubleshoot-only',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'clients.json',
    lastReviewedAt: '2026-11-28'
  },

  // ⑨ 故障排查
  {
    keyword: 'WiFi无法连接节点但流量正常',
    primaryKeyword: 'Wi-Fi下全部节点超时但切换手机流量正常怎么排查',
    secondaryKeywords: ['校园网公司WiFi用不了机场', '光猫防火墙拦截代理', '路由器IPv6导致断流'],
    longTailQuestions: ['在家里Wi-Fi全红Timeout，切4G/5G秒通，说明机场跑路了吗？', '光猫IPv6与路由DNS劫持如何一步排查？'],
    searchIntent: 'Troubleshooting',
    audience: '切换网络环境后节点可用性截然不同的移动及办公用户',
    contentType: 'troubleshooting-guide',
    parentTopic: '/troubleshooting/',
    parentCluster: '/troubleshooting/node-timeout/',
    targetUrl: '/troubleshooting/articles/wifi-fails-mobile-works-fix/',
    articleTitle: 'Wi-Fi 无法连接节点但手机移动网络正常怎么办？环境防火墙、IPv6 与 DNS 排障流程',
    contentOutline: ['症状与定位结论', '一、排除机场问题：4G可用即证明服务端存活', '二、校园网/企业网端口与SNI特征阻断排查', '三、家庭路由器IPv6不稳与DoH DNS卡死修复', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/troubleshooting/node-timeout/', '/guides/dns-config/', '/troubleshooting/high-latency/'],
    relatedBrands: [],
    conversionIntent: 'troubleshoot-only',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'clients.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: '电脑可以连但手机连不上节点',
    primaryKeyword: '同一机场电脑端正常但手机端连不上或频繁断开怎么解决',
    secondaryKeywords: ['电脑正常小火箭连不上', '安卓后台杀进程断流', '多端并发超限踢下线'],
    longTailQuestions: ['同一个订阅在电脑快如飞，在iPhone/Android却完全打不开？', '系统时间偏差、后台省电与多设备IP限制怎么逐项核对？'],
    searchIntent: 'Troubleshooting',
    audience: '多设备跨端同时使用出现单端异常的用户',
    contentType: 'troubleshooting-guide',
    parentTopic: '/troubleshooting/',
    parentCluster: '/troubleshooting/proxy-and-startup/',
    targetUrl: '/troubleshooting/articles/pc-works-phone-fails-diff/',
    articleTitle: '电脑可以连接节点但手机无法连接或秒断怎么排查？设备权限、并发与配置差异清单',
    contentOutline: ['快速判断', '一、时间同步与证书有效期差异', '二、设备并发数量超限与IP挤下线', '三、iOS VPN配置残留与Android电池省电杀后台', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/troubleshooting/proxy-and-startup/', '/guides/multi-device/', '/clients/ios/', '/clients/android/'],
    relatedBrands: [],
    conversionIntent: 'troubleshoot-only',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'clients.json / brands.json',
    lastReviewedAt: '2026-11-28'
  },

  // ⑩ 风险与替代
  {
    keyword: '如何确认机场停运还是维护',
    primaryKeyword: '机场面板打不开：如何区分临时维护、域名被墙与疑似停运',
    secondaryKeywords: ['怎么判断机场跑路了', '机场官网打不开节点还能用吗', '机场停止运营前兆'],
    longTailQuestions: ['官网打不开但客户端还能连上节点，这种情况算跑路吗？', '遇到面板维护与失联时，哪些证据能客观判断风险？'],
    searchIntent: 'Troubleshooting',
    audience: '遇到所购机场官网/面板突然无法访问的用户',
    contentType: 'risk-guide',
    parentTopic: '/risk/',
    parentCluster: '/risk/brand-status/',
    targetUrl: '/risk/articles/airport-maintenance-vs-exit-scam/',
    articleTitle: '机场官网或面板打不开怎么办？区分临时维护、域名屏蔽与停止运营的判断框架',
    contentOutline: ['核心判断逻辑', '一、面板死活与节点隧道存续的解耦验证', '二、临时维护 vs 域名阻断 vs 异常失联特征表', '三、保存凭证与平滑备用切换动作', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/risk/brand-status/', '/risk/alternatives/', '/brands/official-sites/'],
    relatedBrands: ['guangsu', 'kuaili'],
    conversionIntent: 'risk-to-alternatives',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'brands.json',
    lastReviewedAt: '2026-11-28'
  },
  {
    keyword: '订阅链接泄露风险与付款记录保留',
    primaryKeyword: '机场订阅链接泄露安全风险与预付凭证保留自保指南',
    secondaryKeywords: ['订阅链接能发给别人看吗', '重置订阅URL操作', '机场消费防纠纷记录'],
    longTailQuestions: ['不小心把带token的机场订阅链接发到群里有什么后果？', '购买长期预付前如何保留有效凭证与控制资金敞口？'],
    searchIntent: 'Informational',
    audience: '关注账户隐私安全与预付资金风险防范的订阅用户',
    contentType: 'risk-guide',
    parentTopic: '/risk/',
    parentCluster: '/risk/refund-and-annual-risks/',
    targetUrl: '/risk/articles/subscription-leak-and-payment-records/',
    articleTitle: '机场订阅链接泄露有什么安全隐患？即时重置步骤与消费凭证保留规范',
    contentOutline: ['安全结论', '一、Token泄露导致的偷跑流量与并发踢线风险', '二、1分钟止损：在面板重置订阅UUID与密码', '三、理性消费与预付风险留档规范', 'FAQ'],
    existingUrl: null,
    relatedArticles: ['/risk/refund-and-annual-risks/', '/guides/subscription/', '/guides/multi-device/'],
    relatedBrands: [],
    conversionIntent: 'risk-education',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'brands.json',
    lastReviewedAt: '2026-11-28'
  }
];

// 既有已升级的深度三级/对比页列表 (Existing -> Upgraded)
const EXISTING_UPGRADED_PAGES = [
  { url: '/guides/how-to-choose-route/', kw: '如何选择网络线路四步法', intent: 'Commercial Investigation', parent: '/recommend/', type: 'guide' },
  { url: '/guides/how-to-read-speedtest/', kw: '如何看懂机场测速截图', intent: 'Informational', parent: '/network/', type: 'guide' },
  { url: '/guides/asn-lookup/', kw: 'ASN查询与IP归属验证方法', intent: 'How-to', parent: '/network/', type: 'guide' },
  { url: '/guides/sing-box-config/', kw: 'sing-box配置入门与规则架构', intent: 'How-to', parent: '/clients/', type: 'guide' },
  { url: '/routes/bgp/', kw: 'BGP线路与多线接入原理', intent: 'Informational', parent: '/network/', type: 'route' },
  { url: '/routes/direct-vs-transit/', kw: '直连线路与中转线路区别', intent: 'Comparison', parent: '/network/', type: 'route' },
  { url: '/routes/enterprise/', kw: '企业级专线SD-WAN与个人机场边界', intent: 'Informational', parent: '/network/', type: 'route' },
  { url: '/routes/iepl/how-it-works/', kw: 'IEPL二层透传与分段工作原理', intent: 'Informational', parent: '/routes/iepl/', type: 'route' },
  { url: '/routes/iepl/evidence/', kw: 'IEPL专线声明核实与证明边界', intent: 'Informational', parent: '/routes/iepl/', type: 'route' },
  { url: '/routes/iepl/price/', kw: 'IEPL专线价格构成与成本解析', intent: 'Informational', parent: '/routes/iepl/', type: 'route' },
  { url: '/network/ip-types/', kw: '原生IP住宅IP与机房IP区别', intent: 'Informational', parent: '/network/', type: 'route' },
  { url: '/network/topology/', kw: '网络拓扑结构与实测未知段标注', intent: 'Informational', parent: '/network/', type: 'route' },
  { url: '/network/carriers/china-telecom/', kw: '中国电信163与CN2国际网络架构', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/network/carriers/cn2-gia/', kw: 'CN2 GIA精品线路特征与误区', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/network/carriers/cn2-gt/', kw: 'CN2 GT半程优化与163骨干对比', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/network/carriers/china-unicom/', kw: '中国联通4837与9929架构差异', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/network/carriers/9929/', kw: '联通AS9929政企精品网详解', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/network/carriers/4837/', kw: '联通AS4837民用大带宽出口特征', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/network/carriers/china-mobile/', kw: '中国移动CMI与CMIN2国际出口', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/network/carriers/cmi/', kw: '移动CMI亚太出口特征与晚高峰', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/network/carriers/cmin2/', kw: '移动AS58807 CMIN2精品网详解', intent: 'Informational', parent: '/network/', type: 'carrier' },
  { url: '/regions/taiwan/', kw: '台湾节点实测特征与流媒体漂移', intent: 'Informational', parent: '/network/', type: 'region' },
  { url: '/regions/united-states/', kw: '美国节点跨洋延迟下限与AI用途', intent: 'Informational', parent: '/network/', type: 'region' },
  { url: '/regions/korea/', kw: '韩国节点东亚高成本与覆盖概况', intent: 'Informational', parent: '/network/', type: 'region' },
  { url: '/regions/europe/', kw: '欧洲节点高延迟原因与实测异常', intent: 'Informational', parent: '/network/', type: 'region' },
  { url: '/regions/southeast-asia/', kw: '东南亚节点枢纽作用与实测表现', intent: 'Informational', parent: '/network/', type: 'region' },
  { url: '/lab/methodology/', kw: '网络测速方法论与可比性审计原则', intent: 'Informational', parent: '/network/', type: 'lab' },
  { url: '/lab/historical-reports/', kw: '2026年历史实测报告批次归档', intent: 'Informational', parent: '/network/', type: 'lab' },
  { url: '/compare/iepl-vs-iplc/', kw: 'IEPL与IPLC专线核心区别对比', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/iepl-vs-bgp/', kw: 'IEPL专线与BGP中转混合定位差异', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/iepl-airports/', kw: '声明IEPL品牌协议价格横向对比', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/iplc-airports/', kw: '声明IPLC品牌参数与实测横向对比', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/network/cn2-gt-vs-gia/', kw: 'CN2 GT与CN2 GIA线路对比', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/network/9929-vs-4837/', kw: '联通9929与4837对比', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/network/cmi-vs-cmin2/', kw: '移动CMI与CMIN2对比', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/regions/hk-vs-jp/', kw: '香港节点与日本节点对比选型', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/regions/hk-vs-sg/', kw: '香港节点与新加坡节点对比选型', intent: 'Comparison', parent: '/compare/', type: 'compare' },
  { url: '/compare/guangsu-vs-feimao/', kw: '光速云与飞猫云对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  { url: '/compare/guangsu-vs-muguang/', kw: '光速云与暮光加速对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  { url: '/compare/guangsu-vs-weifeng/', kw: '光速云与微风网络对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  { url: '/compare/guangsu-vs-xingdaomeng/', kw: '光速云与星岛梦对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  { url: '/compare/guangsu-vs-ermao/', kw: '光速云与二猫云对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  { url: '/compare/guangsu-vs-xiaoming/', kw: '光速云与小明Cloud对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  { url: '/compare/guangsu-vs-tiziyun/', kw: '光速云与梯子云对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  { url: '/compare/guangsu-vs-weitu/', kw: '光速云与唯兔云对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  { url: '/compare/guangsu-vs-firefly/', kw: '光速云与Firefly萤火虫对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare' },
  // 新增 3 篇高比较价值双品牌对比
  { url: '/compare/guangsu-vs-wuyou/', kw: '光速云与无忧链接实测对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare-new' },
  { url: '/compare/feimao-vs-xingdaomeng/', kw: '飞猫云与星岛梦新手老牌对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare-new' },
  { url: '/compare/wuyou-vs-weitu/', kw: '无忧链接与唯兔云1倍流量对比', intent: 'Comparison', parent: '/compare/brands/', type: 'brand-compare-new' }
];

// Construct complete article-keyword-map entries including upgraded + new + brands + reviews
const allEntries = [...ARTICLE_TASKS];

for (const ex of EXISTING_UPGRADED_PAGES) {
  allEntries.push({
    keyword: ex.kw,
    primaryKeyword: ex.kw,
    secondaryKeywords: [],
    longTailQuestions: [],
    searchIntent: ex.intent,
    audience: '明确细分检索用户',
    contentType: ex.type,
    parentTopic: ex.parent,
    parentCluster: ex.parent,
    targetUrl: ex.url,
    articleTitle: ex.kw,
    contentOutline: ['核心答案', '参数或原理对比', '实证边界', '适用人群与建议', 'FAQ'],
    existingUrl: ex.type.endsWith('-new') ? null : ex.url,
    relatedArticles: [ex.parent, '/brands/'],
    relatedBrands: ex.url.includes('guangsu') ? ['guangsu'] : [],
    conversionIntent: 'contextual-reference',
    contentPriority: 'P0',
    contentStatus: 'published',
    sourceRequirements: 'verified local data & JSON corpus',
    lastReviewedAt: '2026-11-28'
  });
}

for (const b of brands) {
  // 商业详情页 /brands/<slug>/
  allEntries.push({
    keyword: `${b.brandName}套餐价格优惠码官网`,
    primaryKeyword: `${b.brandName}套餐与官网入口`,
    secondaryKeywords: [`${b.brandName}优惠码`, `${b.brandName}价格`, `${b.brandName}官网`],
    longTailQuestions: [`${b.brandName}最新套餐怎么收费？`, `${b.brandName}有优惠码吗？`],
    searchIntent: 'Transactional',
    audience: '准备了解资费、优惠条件或注册体验的用户',
    contentType: 'brand-commercial',
    parentTopic: '/brands/',
    parentCluster: '/brands/',
    targetUrl: `/brands/${b.slug}/`,
    articleTitle: `${b.brandName}套餐价格、优惠码与官方档案`,
    contentOutline: ['基础档案', '完整套餐表', '优惠与条款', '客户端兼容', '评测入口与注册CTA'],
    existingUrl: `/brands/${b.slug}/`,
    relatedArticles: REVIEWED_SLUGS.has(b.slug) ? [`/reviews/${b.slug}/`, '/brands/', '/pricing/'] : ['/brands/', '/pricing/'],
    relatedBrands: [b.brandId],
    conversionIntent: 'transactional-cta',
    contentPriority: b.tier === 'tier1-primary' || b.tier === 'tier1-commercial' ? 'P0' : 'P1',
    contentStatus: 'published',
    sourceRequirements: 'brands.json / pricing.json / affiliate-links.json',
    lastReviewedAt: '2026-11-28'
  });

  // 独立评测页 /reviews/<slug>/
  const isPublishedRev = REVIEWED_SLUGS.has(b.slug);
  allEntries.push({
    keyword: `${b.brandName}评测怎么样`,
    primaryKeyword: `${b.brandName}独立深度评测`,
    secondaryKeywords: [`${b.brandName}靠谱吗`, `${b.brandName}好用吗`, `${b.brandName}测速实况`],
    longTailQuestions: [`${b.brandName}怎么样值得长期使用吗？`, `${b.brandName}有什么缺陷或数据冲突？`],
    searchIntent: 'Commercial Investigation',
    audience: '正在做购买前独立研究的用户',
    contentType: 'brand-review',
    parentTopic: '/brands/',
    parentCluster: '/reviews/',
    targetUrl: `/reviews/${b.slug}/`,
    articleTitle: `${b.brandName}独立深度评测（2026）｜线路实测、冲突核查与选购结论`,
    contentOutline: ['直接评测结论', '品牌背景与冲突审计', '套餐结构深度剖析', '线路与节点分析', '实测与解锁明细', '竞品横向比较', '适合与不适合人群', 'FAQ与最终评价'],
    existingUrl: isPublishedRev ? `/reviews/${b.slug}/` : null,
    relatedArticles: [`/brands/${b.slug}/`, '/reviews/', '/compare/brands/'],
    relatedBrands: [b.brandId],
    conversionIntent: 'review-to-commercial',
    contentPriority: b.brandId === 'guangsu' ? 'P0' : b.tier?.startsWith('tier1') ? 'P0' : 'P1',
    contentStatus: isPublishedRev ? 'published' : 'backlog',
    sourceRequirements: 'brands.json / test-records.json / availability-records.json / route-evidence.json',
    lastReviewedAt: '2026-11-28'
  });
}

// 1. Write data/keywords/article-keyword-map.json
fs.writeFileSync(path.join(KW_DIR, 'article-keyword-map.json'), JSON.stringify(allEntries, null, 2) + '\n', 'utf8');

// 2. Write data/keywords/longtail-master.csv
const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const masterHeader = ['keyword', 'primaryKeyword', 'searchIntent', 'audience', 'contentType', 'parentTopic', 'targetUrl', 'contentPriority', 'contentStatus'].join(',');
const masterRows = allEntries.map((e) =>
  [e.keyword, e.primaryKeyword, e.searchIntent, e.audience, e.contentType, e.parentTopic, e.targetUrl, e.contentPriority, e.contentStatus].map(csvEsc).join(',')
);
fs.writeFileSync(path.join(KW_DIR, 'longtail-master.csv'), '\uFEFF' + [masterHeader, ...masterRows].join('\n') + '\n', 'utf8');

// 3. Write data/keywords/content-priority.csv (includes published + remaining backlog from secondary-article-backlog.md)
const prioHeader = ['targetUrl', 'primaryKeyword', 'contentType', 'parentTopic', 'contentPriority', 'contentStatus', 'sourceRequirements'].join(',');
const prioRows = allEntries.map((e) =>
  [e.targetUrl, e.primaryKeyword, e.contentType, e.parentTopic, e.contentPriority, e.contentStatus, e.sourceRequirements].map(csvEsc).join(',')
);
const backlogPath = path.join(ROOT, 'reports', 'secondary-article-backlog.md');
let appendedBacklogCount = 0;
if (fs.existsSync(backlogPath)) {
  const existingUrlSetForPrio = new Set(allEntries.map((e) => e.targetUrl));
  const lines = fs.readFileSync(backlogPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    if (!line.startsWith('| T-')) continue;
    const cols = line.split('|').map((c) => c.trim()).filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
    if (cols.length < 6) continue;
    const [id, hubUrl, topicTitle, suggestedSlug, priority, deps] = cols;
    if (!suggestedSlug || existingUrlSetForPrio.has(suggestedSlug)) continue;
    const parentTopic = '/' + hubUrl.replace(/^\/|\/$/g, '').split('/')[0] + '/';
    prioRows.push([suggestedSlug, `${id}: ${topicTitle}`, 'backlog-article', parentTopic, priority || 'P2', 'backlog', deps || '待排期验证'].map(csvEsc).join(','));
    existingUrlSetForPrio.add(suggestedSlug);
    appendedBacklogCount++;
  }
}
fs.writeFileSync(path.join(KW_DIR, 'content-priority.csv'), '\uFEFF' + [prioHeader, ...prioRows].join('\n') + '\n', 'utf8');
console.log(`[generate-keyword-system] Appended ${appendedBacklogCount} backlog Level-3 planning rows into content-priority.csv.`);

// 4. Write data/keywords/cluster-map.json
const clusterMap = {};
for (const e of allEntries) {
  const c = e.parentCluster || e.parentTopic;
  if (!clusterMap[c]) clusterMap[c] = { cluster: c, parentTopic: e.parentTopic, publishedCount: 0, backlogCount: 0, urls: [] };
  if (e.contentStatus === 'published') clusterMap[c].publishedCount++;
  else clusterMap[c].backlogCount++;
  clusterMap[c].urls.push({ url: e.targetUrl, primaryKeyword: e.primaryKeyword, status: e.contentStatus, priority: e.contentPriority });
}
fs.writeFileSync(path.join(KW_DIR, 'cluster-map.json'), JSON.stringify(Object.values(clusterMap), null, 2) + '\n', 'utf8');

// 5. Append unique published keywords to data/keyword-database.json cleanly (avoiding duplicates)
const existingPrimarySet = new Set(baseKeywords.map((k) => (k.primaryKeyword || k.keyword).toLowerCase()));
const existingUrlSet = new Set(baseKeywords.map((k) => k.targetUrl));
let synced = 0;
for (const e of allEntries) {
  if (e.contentStatus !== 'published') continue;
  const pkLow = e.primaryKeyword.toLowerCase();
  if (existingPrimarySet.has(pkLow) || existingUrlSet.has(e.targetUrl)) continue;
  baseKeywords.push({
    keyword: e.keyword,
    variants: e.secondaryKeywords,
    primaryKeyword: e.primaryKeyword,
    entityType: e.contentType,
    entityId: e.targetUrl.replace(/^\/|\/$/g, '').replace(/\//g, '-'),
    searchIntent: e.searchIntent.toLowerCase(),
    decisionStage: e.searchIntent === 'Transactional' ? 'conversion' : 'investigation',
    topicCluster: e.parentCluster,
    targetUrl: e.targetUrl,
    searchVolume: null,
    priority: e.contentPriority,
    contentStatus: 'published'
  });
  existingPrimarySet.add(pkLow);
  existingUrlSet.add(e.targetUrl);
  synced++;
}
fs.writeFileSync(path.join(DATA_DIR, 'keyword-database.json'), JSON.stringify(baseKeywords, null, 2) + '\n', 'utf8');

console.log(`Generated keyword system: ${allEntries.length} total mapped tasks (${allEntries.filter((x) => x.contentStatus === 'published').length} published target entries, ${allEntries.filter((x) => x.contentStatus !== 'published').length} backlog reviews); synced +${synced} new entries to data/keyword-database.json (total ${baseKeywords.length}).`);
