import type { Metadata } from "next";

import { getPublicEnv } from "@/config/public-env";

import { isIndexable, shouldIndexSite, type IndexableRecord } from "./indexability";
import { buildCanonicalUrl, getSiteUrl, normalizeCanonicalPath } from "./site";

export interface BuildMetadataInput {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly image?: string | undefined;
  readonly imageAlt?: string | undefined;
  readonly type?: "website" | "article" | undefined;
  readonly record?: IndexableRecord | undefined;
  readonly noindex?: boolean | undefined;
  readonly follow?: boolean | undefined;
  readonly titleAbsolute?: boolean | undefined;
  readonly ogTitle?: string | undefined;
  readonly ogDescription?: string | undefined;
  readonly preserveExactDescription?: boolean | undefined;
  readonly canonicalUrl?: string | undefined;
}

const DEFAULT_META_DESCRIPTION =
  "Explore verified partner universities, undergraduate and postgraduate courses, tuition fees, and admission support on CollegeAll.";

const DANGLING_END_WORDS = new Set([
  "and",
  "or",
  "with",
  "for",
  "to",
  "of",
  "in",
  "on",
  "at",
  "by",
  "the",
  "a",
  "an",
  "including",
  "featuring",
  "plus",
  "across",
  "from",
  "as",
  "into",
  "via",
]);

function normalizeDescriptionText(raw: string | null | undefined): string {
  return (raw ?? "")
    .replace(/\bundefined\b/gi, "")
    .replace(/(?:\u2026|\.\.\.)+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Formats meta descriptions up to `maxLength` (default 155) without ellipsis
 * and without cutting mid-word or leaving dangling trailing connectors.
 */
export function truncateDescription(raw: string | null | undefined, maxLength = 155): string {
  const cleaned = normalizeDescriptionText(raw);

  if (!cleaned) {
    return DEFAULT_META_DESCRIPTION;
  }
  if (cleaned.length <= maxLength) {
    return cleaned;
  }

  const head = cleaned.slice(0, maxLength);
  const minSentenceCut = Math.min(110, Math.floor(maxLength * 0.65));

  // Prefer ending at a complete sentence boundary inside the budget.
  for (let i = head.length - 1; i >= minSentenceCut; i--) {
    const ch = head[i];
    if (ch === "." || ch === "!" || ch === "?") {
      const next = cleaned[i + 1];
      if (!next || next === " ") {
        return head.slice(0, i + 1).trimEnd();
      }
    }
  }

  // Otherwise cut at a word boundary, reserve 1 char for period if needed, and trim dangling words.
  const budget = Math.max(20, maxLength - 1);
  const slice = cleaned.slice(0, budget);
  const lastSpace = slice.lastIndexOf(" ");
  let candidate = (
    lastSpace > Math.floor(budget * 0.5) ? slice.slice(0, lastSpace) : slice
  ).trimEnd();

  while (candidate.length > 0) {
    candidate = candidate.replace(/[,;:\-+–—/|]+$/g, "").trimEnd();
    const lastSpaceIdx = candidate.lastIndexOf(" ");
    const lastWord = (lastSpaceIdx >= 0 ? candidate.slice(lastSpaceIdx + 1) : candidate)
      .replace(/[.!?]+$/g, "")
      .toLowerCase();
    if (lastSpaceIdx > 0 && DANGLING_END_WORDS.has(lastWord)) {
      candidate = candidate.slice(0, lastSpaceIdx).trimEnd();
      continue;
    }
    break;
  }

  if (!candidate) {
    return DEFAULT_META_DESCRIPTION;
  }

  return /[.!?]$/.test(candidate) ? candidate : `${candidate}.`;
}

/**
 * Assembles a complete 120–155 character description by adding complete sentence
 * segments from real record fields up to `maxLength`.
 */
export function buildSeoDescription(
  segments: readonly (string | undefined)[],
  maxLength = 155,
): string {
  const cleanedSegments = segments
    .map((segment) => normalizeDescriptionText(segment))
    .filter((segment) => segment.length > 0)
    .map((segment) => (/[.!?]$/.test(segment) ? segment : `${segment}.`));

  if (cleanedSegments.length === 0) {
    return DEFAULT_META_DESCRIPTION;
  }

  let result = "";
  for (const segment of cleanedSegments) {
    const next = result ? `${result} ${segment}` : segment;
    if (next.length <= maxLength) {
      result = next;
    } else if (!result) {
      return truncateDescription(segment, maxLength);
    }
  }

  return result || DEFAULT_META_DESCRIPTION;
}

function resolveAbsoluteMediaUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath;
  }
  const siteUrl = getSiteUrl();
  const normalizedAsset = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return siteUrl ? `${siteUrl}${normalizedAsset}` : normalizedAsset;
}

export type PageSearchParamsRecord = Record<string, string | string[] | undefined>;

/** True when any filter, sort, search, or pagination query parameter is present and non-empty. */
export function hasActiveListingParams(params: PageSearchParamsRecord): boolean {
  return Object.values(params).some((value) => {
    if (Array.isArray(value)) {
      return value.some((entry) => entry.trim().length > 0);
    }
    return typeof value === "string" && value.trim().length > 0;
  });
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
  record,
  noindex = false,
  follow,
  titleAbsolute = false,
  ogTitle: explicitOgTitle,
  ogDescription: explicitOgDescription,
  preserveExactDescription = false,
  canonicalUrl,
}: BuildMetadataInput): Metadata {
  const { NEXT_PUBLIC_SITE_NAME } = getPublicEnv();
  const safeTitle = title.trim() || NEXT_PUBLIC_SITE_NAME;
  const safeDescription = preserveExactDescription
    ? normalizeDescriptionText(description) || DEFAULT_META_DESCRIPTION
    : truncateDescription(description, 155);
  const canonical = canonicalUrl?.trim() || buildCanonicalUrl(normalizeCanonicalPath(path));
  const resolvedOgTitle =
    explicitOgTitle?.trim() ||
    (safeTitle.includes(NEXT_PUBLIC_SITE_NAME)
      ? safeTitle
      : `${safeTitle} | ${NEXT_PUBLIC_SITE_NAME}`);
  const resolvedOgDescription = explicitOgDescription?.trim()
    ? normalizeDescriptionText(explicitOgDescription)
    : safeDescription;

  const siteAllowsIndexing = shouldIndexSite();
  const pageIndexable = isIndexable(record) && !noindex;

  const robots: Metadata["robots"] = !siteAllowsIndexing
    ? { index: false, follow: false }
    : pageIndexable
      ? { index: true, follow: true }
      : { index: false, follow: follow ?? false };

  const ogImages = image
    ? [
        {
          url: resolveAbsoluteMediaUrl(image),
          ...(imageAlt ? { alt: imageAlt } : { alt: safeTitle }),
        },
      ]
    : undefined;

  return {
    title: titleAbsolute ? { absolute: safeTitle } : safeTitle,
    description: safeDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonical,
      siteName: NEXT_PUBLIC_SITE_NAME,
      type,
      locale: "en_IN",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      ...(ogImages ? { images: ogImages.map((img) => img.url) } : {}),
    },
    robots,
  };
}
