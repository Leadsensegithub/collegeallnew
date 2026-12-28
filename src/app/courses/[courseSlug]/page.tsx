import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/seo/json-ld";
import { getHandoverSeoByPath } from "@/config/seo-handover";
import {
  CourseGroupView,
  getAllGroupedCourseStaticParams,
  getGroupedCourseBySlug,
} from "@/features/courses";
import { buildMetadata, buildSeoDescription } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

export const instant = false;

export function generateStaticParams() {
  return getAllGroupedCourseStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[courseSlug]">): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = getGroupedCourseBySlug(courseSlug);

  if (!course) {
    return buildMetadata({
      title: "Course Not Found",
      description: "The requested course comparison page could not be found on CollegeAll.",
      path: `/courses/${courseSlug}/`,
      noindex: true,
    });
  }

  const uniLabel = `${course.universityCount} ${course.universityCount === 1 ? "University" : "Universities"}`;
  const title = `${course.shortName} — Compare ${uniLabel}, Fees & Duration`;
  const description = buildSeoDescription([
    `${course.fullName} (${course.levelName})`,
    `Compare ${course.programmes.length} ${course.programmes.length === 1 ? "programme" : "programmes"} across ${uniLabel.toLowerCase()}`,
    course.duration ? `Duration: ${course.duration}` : "",
  ]);

  const previewImage = course.programmes.find((p) => p.universityImage)?.universityImage;
  const coursePath = `/courses/${course.slug}/`;
  const handoverSeo = getHandoverSeoByPath(coursePath);

  if (handoverSeo) {
    return buildMetadata({
      title: handoverSeo.seoTitle,
      titleAbsolute: true,
      description: handoverSeo.metaDescription,
      preserveExactDescription: true,
      ogTitle: handoverSeo.ogTitle,
      ogDescription: handoverSeo.ogDescription,
      path: coursePath,
      canonicalUrl: handoverSeo.canonicalUrl,
      type: handoverSeo.ogType,
      ...(previewImage ? { image: previewImage, imageAlt: course.shortName } : {}),
      record: {
        slug: course.slug,
        published: true,
      },
    });
  }

  return buildMetadata({
    title,
    description,
    path: coursePath,
    ...(previewImage ? { image: previewImage, imageAlt: course.shortName } : {}),
    record: {
      slug: course.slug,
      published: true,
    },
  });
}

export default async function GroupedCoursePage({ params }: PageProps<"/courses/[courseSlug]">) {
  const { courseSlug } = await params;
  const course = getGroupedCourseBySlug(courseSlug);
  if (!course) notFound();

  const canonicalUrl = buildCanonicalUrl(`/courses/${course.slug}/`);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: buildCanonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Courses", item: buildCanonicalUrl("/courses/") },
        { "@type": "ListItem", position: 3, name: course.shortName, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${course.shortName} — ${course.fullName}`,
      url: canonicalUrl,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: course.programmes.length,
        itemListElement: course.programmes.map((programme, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${programme.universityName} — ${programme.programName}`,
          url: buildCanonicalUrl(programme.href),
        })),
      },
    },
  ];

  return (
    <div className="flex min-h-full flex-col bg-[#f4f7fd]">
      <JsonLd data={jsonLd} />
      <Header currentPath="/courses/" />
      <main className="flex-1">
        <CourseGroupView course={course} />
      </main>
      <Footer />
    </div>
  );
}
