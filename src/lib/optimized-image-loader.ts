"use client";

import { getOptimizedWebpUrl } from "./optimized-image-manifest";

export interface ImageLoaderParams {
  src: string;
  width: number;
  quality?: number | undefined;
}

/**
 * Self-hosted build-time image loader for Next.js `<Image>`.
 * Maps active `/images/*` assets to content-hashed pre-generated WebP variants
 * inside `/images-opt/*` with zero runtime Sharp CPU overhead.
 * External URLs (e.g. YouTube thumbnails) and unmapped files pass through cleanly.
 */
export default function optimizedImageLoader({ src, width }: ImageLoaderParams): string {
  if (!src.startsWith("/images/")) {
    return src;
  }
  return getOptimizedWebpUrl(src, width);
}
