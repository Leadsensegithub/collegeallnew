import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/seo/json-ld";
import { getHandoverSeoByPath } from "@/config/seo-handover";
import {
  UniversityProfileView,
  getAllUniversityStaticParams,
  getCachedUniversityBundle,
} from "@/features/universities/server";
import { buildMetadata, buildSeoDescription } from "@/lib/seo/metadata";
import { buildCanonicalUrl, getSiteUrl } from "@/lib/seo/site";

export const instant = false;

export function generateStaticParams() {
  return getAllUniversityStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/universities/[universitySlug]">): Promise<Metadata> {
  const { universitySlug } = await params;
  const bundle = getCachedUniversityBundle(universitySlug);
  if (!bundle) {
    return buildMetadata({
      title: "University Not Found",
      description: "The requested university profile could not be found on CollegeAll.",
      path: `/universities/${universitySlug}/`,
      noindex: true,
    });
  }

  const { university, programs } = bundle;
  const locationLabel =
    university.city && university.state
      ? `${university.city}, ${university.state}`
      : university.country || "";
  const title = locationLabel
    ? `${university.name} — Courses, Fees & Admissions`
    : `${university.name} — Courses & Fees`;
  const description = buildSeoDescription([
    `Explore ${programs.length} ${programs.length === 1 ? "programme" : "verified programmes"} at ${university.name}${
      locationLabel ? ` (${locationLabel})` : ""
    }`,
    university.accreditation?.length ? `Accreditation: ${university.accreditation.join(", ")}` : "",
    "Compare fees and admissions on CollegeAll",
  ]);

  const uniPath = `/universities/${university.slug}/`;
  const handoverSeo = getHandoverSeoByPath(uniPath);

  if (handoverSeo) {
    return buildMetadata({
      title: handoverSeo.seoTitle,
      titleAbsolute: true,
      description: handoverSeo.metaDescription,
      preserveExactDescription: true,
      ogTitle: handoverSeo.ogTitle,
      ogDescription: handoverSeo.ogDescription,
      path: uniPath,
      canonicalUrl: handoverSeo.canonicalUrl,
      type: handoverSeo.ogType,
      image: university.campusImage ?? university.logo,
      imageAlt: `${university.name} campus`,
      record: {
        slug: university.slug,
        published: true,
      },
    });
  }

  return buildMetadata({
    title,
    description,
    path: uniPath,
    image: university.campusImage ?? university.logo,
    imageAlt: `${university.name} campus`,
    record: {
      slug: university.slug,
      published: true,
    },
  });
}

export default async function UniversityProfilePage({
  params,
}: PageProps<"/universities/[universitySlug]">) {
  const { universitySlug } = await params;
  const bundle = getCachedUniversityBundle(universitySlug);
  if (!bundle) notFound();

  const { university, profile } = bundle;
  const canonical = buildCanonicalUrl(`/universities/${university.slug}/`);
  const siteUrl = getSiteUrl();
  const logoUrl = university.logo
    ? siteUrl && !/^https?:\/\//i.test(university.logo)
      ? `${siteUrl}${university.logo}`
      : university.logo
    : undefined;

  const addressCountry =
    university.country ?? (university.city && university.state ? "IN" : undefined);
  const hasAddress = Boolean(
    profile.campusAddress || university.city || university.state || addressCountry,
  );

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
          item: buildCanonicalUrl("/universities/"),
        },
        { "@type": "ListItem", position: 3, name: university.name, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollegeOrUniversity",
      name: university.name,
      ...(profile.detailedOverview ? { description: profile.detailedOverview } : {}),
      url: canonical,
      ...(logoUrl ? { logo: logoUrl } : {}),
      ...(hasAddress
        ? {
            address: {
              "@type": "PostalAddress",
              ...(profile.campusAddress ? { streetAddress: profile.campusAddress } : {}),
              ...(university.city ? { addressLocality: university.city } : {}),
              ...(university.state ? { addressRegion: university.state } : {}),
              ...(addressCountry ? { addressCountry } : {}),
            },
          }
        : {}),
    },
  ];

  return (
    <div className="flex min-h-full flex-col bg-surface-page">
      <Header currentPath="/universities/" universitySlug={university.slug} />
      <main className="flex-1">
        <JsonLd data={jsonLd} />
        <UniversityProfileView bundle={bundle} />
      </main>
      <Footer />
    </div>
  );
}
