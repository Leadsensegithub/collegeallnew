import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { cn } from "@/utils/cn";

export interface UniversityLogo {
  src: string | StaticImageData;
  alt: string;
  width: number;
  height: number;
}

interface UniversityCardProps {
  name: string;
  location: string;
  href: string;
  /** Only approved, verified partner logos. Falls back to a monogram. */
  logo?: UniversityLogo | undefined;
  /**
   * "plain": borderless item for the carousel panel (separated by dividers).
   * "card": standalone elevated card for grids.
   */
  variant?: "plain" | "card";
  className?: string;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter((word) => /^[A-Z]/.test(word))
    .slice(0, 3)
    .map((word) => word[0])
    .join("");
}

/**
 * University logo, name and location. Logos of any aspect ratio sit in a
 * fixed 64px-tall box with `object-contain`, so they are never stretched.
 * The whole card is one link.
 */
export function UniversityCard({
  name,
  location,
  href,
  logo,
  variant = "plain",
  className,
}: UniversityCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col items-center gap-3 rounded-card px-4 py-4 text-center transition-colors",
        variant === "card"
          ? "bg-surface shadow-card hover:shadow-card-hover"
          : "hover:bg-surface-sky/60",
        className,
      )}
    >
      <span className="flex h-16 w-full items-center justify-center">
        {logo ? (
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            sizes="160px"
            className="h-auto max-h-16 w-auto max-w-full object-contain"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-16 items-center justify-center rounded-full bg-surface-sky text-lg font-bold text-primary ring-1 ring-brand-200"
          >
            {initials(name)}
          </span>
        )}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-sm leading-snug font-semibold text-ink-strong group-hover:text-primary">
          {name}
        </span>
        <span className="text-sm text-ink-muted">{location}</span>
      </span>
    </Link>
  );
}
