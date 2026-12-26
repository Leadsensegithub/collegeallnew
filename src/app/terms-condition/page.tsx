import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { TermsConditionsPage } from "@/features/legal";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

const TERMS_DESCRIPTION =
  "Read CollegeAll's Terms and Conditions covering website ownership, platform usage, intellectual property, user responsibilities and service limitations.";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: TERMS_DESCRIPTION,
  path: "/terms-condition/",
  record: {
    slug: "terms-condition",
    published: true,
  },
});

export default function Page() {
  const canonicalUrl = buildCanonicalUrl("/terms-condition/");
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: buildCanonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Terms & Conditions | CollegeAll",
      description: TERMS_DESCRIPTION,
      url: canonicalUrl,
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <TermsConditionsPage />
    </>
  );
}
