import { describe, expect, it } from "vitest";

import { buildMetadata } from "@/lib/seo/metadata";

import {
  getHandoverSeoByPath,
  HANDOVER_SEO_ENTRIES,
  OMITTED_HANDOVER_NUMBERS,
} from "./seo-handover";

describe("CollegeAll SEO Handover Configuration", () => {
  it("contains all 33 PDF entries (#1 and #9-#40) and documents omitted #2-#8", () => {
    expect(OMITTED_HANDOVER_NUMBERS).toEqual([2, 3, 4, 5, 6, 7, 8]);
    expect(HANDOVER_SEO_ENTRIES).toHaveLength(33);
    const numbers = HANDOVER_SEO_ENTRIES.map((e) => e.number);
    expect(numbers[0]).toBe(1);
    expect(numbers.slice(1)).toEqual(Array.from({ length: 32 }, (_, i) => i + 9));
  });

  it("ensures every entry has unique title, description, canonical, and valid https://collegeall.com/ URL", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const canonicals = new Set<string>();

    for (const entry of HANDOVER_SEO_ENTRIES) {
      expect(entry.canonicalUrl).toBe(`https://collegeall.com${entry.path}`);
      expect(entry.path.endsWith("/")).toBe(true);
      expect(entry.ogType).toBe("website");
      expect(entry.seoTitle).not.toMatch(/YOUR_VERIFICATION_CODE|G-XXXXXX|AW-YYYYYY|GTM-XXXXXX/);
      expect(titles.has(entry.seoTitle)).toBe(false);
      expect(descriptions.has(entry.metaDescription)).toBe(false);
      expect(canonicals.has(entry.canonicalUrl)).toBe(false);

      titles.add(entry.seoTitle);
      descriptions.add(entry.metaDescription);
      canonicals.add(entry.canonicalUrl);
    }
  });

  it("matches exact Homepage (#1) PDF metadata with no truncation and no meta keywords", () => {
    const home = getHandoverSeoByPath("/");
    expect(home).toBeDefined();

    const meta = buildMetadata({
      title: home!.seoTitle,
      titleAbsolute: true,
      description: home!.metaDescription,
      preserveExactDescription: true,
      ogTitle: home!.ogTitle,
      ogDescription: home!.ogDescription,
      path: home!.path,
      canonicalUrl: home!.canonicalUrl,
      type: home!.ogType,
      image: "/images/home/hero-section-img.webp",
    });

    expect(meta.title).toEqual({
      absolute: "CollegeAll | Compare Top Online & UG/PG Degree Colleges in India",
    });
    expect(meta.description).toBe(
      "Compare online UG, PG, MBA, and PGDM programs across LIBA, Amrita, Bharathidasan (BDU), and Hindustan University (HITS). Get free admission counselling on CollegeAll.",
    );
    expect(meta.alternates?.canonical).toBe("https://collegeall.com/");
    expect(meta.openGraph?.title).toBe("CollegeAll — Compare Top Online Degrees & Universities");
    expect(meta.openGraph?.description).toBe(
      "Discover and compare online UG, PG, MBA, and PGDM programs from leading universities including LIBA, Amrita, BDU, and HITS.",
    );
    expect(meta.twitter?.title).toBe(meta.openGraph?.title);
    expect(meta.twitter?.description).toBe(meta.openGraph?.description);
    expect((meta.twitter as { card?: string })?.card).toBe("summary_large_image");
    expect(meta.keywords).toBeUndefined();
  });

  it("marks exactly the 9 live router pages as routeExists=true", () => {
    const livePaths = HANDOVER_SEO_ENTRIES.filter((e) => e.routeExists).map((e) => e.path);
    expect(livePaths).toEqual([
      "/",
      "/universities/liba/",
      "/courses/pgdm/",
      "/courses/online-mca/",
      "/courses/online-mcom/",
      "/courses/online-ma/",
      "/courses/online-bba/",
      "/courses/online-bca/",
      "/courses/online-bcom/",
    ]);
  });
});
