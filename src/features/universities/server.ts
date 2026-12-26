import "server-only";

export {
  CourseDetailFallback,
  CourseRouteBody,
  buildCourseMetadata,
  type BuildCourseMetadataOptions,
} from "./components/course-route-page";
export {
  ADDITIONAL_FEES_CATALOG,
  ADMISSIONS_CATALOG,
  CURRICULUM_CATALOG,
  DISCREPANCIES_CATALOG,
  ELIGIBILITY_CATALOG,
  FAQS_CATALOG,
  PROGRAMS_CATALOG,
  SCHOLARSHIPS_CATALOG,
  SEMESTER_FEES_CATALOG,
  SOURCE_REFERENCES_CATALOG,
  SPECIALIZATIONS_CATALOG,
  UNIVERSITIES_CATALOG,
  UNIVERSITY_PROFILES,
  getAllCourseStaticParams,
  getAllUniversityStaticParams,
  getCourseBundleBySlugs,
  getUniversityBundleBySlug,
} from "./data/catalog";
export { getCachedCourseBundle, getCachedUniversityBundle } from "./data/server-catalog";
export type {
  ResolvedCourseBundle,
  ResolvedUniversityBundle,
  UniversityEntry,
  UniversityProfile,
  ProgramRecord,
} from "./types";
export { UniversityProfileView } from "./components/university-profile-view";
export { UniversitiesPage } from "./universities-page";
export { UniversitySuggestionsPage } from "./university-suggestions-page";
