import { defineConfig, type HeadConfig } from 'vitepress';
import brandsJson from '../../data/brands.json';

const SITE_URL = 'https://wangluoxianlu.biz';
const SITE_NAME = '网络线路';
const procEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env || {};

/**
 * Search Console / Webmaster Verification Meta Reservation (SSR HTML <head>, zero client JS).
 * Fill values via environment variables during CI/build OR paste directly when verified — never fabricate codes.
 */
const SITE_VERIFICATION = {
  google: procEnv.GOOGLE_SITE_VERIFICATION || '', // <meta name="google-site-verification" content="..." />
  bing: procEnv.BING_SITE_VERIFICATION || '', // <meta name="msvalidate.01" content="..." />
  shenma: procEnv.SHENMA_SITE_VERIFICATION || '', // <meta name="shenma-site-verification" content="..." />
  baidu: procEnv.BAIDU_SITE_VERIFICATION || '' // <meta name="baidu-site-verification" content="..." />
};

const verificationHeadEntries: HeadConfig[] = [
  ...(SITE_VERIFICATION.google ? [['meta', { name: 'google-site-verification', content: SITE_VERIFICATION.google }] as HeadConfig] : []),
  ...(SITE_VERIFICATION.bing ? [['meta', { name: 'msvalidate.01', content: SITE_VERIFICATION.bing }] as HeadConfig] : []),
  ...(SITE_VERIFICATION.shenma ? [['meta', { name: 'shenma-site-verification', content: SITE_VERIFICATION.shenma }] as HeadConfig] : []),
  ...(SITE_VERIFICATION.baidu ? [['meta', { name: 'baidu-site-verification', content: SITE_VERIFICATION.baidu }] as HeadConfig] : [])
];
const brandLogos: Record<string, string> = {};
for (const b of brandsJson as Array<{ slug: string; logo?: string }>) {
  if (b.slug && b.logo) brandLogos[b.slug] = b.logo;
}

