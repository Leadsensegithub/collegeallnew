import type { HttpMethod } from "@/types/api";

/**
 * Registry of backend endpoints.
 *
 * Every entry below was OBSERVED in the legacy PHP site's JavaScript during
 * the Phase 0 audit. None is verified against backend source or docs, so all
 * are `status: "unverified"`, and `serverApiRequest` refuses to call them.
 *
 * Request and response types are intentionally absent. They are added, with
 * Zod schemas, when an endpoint is verified. See docs/API_CONTRACTS.md for
 * what was observed and the verification procedure.
 */

export type EndpointAuth = "none" | "session";

export type EndpointVerification =
  | { readonly status: "unverified"; readonly observedIn: string }
  | { readonly status: "verified"; readonly verifiedOn: string; readonly evidence: string };

export interface EndpointDefinition {
  readonly id: string;
  readonly method: HttpMethod;
  /** Path relative to API_BASE_URL. `:name` marks a path parameter. */
  readonly path: string;
  readonly auth: EndpointAuth;
  readonly verification: EndpointVerification;
}

/**
 * How a session is forwarded to the backend.
 *
 * Observed: the legacy dashboard sends the token in an `authtoken` request
 * header. Unverified: token format, lifetime, refresh and whether the backend
 * accepts any other mechanism. Change only this object when verified.
 */
export const AUTH_FORWARDING = {
  mechanism: "header",
  headerName: "authtoken",
  verified: false,
} as const;

const unverified = (observedIn: string): EndpointVerification => ({
  status: "unverified",
  observedIn,
});

function define<const T extends Record<string, Omit<EndpointDefinition, "id">>>(
  defs: T,
): { readonly [K in keyof T]: EndpointDefinition & { readonly id: K & string } } {
  const out: Record<string, EndpointDefinition> = {};
  for (const [id, def] of Object.entries(defs)) out[id] = { id, ...def };
  return out as { readonly [K in keyof T]: EndpointDefinition & { readonly id: K & string } };
}

export const endpoints = define({
  login: {
    method: "POST",
    path: "/api/v1/login",
    auth: "none",
    verification: unverified("signin/index.php"),
  },
  signupLead: {
    method: "POST",
    path: "/api/v1/leads",
    auth: "none",
    verification: unverified("signup/index.php"),
  },
  verifyOtp: {
    method: "POST",
    path: "/api/v1/verify-otp",
    auth: "none",
    verification: unverified("verify/index.php, universities/js/form-validation.js"),
  },
  crmLead: {
    method: "POST",
    path: "/api/v1/crm_leads",
    auth: "none",
    verification: unverified("universities/js/form-validation.js, index.php"),
  },
  userDetails: {
    method: "GET",
    path: "/api/v1/getuser-details/",
    auth: "session",
    verification: unverified("dashboard/js/script.js"),
  },
  selectedCourses: {
    method: "GET",
    path: "/api/v1/getcourse-details",
    auth: "session",
    verification: unverified("dashboard/js/script.js"),
  },
  selectCourse: {
    method: "POST",
    path: "/api/v1/course-selected",
    auth: "session",
    verification: unverified("dashboard/js/script.js"),
  },
  allUniversities: {
    method: "GET",
    path: "/api/v1/all-universities",
    auth: "none",
    verification: unverified("script.js, dashboard/js/script.js"),
  },
  coursesByUniversity: {
    method: "POST",
    path: "/api/v1/get-courses",
    auth: "none",
    verification: unverified("dashboard/js/script.js"),
  },
  topCourses: {
    method: "POST",
    path: "/api/v1/topcourse",
    auth: "none",
    verification: unverified("script.js"),
  },
  universityCourses: {
    method: "GET",
    path: "/api/v1/filtercourse-university",
    auth: "none",
    verification: unverified("universities/js/script.js"),
  },
  universityFilter: {
    method: "GET",
    path: "/api/v1/universityfilter",
    auth: "none",
    verification: unverified("landingpage/desktop/desktop.php"),
  },
  search: {
    method: "GET",
    path: "/api/v1/seachvalue",
    auth: "none",
    verification: unverified("search/index.php"),
  },
  oneWeekCourses: {
    method: "GET",
    path: "/api/v1/get-one-week-course",
    auth: "none",
    verification: unverified("one-week-online-courses/script.js"),
  },
  oneWeekCourseLead: {
    method: "POST",
    path: "/api/v1/course_leads",
    auth: "none",
    verification: unverified("one-week-online-courses/js/course.js"),
  },
  oneWeekCourseVerifyOtp: {
    method: "POST",
    path: "/api/v1/course-verify-otp",
    auth: "none",
    verification: unverified("one-week-online-courses/js/course.js"),
  },
  promoCodeVerify: {
    method: "POST",
    path: "/api/v1/promo_code/verify",
    auth: "none",
    verification: unverified("one-week-online-courses/js/course.js (commit 5df4f83)"),
  },
  referralSubmit: {
    method: "POST",
    path: "/api/v1/referral/submit",
    auth: "none",
    verification: unverified("refer-and-earn/index.php"),
  },
  activeAds: {
    method: "GET",
    path: "/api/v1/ads/active",
    auth: "none",
    verification: unverified("blogs/*/index.php"),
  },
  clickLog: {
    method: "POST",
    path: "/api/v1/click-log",
    auth: "none",
    verification: unverified("script.js"),
  },
});

export type EndpointId = keyof typeof endpoints;
