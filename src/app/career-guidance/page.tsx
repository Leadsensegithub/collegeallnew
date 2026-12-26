import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { CareerGuidancePage } from "@/features/resources";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Career Guidance — Explore Study Areas & Pathways",
  description:
    "Explore career pathways across Management, IT, Science, Commerce, Humanities, and Healthcare to find the right university courses on CollegeAll.",
  path: "/career-guidance/",
});

export default function Page() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: buildCanonicalUrl("/") },
      {
        "@type": "ListItem",
        position: 2,
        name: "Career Guidance",
        item: buildCanonicalUrl("/career-guidance/"),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <CareerGuidancePage />
    </>
  );
}
