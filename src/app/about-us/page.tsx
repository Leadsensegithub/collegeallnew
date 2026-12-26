import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { AboutUsPage } from "@/features/about";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn how CollegeAll helps students discover recognised universities, compare programmes, and receive personalised admission guidance across India.",
  path: "/about-us/",
  image: "/images/universities/campus.webp",
  imageAlt: "College students smiling together on a university campus",
});

export default function Page() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: buildCanonicalUrl("/") },
      { "@type": "ListItem", position: 2, name: "About Us", item: buildCanonicalUrl("/about-us/") },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <AboutUsPage />
    </>
  );
}
