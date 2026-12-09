declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | "whatsapp_click"
  | "project_cta_click"
  | "contact_form_attempt"
  | "eni_interaction"
  | "elin_interaction"
  | "language_select"
  | "portfolio_open"
  | "sound_toggle";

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
  } catch {
    // Analytics must never interrupt user flows
  }
}
