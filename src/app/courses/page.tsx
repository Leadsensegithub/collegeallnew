import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { ListingSearchParamsBoundary } from "@/components/seo/search-params-marker";
import { COURSES_DIRECTORY, CoursesPage } from "@/features/courses";
import { buildMetadata, hasActiveListingParams } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

export async function generateMetadata({ searchParams }: PageProps<"/courses">): Promise<Metadata> {
  const params = await searchParams;
  const isFiltered = hasActiveListingParams(params);

  return buildMetadata({
    title: "Explore All Courses — UG, PG & Online Programmes",
    description:
      "Browse verified UG, PG, and 100% online courses across partner universities. Compare tuition fees, eligibility, and study modes on CollegeAll.",
    path: "/courses/",
    image: "/images/heroes/hero-courses.webp",
    imageAlt: "Students exploring courses on CollegeAll",
    ...(isFiltered ? { noindex: true, follow: true } : {}),
  });
}

export default function Page({ searchParams }: PageProps<"/courses">) {
  const canonicalUrl = buildCanonicalUrl("/courses/");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: buildCanonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Courses", item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Explore All Courses",
      url: canonicalUrl,
      description:
        "Verified directory of UG, PG, and Online courses across recognised partner universities.",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: COURSES_DIRECTORY.length,
        itemListElement: COURSES_DIRECTORY.map((course, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: course.fullTitle,
          url: buildCanonicalUrl(course.href),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ListingSearchParamsBoundary searchParams={searchParams} />
      <CoursesPage />
    </>
  );
}
