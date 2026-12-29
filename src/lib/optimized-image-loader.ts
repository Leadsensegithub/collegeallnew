"use client";

import { getOptimizedWebpUrl } from "./optimized-image-manifest";

export interface ImageLoaderParams {
  src: string;
  width: number;
  quality?: number | undefined;
}

 
export default function optimizedImageLoader({ src, width }: ImageLoaderParams): string {
  if (!src.startsWith("/images/")) {
    return src;
  }
  return getOptimizedWebpUrl(src, width);
}
