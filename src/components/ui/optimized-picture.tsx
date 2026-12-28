import type { CSSProperties, ReactEventHandler } from "react";

import { getOptimizedSrcSets } from "@/lib/optimized-image-manifest";

export interface OptimizedPictureProps {
  readonly src: string;
  readonly alt: string;
  readonly sizes: string;
  readonly className?: string | undefined;
  readonly pictureClassName?: string | undefined;
  readonly style?: CSSProperties | undefined;
  readonly fill?: boolean | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly loading?: "eager" | "lazy" | undefined;
  readonly fetchPriority?: "high" | "low" | "auto" | undefined;
  readonly decoding?: "async" | "sync" | "auto" | undefined;
  readonly onError?: ReactEventHandler<HTMLImageElement> | undefined;
}

/**
 * Zero-JS responsive `<picture>` element serving build-time pre-generated AVIF
 * variants to supporting browsers with WebP fallback and content-hashed immutable URLs.
 * Preserves layout dimensions, alt text, loading priorities, and zero runtime Sharp cost.
 */
export function OptimizedPicture({
  src,
  alt,
  sizes,
  className,
  pictureClassName = "contents",
  style,
  fill = false,
  width,
  height,
  loading = "lazy",
  fetchPriority,
  decoding = "async",
  onError,
}: OptimizedPictureProps) {
  const { avifSrcSet, webpSrcSet, fallbackSrc } = getOptimizedSrcSets(src);

  const imgStyle: CSSProperties | undefined = fill
    ? {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        ...style,
      }
    : style;

  return (
    <picture className={pictureClassName}>
      {avifSrcSet ? <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} /> : null}
      {webpSrcSet ? <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} /> : null}
      <img
        src={fallbackSrc}
        alt={alt}
        {...(!fill && width !== undefined ? { width } : {})}
        {...(!fill && height !== undefined ? { height } : {})}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        onError={onError}
        style={imgStyle}
        className={className}
      />
    </picture>
  );
}
