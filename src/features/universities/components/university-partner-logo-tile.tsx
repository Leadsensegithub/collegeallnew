"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

import { cn } from "@/utils/cn";

import type { UniversityPartnerLogoItem } from "../types";

interface PartnerLogoTileProps {
  readonly item: UniversityPartnerLogoItem;
  readonly tileClassName?: string | undefined;
  readonly imageSizes?: string | undefined;
}

/**
 * Shared white logo tile used across Recognition, Industry Partners, and Training Partners.
 * Falls back cleanly to muted label text if the image file is missing or fails to load.
 */
export function PartnerLogoTile({
  item,
  tileClassName,
  imageSizes = "(max-width: 1023px) 33vw, 180px",
}: PartnerLogoTileProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const logoSrc = item.logo.trim();
  const showImage = Boolean(logoSrc && failedSrc !== logoSrc);
  const href = item.href?.trim();

  const inner = showImage ? (
    <span className="up-tile-img-wrap">
      <Image
        src={logoSrc}
        alt={item.alt ?? item.name}
        fill
        sizes={imageSizes}
        loading="lazy"
        unoptimized
        onError={() => setFailedSrc(logoSrc)}
        className="up-tile-img"
      />
    </span>
  ) : (
    <span className="up-tile-fallback">{item.name}</span>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.name}
        title={item.name}
        className={cn("up-tile is-link", tileClassName)}
      >
        {inner}
      </a>
    );
  }

  return (
    <div title={item.name} className={cn("up-tile", tileClassName)}>
      {inner}
    </div>
  );
}

interface ExpandablePartnerLogoGridProps {
  readonly items: readonly UniversityPartnerLogoItem[];
  readonly gridClassName: string;
  readonly tileClassName?: string | undefined;
  readonly imageSizes?: string | undefined;
  readonly mobileInitialLimit?: number | undefined;
}

/**
 * Tiny client island handling the mobile (<1024px) "Show all ->" / "Show less" toggle
 * while keeping all tiles visible at desktop breakpoints without hydration mismatch.
 */
export function ExpandablePartnerLogoGrid({
  items,
  gridClassName,
  tileClassName,
  imageSizes,
  mobileInitialLimit = 9,
}: ExpandablePartnerLogoGridProps) {
  const [expanded, setExpanded] = useState(false);
  const gridId = useId();
  const hasMoreOnMobile = items.length > mobileInitialLimit;

  return (
    <>
      <div
        id={gridId}
        className={cn(
          gridClassName,
          hasMoreOnMobile && !expanded && "is-mobile-collapsed",
        )}
      >
        {items.map((item) => (
          <PartnerLogoTile
            key={`${item.name}-${item.logo}`}
            item={item}
            tileClassName={tileClassName}
            imageSizes={imageSizes}
          />
        ))}
      </div>

      {hasMoreOnMobile ? (
        <div className="up-show-more-wrap">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={gridId}
            onClick={() => setExpanded((prev) => !prev)}
            className="up-show-more-btn"
          >
            <span>{expanded ? "Show less" : "Show all"}</span>
            {!expanded ? <ArrowRight aria-hidden="true" size={16} strokeWidth={2.3} /> : null}
          </button>
        </div>
      ) : null}
    </>
  );
}
