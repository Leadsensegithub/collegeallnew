import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { StudentSupportPage } from "@/features/resources";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Student Support Centre",
  description:
    "Get student support on course selection, university comparisons, application guidance, document checklists, and general enquiries at CollegeAll.",
  path: "/student-support/",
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
        name: "Student Support",
        item: buildCanonicalUrl("/student-support/"),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <StudentSupportPage />
    </>
  );
}
