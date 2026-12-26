import type { MetadataRoute } from "next";

import { buildCanonicalUrl } from "@/lib/seo/site";
import { getSitemapChunkEntries, getSitemapChunkIds } from "@/lib/seo/sitemap-data";

export async function generateSitemaps() {
  return getSitemapChunkIds();
}

export default async function sitemap(props: {
  id: Promise<string>;
}): Promise<MetadataRoute.Sitemap> {
  const rawId = await props.id;
  const chunkId = Number.parseInt(rawId, 10);
  const entries = await getSitemapChunkEntries(chunkId);

  return entries.map((entry) => ({
    url: buildCanonicalUrl(entry.path),
    ...(entry.lastModified ? { lastModified: entry.lastModified } : {}),
    ...(entry.changeFrequency ? { changeFrequency: entry.changeFrequency } : {}),
    ...(entry.priority !== undefined ? { priority: entry.priority } : {}),
  }));
}
