export type AnalyticsPageType =
  | "ads_landing"
  | "contact"
  | "lp_bis"
  | "lp_epr"
  | "lp_bee";

type LeadEventPayload = {
  page_type: AnalyticsPageType;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function pushGenerateLeadEvent(payload: LeadEventPayload): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "generate_lead",
    ...payload,
  });
}
