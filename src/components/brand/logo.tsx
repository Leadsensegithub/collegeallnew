import Image from "next/image";
import Link from "next/link";

import type { ResolvedNavbarBrand } from "@/features/universities/client";
import { cn } from "@/utils/cn";

/**
 * CollegeAll wordmark.
 *
 * Source files are the logos used by the live site (copied from the legacy
 * project, img/Logo/). They are small rasters (192×48 and 292×73), so they
 * can look soft on high-density screens. A vector (SVG) master is requested
 * in docs/DESIGN_SYSTEM.md "Asset requirements".
 *
 * `unoptimized`: the files are already tiny, and image optimisation would
 * only upscale them.
 */
const LOGOS = {
  default: { src: "/brand/collegeall-logo.png", width: 192, height: 48 },
  inverse: { src: "/brand/collegeall-logo-inverse.png", width: 292, height: 73 },
} as const;

interface LogoProps {
  /** "inverse" for dark (navy) backgrounds. */
  variant?: keyof typeof LOGOS;
  size?: "sm" | "md" | "lg";
  /** Wrap in a link to the homepage (default true). */
  href?: string | null;
  /** Optional university branding resolved from `UNIVERSITIES_CATALOG` for profile routes. */
  brand?: ResolvedNavbarBrand | null;
  className?: string;
  priority?: boolean;
}

const HEIGHTS = {
  sm: "h-6 min-[400px]:h-7 sm:h-8 lg:h-[26px]",
  md: "h-[26px]",
  lg: "h-12",
} as const;

const UNIVERSITY_HEIGHTS = {
  sm: "max-h-8 min-[400px]:max-h-9 sm:max-h-10 max-w-[8.75rem] min-[400px]:max-w-[10.5rem] sm:max-w-[12.5rem]",
  md: "max-h-11 xl:max-h-12 max-w-[13rem] xl:max-w-[14.5rem]",
  lg: "max-h-12 max-w-[15rem]",
} as const;

export function Logo({
  variant = "default",
  size = "md",
  href,
  brand,
  className,
  priority,
}: LogoProps) {
  const resolvedHref = href === undefined ? (brand?.href ?? "/") : href;

  const content = brand ? (
    <Image
      src={brand.logoSrc}
      width={1200}
      height={400}
      alt={brand.alt}
      sizes="180px"
      preload={priority ?? false}
      className={cn("h-auto w-auto object-contain object-left", UNIVERSITY_HEIGHTS[size])}
    />
  ) : (
    <Image
      src={LOGOS[variant].src}
      width={LOGOS[variant].width}
      height={LOGOS[variant].height}
      alt={resolvedHref ? "CollegeAll home" : "CollegeAll"}
      unoptimized
      preload={priority ?? false}
      className={cn("w-auto", HEIGHTS[size])}
    />
  );

  if (!resolvedHref) return <span className={cn("inline-flex", className)}>{content}</span>;
  return (
    <Link
      href={resolvedHref}
      className={cn("inline-flex shrink-0 items-center rounded-md", className)}
    >
      {content}
    </Link>
  );
}
