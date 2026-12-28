import "server-only";

import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import { GROUPED_COURSES } from "@/features/courses/data/grouped-courses-data";
import { PROGRAMS_CATALOG, UNIVERSITIES_CATALOG } from "@/features/universities/server";

import { isIndexable } from "./indexability";

export const SITEMAP_CHUNK_SIZE = 45_000;

export interface SitemapEntrySpec {
  readonly path: string;
  readonly lastModified?: string | Date | undefined;
  readonly changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"] | undefined;
  readonly priority?: number | undefined;
}

interface TimestampedMeta {
  readonly updatedAt?: string | undefined;
  readonly modifiedAt?: string | undefined;
  readonly published?: boolean | undefined;
  readonly noindex?: boolean | undefined;
  readonly isRedirect?: boolean | undefined;
}

const STATIC_PUBLIC_ROUTES: readonly SitemapEntrySpec[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/universities/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/courses/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/scholarship/", changeFrequency: "weekly", priority: 0.85 },
  { path: "/about-us/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/admission-guide/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/career-guidance/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/student-support/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact-us/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy-policy/", changeFrequency: "monthly", priority: 0.4 },
  { path: "/terms-condition/", changeFrequency: "monthly", priority: 0.4 },
];

let lastSuccessfulEntries: readonly SitemapEntrySpec[] | null = null;

async function collectSitemapEntries(): Promise<readonly SitemapEntrySpec[]> {
  "use cache";
  cacheLife({ revalidate: 3600 });

  const entries: SitemapEntrySpec[] = [];

  for (const route of STATIC_PUBLIC_ROUTES) {
    if (isIndexable({ slug: route.path })) {
      entries.push(route);
    }
  }

  const universitySlugById = new Map<string, string>();

  // Fetch / process universities in deterministic batches
  for (let offset = 0; offset < UNIVERSITIES_CATALOG.length; offset += 500) {
    const batch = UNIVERSITIES_CATALOG.slice(offset, offset + 500);
    for (const university of batch) {
      const meta = university as TimestampedMeta;
      if (
        !isIndexable({
          slug: university.slug,
          published: meta.published ?? true,
          noindex: meta.noindex,
          isRedirect: meta.isRedirect,
        })
      ) {
        continue;
      }

      universitySlugById.set(university.id, university.slug);
      const modified = meta.updatedAt ?? meta.modifiedAt;
      entries.push({
        path: `/universities/${university.slug}/`,
        ...(modified ? { lastModified: modified } : {}),
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
  }

  // Grouped course comparison & category landing pages (/courses/<course-slug>/)
  for (const grouped of GROUPED_COURSES) {
    if (grouped.programmes.length === 0) continue;
    if (!isIndexable({ slug: grouped.slug, published: true })) continue;
    entries.push({
      path: `/courses/${grouped.slug}/`,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  // Fetch / process course detail URLs in batches (excludes legacy /courses/[courseSlug] aliases)
  for (let offset = 0; offset < PROGRAMS_CATALOG.length; offset += 500) {
    const batch = PROGRAMS_CATALOG.slice(offset, offset + 500);
    for (const program of batch) {
      const universitySlug = universitySlugById.get(program.universityId);
      if (!universitySlug) continue;

      const meta = program as TimestampedMeta;
      if (
        !isIndexable({
          slug: program.slug,
          published: meta.published ?? true,
          noindex: meta.noindex,
          isRedirect: meta.isRedirect,
        })
      ) {
        continue;
      }

      const modified = meta.updatedAt ?? meta.modifiedAt;
      entries.push({
        path: `/universities/${universitySlug}/${program.slug}/`,
        ...(modified ? { lastModified: modified } : {}),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  lastSuccessfulEntries = entries;
  return entries;
}

/**
 * Returns indexable sitemap entries using a cached 1-hour lifetime and falling
 * back to the last known good catalog snapshot on error rather than emitting an
 * empty 200 sitemap. If no snapshot exists, the error propagates as 5xx.
 */
export async function getResilientSitemapEntries(): Promise<readonly SitemapEntrySpec[]> {
  try {
    const entries = await collectSitemapEntries();
    if (entries.length === 0) {
      throw new Error("Sitemap catalog returned zero entries unexpectedly.");
    }
    return entries;
  } catch (error) {
    if (lastSuccessfulEntries && lastSuccessfulEntries.length > 0) {
      return lastSuccessfulEntries;
    }
    throw error;
  }
}

export async function getSitemapChunkIds(): Promise<{ id: number }[]> {
  const entries = await getResilientSitemapEntries();
  const totalChunks = Math.max(1, Math.ceil(entries.length / SITEMAP_CHUNK_SIZE));
  return Array.from({ length: totalChunks }, (_, id) => ({ id }));
}

export async function getSitemapChunkEntries(
  chunkId: number,
): Promise<readonly SitemapEntrySpec[]> {
  if (!Number.isInteger(chunkId) || chunkId < 0) {
    return [];
  }
  const entries = await getResilientSitemapEntries();
  const start = chunkId * SITEMAP_CHUNK_SIZE;
  return entries.slice(start, start + SITEMAP_CHUNK_SIZE);
}
