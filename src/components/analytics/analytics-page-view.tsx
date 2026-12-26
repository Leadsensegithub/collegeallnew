"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

import { buildCleanAnalyticsUrl, canSendAnalytics, trackPageView } from "@/lib/analytics";

/**
 * Sends a de-duplicated GA4 `page_view` event on initial load and client route
 * changes under Advanced Consent Mode.
 * Strips all query parameters except allowlisted `utm_*` marketing tags.
 */
export function AnalyticsPageView() {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const lastSentUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const sendCurrentPageView = () => {
      if (!canSendAnalytics()) return;

      const cleanUrl = buildCleanAnalyticsUrl(window.location.origin, pathname, searchParams);
      if (lastSentUrlRef.current === cleanUrl) {
        return;
      }

      lastSentUrlRef.current = cleanUrl;
      trackPageView(cleanUrl, pathname);
    };

    sendCurrentPageView();

    window.addEventListener("collegeall:ga-ready", sendCurrentPageView);
    window.addEventListener("collegeall:analytics-consent", sendCurrentPageView);
    return () => {
      window.removeEventListener("collegeall:ga-ready", sendCurrentPageView);
      window.removeEventListener("collegeall:analytics-consent", sendCurrentPageView);
    };
  }, [pathname, searchParams]);

  return null;
}
