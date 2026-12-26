"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type Props = Omit<ImageProps, "onError"> & { fallbackLabel: string };

/** Keeps a missing local marketing image from leaving a broken-image icon. */
export function ResilientHomeImage({ fallbackLabel, className, alt, ...props }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={fallbackLabel}
        className={`absolute inset-0 flex items-center justify-center bg-brand-50 text-sm font-medium text-ink-muted ${className ?? ""}`}
      >
        {fallbackLabel}
      </div>
    );
  }
  return <Image {...props} alt={alt} className={className} onError={() => setFailed(true)} />;
}
