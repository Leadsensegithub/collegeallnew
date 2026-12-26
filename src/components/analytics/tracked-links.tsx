"use client";

import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import { trackApplyNow, trackContactClick, type ContactClickMethod } from "@/lib/analytics";

interface TrackedApplyLinkProps
  extends LinkProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  placement: string;
  universityId?: string | undefined;
  universitySlug?: string | undefined;
  courseId?: string | undefined;
  courseSlug?: string | undefined;
  children: ReactNode;
}

/** Client Link wrapper firing `apply_now` without modifying button or link styling. */
export function TrackedApplyLink({
  placement,
  universityId,
  universitySlug,
  courseId,
  courseSlug,
  onClick,
  children,
  ...linkProps
}: TrackedApplyLinkProps) {
  return (
    <Link
      {...linkProps}
      onClick={(event) => {
        trackApplyNow({
          university_id: universityId,
          university_slug: universitySlug,
          course_id: courseId,
          course_slug: courseSlug,
          placement,
        });
        onClick?.(event);
      }}
    >
      {children}
    </Link>
  );
}

interface TrackedContactLinkProps
  extends LinkProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  method?: ContactClickMethod | undefined;
  placement: string;
  children: ReactNode;
}

/** Client Link wrapper firing `contact_click` without modifying visual output. */
export function TrackedContactLink({
  method = "form",
  placement,
  onClick,
  children,
  ...linkProps
}: TrackedContactLinkProps) {
  return (
    <Link
      {...linkProps}
      onClick={(event) => {
        trackContactClick({ method, placement });
        onClick?.(event);
      }}
    >
      {children}
    </Link>
  );
}
