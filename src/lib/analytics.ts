// Google Analytics 4 (gtag.js) integration.
//
// The gtag.js library is injected here (not in index.html) so the measurement
// ID reliably comes from an env var with a build-time-safe fallback - Vite's
// `%ENV_VAR%` HTML placeholder only substitutes when an actual `.env` file
// defines the var, so it silently breaks in environments that only ship
// `.env.example`. This module also fires a page_view on every route change,
// since gtag's default auto-pageview only fires once, on initial script load,
// which isn't enough for a client-side-routed SPA.
//
// The audit flagged that no GA4 tag was visible in the served HTML and that no
// conversion events existed at all - which would have made any Google Ads spend
// unmeasurable. The trackXxx helpers below are the conversion surface: every
// lead-generating interaction on the site funnels through one of them, so the
// same event names can be imported into Google Ads as conversion actions.

export const GA_MEASUREMENT_ID: string = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-0VMQX8NMJZ';

/**
 * Google Ads conversion ID (AW-XXXXXXXXX). Optional: when set, gtag is also
 * configured for Ads so imported GA4 conversions and remarketing audiences work
 * without a second tag. Leave unset until the Ads account exists.
 */
export const GOOGLE_ADS_ID: string = import.meta.env.VITE_GOOGLE_ADS_ID || 'AW-18418048605';

/**
 * Meta (Facebook/Instagram) Pixel ID. Optional: when VITE_META_PIXEL_ID is set
 * in Cloudflare Pages env vars, standard Lead / Contact / PageView / ViewContent
 * events automatically mirror alongside GA4.
 */
export const META_PIXEL_ID: string = import.meta.env.VITE_META_PIXEL_ID || '';

export interface AttributionParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  gclid?: string;
  landing_page?: string;
}

const ATTR_STORAGE_KEY = 'st_attribution_v1';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: (...args: unknown[]) => void };
    _fbq?: unknown;
  }
}

let initialized = false;

/** Captures UTM/click-ID params from landing URL and persists in sessionStorage across SPA routes. */
export function captureAttribution(): AttributionParams {
  if (typeof window === 'undefined') return {};
  try {
    const existingRaw = window.sessionStorage.getItem(ATTR_STORAGE_KEY);
    const existing: AttributionParams = existingRaw ? JSON.parse(existingRaw) : {};
    const search = new URLSearchParams(window.location.search);
    const next: AttributionParams = { ...existing };

    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'] as const) {
      const val = search.get(key)?.trim();
      if (val) next[key] = val.slice(0, 100);
    }
    if (!next.landing_page) {
      next.landing_page = window.location.pathname;
    }

    if (Object.keys(next).length > 0) {
      window.sessionStorage.setItem(ATTR_STORAGE_KEY, JSON.stringify(next));
    }
    return next;
  } catch {
    return {};
  }
}

export function getAttribution(): AttributionParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(ATTR_STORAGE_KEY);
    return raw ? JSON.parse(raw) : captureAttribution();
  } catch {
    return {};
  }
}

export function formatAttributionNote(): string {
  const attr = getAttribution();
  const parts: string[] = [];
  if (attr.utm_source) parts.push(`source=${attr.utm_source}`);
  if (attr.utm_medium) parts.push(`medium=${attr.utm_medium}`);
  if (attr.utm_campaign) parts.push(`campaign=${attr.utm_campaign}`);
  if (attr.fbclid) parts.push('meta_fbclid=yes');
  if (attr.gclid) parts.push('google_gclid=yes');
  if (attr.landing_page) parts.push(`landing=${attr.landing_page}`);
  return parts.length ? `[Attribution: ${parts.join(', ')}]` : '';
}

function initMetaPixel(): void {
  if (!META_PIXEL_ID || typeof window === 'undefined' || typeof document === 'undefined') return;
  if (typeof window.fbq === 'function') return;

  const fbqFn: Window['fbq'] = function (...args: unknown[]) {
    if (fbqFn?.callMethod) {
      fbqFn.callMethod(...args);
    } else {
      fbqFn?.queue?.push(args);
    }
  };
  fbqFn.push = fbqFn;
  fbqFn.loaded = true;
  fbqFn.version = '2.0';
  fbqFn.queue = [];
  window.fbq = fbqFn;
  if (!window._fbq) window._fbq = fbqFn;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  window.fbq('init', META_PIXEL_ID);
}

