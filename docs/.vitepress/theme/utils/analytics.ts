export type AnalyticsEventName =
  | 'route_article_view'
  | 'region_view'
  | 'route_report_view'
  | 'route_comparison_start'
  | 'route_comparison_complete'
  | 'route_selector_complete'
  | 'ranking_filter'
  | 'brand_view'
  | 'review_view'
  | 'pricing_view'
  | 'tool_complete'
  | 'affiliate_click'
  | 'site_search';

export interface AnalyticsEventRecord {
  event: AnalyticsEventName;
  timestamp: string;
  path: string;
  payload: Record<string, unknown>;
}

const STORAGE_KEY = 'xl_analytics_events_v1';

/**
 * Records client interaction events locally (only tracks user clicks/actions,
 * never claiming affiliate clicks equal registrations or paid conversions).
 */
export function trackEvent(event: AnalyticsEventName, payload: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  try {
    const record: AnalyticsEventRecord = {
      event,
      timestamp: new Date().toISOString(),
      path: window.location.pathname,
      payload
    };
    const existingRaw = window.localStorage.getItem(STORAGE_KEY);
    const list: AnalyticsEventRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    list.push(record);
    if (list.length > 200) list.splice(0, list.length - 200);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

    const w = window as unknown as { dataLayer?: unknown[] };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push(record);
    }
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getTrackedEvents(): AnalyticsEventRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
