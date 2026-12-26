declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __gaInitialized?: boolean;
    __gaConsentOverride?: boolean;
  }
}

export type AnalyticsParamValue = string | number | boolean | undefined;
export type AnalyticsEventParams = Record<string, AnalyticsParamValue>;

export const ALLOWED_UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

const BLOCKED_PII_KEYS = new Set([
  "name",
  "full_name",
  "fullname",
  "first_name",
  "firstname",
  "last_name",
  "lastname",
  "user_name",
  "username",
  "email",
  "email_address",
  "phone",
  "phone_number",
  "mobile",
  "mobile_number",
  "message",
  "enquiry",
  "enquiry_message",
  "comment",
  "notes",
  "address",
  "street",
  "street_address",
  "password",
  "passcode",
  "token",
  "access_token",
  "auth",
  "authorization",
  "secret",
  "cookie",
]);

const EMAIL_VALUE_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PENDING_EVENTS = 25;

let analyticsConsentOverride: boolean | undefined;
let lastSyncedPageLocation: string | null = null;
const pendingEvents: Array<{ name: string; params: Record<string, string | number | boolean> }> =
  [];
let flushListenerAttached = false;

export type AnalyticsConsentState = "granted" | "denied";

export function getGaMeasurementId(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_GA_ID?.trim();
  return raw && raw.length > 0 ? raw : undefined;
}

/**
 * Resolves the default Consent Mode v2 state for `analytics_storage` from
 * `NEXT_PUBLIC_GA_CONSENT_DEFAULT` ("granted" | "denied"), defaulting to "granted".
 */
export function getDefaultAnalyticsConsent(): AnalyticsConsentState {
  const raw = process.env.NEXT_PUBLIC_GA_CONSENT_DEFAULT?.trim().toLowerCase();
  return raw === "denied" ? "denied" : "granted";
}

export function isAnalyticsConsentGranted(): boolean {
  if (typeof window !== "undefined" && typeof window.__gaConsentOverride === "boolean") {
    return window.__gaConsentOverride;
  }
  if (typeof analyticsConsentOverride === "boolean") {
    return analyticsConsentOverride;
  }
  return getDefaultAnalyticsConsent() === "granted";
}

/**
 * Updates Google Consent Mode v2 storage permissions for analytics.
 * Preserves ad consent signals as `denied` and synchronizes pre-init changes
 * once `GoogleAnalytics` initializes `window.gtag`.
 */
