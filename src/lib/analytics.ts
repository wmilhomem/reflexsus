export type AnalyticsEventName =
  | "cta_click"
  | "video_sim_open"
  | "demo_completed"
  | "lead_form_submit";

export interface AnalyticsPayload {
  label?: string;
  location?: string;
  niche?: string;
  outcome?: "qualified" | "cold";
  plan?: string;
  [key: string]: string | number | boolean | undefined;
}

export interface TrackedEvent {
  event: AnalyticsEventName;
  payload: AnalyticsPayload;
  timestamp: string;
}

declare global {
  interface Window {
    __reflexsusEvents?: TrackedEvent[];
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(event: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  const entry: TrackedEvent = {
    event,
    payload,
    timestamp: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    if (!Array.isArray(window.__reflexsusEvents)) {
      window.__reflexsusEvents = [];
    }
    window.__reflexsusEvents.push(entry);

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, ...payload });
    }
  }

  if (import.meta.env.DEV) {
    console.info("[Reflexsus Analytics]", event, payload);
  }
}
