"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/utils/cn";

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
  name: string;
  shortName?: string | undefined;
  alt?: string | undefined;
  variant?: "inline-badge" | "square-tile";
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
}

/**
 * Displays a university's authentic brand mark inside a clean container that protects contrast
 * on both light and dark hero surfaces and falls back cleanly to university initials on error.
 */
export function UniversityLogo({
  src,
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
  const hasValidImage = Boolean(src && failedSrc !== src);
  const initials = getUniversityInitials(shortName, name);

  if (!hasValidImage) {
    if (variant === "square-tile") {
      return (
        <div
          aria-label={resolvedAlt}
          className={cn(
            "flex shrink-0 items-center justify-center rounded-2xl border border-white/40 bg-white font-bold tracking-wider text-primary shadow-md",
            fallbackClassName ?? className,
          )}
        >
          {initials}
        </div>
      );
    }

    return (
      <span
        aria-label={resolvedAlt}
        className={cn(
          "inline-flex h-10 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-white px-3 text-sm font-bold text-navy shadow-xs",
          fallbackClassName ?? className,
        )}
      >
        {shortName || initials}
      </span>
    );
  }

  if (variant === "square-tile") {
    return (
      <div
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/40 bg-white p-1.5 shadow-[0_10px_24px_rgba(4,18,66,0.28)]",
          className,
        )}
      >
        <Image
          src={src!}
          alt={resolvedAlt}
          width={200}
          height={200}
          sizes="96px"
          preload={priority}
          onError={() => setFailedSrc(src ?? null)}
          className={cn("h-auto max-h-full w-auto max-w-full object-contain", imageClassName)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex h-11 max-w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-white px-2.5 py-1.5 shadow-xs",
        className,
      )}
    >
      <Image
        src={src!}
        alt={resolvedAlt}
        width={200}
        height={200}
        sizes="128px"
        preload={priority}
        onError={() => setFailedSrc(src ?? null)}
        className={cn("h-auto max-h-8 w-auto max-w-28 object-contain", imageClassName)}
      />
    </div>
  );
}
