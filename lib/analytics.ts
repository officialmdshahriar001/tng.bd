export type CorporateEvent =
  | "portfolio_view"
  | "corporate_profile_view"
  | "contact_click"
  | "corporate_download"
  | "portfolio_cta_click";
export interface AnalyticsAdapter {
  record(event: CorporateEvent): void;
}
let adapter: AnalyticsAdapter | undefined;
// A future consent flow may opt in. The default sends and stores nothing.
export function configureAnalytics(
  consented: boolean,
  next?: AnalyticsAdapter,
) {
  adapter = consented ? next : undefined;
}
export function track(event: CorporateEvent) {
  if (typeof navigator !== "undefined" && navigator.doNotTrack === "1") return;
  try {
    adapter?.record(event);
  } catch {
    /* Analytics must never interrupt navigation or print. */
  }
}
