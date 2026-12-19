import type { BillingPeriod } from "./pricing";

/** Every analytics event the page fires, with its parameters. */
export type AnalyticsEvents = {
  cta_click: { location: string };
  form_start: { location: string };
  trial_signup: { location: string; plan?: string; period?: BillingPeriod };
  pricing_toggle: { period: BillingPeriod };
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Push an event onto window.dataLayer (created on first use). Safe to call during SSR. */
export function track<K extends keyof AnalyticsEvents>(event: K, params: AnalyticsEvents[K]): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
