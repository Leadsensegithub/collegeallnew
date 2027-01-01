import type { Metadata, Viewport } from "next";
import Script from "next/script";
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

const GTM_CONTAINER_ID = "GTM-K62JGSBH";
const GTM_SECONDARY_CONTAINER_ID = "GTM-WCPND7HZ";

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
        <noscript>
          <iframe
            title="Google Tag Manager"
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <JsonLd data={rootStructuredData} />
        {children}
        <Suspense fallback={null}>
          <ScholarshipFloatingWidget />
        </Suspense>
        <Toaster />
        <GoogleAnalytics />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){if(w.__gtmInitialized)return;w.__gtmInitialized=true;w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');`}
        </Script>
        <Script
          id="gtm-wcpnd7hz-src"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_SECONDARY_CONTAINER_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtm-wcpnd7hz-init" strategy="afterInteractive">
          {`(function(w){w.dataLayer=w.dataLayer||[];if(typeof w.gtag!=='function'){w.gtag=function(){w.dataLayer.push(arguments);};}if(!w.__gtmWcpnd7hzInitialized){w.__gtmWcpnd7hzInitialized=true;if(!w.__gaInitialized){w.gtag('js',new Date());}}})(window);`}
        </Script>
        <Script
          id="emovur-whatsapp-widget"
          src="https://wa-widget.emovur.com/widget.js?v=9&wid=49a851df-aa57-426b-8ee9-618675d2b90b"
          strategy="afterInteractive"
          data-widget-id="49a851df-aa57-426b-8ee9-618675d2b90b"
        />
      </body>
    </html>
  );
}
