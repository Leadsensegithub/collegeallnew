import Script from "next/script";
import { Suspense } from "react";

import {
  ALLOWED_UTM_PARAMS,
  getDefaultAnalyticsConsent,
  getGaMeasurementId,
} from "@/lib/analytics";

import { AnalyticsPageView } from "./analytics-page-view";

/**
 * Loads Google Analytics 4 once with Consent Mode v2 defaults (configured via
 * `NEXT_PUBLIC_GA_CONSENT_DEFAULT`, defaulting `analytics_storage` to `"granted"`
 * while keeping ad storage signals `"denied"`) executed before GA4 configuration,
 * plus manual de-duplicated route `page_view` tracking (`send_page_view: false`).
 * Renders nothing when `NEXT_PUBLIC_GA_ID` is unset.
 */
export function GoogleAnalytics() {
  const gaId = getGaMeasurementId();
  if (!gaId) {
    return null;
  }

  const defaultAnalyticsStorage = getDefaultAnalyticsConsent();

  const initSnippet = `
window.dataLayer = window.dataLayer || [];
if (typeof window.gtag !== "function") {
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
}
if (!window.__gaInitialized) {
  window.__gaInitialized = true;
  window.gtag("consent", "default", {
    analytics_storage: ${JSON.stringify(defaultAnalyticsStorage)},
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  if (typeof window.__gaConsentOverride === "boolean") {
    window.gtag("consent", "update", {
      analytics_storage: window.__gaConsentOverride ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
  }
  var allowedUtm = ${JSON.stringify(ALLOWED_UTM_PARAMS)};
  var rawParams = new URLSearchParams(window.location.search || "");
  var utmParams = new URLSearchParams();
  for (var i = 0; i < allowedUtm.length; i++) {
    var val = (rawParams.get(allowedUtm[i]) || "").trim();
    if (val) utmParams.set(allowedUtm[i], val);
  }
  var cleanPath = window.location.pathname || "/";
  var cleanQuery = utmParams.toString();
  var cleanLocation = window.location.origin + cleanPath + (cleanQuery ? "?" + cleanQuery : "");
  window.gtag("set", { page_location: cleanLocation, page_path: cleanPath });
  window.gtag("js", new Date());
  window.gtag("config", ${JSON.stringify(gaId)}, {
    send_page_view: false,
    page_location: cleanLocation,
    page_path: cleanPath
  });
  window.dispatchEvent(new Event("collegeall:ga-ready"));
}
`.trim();

  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {initSnippet}
      </Script>
      <Script
        id="ga4-gtag"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
      <Suspense fallback={null}>
        <AnalyticsPageView />
      </Suspense>
    </>
  );
}
