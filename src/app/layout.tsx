import type { Metadata, Viewport } from "next";
import { Suspense } from "react";

import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { JsonLd } from "@/components/seo/json-ld";
import { Toaster } from "@/components/ui/toaster";
import { SOCIAL_LINKS } from "@/config/navigation";
import { getPublicEnv, resolveMetadataBaseUrl } from "@/config/public-env";
import { ScholarshipFloatingWidget } from "@/features/scholarships/components/scholarship-floating-widget";
import { shouldIndexSite } from "@/lib/seo/indexability";
import { buildCanonicalUrl, getSiteUrl } from "@/lib/seo/site";
import { cn } from "@/utils/cn";

import { poppins } from "./fonts";
import "./globals.css";

export function generateMetadata(): Metadata {
  const allowIndexing = shouldIndexSite();
  const { NEXT_PUBLIC_SITE_NAME } = getPublicEnv();
  const metadataBase = resolveMetadataBaseUrl();
  const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

  return {
    ...(metadataBase ? { metadataBase } : {}),
    title: {
      default: NEXT_PUBLIC_SITE_NAME,
      template: `%s | ${NEXT_PUBLIC_SITE_NAME}`,
    },
    description:
      "Compare recognised universities across India, explore UG, PG, and 100% online programmes, and get personalised admission counselling on CollegeAll.",
    openGraph: {
      type: "website",
      siteName: NEXT_PUBLIC_SITE_NAME,
      locale: "en_IN",
      ...(metadataBase ? { url: metadataBase } : {}),
    },
    twitter: {
      card: "summary_large_image",
    },
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
    robots: allowIndexing
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  };
}

export const viewport: Viewport = {
  themeColor: "#0755d9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { NEXT_PUBLIC_SITE_NAME } = getPublicEnv();
  const siteUrl = getSiteUrl();
  const homeUrl = buildCanonicalUrl("/");
  const logoUrl = siteUrl ? `${siteUrl}/brand/collegeall-logo.png` : "/brand/collegeall-logo.png";

  const rootStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: NEXT_PUBLIC_SITE_NAME,
      url: homeUrl,
      logo: logoUrl,
      ...(SOCIAL_LINKS.length > 0 ? { sameAs: SOCIAL_LINKS.map((item) => item.href) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: NEXT_PUBLIC_SITE_NAME,
      url: homeUrl,
    },
  ];

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={cn(poppins.variable, "h-full antialiased")}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js-reveal');",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <JsonLd data={rootStructuredData} />
        {children}
        <Suspense fallback={null}>
          <ScholarshipFloatingWidget />
        </Suspense>
        <Toaster />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
