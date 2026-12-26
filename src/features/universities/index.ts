/**
 * Client-safe default barrel for `@/features/universities`.
 * Server-only exports (`CourseRouteBody`, `buildCourseMetadata`, `getCached*`, page shells)
 * live strictly in `@/features/universities/server` so Client Components can never pull
 * `server-only` modules into browser bundles.
 */
export * from "./client";
