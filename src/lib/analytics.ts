/**
 * Google Analytics 4 measurement ID.
 * Set NEXT_PUBLIC_GA_ID in Vercel to change it. Set it to "off" to turn
 * analytics off. Unset, it falls back to the ID the site already uses.
 */
const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-NE5WCVG5GT";
export const GA_ID = RAW_GA_ID && RAW_GA_ID !== "off" ? RAW_GA_ID : "";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Send a GA4 event. Does nothing when analytics is off or blocked. */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || !GA_ID || !window.gtag) return;
  window.gtag("event", event, params);
}
