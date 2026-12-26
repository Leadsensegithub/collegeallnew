import "server-only";

import { cache } from "react";

import type { ResolvedCourseBundle, ResolvedUniversityBundle } from "../types";
import { getCourseBundleBySlugs, getUniversityBundleBySlug } from "./catalog";

/**
 * Request-memoized server loaders so `generateMetadata`, route `<JsonLd>`,
 * and page components resolve each university/course bundle at most once per request.
 */
export const getCachedUniversityBundle = cache(
  (universitySlug: string): ResolvedUniversityBundle | undefined => {
    return getUniversityBundleBySlug(universitySlug);
  },
);

export const getCachedCourseBundle = cache(
  (universitySlug: string, courseSlug: string): ResolvedCourseBundle | undefined => {
    return getCourseBundleBySlugs(universitySlug, courseSlug);
  },
);
