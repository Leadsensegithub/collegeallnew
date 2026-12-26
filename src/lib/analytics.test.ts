// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  buildCleanAnalyticsUrl,
  canSendAnalytics,
  getDefaultAnalyticsConsent,
  getGaMeasurementId,
  isAnalyticsConsentGranted,
  trackApplyNow,
  trackContactClick,
  trackEvent,
  trackGenerateLead,
  trackPageView,
  trackViewCourse,
  trackViewUniversity,
  updateAnalyticsConsent,
} from "./analytics";

describe("GA4 Consent Mode analytics helper", () => {
  const originalGaId = process.env.NEXT_PUBLIC_GA_ID;
  const originalConsentDefault = process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_GA_ID = "G-0QSQ16QJ8P";
    delete process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT;
    delete window.gtag;
    delete window.__gaInitialized;
    delete window.__gaConsentOverride;
  });

  afterEach(() => {
    if (originalGaId === undefined) {
      delete process.env.NEXT_PUBLIC_GA_ID;
    } else {
      process.env.NEXT_PUBLIC_GA_ID = originalGaId;
    }
    if (originalConsentDefault === undefined) {
      delete process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT;
    } else {
      process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT = originalConsentDefault;
    }
    delete window.gtag;
    delete window.__gaInitialized;
    delete window.__gaConsentOverride;
  });

  it("resolves NEXT_PUBLIC_GA_CONSENT_DEFAULT with granted fallback and disables tracking when GA ID is unset", () => {
    expect(getDefaultAnalyticsConsent()).toBe("granted");
    expect(isAnalyticsConsentGranted()).toBe(true);
    expect(getGaMeasurementId()).toBe("G-0QSQ16QJ8P");

    process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT = "denied";
    expect(getDefaultAnalyticsConsent()).toBe("denied");
    expect(isAnalyticsConsentGranted()).toBe(false);

    process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT = "granted";
    expect(getDefaultAnalyticsConsent()).toBe("granted");
    expect(isAnalyticsConsentGranted()).toBe(true);

    delete process.env.NEXT_PUBLIC_GA_ID;
    expect(getGaMeasurementId()).toBeUndefined();
    expect(canSendAnalytics()).toBe(false);

    expect(() => trackPageView("https://example.com/", "/")).not.toThrow();
    expect(() => trackEvent("apply_now", { placement: "hero" })).not.toThrow();
  });

  it("allows cookieless GA4 signals when analytics consent is denied and gtag is initialized", () => {
    process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT = "denied";
    const gtagMock = vi.fn();
    window.gtag = gtagMock;

    expect(isAnalyticsConsentGranted()).toBe(false);
    expect(canSendAnalytics()).toBe(true);

    trackPageView("https://collegeall.example/universities/liba/", "/universities/liba/");
    trackViewUniversity({
      university_id: "liba",
      university_slug: "liba",
      name: "Loyola Institute of Business Administration",
    });
    trackViewCourse({
      course_id: "online-pgdm",
      course_slug: "online-pgdm",
      university_id: "liba",
      level: "PG",
    });
    trackApplyNow({ university_id: "liba", course_id: "online-pgdm", placement: "hero" });
    trackGenerateLead({ lead_type: "contact_enquiry", university_id: "liba", placement: "form" });
    trackContactClick({ method: "phone", placement: "footer" });

    expect(gtagMock).toHaveBeenCalledWith("event", "page_view", {
      page_location: "https://collegeall.example/universities/liba/",
      page_path: "/universities/liba/",
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "view_university", {
      university_id: "liba",
      university_slug: "liba",
      university_name: "Loyola Institute of Business Administration",
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "view_course", {
      course_id: "online-pgdm",
      course_slug: "online-pgdm",
      university_id: "liba",
      level: "PG",
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "apply_now", {
      university_id: "liba",
      course_id: "online-pgdm",
      placement: "hero",
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "generate_lead", {
      lead_type: "contact_enquiry",
      university_id: "liba",
      placement: "form",
    });
    expect(gtagMock).toHaveBeenCalledWith("event", "contact_click", {
      method: "phone",
      placement: "footer",
    });
  });

  it("buffers events before gtag loads and flushes when collegeall:ga-ready fires", () => {
    trackApplyNow({ university_id: "liba", placement: "early_click" });

    const gtagMock = vi.fn();
    window.gtag = gtagMock;
    window.dispatchEvent(new Event("collegeall:ga-ready"));

    expect(gtagMock).toHaveBeenCalledTimes(1);
    expect(gtagMock).toHaveBeenCalledWith("event", "apply_now", {
      university_id: "liba",
      placement: "early_click",
    });
  });

  it("replays a pre-gtag consent update after defaults and keeps advertising denied", () => {
    process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT = "denied";
    updateAnalyticsConsent(true);
    expect(isAnalyticsConsentGranted()).toBe(true);
    expect(window.__gaConsentOverride).toBe(true);

    const gtagMock = vi.fn();
    window.gtag = gtagMock;

    window.gtag("consent", "default", {
      analytics_storage: getDefaultAnalyticsConsent(),
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    if (typeof window.__gaConsentOverride === "boolean") {
      window.gtag("consent", "update", {
        analytics_storage: window.__gaConsentOverride ? "granted" : "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }

    expect(gtagMock.mock.calls.slice(0, 2)).toEqual([
      [
        "consent",
        "default",
        {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        },
      ],
      [
        "consent",
        "update",
        {
          analytics_storage: "granted",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        },
      ],
    ]);

    gtagMock.mockClear();
    updateAnalyticsConsent(true);
    expect(gtagMock).toHaveBeenCalledWith("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    updateAnalyticsConsent(false);
    expect(isAnalyticsConsentGranted()).toBe(false);
    expect(gtagMock).toHaveBeenCalledWith("consent", "update", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  });

  it("strips PII keys, auth fields, and email values while preserving clean UTM URLs", () => {
    const gtagMock = vi.fn();
    window.gtag = gtagMock;

    trackEvent("generate_lead", {
      lead_type: "contact_enquiry",
      placement: "contact_page_form",
      name: "Alice",
      fullName: "Alice Doe",
      email: "alice@example.com",
      phoneNumber: "9876543210",
      message: "Hello",
      address: "Chennai",
      password: "secret",
      token: "jwt-123",
      custom_contact: "bob@example.com",
    });

    expect(gtagMock).toHaveBeenCalledWith("event", "generate_lead", {
      lead_type: "contact_enquiry",
      placement: "contact_page_form",
    });

    const url = buildCleanAnalyticsUrl(
      "https://collegeall.com/",
      "courses/",
      new URLSearchParams("q=mba&email=test@example.com&utm_source=google&utm_medium=cpc"),
    );
    expect(url).toBe("https://collegeall.com/courses/?utm_source=google&utm_medium=cpc");
  });
});
