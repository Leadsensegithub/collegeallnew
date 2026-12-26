import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { AdmissionGuidePage } from "@/features/resources";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Admission Guide — Process, Eligibility & Documents",
  description:
    "Follow the six-step CollegeAll admission process, review UG, PG, and online eligibility considerations, and prepare required admission documents.",
  path: "/admission-guide/",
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
        name: "Admission Guide",
        item: buildCanonicalUrl("/admission-guide/"),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <AdmissionGuidePage />
    </>
  );
}
