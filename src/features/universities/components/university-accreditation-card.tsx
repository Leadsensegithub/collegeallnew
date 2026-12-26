"use client";

import Image from "next/image";
import { useState } from "react";

import type { UniversityAccreditationItem } from "../types";

interface AccreditationCardProps {
  readonly item: UniversityAccreditationItem;
}

/**
 * Reusable Accreditation card displaying an institutional logo above its name and
 * verified description, with a graceful short-name fallback if the image fails to load.
 */
export function AccreditationCard({ item }: AccreditationCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const logoSrc = item.logo?.trim();
  const showLogo = Boolean(logoSrc && !imageFailed);
  const fallbackLabel = item.shortName?.trim() || item.name;
  const altText = item.alt?.trim() || `${item.name} logo`;

  return (
    <li className="ush-card ush-acc-card">
      <div className="ush-acc-logo-box">
        {showLogo && logoSrc ? (
          <div className="ush-acc-logo-inner">
            <Image
              src={logoSrc}
              alt={altText}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 320px"
              loading="lazy"
              unoptimized
              onError={() => setImageFailed(true)}
              className="ush-img-contain"
            />
          </div>
        ) : (
          <span className="ush-acc-shortname">{fallbackLabel}</span>
        )}
      </div>

      <h3 className="ush-acc-name">{item.name}</h3>
      <p className="ush-acc-desc">{item.description}</p>
    </li>
  );
}