function trackMetaEvent(eventName: string, params?: Record<string, unknown>): void {
  if (!META_PIXEL_ID || typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  window.fbq('track', eventName, params);
}

/** Loads gtag.js (and optional Meta Pixel) once, capturing initial UTM attribution. */
export function initGA(): void {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined' || !GA_MEASUREMENT_ID) {
    return;
  }
  initialized = true;
  captureAttribution();
  initMetaPixel();

  window.dataLayer = window.dataLayer || [];
  // Preserve index.html's native gtag() wrapper (gtag.js requires Arguments objects, not plain Arrays).
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
  }

  if (GOOGLE_ADS_ID) {
    window.gtag('config', GOOGLE_ADS_ID);
  }

  if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }
}

/** Sends a GA4 page_view (and optional Meta PageView) for the given route. */
export function trackPageView(path: string, title?: string): void {
  captureAttribution();
  trackMetaEvent('PageView');
  if (typeof window === 'undefined' || typeof window.gtag !== 'function' || !GA_MEASUREMENT_ID) {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

/** Low-level event sender with UTM enrichment. Safe to call before gtag loads. */
export function trackEvent(eventName: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const attr = getAttribution();
  window.gtag('event', eventName, {
    ...params,
    ...(attr.utm_source ? { utm_source: attr.utm_source } : {}),
    ...(attr.utm_medium ? { utm_medium: attr.utm_medium } : {}),
    ...(attr.utm_campaign ? { utm_campaign: attr.utm_campaign } : {}),
    page_path: window.location.pathname,
  });
}

/* ------------------------------------------------------------------ *
 * Conversion events
 *
 * Import these four as conversion actions in Google Ads:
 *   whatsapp_click, phone_call_click, quote_submitted, ai_plan_generated
 * ------------------------------------------------------------------ */

/** WhatsApp is the #1 travel enquiry channel in India - this is the primary micro-conversion. */
export function trackWhatsAppClick(source: string, destination?: string): void {
  trackEvent('whatsapp_click', { source, destination: destination || 'unspecified' });
  trackMetaEvent('Contact', { content_name: destination || 'General', content_category: source });
}

export function trackPhoneCallClick(source: string): void {
  trackEvent('phone_call_click', { source });
  trackMetaEvent('Contact', { content_category: `phone_${source}` });
}

/** Fired when the enquiry form is submitted, before the network round-trip. */
export function trackQuoteFormSubmit(destination: string, source: string): void {
  trackEvent('quote_submitted', { destination, source, currency: 'INR' });
}

/** Fired only after the server confirms the lead, so it can be counted as the hard conversion. */
export function trackQuoteFormSuccess(destination: string, leadId?: string): void {
  trackEvent('generate_lead', { destination, lead_id: leadId || '', currency: 'INR' });
  trackMetaEvent('Lead', { content_name: destination, currency: 'INR' });
}

export function trackAIPlanGenerated(destination: string, days?: number): void {
  trackEvent('ai_plan_generated', { destination, trip_days: days ?? 0 });
  trackMetaEvent('CustomizeProduct', { content_name: destination });
}

export function trackAIPlanRequested(destination: string): void {
  trackEvent('ai_plan_requested', { destination });
}

/** Engagement signals - useful for remarketing audiences, not as conversions. */
export function trackPackageView(packageSlug: string, destination: string): void {
  trackEvent('view_package', { package_slug: packageSlug, destination });
  trackMetaEvent('ViewContent', { content_ids: [packageSlug], content_name: destination, content_type: 'product' });
}

export function trackSearch(searchTerm: string): void {
  trackEvent('search', { search_term: searchTerm });
  trackMetaEvent('Search', { search_string: searchTerm });
}
