import brandsRaw from '../../../../data/brands.json';
import pricingRaw from '../../../../data/pricing.json';
import clientsRaw from '../../../../data/clients.json';
import compatibilityRaw from '../../../../data/compatibility.json';
import routeTypesRaw from '../../../../data/route-types.json';
import routeClaimsRaw from '../../../../data/route-claims.json';
import routeObservationsRaw from '../../../../data/route-observations.json';
import routeEvidenceRaw from '../../../../data/route-evidence.json';
import routeHistoryRaw from '../../../../data/route-history.json';
import carriersRaw from '../../../../data/carriers.json';
import regionsRaw from '../../../../data/regions.json';
import nodeInventoryRaw from '../../../../data/node-inventory.json';
import testRecordsRaw from '../../../../data/test-records.json';
import availabilityRecordsRaw from '../../../../data/availability-records.json';
import imageManifestRaw from '../../../../data/image-evidence-manifest.json';
import affiliateLinksRaw from '../../../../data/affiliate-links.json';
import geoQuestionsRaw from '../../../../data/geo-questions.json';
import networkGlossaryRaw from '../../../../data/network-glossary.json';
import vpnProductsRaw from '../../../../data/vpn-products.json';
import sourcesRaw from '../../../../data/sources.json';

export type BrandRecord = (typeof brandsRaw)[number];
export type PricingRecord = (typeof pricingRaw)[number];
export type ClientRecord = (typeof clientsRaw)[number];
export type CompatibilityRecord = (typeof compatibilityRaw)[number];
export type RouteTypeRecord = (typeof routeTypesRaw)[number];
export type RouteClaimRecord = (typeof routeClaimsRaw)[number];
export type RouteObservationRecord = (typeof routeObservationsRaw)[number];
export type RouteEvidenceRecord = (typeof routeEvidenceRaw)[number];
export type RouteHistoryRecord = (typeof routeHistoryRaw)[number];
export type CarrierRecord = (typeof carriersRaw)[number];
export type RegionRecord = (typeof regionsRaw)[number];
export type NodeInventoryRecord = (typeof nodeInventoryRaw)[number];
export type TestRecord = (typeof testRecordsRaw)[number];
export type AvailabilityRecord = (typeof availabilityRecordsRaw)[number];
export type ImageEvidenceRecord = (typeof imageManifestRaw)[number];
export type AffiliateLinkRecord = (typeof affiliateLinksRaw)[number];
export type GeoQuestionRecord = (typeof geoQuestionsRaw)[number];
export type GlossaryRecord = (typeof networkGlossaryRaw)[number];
export type VpnProductRecord = (typeof vpnProductsRaw)[number];
export type SourceRecord = (typeof sourcesRaw)[number];

export const brands = brandsRaw;
export const pricing = pricingRaw;
export const clients = clientsRaw;
export const compatibility = compatibilityRaw;
export const routeTypes = routeTypesRaw;
export const routeClaims = routeClaimsRaw;
export const routeObservations = routeObservationsRaw;
export const routeEvidence = routeEvidenceRaw;
export const routeHistory = routeHistoryRaw;
export const carriers = carriersRaw;
export const regions = regionsRaw;
export const nodeInventory = nodeInventoryRaw;
export const testRecords = testRecordsRaw;
export const availabilityRecords = availabilityRecordsRaw;
export const imageManifest = imageManifestRaw;
export const affiliateLinks = affiliateLinksRaw;
export const geoQuestions = geoQuestionsRaw;
export const networkGlossary = networkGlossaryRaw;
export const vpnProducts = vpnProductsRaw;
export const sources = sourcesRaw;

export function getBrandById(brandId: string): BrandRecord | undefined {
  return brands.find((b) => b.brandId === brandId);
}

export function getBrandPricing(brandId: string): PricingRecord[] {
  return pricing.filter((p) => p.brandId === brandId);
}

export function getBrandTests(brandId: string): TestRecord[] {
  return testRecords.filter((t) => t.brandId === brandId);
}

export function getBrandImages(brandId: string): ImageEvidenceRecord[] {
  return imageManifest.filter((img) => img.brandId === brandId);
}

export function getBrandAffiliate(brandId: string): AffiliateLinkRecord | undefined {
  return affiliateLinks.find((a) => a.brandId === brandId);
}

export function getBrandCompatibility(brandId: string): CompatibilityRecord | undefined {
  return compatibility.find((c) => c.brandId === brandId);
}

export function getBrandAvailability(brandId: string): AvailabilityRecord[] {
  return availabilityRecords.filter((a) => a.brandId === brandId);
}

export function getBrandEvidence(brandId: string): RouteEvidenceRecord | undefined {
  return routeEvidence.find((e) => e.brandId === brandId);
}

/** 已上线独立深度评测页（/reviews/<slug>/）的品牌 ID 列表 */
export const PUBLISHED_REVIEW_IDS = [
  'guangsu',
  'muguang',
  'feimao',
  'weifeng',
  'dalaoyun',
  'xingdaomeng',
  'yinxingren',
  'xiaoming',
  'wuyou',
  'weitu',
  'firefly'
] as const;

export function hasPublishedReview(brandId: string): boolean {
  return (PUBLISHED_REVIEW_IDS as readonly string[]).includes(brandId);
}

export function statusLabel(status: string): { text: string; cls: string } {
  switch (status) {
    case 'measured':
      return { text: 'Measured Data · 原始实测', cls: 'xl-badge--measured' };
    case 'observed':
      return { text: 'Observed · 截图观测', cls: 'xl-badge--observed' };
    case 'observed-speed-only':
      return { text: 'Observed · 测速截图', cls: 'xl-badge--observed' };
    case 'mixed-measured-and-vendor':
      return { text: 'Measured + Vendor · 实测与声明并存', cls: 'xl-badge--observed' };
    case 'vendor':
    case 'claimed':
    case 'claimed-only':
      return { text: 'Vendor Data · 品牌声明', cls: 'xl-badge--vendor' };
    case 'documented':
      return { text: 'Documented · 公开标准/资料', cls: 'xl-badge--observed' };
    case 'historical':
    case 'partial':
      return { text: 'Historical · 历史资料', cls: 'xl-badge--historical' };
    case 'conflict':
      return { text: 'Conflict · 存在冲突', cls: 'xl-badge--conflict' };
    case 'caution':
      return { text: 'Caution · 注意维护状态', cls: 'xl-badge--caution' };
    case 'review-required':
    case 'pending-verification':
      return { text: 'Pending · 待复核', cls: 'xl-badge--review' };
    default:
      return { text: 'Unknown · 待核实', cls: 'xl-badge--unknown' };
  }
}

export function billingLabel(cycle: string): string {
  const map: Record<string, string> = {
    monthly: '月付',
    quarterly: '季付',
    'semi-annual': '半年付',
    yearly: '年付',
    'yearly-total': '年付总流量',
    biennial: '两年付',
    triennial: '三年付',
    'one-time': '一次性不限时'
  };
  return map[cycle] || cycle;
}
