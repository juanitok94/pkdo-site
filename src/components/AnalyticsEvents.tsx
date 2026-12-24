"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * One click listener for the whole site.
 * - Any element with data-track="event_name" sends that event, with
 *   data-track-label as its label.
 * - Any mailto link sends contact_click.
 * Every event also carries the page path, so DM traffic to /loyalty is easy
 * to read in GA4.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      if (!target?.closest) return;
      const page_path = window.location.pathname;

      const tagged = target.closest<HTMLElement>("[data-track]");
      if (tagged) {
        track(tagged.dataset.track!, {
          label: tagged.dataset.trackLabel,
          page_path,
        });
        return;
      }

      const link = target.closest<HTMLAnchorElement>('a[href^="mailto:"]');
      if (link) {
        track("contact_click", {
          label: link.textContent?.trim().slice(0, 60),
          page_path,
        });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
