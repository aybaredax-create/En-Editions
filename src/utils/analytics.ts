declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | "whatsapp_click"
  | "project_cta_click"
  | "contact_form_attempt"
  | "eni_interaction"
  | "elin_interaction"
  | "language_select"
  | "language_banner_accept"
  | "language_banner_dismiss"
  | "portfolio_open"
  | "sound_toggle"
  | "service_page_view"
  | "insight_read"
  | "work_case_view"
  | "market_page_view"
  | "directory_navigation"
  | "catalogue_open"
  | "showreel_open";

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }
    const payload = JSON.stringify({
      event: eventName,
      params,
      path: window.location.pathname,
      ts: new Date().toISOString(),
    });
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/event", blob);
    }
  } catch {
    // Analytics must never interrupt user flows
  }
}
