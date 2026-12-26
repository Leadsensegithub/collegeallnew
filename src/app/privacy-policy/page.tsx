import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { PrivacyPolicyPage } from "@/features/legal";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

const POLICY_DESCRIPTION =
  "Read the official Privacy Policy of CollegeAll to understand how we collect, protect, and handle your personal data on our education platform.";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: POLICY_DESCRIPTION,
  path: "/privacy-policy/",
  record: {
    slug: "privacy-policy",
    published: true,
  },
});

export default function Page() {
  const canonicalUrl = buildCanonicalUrl("/privacy-policy/");
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: buildCanonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Privacy Policy", item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Privacy Policy | CollegeAll",
      description: POLICY_DESCRIPTION,
      url: canonicalUrl,
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <PrivacyPolicyPage />
    </>
  );
}