export default defineConfig({
  lang: 'zh-CN',
  title: '网络线路｜IEPL/IPLC专线、BGP线路、全球节点与机场线路评测',
  titleTemplate: ':title | 网络线路',
  description:
    '网络线路提供IEPL、IPLC、BGP、CN2 GIA、三网优化、直连与中转线路知识、全球节点地区资料、机场品牌评测、历史测速、线路性能比较及套餐选择指南，帮助用户理解不同网络服务的技术特点与适用场景。',
  cleanUrls: true,
  lastUpdated: false,
  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items.filter((item) => !item.url.includes('404'));
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: '/images/site-avatar.webp' }],
    ['meta', { name: 'theme-color', content: '#3346A8' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/images/site-avatar.webp` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '网络线路 RSS', href: `${SITE_URL}/rss.xml` }],
    ...verificationHeadEntries
  ],
  transformHead({ pageData }) {
    const head: HeadConfig[] = [];
    const rel = pageData.relativePath || '';
    const fm = pageData.frontmatter || {};
    if (fm.noindex === true || rel === '404.md') {
      head.push(['meta', { name: 'robots', content: 'noindex, nofollow' }]);
      return head;
    }

    let urlPath = '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '');
    if (urlPath !== '/' && !urlPath.endsWith('/')) urlPath += '/';
    const canonical = (fm.canonical as string) || `${SITE_URL}${urlPath}`;
    const pageTitle = pageData.title || SITE_NAME;
    const pageDesc = pageData.description || '';

    head.push(['link', { rel: 'canonical', href: canonical }]);
    head.push(['meta', { name: 'robots', content: 'index, follow' }]);
    head.push(['meta', { property: 'og:title', content: pageTitle }]);
    if (pageDesc) head.push(['meta', { property: 'og:description', content: pageDesc }]);
    head.push(['meta', { property: 'og:url', content: canonical }]);
    head.push(['meta', { property: 'og:type', content: urlPath === '/' ? 'website' : 'article' }]);
    head.push(['meta', { name: 'twitter:title', content: pageTitle }]);
    if (pageDesc) head.push(['meta', { name: 'twitter:description', content: pageDesc }]);
    head.push(['meta', { name: 'twitter:image', content: `${SITE_URL}/images/site-avatar.webp` }]);
    if (fm.author) head.push(['meta', { property: 'article:author', content: String(fm.author) }]);
    if (fm.pubDate) head.push(['meta', { property: 'article:published_time', content: String(fm.pubDate) }]);
    if (fm.updatedDate) head.push(['meta', { property: 'article:modified_time', content: String(fm.updatedDate) }]);

    // JSON-LD strictly matched to page type and visible content
    const SECTION_META: Record<string, { name: string; url: string }> = {
      recommend: { name: '机场推荐', url: '/recommend/' },
      pricing: { name: '价格与套餐', url: '/pricing/' },
      brands: { name: '机场品牌', url: '/brands/' },
      reviews: { name: '独立评测中心', url: '/reviews/' },
      vpn: { name: 'VPN与加速器', url: '/vpn/' },
      clients: { name: '客户端软件', url: '/clients/' },
      services: { name: 'AI与流媒体', url: '/services/' },
      network: { name: '线路与节点', url: '/network/' },
      routes: { name: '线路百科', url: '/routes/' },
      regions: { name: '全球节点', url: '/regions/' },
      'route-reports': { name: '线路证据档案', url: '/route-reports/' },
      compare: { name: '线路比较', url: '/compare/' },
      lab: { name: '性能测试', url: '/lab/' },
      guides: { name: '使用教程', url: '/guides/' },
      troubleshooting: { name: '故障排查', url: '/troubleshooting/' },
      risk: { name: '风险与替代', url: '/risk/' },
      tools: { name: '实用工具', url: '/tools/' }
    };
    const SUB_META: Record<string, { name: string; url: string }> = {
      'network/carriers': { name: '运营商骨干网', url: '/network/carriers/' },
      'routes/iepl': { name: 'IEPL 专线专题', url: '/routes/iepl/' },
      'compare/network': { name: '运营商线路对比', url: '/compare/' },
      'compare/regions': { name: '地域节点对比', url: '/compare/' },
      'compare/brands': { name: '品牌横向对比', url: '/compare/brands/' }
    };

    const graphs: Record<string, unknown>[] = [];
    if (urlPath === '/') {
      graphs.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '网络线路 (Network Route Atlas)',
        url: SITE_URL,
        description: '网络线路技术百科、全球节点数据库与商业网络服务透明度档案平台'
      });
      graphs.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL
      });
    } else {
      const segs = urlPath.replace(/^\/|\/$/g, '').split('/').filter(Boolean);
      const isCollectionPage =
        segs.length === 1 ||
        ['brands/reviews', 'brands/official-sites', 'brands/multi-device', 'brands/no-limit', 'brands/proprietary-clients', 'brands/refund-and-safety', 'routes/iepl', 'network/carriers', 'compare/brands'].includes(segs.join('/')) ||
        (segs.length === 2 && ['recommend', 'pricing', 'vpn', 'clients', 'services', 'troubleshooting', 'risk', 'tools'].includes(segs[0]) && segs[1] !== 'articles');

      const articleSection =
        segs[0] === 'reviews'
          ? '独立品牌评测'
          : segs[0] === 'brands' && segs.length === 2
            ? '品牌商业档案'
            : segs[0] === 'compare'
              ? '横向对比评测'
              : SECTION_META[segs[0]]?.name || '网络线路知识';

      const articleImage =
        (segs[0] === 'brands' || segs[0] === 'reviews') && segs[1] && brandLogos[segs[1]]
          ? `${SITE_URL}${brandLogos[segs[1]]}`
          : `${SITE_URL}/images/site-avatar.webp`;

      graphs.push({
        '@context': 'https://schema.org',
        '@type': isCollectionPage ? 'CollectionPage' : 'Article',
        headline: pageTitle,
        description: pageDesc,
        url: canonical,
        ...(!isCollectionPage ? { articleSection, image: [articleImage] } : {}),
        ...(fm.pubDate ? { datePublished: String(fm.pubDate) } : {}),
        ...(fm.updatedDate ? { dateModified: String(fm.updatedDate) } : {}),
        ...(fm.author ? { author: { '@type': 'Organization', name: String(fm.author) } } : {})
      });

      const crumbItems: Array<Record<string, unknown>> = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
      ];
      const topMeta = SECTION_META[segs[0]];
      if (topMeta && urlPath !== topMeta.url) {
        crumbItems.push({ '@type': 'ListItem', position: crumbItems.length + 1, name: topMeta.name, item: `${SITE_URL}${topMeta.url}` });
      }
      const subKey = segs.length >= 2 ? `${segs[0]}/${segs[1]}` : '';
      const subMeta = SUB_META[subKey];
      if (subMeta && urlPath !== subMeta.url && subMeta.url !== topMeta?.url) {
        crumbItems.push({ '@type': 'ListItem', position: crumbItems.length + 1, name: subMeta.name, item: `${SITE_URL}${subMeta.url}` });
      } else if (
        typeof fm.parentTopic === 'string' &&
        fm.parentTopic.startsWith(`/${segs[0]}/`) &&
        fm.parentTopic !== urlPath &&
        fm.parentTopic !== topMeta?.url
      ) {
        const ptMeta = SUB_META[fm.parentTopic.replace(/^\/|\/$/g, '')];
        if (ptMeta) {
          crumbItems.push({ '@type': 'ListItem', position: crumbItems.length + 1, name: ptMeta.name, item: `${SITE_URL}${ptMeta.url}` });
        }
      }
      crumbItems.push({ '@type': 'ListItem', position: crumbItems.length + 1, name: pageTitle, item: canonical });

      graphs.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbItems
      });
    }

    if (Array.isArray(fm.faq) && fm.faq.length > 0) {
      graphs.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: fm.faq.map((item: { q: string; a: string }) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      });
    }

    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(graphs)]);
    return head;
  },
  transformHtml(code, _id, ctx) {
    const rel = ctx.pageData?.relativePath || '';
    if (rel === '404.md' || ctx.pageData?.frontmatter?.noindex) return code;
    return code.replace('<main class="main"', '<main class="main" data-pagefind-body');
  },
  themeConfig: {
    siteTitle: '网络线路',
    logo: { src: '/images/site-avatar.webp', alt: '网络线路头像' },
    nav: [
      {
        component: 'NavGroupWithLink',
        props: {
          text: '机场推荐',
          link: '/recommend/',
          activeMatch: '^/recommend/',
          items: [
            { text: '机场推荐总览', link: '/recommend/' },
            { text: '机场排行榜与筛选', link: '/recommend/rankings/' },
            { text: 'IEPL 专线机场', link: '/recommend/iepl/' },
            { text: 'IPLC 专线机场', link: '/recommend/iplc/' },
            { text: 'BGP 与三网优化', link: '/recommend/bgp/' },
            { text: 'AI 与流媒体机场', link: '/recommend/ai/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: '价格与套餐',
          link: '/pricing/',
          activeMatch: '^/pricing/',
          items: [
            { text: '价格与套餐总览', link: '/pricing/' },
            { text: '专线套餐价格口径', link: '/pricing/dedicated-plans/' },
            { text: '月付 vs 年付对比', link: '/pricing/monthly-vs-annual/' },
            { text: '不限时流量包汇总', link: '/pricing/pay-as-you-go/' },
            { text: '套餐成本计算器', link: '/tools/plan-cost/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: '机场品牌',
          link: '/brands/',
          activeMatch: '^/brands/',
          items: [
            { text: '33家机场品牌大全', link: '/brands/' },
            { text: '光速云（主推专项）', link: '/brands/guangsu/' },
            { text: '光速云线路证据档案', link: '/brands/guangsu/route-report/' },
            { text: '飞猫云深度评测', link: '/brands/feimao/' },
            { text: '暮光加速深度评测', link: '/brands/muguang/' },
            { text: '灵动云异常实测档案', link: '/brands/lingdong/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: 'VPN与加速器',
          link: '/vpn/',
          activeMatch: '^/vpn/',
          items: [
            { text: 'VPN 与加速器总览', link: '/vpn/' },
            { text: '传统 VPN 产品待核实库', link: '/vpn/reviews/' },
            { text: 'VPN 与机场/专线区别', link: '/vpn/vs-airport/' },
            { text: '游戏与网络加速器专题', link: '/vpn/accelerator/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: '客户端',
          link: '/clients/',
          activeMatch: '^/clients/',
          items: [
            { text: '六大平台客户端总览', link: '/clients/' },
            { text: 'Windows 客户端', link: '/clients/windows/' },
            { text: 'Android 安卓客户端', link: '/clients/android/' },
            { text: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
            { text: 'macOS / Linux 客户端', link: '/clients/macos/' },
            { text: 'OpenWrt 软路由端', link: '/clients/openwrt/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: 'AI与流媒体',
          link: '/services/',
          activeMatch: '^/services/',
          items: [
            { text: 'AI 与流媒体可用性总览', link: '/services/' },
            { text: 'ChatGPT / Claude / Gemini', link: '/services/chatgpt/' },
            { text: 'Netflix 与 Disney+ 解锁', link: '/services/netflix/' },
            { text: 'TikTok 与 YouTube 区域', link: '/services/tiktok/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: '线路与节点',
          link: '/network/',
          activeMatch: '^/(network|routes|regions|route-reports|compare|lab)/',
          items: [
            { text: '线路与节点百科中心', link: '/network/' },
            { text: 'IEPL / IPLC / BGP 专线百科', link: '/routes/' },
            { text: '运营商骨干与 ASN 库', link: '/network/carriers/' },
            { text: '全球节点地区数据库', link: '/regions/' },
            { text: '网络拓扑可视化', link: '/network/topology/' },
            { text: '线路证据档案中心', link: '/route-reports/' },
            { text: '线路与品牌比较中心', link: '/compare/' },
            { text: '性能测试与历史报告', link: '/lab/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: '使用教程',
          link: '/guides/',
          activeMatch: '^/(guides|tools)/',
          items: [
            { text: '使用教程与实用工具总览', link: '/guides/' },
            { text: '如何选择网络线路', link: '/guides/how-to-choose-route/' },
            { text: '如何看懂节点测速报告', link: '/guides/how-to-read-speedtest/' },
            { text: 'ASN 与 IP 归属查询指南', link: '/guides/asn-lookup/' },
            { text: 'TUN 模式与分流规则', link: '/guides/tun-and-fake-ip/' },
            { text: '12个实用工具中心', link: '/tools/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: '故障排查',
          link: '/troubleshooting/',
          activeMatch: '^/troubleshooting/',
          items: [
            { text: '故障诊断决策树', link: '/troubleshooting/' },
            { text: '节点延迟高与丢包排查', link: '/troubleshooting/high-latency/' },
            { text: '晚高峰网络卡顿分析', link: '/troubleshooting/peak-hour-slowdown/' },
            { text: '订阅失败与节点超时', link: '/troubleshooting/subscription-failed/' },
            { text: 'AI 与 DNS 异常排查', link: '/troubleshooting/ai-access-issues/' }
          ]
        }
      },
      {
        component: 'NavGroupWithLink',
        props: {
          text: '风险与替代',
          link: '/risk/',
          activeMatch: '^/risk/',
          items: [
            { text: '风险识别与避坑中心', link: '/risk/' },
            { text: '虚假 IEPL/IPLC 宣传核实', link: '/risk/fake-iepl-claims/' },
            { text: '年付套餐与退款风险', link: '/risk/refund-and-annual-risks/' },
            { text: '客户端下载安全警告', link: '/risk/client-download-security/' },
            { text: '品牌替代参考思路', link: '/risk/alternatives/' }
          ]
        }
      }
    ],
    sidebar: {
      '/routes/': [
        {
          text: '网络线路技术百科',
          items: [
            { text: '百科总览', link: '/routes/' },
            { text: 'IEPL 专线详解', link: '/routes/iepl/' },
            { text: 'IEPL 工作原理', link: '/routes/iepl/how-it-works/' },
            { text: 'IEPL 价格构成', link: '/routes/iepl/price/' },
            { text: 'IEPL 声明如何核实', link: '/routes/iepl/evidence/' },
            { text: 'IPLC 专线详解', link: '/routes/iplc/' },
            { text: 'BGP 路由与多线', link: '/routes/bgp/' },
            { text: '直连与中转架构', link: '/routes/direct-vs-transit/' },
            { text: '企业级专网与 SD-WAN', link: '/routes/enterprise/' }
          ]
        }
      ],
      '/network/': [
        {
          text: '运营商与基础网络资源',
          items: [
            { text: '线路与节点总览', link: '/network/' },
            { text: '运营商与骨干网数据库', link: '/network/carriers/' },
            { text: '中国电信 163 / CN2 GT / GIA', link: '/network/carriers/china-telecom/' },
            { text: 'CN2 GIA 详解', link: '/network/carriers/cn2-gia/' },
            { text: 'CN2 GT 详解', link: '/network/carriers/cn2-gt/' },
            { text: '中国联通 4837 与 9929', link: '/network/carriers/china-unicom/' },
            { text: '中国移动 CMI 与 CMIN2', link: '/network/carriers/china-mobile/' },
            { text: '网络拓扑可视化系统', link: '/network/topology/' },
            { text: '原生 IP / 住宅 IP / 机房 IP', link: '/network/ip-types/' },
            { text: '线路倍率与扣费规则', link: '/network/multipliers/' },
            { text: '三网回程差异原因解析', link: '/network/articles/carrier-differences-telecom-unicom-cmcc/' },
            { text: '低延迟 vs 高带宽 BDP 原理解析', link: '/network/articles/latency-vs-throughput-bandwidth/' }
          ]
        }
      ],
      '/regions/': [
        {
          text: '全球节点地区数据库',
          items: [
            { text: '全球节点总览', link: '/regions/' },
            { text: '香港节点', link: '/regions/hong-kong/' },
            { text: '日本节点', link: '/regions/japan/' },
            { text: '新加坡节点', link: '/regions/singapore/' },
            { text: '台湾节点', link: '/regions/taiwan/' },
            { text: '美国节点', link: '/regions/united-states/' },
            { text: '韩国节点', link: '/regions/korea/' },
            { text: '欧洲节点', link: '/regions/europe/' },
            { text: '东南亚节点', link: '/regions/southeast-asia/' }
          ]
        }
      ],
      '/compare/': [
        {
          text: '网络线路比较中心',
          items: [
            { text: '比较中心总览', link: '/compare/' },
            { text: 'IEPL vs IPLC', link: '/compare/iepl-vs-iplc/' },
            { text: 'IEPL vs BGP', link: '/compare/iepl-vs-bgp/' },
            { text: 'CN2 GT vs CN2 GIA', link: '/compare/network/cn2-gt-vs-gia/' },
            { text: '联通 9929 vs 4837', link: '/compare/network/9929-vs-4837/' },
            { text: '移动 CMI vs CMIN2', link: '/compare/network/cmi-vs-cmin2/' },
            { text: '香港节点 vs 日本节点', link: '/compare/regions/hk-vs-jp/' },
            { text: '香港节点 vs 新加坡节点', link: '/compare/regions/hk-vs-sg/' },
            { text: '机场品牌多维对比器', link: '/compare/brands/' },
            { text: 'IEPL 机场横向比较', link: '/compare/iepl-airports/' },
            { text: 'IPLC 机场横向比较', link: '/compare/iplc-airports/' },
            { text: '光速云 vs 飞猫云', link: '/compare/guangsu-vs-feimao/' },
            { text: '光速云 vs 暮光加速', link: '/compare/guangsu-vs-muguang/' },
            { text: '光速云 vs 微风网络', link: '/compare/guangsu-vs-weifeng/' },
            { text: '光速云 vs 星岛梦', link: '/compare/guangsu-vs-xingdaomeng/' },
            { text: '光速云 vs 二猫云', link: '/compare/guangsu-vs-ermao/' },
            { text: '光速云 vs 小明Cloud', link: '/compare/guangsu-vs-xiaoming/' },
            { text: '光速云 vs 梯子云', link: '/compare/guangsu-vs-tiziyun/' },
            { text: '光速云 vs 唯兔云', link: '/compare/guangsu-vs-weitu/' },
            { text: '光速云 vs Firefly', link: '/compare/guangsu-vs-firefly/' },
            { text: '光速云 vs 无忧链接', link: '/compare/guangsu-vs-wuyou/' },
            { text: '飞猫云 vs 星岛梦', link: '/compare/feimao-vs-xingdaomeng/' },
            { text: '无忧链接 vs 唯兔云', link: '/compare/wuyou-vs-weitu/' }
          ]
        }
      ],
      '/reviews/': [
        {
          text: '品牌独立深度评测中心（第一梯队）',
          items: [
            { text: '评测矩阵总览', link: '/reviews/' },
            { text: '01. 光速云独立深度评测（万字）', link: '/reviews/guangsu/' },
            { text: '02. 暮光加速独立评测', link: '/reviews/muguang/' },
            { text: '03. 飞猫云独立评测', link: '/reviews/feimao/' },
            { text: '04. 微风网络独立评测', link: '/reviews/weifeng/' },
            { text: '05. 大佬云独立评测', link: '/reviews/dalaoyun/' },
            { text: '06. 星岛梦独立评测', link: '/reviews/xingdaomeng/' },
            { text: '07. 隐形人独立评测', link: '/reviews/yinxingren/' },
            { text: '08. 小明Cloud独立评测', link: '/reviews/xiaoming/' },
            { text: '09. 无忧链接独立评测', link: '/reviews/wuyou/' },
            { text: '10. 唯兔云独立评测', link: '/reviews/weitu/' },
            { text: '11. Firefly 萤火虫独立评测', link: '/reviews/firefly/' },
            { text: '返回 33 家商业档案总库', link: '/brands/' }
          ]
        }
      ],
      '/guides/': [
        {
          text: '使用教程与深度操作文章',
          items: [
            { text: '教程首页与全流程', link: '/guides/' },
            { text: '如何选择适合自己的线路', link: '/guides/how-to-choose-route/' },
            { text: '如何看懂测速报告与截图', link: '/guides/how-to-read-speedtest/' },
            { text: 'ASN 与归属地查询指南', link: '/guides/asn-lookup/' },
            { text: 'sing-box 配置与接入指南', link: '/guides/sing-box-config/' },
            { text: '订阅导入与切换策略', link: '/guides/subscription/' },
            { text: 'Clash (Mihomo) 配置解析', link: '/guides/clash-config/' },
            { text: '分流规则实战', link: '/guides/routing-rules/' },
            { text: 'TUN 与 Fake-IP 原理', link: '/guides/tun-and-fake-ip/' },
            { text: 'DNS 防污染与泄露', link: '/guides/dns-config/' },
            { text: '多设备并发与家用指南', link: '/guides/multi-device/' },
            { text: '如何确认代理设置已生效', link: '/guides/articles/verify-proxy-effective-checklist/' },
            { text: '订阅更新后节点为空修复', link: '/guides/articles/subscription-update-empty-nodes-fix/' }
          ]
        }
      ],
      '/brands/': [
        {
          text: '品牌商业档案与独立评测',
          items: [
            { text: '全部品牌数据库', link: '/brands/' },
            { text: '品牌独立深度评测中心', link: '/reviews/' },
            { text: '官网真伪与运营年份核实', link: '/brands/articles/verify-founded-year-and-official-domain/' },
            { text: '自研客户端 vs 第三方订阅', link: '/brands/articles/proprietary-client-vs-third-party-pros-cons/' },
            { text: '01. 光速云（主推）', link: '/brands/guangsu/' },
            { text: '光速云独立万字评测', link: '/reviews/guangsu/' },
            { text: '光速云线路证据报告', link: '/brands/guangsu/route-report/' },
            { text: '02. 暮光加速', link: '/brands/muguang/' },
            { text: '03. 飞猫云', link: '/brands/feimao/' },
            { text: '04. 微风网络', link: '/brands/weifeng/' },
            { text: '05. 大佬云', link: '/brands/dalaoyun/' },
            { text: '06. 星岛梦', link: '/brands/xingdaomeng/' },
            { text: '07. 隐形人', link: '/brands/yinxingren/' },
            { text: '08. 小明Cloud', link: '/brands/xiaoming/' },
            { text: '09. 无忧链接', link: '/brands/wuyou/' },
            { text: '10. 唯兔云', link: '/brands/weitu/' },
            { text: '11. Firefly 萤火虫', link: '/brands/firefly/' }
          ]
        },
        {
          text: '第二梯队与补充档案',
          collapsed: false,
          items: [
            { text: '12. 二猫云', link: '/brands/ermao/' },
            { text: '13. 宇宙云', link: '/brands/yuzhou/' },
            { text: '14. U1S1', link: '/brands/u1s1/' },
            { text: '15. 灵猫网络', link: '/brands/lingmao/' },
            { text: '16. 极连云', link: '/brands/jilian/' },
            { text: '17. 光年梯', link: '/brands/guangnian/' },
            { text: '18. 一翻云', link: '/brands/yifan/' },
            { text: '19. SOGO云', link: '/brands/sogo/' },
            { text: '20. 可信云', link: '/brands/kexin/' },
            { text: '21. 速界', link: '/brands/sujie/' },
            { text: '22. 闪跃', link: '/brands/shanyue/' },
            { text: '23. 全球云', link: '/brands/quanqiu/' },
            { text: '24. 闪电鼠', link: '/brands/shandianshu/' },
            { text: '25. 云界线', link: '/brands/yunjiexian/' },
            { text: '26. 榴莲云', link: '/brands/liulianyun/' },
            { text: '27. 神行加速', link: '/brands/shenxing/' },
            { text: '28. 环球梯', link: '/brands/huanqiuti/' },
            { text: '29. 梯子云', link: '/brands/tiziyun/' },
            { text: '30. 灵动云（补充）', link: '/brands/lingdong/' },
            { text: '31. 浪网（补充）', link: '/brands/langwang/' },
            { text: '32. 边缘节点（补充）', link: '/brands/edgenova/' },
            { text: '33. 快狸（纯测速档案）', link: '/brands/kuaili/' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '全平台客户端软件库',
          items: [
            { text: '客户端与兼容性总览', link: '/clients/' },
            { text: 'Windows 客户端', link: '/clients/windows/' },
            { text: 'Android 客户端', link: '/clients/android/' },
            { text: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
            { text: 'macOS 客户端', link: '/clients/macos/' },
            { text: 'Linux 客户端', link: '/clients/linux/' },
            { text: 'OpenWrt 软路由端', link: '/clients/openwrt/' },
            { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev/' },
            { text: 'v2rayN', link: '/clients/v2rayn/' },
            { text: 'Shadowrocket 小火箭', link: '/clients/shadowrocket/' },
            { text: 'FlClash / Hiddify / sing-box', link: '/clients/flclash/' },
            { text: 'Clash Verge TUN 网卡设置排查', link: '/clients/articles/clash-verge-rev-tun-setup/' },
            { text: 'Mihomo vs 停更原版 Clash 迁移', link: '/clients/articles/mihomo-vs-legacy-clash-migration/' }
          ]
        }
      ],
      '/tools/': [
        {
          text: '12 个实用工具',
          items: [
            { text: '工具中心总览', link: '/tools/' },
            { text: '1. 网络线路选择助手', link: '/tools/route-selector/' },
            { text: '2. IEPL 与 IPLC 比较器', link: '/tools/iepl-vs-iplc/' },
            { text: '3. 地区节点选择助手', link: '/tools/region-selector/' },
            { text: '4. 线路品牌查询', link: '/tools/route-brand-lookup/' },
            { text: '5. 多品牌线路比较器', link: '/tools/route-compare/' },
            { text: '6. 线路倍率计算器', link: '/tools/traffic-multiplier/' },
            { text: '7. 带宽单位转换器', link: '/tools/bandwidth-converter/' },
            { text: '8. 理论下载时间计算器', link: '/tools/download-time/' },
            { text: '9. 延迟差异计算器', link: '/tools/latency-compare/' },
            { text: '10. 丢包率计算器', link: '/tools/packet-loss/' },
            { text: '11. 套餐成本计算器', link: '/tools/plan-cost/' },
            { text: '12. 线路证据检查清单', link: '/tools/route-checklist/' }
          ]
        }
      ],
      '/recommend/': [
        {
          text: '机场推荐与选型专栏',
          items: [
            { text: '机场推荐总览', link: '/recommend/' },
            { text: '2026机场排行榜', link: '/recommend/rankings/' },
            { text: '高性价比机场推荐', link: '/recommend/cost-effective/' },
            { text: 'IEPL 专线机场推荐', link: '/recommend/iepl/' },
            { text: '同价位机场如何比较', link: '/recommend/articles/how-to-compare-same-price-airports/' },
            { text: '节点数量越多越好吗？', link: '/recommend/articles/node-count-vs-actual-quality/' }
          ]
        }
      ],
      '/pricing/': [
        {
          text: '价格、计费与流量专栏',
          items: [
            { text: '价格与套餐总览', link: '/pricing/' },
            { text: '便宜机场与低价边界', link: '/pricing/cheap/' },
            { text: '月付 vs 年付风险', link: '/pricing/monthly-vs-annual/' },
            { text: '每GB真实成本计算', link: '/pricing/value/' },
            { text: '20元以内月付机场怎么选', link: '/pricing/articles/under-20-yuan-monthly-guide/' },
            { text: '100GB/300GB/500GB怎么选', link: '/pricing/articles/100gb-vs-300gb-vs-500gb/' }
          ]
        }
      ],
      '/vpn/': [
        {
          text: 'VPN 与加速器专题',
          items: [
            { text: 'VPN 与加速器总览', link: '/vpn/' },
            { text: '传统 VPN vs 代理机场', link: '/vpn/vs-airport/' },
            { text: 'WireGuard/OpenVPN vs VLESS', link: '/vpn/articles/vpn-protocols-comparison/' },
            { text: 'VPN 与代理客户端共存冲突', link: '/vpn/articles/vpn-and-proxy-coexistence-conflict/' }
          ]
        }
      ],
      '/services/': [
        {
          text: 'AI 与流媒体兼容专题',
          items: [
            { text: 'AI 与流媒体总览', link: '/services/' },
            { text: '光速云/无忧/灵动实测矩阵', link: '/services/compatibility/' },
            { text: '同机场节点AI解锁差异原因', link: '/services/articles/why-same-brand-nodes-differ-ai/' },
            { text: 'Netflix 自制剧与全库区分', link: '/services/articles/netflix-originals-vs-full-library/' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障诊断与排障指南',
          items: [
            { text: '故障诊断总览', link: '/troubleshooting/' },
            { text: '全红 Timeout 6步排障', link: '/troubleshooting/node-timeout/' },
            { text: 'Wi-Fi不行但流量正常排查', link: '/troubleshooting/articles/wifi-fails-mobile-works-fix/' },
            { text: '电脑正常但手机端连不上', link: '/troubleshooting/articles/pc-works-phone-fails-diff/' }
          ]
        }
      ],
      '/risk/': [
        {
          text: '风险识别与迁移替代',
          items: [
            { text: '风险与替代总览', link: '/risk/' },
            { text: '运营状态核查与防失联', link: '/risk/brand-status/' },
            { text: '面板打不开：维护还是跑路', link: '/risk/articles/airport-maintenance-vs-exit-scam/' },
            { text: '订阅泄露风险与付款凭证', link: '/risk/articles/subscription-leak-and-payment-records/' }
          ]
        }
      ]
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    }
  }
});
