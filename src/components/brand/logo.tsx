import Image from "next/image";
import Link from "next/link";

import { UniversityLogo, type ResolvedNavbarBrand } from "@/features/universities/client";
import { cn } from "@/utils/cn";

/**
 * CollegeAll default wordmark.
 *
 * `default` points to a losslessly cropped copy (`collegeall-logo-trimmed.png`,
 * 160×47) removing 32px of horizontal transparent padding from the original
 * 192×48 raster without modifying the source file.
 *
 * `unoptimized`: the files are already tiny, and image optimisation would
 * only upscale them.
 */
const LOGOS = {
  default: { src: "/brand/collegeall-logo-trimmed.png", width: 160, height: 47 },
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
  sm: "h-[30px] sm:h-[32px] lg:h-[36px]",
  md: "h-[36px]",
  lg: "h-12",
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
    <UniversityLogo
      src={brand.logoSrc}
      universitySlug={brand.slug}
      name={brand.name}
      alt={brand.alt}
      variant="navbar"
      priority={priority ?? false}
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
