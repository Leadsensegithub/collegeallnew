import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { ListingSearchParamsBoundary } from "@/components/seo/search-params-marker";
import { UNIVERSITIES_CATALOG, UniversitySuggestionsPage } from "@/features/universities/server";
import { buildMetadata, hasActiveListingParams } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

export async function generateMetadata({
  searchParams,
}: PageProps<"/universities">): Promise<Metadata> {
  const params = await searchParams;
  const isFiltered = hasActiveListingParams(params);

  return buildMetadata({
    title: "Universities — Find the University That Matches Your Goals",
    description:
      "Explore recognised partner universities in Tamil Nadu and across India, filter by location or study mode, and compare official options on CollegeAll.",
    path: "/universities/",
    image: "/images/universities/campus.webp",
    imageAlt: "Recognised partner universities directory",
    ...(isFiltered ? { noindex: true, follow: true } : {}),
  });
}

export default function Page({ searchParams }: PageProps<"/universities">) {
  const canonicalUrl = buildCanonicalUrl("/universities/");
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
          item: canonicalUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Universities",
      url: canonicalUrl,
      description:
        "Curated directory of recognised partner universities with filterable location, university type, and online/UG/PG programme availability.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: UNIVERSITIES_CATALOG.map((uni, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: uni.name,
          url: buildCanonicalUrl(`/universities/${uni.slug}/`),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ListingSearchParamsBoundary searchParams={searchParams} />
      <UniversitySuggestionsPage />
    </>
  );
}
