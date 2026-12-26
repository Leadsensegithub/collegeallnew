import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CourseViewTracker } from "@/components/analytics/view-trackers";
import { JsonLd } from "@/components/seo/json-ld";
import { Skeleton } from "@/components/ui/skeleton";
import { buildMetadata, buildSeoDescription } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

import { getCachedCourseBundle } from "../data/server-catalog";
import { CourseDetailView } from "./course-detail-view";

export interface BuildCourseMetadataOptions {
  readonly isAlias?: boolean | undefined;
}

export function buildCourseMetadata(
  universitySlug: string,
  courseSlug: string,
  options?: BuildCourseMetadataOptions,
): Metadata {
  const bundle = getCachedCourseBundle(universitySlug, courseSlug);
  if (!bundle) {
    return buildMetadata({
      title: "Course Not Found",
      description: "The requested course page could not be found on CollegeAll.",
      path: `/universities/${universitySlug}/${courseSlug}/`,
      noindex: true,
    });
  }

  const { university, program } = bundle;
  const isDoctorate = program.level === "Doctorate";
  const title = isDoctorate
    ? `${program.name} — ${university.name}`
    : `${program.name} — ${university.shortName} Fees, Syllabus & Eligibility`;
  const modeLabel = program.mode ?? program.deliveryFormat ?? program.learningMode;
  const description = isDoctorate
    ? buildSeoDescription([
        `${program.name} at ${university.name}${university.country ? ` (${university.country})` : ""}: ${program.duration}, ${modeLabel}`,
        program.tuitionSummaryText ? `Fee: ${program.tuitionSummaryText}` : "",
        program.accreditation?.length ? `Accreditation: ${program.accreditation.join(", ")}` : "",
      ])
    : buildSeoDescription([
        `${program.name} at ${university.shortName}: ${program.duration}, ${modeLabel}`,
        `Tuition: ${program.tuitionSummaryText}`,
        "View syllabus, eligibility, and admission steps on CollegeAll",
        "View syllabus and eligibility",
      ]);
  const canonicalPath = `/universities/${university.slug}/${program.slug}/`;
  const isAlias = options?.isAlias === true;

  return buildMetadata({
    title,
    description,
    path: canonicalPath,
    image: university.campusImage,
    imageAlt: `${program.name} at ${university.name}`,
    record: {
      slug: program.slug,
      published: true,
      canonicalAlias: isAlias,
    },
    ...(isAlias ? { noindex: true, follow: true } : {}),
  });
}

export function CourseDetailFallback() {
  return (
    <div role="status" aria-label="Loading course details" className="space-y-8 pb-14">
      <div className="bg-navy py-14">
        <div className="container-site space-y-4">
          <Skeleton className="h-4 w-48 bg-white/15" />
          <Skeleton className="h-10 w-3/4 max-w-xl bg-white/20" />
          <Skeleton className="h-5 w-2/3 max-w-lg bg-white/15" />
        </div>
      </div>
      <div className="container-site space-y-4">
        <Skeleton className="h-48 w-full rounded-card" />
        <Skeleton className="h-64 w-full rounded-card" />
      </div>
    </div>
  );
}

export function CourseRouteBody({
  universitySlug,
  courseSlug,
}: {
  universitySlug: string;
  courseSlug: string;
}) {
  const bundle = getCachedCourseBundle(universitySlug, courseSlug);
  if (!bundle) notFound();

  const { university, program } = bundle;
  const universityUrl = buildCanonicalUrl(`/universities/${university.slug}/`);
  const canonical = buildCanonicalUrl(`/universities/${university.slug}/${program.slug}/`);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: buildCanonicalUrl("/") },
        {
          "@type": "ListItem",
          position: 2,
          name: "Universities",
          item: buildCanonicalUrl("/universities/"),
        },
        { "@type": "ListItem", position: 3, name: university.name, item: universityUrl },
        { "@type": "ListItem", position: 4, name: program.name, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: program.name,
      ...(program.overview
        ? { description: program.overview }
        : {
            description: `${program.name} at ${university.name} (${program.duration}, ${
              program.mode ?? program.learningMode
            })`,
          }),
      provider: {
        "@type": "CollegeOrUniversity",
        name: university.name,
        url: universityUrl,
      },
      ...(program.shortCode ? { courseCode: program.shortCode } : {}),
      ...(program.degreeType ? { educationalCredentialAwarded: program.degreeType } : {}),
      ...(program.duration ? { timeRequired: program.duration } : {}),
      url: canonical,
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <CourseViewTracker
        courseId={program.id}
        courseSlug={program.slug}
        universityId={university.id}
        level={program.level}
      />
      <CourseDetailView bundle={bundle} />
    </>
  );
}
