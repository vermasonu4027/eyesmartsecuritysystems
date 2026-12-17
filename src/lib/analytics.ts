/**
 * Lead tracking. Events go to GA4 only when gtag is loaded (NEXT_PUBLIC_GA_ID set) AND the
 * visitor accepted the consent notice: Consent Mode v2 drops them otherwise.
 */
export type TrackEvent =
  | "click_call"
  | "click_whatsapp"
  | "click_survey"
  | "whatsapp_callback_intent"
  | "generate_lead";

export type TrackLocation =
  | "header"
  | "hero"
  | "mobile_bar"
  | "cta_banner"
  | "packages"
  | "city_page"
  | "footer"
  | "floating"
  | "contact"
  | "mobile_nav";

export interface TrackParams {
  location?: TrackLocation;
  city?: string;
  package?: string;
  [key: string]: string | number | undefined;
}

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

export const CONSENT_KEY = "es-consent";

export function track(event: TrackEvent, params: TrackParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const gtag = window.gtag;
  // Defer so a tap on Call/WhatsApp never waits on analytics (keeps INP low).
  const send = () => gtag("event", event, params);
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(send, { timeout: 1000 });
  } else {
    setTimeout(send, 0);
  }
}

export function setAnalyticsConsent(granted: boolean) {
  try {
    localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
  } catch {
    // storage blocked: consent stays for this page view only
  }
  window.gtag?.("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
  });
}