export function updateAnalyticsConsent(granted: boolean): void {
  const nextGranted = Boolean(granted);
  analyticsConsentOverride = nextGranted;

  if (typeof window === "undefined") {
    return;
  }

  window.__gaConsentOverride = nextGranted;

  if (typeof window.gtag !== "function") {
    return;
  }

  try {
    window.gtag("consent", "update", {
      analytics_storage: nextGranted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.dispatchEvent(new Event("collegeall:analytics-consent"));
  } catch {
    // Never throw from client analytics wrappers.
  }
}

/**
 * Builds `origin + pathname` with only allowlisted marketing `utm_*` parameters.
 * Strips all other query parameters so user inputs or search queries never leak.
 */
export function buildCleanAnalyticsUrl(
  origin: string,
  pathname: string,
  searchParams: Pick<URLSearchParams, "get"> | null | undefined,
): string {
  const base = `${origin.replace(/\/+$/, "")}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
  if (!searchParams) return base;

  const utm = new URLSearchParams();
  for (const key of ALLOWED_UTM_PARAMS) {
    const val = searchParams.get(key)?.trim();
    if (val) {
      utm.set(key, val);
    }
  }

  const query = utm.toString();
  return query ? `${base}?${query}` : base;
}

function isBlockedPiiKey(key: string): boolean {
  const lower = key.trim().toLowerCase();
  const snake = key
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .toLowerCase();
  return BLOCKED_PII_KEYS.has(lower) || BLOCKED_PII_KEYS.has(snake);
}

function sanitizeEventParams(
  params?: AnalyticsEventParams,
): Record<string, string | number | boolean> {
  if (!params) return {};
  const cleaned: Record<string, string | number | boolean> = {};

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (isBlockedPiiKey(key)) continue;
    if (typeof value === "string" && EMAIL_VALUE_PATTERN.test(value.trim())) continue;
    cleaned[key] = value;
  }

  return cleaned;
}

/**
 * Returns true when GA4 is configured in a browser context and `window.gtag` is ready.
 * Under GA4 Advanced Consent Mode, cookieless signals are still eligible when
 * `analytics_storage` is denied, so `analyticsConsentGranted` does not block dispatch.
 */
export function canSendAnalytics(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(getGaMeasurementId()) &&
    typeof window.gtag === "function"
  );
}

function flushPendingEvents(): void {
  if (!canSendAnalytics()) return;

  while (pendingEvents.length > 0) {
    const next = pendingEvents.shift();
    if (!next) continue;
    try {
      window.gtag?.("event", next.name, next.params);
    } catch {
      // Never throw when analytics fails.
    }
  }
}

function queuePendingEvent(name: string, params: Record<string, string | number | boolean>): void {
  if (typeof window === "undefined" || !getGaMeasurementId()) return;

  if (pendingEvents.length >= MAX_PENDING_EVENTS) {
    pendingEvents.shift();
  }
  pendingEvents.push({ name, params });

  if (!flushListenerAttached) {
    flushListenerAttached = true;
    window.addEventListener(
      "collegeall:ga-ready",
      () => {
        flushListenerAttached = false;
        flushPendingEvents();
      },
      { once: true },
    );
  }
}

function syncSanitizedPageContext(explicitLocation?: string, explicitPath?: string): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  const pagePath = explicitPath ?? (window.location?.pathname || "/");
  const pageLocation =
    explicitLocation ??
    (window.location?.origin
      ? buildCleanAnalyticsUrl(
          window.location.origin,
          pagePath,
          new URLSearchParams(window.location.search),
        )
      : undefined);

  if (!pageLocation || lastSyncedPageLocation === pageLocation) return;
  lastSyncedPageLocation = pageLocation;

  try {
    window.gtag("set", {
      page_location: pageLocation,
      ...(pagePath ? { page_path: pagePath } : {}),
    });
  } catch {
    // Never throw when analytics fails.
  }
}

export function trackPageView(pageLocation: string, pagePath?: string): void {
  if (!canSendAnalytics()) return;

  try {
    syncSanitizedPageContext(pageLocation, pagePath);
    window.gtag?.("event", "page_view", {
      page_location: pageLocation,
      ...(pagePath ? { page_path: pagePath } : {}),
    });
  } catch {
    // Never throw when analytics fails.
  }
}

export function trackEvent(name: string, params?: AnalyticsEventParams): void {
  if (typeof window === "undefined" || !getGaMeasurementId()) return;

  const sanitized = sanitizeEventParams(params);
  if (typeof window.gtag !== "function") {
    queuePendingEvent(name, sanitized);
    return;
  }

  try {
    syncSanitizedPageContext();
    window.gtag("event", name, sanitized);
  } catch {
    // Never throw when analytics fails.
  }
}

export interface TrackApplyNowInput {
  university_id?: string | undefined;
  university_slug?: string | undefined;
  course_id?: string | undefined;
  course_slug?: string | undefined;
  placement: string;
}

export function trackApplyNow({
  university_id,
  university_slug,
  course_id,
  course_slug,
  placement,
}: TrackApplyNowInput): void {
  trackEvent("apply_now", {
    university_id,
    university_slug,
    course_id,
    course_slug,
    placement,
  });
}

export interface TrackGenerateLeadInput {
  lead_type: string;
  university_id?: string | undefined;
  course_id?: string | undefined;
  placement: string;
}

export function trackGenerateLead({
  lead_type,
  university_id,
  course_id,
  placement,
}: TrackGenerateLeadInput): void {
  trackEvent("generate_lead", {
    lead_type,
    university_id,
    course_id,
    placement,
  });
}

export interface TrackViewUniversityInput {
  university_id: string;
  university_slug: string;
  name: string;
}

export function trackViewUniversity({
  university_id,
  university_slug,
  name,
}: TrackViewUniversityInput): void {
  trackEvent("view_university", {
    university_id,
    university_slug,
    university_name: name,
  });
}

export interface TrackViewCourseInput {
  course_id: string;
  course_slug: string;
  university_id: string;
  level: string;
}

export function trackViewCourse({
  course_id,
  course_slug,
  university_id,
  level,
}: TrackViewCourseInput): void {
  trackEvent("view_course", {
    course_id,
    course_slug,
    university_id,
    level,
  });
}

export type ContactClickMethod = "phone" | "whatsapp" | "email" | "form";

export interface TrackContactClickInput {
  method: ContactClickMethod;
  placement: string;
}

export function trackContactClick({ method, placement }: TrackContactClickInput): void {
  trackEvent("contact_click", {
    method,
    placement,
  });
}
