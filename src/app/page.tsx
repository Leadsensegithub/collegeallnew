import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { getHandoverSeoByPath, HANDOVER_SITE_ORIGIN } from "@/config/seo-handover";
import { HomePage } from "@/features/home";
import { buildMetadata } from "@/lib/seo/metadata";

const HOME_SEO = getHandoverSeoByPath("/")!;

// NOTE: `/images/og-home.jpg` (1200x630) specified by the handover PDF is not yet
// present in `public/images/`. Using the existing verified branded banner avoids
// publishing a broken 404 social image URL until `/images/og-home.jpg` is uploaded.
const HOME_OG_IMAGE_FALLBACK = "/images/home/hero-section-img.webp";

export const metadata: Metadata = buildMetadata({
  title: HOME_SEO.seoTitle,
  titleAbsolute: true,
  description: HOME_SEO.metaDescription,
  preserveExactDescription: true,
  ogTitle: HOME_SEO.ogTitle,
  ogDescription: HOME_SEO.ogDescription,
  path: HOME_SEO.path,
  canonicalUrl: HOME_SEO.canonicalUrl,
  type: HOME_SEO.ogType,
  image: HOME_OG_IMAGE_FALLBACK,
  imageAlt: "Students comparing online degrees and partner universities on CollegeAll",
});

// Live programme ItemList recommended by PDF Page 15 (only existing live routes included;
// `/courses/online-msc/` is omitted until that route is live to avoid linking to a 404).
const HOME_ITEM_LIST_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Featured Online Degree Programmes on CollegeAll",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Online MBA",
      url: `${HANDOVER_SITE_ORIGIN}/courses/online-mba/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "PGDM at LIBA",
      url: `${HANDOVER_SITE_ORIGIN}/courses/pgdm/`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Online MCA",
      url: `${HANDOVER_SITE_ORIGIN}/courses/online-mca/`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Online MA",
      url: `${HANDOVER_SITE_ORIGIN}/courses/online-ma/`,
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Online M.Com",
      url: `${HANDOVER_SITE_ORIGIN}/courses/online-mcom/`,
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Online BBA",
      url: `${HANDOVER_SITE_ORIGIN}/courses/online-bba/`,
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "Online BCA",
      url: `${HANDOVER_SITE_ORIGIN}/courses/online-bca/`,
    },
    {
      "@type": "ListItem",
      position: 8,
      name: "Online B.Com",
      url: `${HANDOVER_SITE_ORIGIN}/courses/online-bcom/`,
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={HOME_ITEM_LIST_JSON_LD} />
      <HomePage />
    </>
  );
}
