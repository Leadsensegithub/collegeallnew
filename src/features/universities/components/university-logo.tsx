"use client";

import { useState, type CSSProperties } from "react";

import { OptimizedPicture } from "@/components/ui/optimized-picture";
import { cn } from "@/utils/cn";

import { getUniversityLogoPresentation } from "../data/logo-presentation";

export function getUniversityInitials(shortName: string, fullName: string): string {
  const cleanShort = shortName.replace(/[^A-Za-z0-9]/g, "").trim();
  if (cleanShort && cleanShort.length <= 5) {
    return cleanShort.toUpperCase();
  }
  const words = fullName
    .split(/[\s()-]+/)
    .map((word) => word.trim())
    .filter(
      (word) => word.length > 0 && !["of", "and", "in", "for", "the"].includes(word.toLowerCase()),
    );
  const initials = words
    .slice(0, 3)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
  return initials || fullName.slice(0, 2).toUpperCase();
}

export interface UniversityLogoProps {
  src?: string | null | undefined;
  universitySlug?: string | null | undefined;
  name: string;
  shortName?: string | undefined;
  alt?: string | undefined;
  variant?: "navbar" | "hero" | "inline-badge" | "square-tile";
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
}

/**
 * Reusable university logo presentation component shared across the desktop navbar,
 * mobile navbar, university profile heroes, nested programme pages, and catalog tiles.
 *
 * Uses explicit `w-full h-full object-contain object-center` inside fixed flex containers
 * via `<OptimizedPicture>` so aspect ratio is strictly preserved, logos never stretch or
 * crop, and `srcSet` width descriptors can never collapse rendered dimensions.
 */
export function UniversityLogo({
  src,
  universitySlug,
  name,
  shortName = "",
  alt,
  variant = "inline-badge",
  priority = false,
  className,
  imageClassName,
  fallbackClassName,
}: UniversityLogoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedAlt = alt ?? `${name} logo`;
  const presentation = getUniversityLogoPresentation(universitySlug);

  const effectiveSrc =
    variant === "navbar"
      ? (presentation?.navbarSrc ?? src)
      : (presentation?.heroSrc ?? src);

  const hasValidImage = Boolean(effectiveSrc && failedSrc !== effectiveSrc);
  const initials = getUniversityInitials(shortName, name);

  if (variant === "navbar") {
    const adj = presentation?.navbar;
    const containerStyle: CSSProperties | undefined = adj?.padding
      ? { padding: adj.padding }
      : undefined;
    const imgStyle: CSSProperties | undefined =
      adj?.maxWidth || adj?.maxHeight
        ? {
            ...(adj.maxWidth ? { maxWidth: adj.maxWidth } : {}),
            ...(adj.maxHeight ? { maxHeight: adj.maxHeight } : {}),
          }
        : undefined;

    if (!hasValidImage) {
      return (
        <span
          aria-label={resolvedAlt}
          data-uni-logo-variant="navbar"
          className={cn(
            "flex h-8 w-auto max-w-[8.75rem] shrink-0 items-center justify-start overflow-hidden rounded-lg bg-white px-2 text-xs font-bold text-navy min-[400px]:h-9 min-[400px]:max-w-[10.5rem] sm:h-10 sm:max-w-[12.5rem] lg:h-11 lg:max-w-[13rem] xl:h-12 xl:max-w-[14.5rem]",
            fallbackClassName ?? className,
          )}
        >
          <span className="truncate">{shortName || initials}</span>
        </span>
      );
    }

    return (
      <span
        data-uni-logo-variant="navbar"
        style={containerStyle}
        className={cn(
          "flex h-8 w-auto max-w-[8.75rem] shrink-0 items-center justify-start overflow-hidden min-[400px]:h-9 min-[400px]:max-w-[10.5rem] sm:h-10 sm:max-w-[12.5rem] lg:h-11 lg:max-w-[13rem] xl:h-12 xl:max-w-[14.5rem]",
          className,
        )}
      >
        <OptimizedPicture
          src={effectiveSrc!}
          alt={resolvedAlt}
          sizes="(min-width: 1280px) 232px, (min-width: 1024px) 208px, (min-width: 640px) 200px, 168px"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          onError={() => setFailedSrc(effectiveSrc ?? null)}
          style={imgStyle}
          className={cn("block h-full w-auto max-w-full object-contain object-left", imageClassName)}
        />
      </span>
    );
  }

  if (variant === "hero" || variant === "square-tile") {
    const isHero = variant === "hero";
    const adj = presentation?.hero;
    const containerStyle: CSSProperties | undefined = adj?.padding
      ? { padding: adj.padding }
      : undefined;
    const imgStyle: CSSProperties | undefined =
      adj?.maxWidth || adj?.maxHeight
        ? {
            ...(adj.maxWidth ? { maxWidth: adj.maxWidth } : {}),
            ...(adj.maxHeight ? { maxHeight: adj.maxHeight } : {}),
          }
        : undefined;

    if (!hasValidImage) {
      return (
        <div
          aria-label={resolvedAlt}
          data-uni-logo-variant={variant}
          className={cn(
            "flex shrink-0 items-center justify-center rounded-2xl border border-white/40 bg-white font-bold tracking-wider text-primary shadow-[0_10px_24px_rgba(4,18,66,0.28)]",
            isHero && "size-[76px] text-base md:size-[96px] md:text-lg",
            fallbackClassName ?? className,
          )}
        >
          {initials}
        </div>
      );
    }

    return (
      <div
        data-uni-logo-variant={variant}
        style={containerStyle}
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/40 bg-white shadow-[0_10px_24px_rgba(4,18,66,0.28)]",
          isHero ? "size-[76px] p-2 md:size-[96px] md:p-2.5" : "p-1.5",
          className,
        )}
      >
        <OptimizedPicture
          src={effectiveSrc!}
          alt={resolvedAlt}
          sizes={isHero ? "(min-width: 768px) 96px, 76px" : "96px"}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          onError={() => setFailedSrc(effectiveSrc ?? null)}
          style={imgStyle}
          className={cn("block h-full w-full object-contain object-center", imageClassName)}
        />
      </div>
    );
  }

  if (!hasValidImage) {
    return (
      <span
        aria-label={resolvedAlt}
        data-uni-logo-variant="inline-badge"
        className={cn(
          "inline-flex h-10 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-white px-3 text-sm font-bold text-navy shadow-xs",
          fallbackClassName ?? className,
        )}
      >
        {shortName || initials}
      </span>
    );
  }

  return (
    <div
      data-uni-logo-variant="inline-badge"
      className={cn(
        "inline-flex h-11 max-w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-white px-2.5 py-1.5 shadow-xs",
        className,
      )}
    >
      <OptimizedPicture
        src={effectiveSrc!}
        alt={resolvedAlt}
        sizes="128px"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        onError={() => setFailedSrc(effectiveSrc ?? null)}
        className={cn("block h-full w-full object-contain object-center", imageClassName)}
      />
    </div>
  );
}
