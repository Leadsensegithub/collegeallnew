"use client";

import { Landmark } from "lucide-react";
import { OptimizedPicture } from "@/components/ui/optimized-picture";
import { useState } from "react";

import { cn } from "@/utils/cn";
import { resolveUniversityMediaUrl } from "@/utils/media";

export interface UniversityCampusMediaProps {
  src?: string | null | undefined;
  universityName: string;
  universityShortName?: string | undefined;
  alt?: string | undefined;
  sizes?: string | undefined;
  priority?: boolean | undefined;
  blurDataURL?: string | undefined;
  imageClassName?: string | undefined;
  showBottomOverlay?: boolean | undefined;
}

const DEFAULT_SIZES = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw";
const STOP_WORDS = new Set(["of", "and", "the", "for", "in", "on", "at"]);

function resolveOutlinedWatermark(name: string, shortName?: string): string {
  const cleanShort = shortName?.trim();
  if (cleanShort && cleanShort.length <= 10 && cleanShort.toLowerCase() !== name.trim().toLowerCase()) {
    return cleanShort.toUpperCase();
  }

  const words = name
    .split(/[\s&/()-]+/)
    .map((word) => word.replace(/[^A-Za-z0-9]/g, ""))
    .filter((word) => word.length > 0 && !STOP_WORDS.has(word.toLowerCase()));

  if (words.length >= 2) {
    return words
      .slice(0, 4)
      .map((word) => word[0] ?? "")
      .join("")
      .toUpperCase();
  }

  const fallback = (words[0] ?? name.replace(/[^A-Za-z0-9]/g, "")).toUpperCase();
  return fallback.slice(0, 4) || "UNI";
}

/**
 * Shared university campus photo renderer for listing, search, and course cards.
 * Keeps parent cards server-renderable while providing client-side onError recovery
 * into a branded navy/gold fallback watermark when no image exists or loading fails.
 */
export function UniversityCampusMedia({
  src,
  universityName,
  universityShortName,
  alt,
  sizes = DEFAULT_SIZES,
  priority = false,
  blurDataURL: _blurDataURL,
  imageClassName,
  showBottomOverlay = true,
}: UniversityCampusMediaProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = resolveUniversityMediaUrl(src);
  const hasLoadableImage = Boolean(resolvedSrc && failedSrc !== resolvedSrc);
  const watermarkText = resolveOutlinedWatermark(universityName, universityShortName);

  if (!hasLoadableImage) {
    return (
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(65% 130% at 96% 4%, rgba(255, 194, 42, 0.28), rgba(255, 194, 42, 0) 60%), linear-gradient(120deg, #0a2a7a, #071a52)",
        }}
        className="absolute inset-0 overflow-hidden select-none"
      >
        <div
          style={{
            backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.14)",
            }}
            className="text-center text-[2.75rem] leading-none font-extrabold tracking-[0.14em] uppercase sm:text-[3.25rem]"
          >
            {watermarkText}
          </span>
        </div>
        {showBottomOverlay ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-[linear-gradient(to_bottom,transparent,rgba(7,26,82,0.45))]" />
        ) : null}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-[#e8f0ff]">
      <OptimizedPicture
        src={resolvedSrc!}
        alt={alt ?? `${universityName} campus`}
        fill
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes}
        onError={() => setFailedSrc(resolvedSrc ?? null)}
        className={cn("object-cover object-center", imageClassName)}
      />
      {showBottomOverlay ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-[linear-gradient(to_bottom,transparent,rgba(7,26,82,0.45))]"
        />
      ) : null}
    </div>
  );
}

export interface UniversityLogoImageProps {
  src?: string | null | undefined;
  universityName: string;
  width?: number | undefined;
  height?: number | undefined;
  sizes?: string | undefined;
  imageClassName?: string | undefined;
  fallbackClassName?: string | undefined;
}

/**
 * Shared university logo renderer inside rounded logo tiles.
 * Renders object-contain Image when available, and falls back to the building
 * icon if missing or if image loading fails.
 */
export function UniversityLogoImage({
  src,
  universityName,
  width = 48,
  height = 48,
  sizes = "64px",
  imageClassName,
  fallbackClassName,
}: UniversityLogoImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = resolveUniversityMediaUrl(src);
  const hasLoadableLogo = Boolean(resolvedSrc && failedSrc !== resolvedSrc);

  if (!hasLoadableLogo) {
    return (
      <Landmark aria-hidden="true" className={cn("size-5 shrink-0 text-[#0a2a7a]", fallbackClassName)} />
    );
  }

  return (
    <OptimizedPicture
      src={resolvedSrc!}
      alt={`${universityName} logo`}
      width={width}
      height={height}
      sizes={sizes}
      onError={() => setFailedSrc(resolvedSrc ?? null)}
      className={cn("h-auto max-h-full w-auto max-w-full object-contain", imageClassName)}
    />
  );
}
