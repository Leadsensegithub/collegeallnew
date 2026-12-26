import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { ContactUsPage } from "@/features/contact";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildCanonicalUrl } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Student Enquiries & Counselling",
  description:
    "Have questions about universities, courses, eligibility, or admissions? Submit your student enquiry or connect with CollegeAll counselling support.",
  path: "/contact-us/",
  image: "/images/universities/bharathidasan.webp",
  imageAlt: "Recognised university entrance and green campus",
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
        name: "Contact Us",
        item: buildCanonicalUrl("/contact-us/"),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <ContactUsPage />
    </>
  );
}
