# CollegeAll — Dynamic SEO, Google Search Console & GA4 Setup Guide

This document explains how to configure environment variables, verify Google Search Console, submit the sitemap index, and test Google Analytics 4 events for CollegeAll.

---

## 1. Required Environment Variables

Configure these in your hosting environment (and locally in `.env.local` if testing):

| Variable                          | Scope                  | Description                                                                                                                                                                | Missing Behavior                                                                                      |
| --------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`            | Public (build/runtime) | Canonical origin without trailing slash (e.g. `https://www.collegeall.com`). Used for canonicals, `metadataBase`, Open Graph URLs, sitemap `<loc>` URLs, and `robots.txt`. | Falls back to `http://localhost:3000` in development only (`NODE_ENV === "development"`).             |
| `NEXT_PUBLIC_GA_ID`               | Public (client/build)  | GA4 Measurement ID (e.g. `G-XXXXXXXXXX`).                                                                                                                                  | GA4 script and page-view tracker do not render; tracking calls become safe no-ops.                    |
| `GOOGLE_SITE_VERIFICATION`        | Server                 | Google Search Console HTML meta tag verification token.                                                                                                                    | Verification `<meta>` tag is omitted; site continues rendering normally.                              |
| `APP_ENV` / `NEXT_PUBLIC_APP_ENV` | Server / Public        | Deployment environment (`development`, `preview`, `staging`, `production`). `isProduction()` returns `true` only for `production`.                                         | Defaults to `development`; non-production tiers force `robots` `noindex, nofollow` and `Disallow: /`. |
| `SITE_INDEXING`                   | Server                 | Safety gate (`allow` or `deny`). Both `APP_ENV=production` **and** `SITE_INDEXING=allow` are required for public indexing.                                                 | Defaults to `deny`.                                                                                   |

---

## 2. Google Search Console Setup & Property Verification

1. Open [Google Search Console](https://search.google.com/search-console/) and click **Add property**.
2. Choose either:
   - **Domain property** (`collegeall.com`) via DNS TXT record (recommended if covering apex + subdomains), or
   - **URL-prefix property** matching `NEXT_PUBLIC_SITE_URL` exactly (e.g. `https://www.collegeall.com/`).
3. If verifying via HTML tag:
   - Copy the `content="..."` token from Search Console's `<meta name="google-site-verification" content="..." />` snippet.
   - Set `GOOGLE_SITE_VERIFICATION=<token>` in production environment variables and redeploy.
   - Confirm the rendered `<meta name="google-site-verification" content="...">` is present in the homepage `<head>` HTML source, then click **Verify** in Search Console.

---

## 3. Submitting the Dynamic Sitemap Index

1. Ensure `APP_ENV=production`, `SITE_INDEXING=allow`, and `NEXT_PUBLIC_SITE_URL` are active in production.
2. Confirm these public URLs return HTTP `200` without auth redirects:
   - `/robots.txt` (includes `Sitemap: <NEXT_PUBLIC_SITE_URL>/sitemap-index.xml`)
   - `/sitemap-index.xml` (XML `<sitemapindex>` listing `/sitemap/0.xml`, etc.)
   - `/sitemap/0.xml` (chunked `<urlset>`, max 45,000 URLs per chunk)
3. In Google Search Console -> **Indexing -> Sitemaps**:
   - Enter `sitemap-index.xml` and click **Submit**.

---

## 4. Post-Launch Search Console Checklist

- **Pages (Indexing) Report**: Monitor indexed vs. excluded URLs (confirm `/universities/*` and course URLs appear under discovered/indexed, while legacy `/courses/` alias routes and filtered URLs with query parameters remain excluded).
- **Sitemaps Report**: Confirm `sitemap-index.xml` shows status **Success** and all child chunk sitemaps are readable.
- **URL Inspection Samples**: Test sample live URLs for homepage, `/universities/`, a university profile (`/universities/liba/`), and a course detail page to verify Googlebot fetches HTML metadata, canonical tags, and JSON-LD without blocked resources.
- **Enhancements & Structured Data**: Verify `BreadcrumbList`, `CollegeOrUniversity`, `Course`, `Organization`, and `WebSite` schemas report zero critical errors.
- **Core Web Vitals**: Review LCP, INP, and CLS metrics on Mobile & Desktop after real-user traffic accumulates.

---

## 5. Google Analytics 4 (GA4) & DebugView Verification

GA4 loads via Consent Mode v2 with `analytics_storage: "denied"` by default until a consent banner invokes `updateAnalyticsConsent(true)` from `@/lib/analytics`.

To test events end-to-end before launch:

1. Set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` in `.env.local` and start the app.
2. Open the site with Chrome + the **Google Analytics Debugger** extension (or grant consent via `updateAnalyticsConsent(true)` once your consent UI is connected).
3. In GA4 -> **Admin -> DebugView**, verify:
   - `page_view` fires once on initial load and once per client-side route navigation (without non-UTM query params or PII).
   - `view_university` fires once when visiting `/universities/[universitySlug]/`.
   - `view_course` fires once when visiting `/universities/[universitySlug]/[courseSlug]/`.
   - `apply_now` fires on clicking **Apply Now** CTAs.
   - `contact_click` fires on phone (`tel:`), email (`mailto:`), and **Talk to a Counsellor** actions.
   - `generate_lead` fires strictly after a valid enquiry/counsellor/contact form submission succeeds, carrying only IDs/slugs/placements (never names, emails, phones, or message contents).
