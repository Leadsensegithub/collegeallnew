import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/utils/cn";

export interface QuickLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface QuickLinksProps {
  links: readonly QuickLink[];
  /** Accessible name for the list. */
  label?: string;
  className?: string;
}

/**
 * Icon + label shortcuts under the hero search (UG Admissions, PG Admissions...).
 * Rendered as high-contrast pill chips so links remain clearly legible across
 * mobile, tablet, and desktop hero compositions.
 */
export function QuickLinks({ links, label = "Quick links", className }: QuickLinksProps) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
        {links.map(({ label: text, href, icon: Icon }) => (
          <li key={href + text}>
            <Link
              href={href}
              className={cn(
                "flex min-h-10 items-center gap-1.5 rounded-full bg-surface/95 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-ink-strong shadow-xs ring-1 ring-border/80 transition-colors sm:text-sm",
                "hover:bg-surface hover:text-primary",
              )}
            >
              <Icon
                aria-hidden="true"
                className="size-4 shrink-0 text-brand-800 sm:size-4"
                strokeWidth={2.25}
              />
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
