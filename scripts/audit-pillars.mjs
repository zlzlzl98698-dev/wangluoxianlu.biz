import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const PILLARS = [
  { id: 'recommend', name: '机场推荐', url: '/recommend/', primaryKeyword: '机场推荐', intent: '选择与比较型' },
  { id: 'pricing', name: '价格与套餐', url: '/pricing/', primaryKeyword: '便宜机场与套餐价格比较', intent: '价格决策型' },
  { id: 'brands', name: '机场品牌', url: '/brands/', primaryKeyword: '机场品牌大全与评测库', intent: '品牌资料检索与评测型' },
  { id: 'vpn', name: 'VPN与加速器', url: '/vpn/', primaryKeyword: 'VPN推荐与网络加速器区别', intent: '产品比较与知识型' },
  { id: 'clients', name: '客户端软件', url: '/clients/', primaryKeyword: '机场代理客户端大全', intent: '工具选择与操作型' },
  { id: 'services', name: 'AI与流媒体', url: '/services/', primaryKeyword: 'AI工具与流媒体网络可用性', intent: '场景兼容与验证型' },
  { id: 'network', name: '线路与节点', url: '/network/', primaryKeyword: '网络线路与全球节点百科', intent: '技术知识与测试型' },
  { id: 'guides', name: '使用教程', url: '/guides/', primaryKeyword: '网络线路与代理使用教程', intent: '分步骤任务型' },
  { id: 'troubleshooting', name: '故障排查', url: '/troubleshooting/', primaryKeyword: '网络节点与连接故障排查', intent: '诊断与问题解决型' },
  { id: 'risk', name: '风险与替代', url: '/risk/', primaryKeyword: '机场风险识别与品牌替代方案', intent: '风险识别与备选决策型' }
];

for (const p of PILLARS) {
  const raw = fs.readFileSync(path.join(process.cwd(), `docs/${p.id}/index.md`), 'utf8');
  const { data, content } = matter(raw);
  const stripped = content
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const zhCount = (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
  const links = (content.match(/\]\(\/[^)]+\)/g) || []).length;
  const faqs = Array.isArray(data.faq) ? data.faq.length : 0;
  console.log(`${p.id.padEnd(16)} zh=${String(zhCount).padStart(5)} | links=${String(links).padStart(2)} | faqs=${faqs} | title=${data.title}`);
}
