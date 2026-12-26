import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { cn } from "@/utils/cn";

interface CourseCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  /** 19:10 media slot: a next/image with `fill`, or <PlaceholderMedia>. */
  media: ReactNode;
  headingLevel?: "h2" | "h3" | "h4";
  className?: string;
}

/**
 * Course category card: image on top, white information area with a small
 * blue icon, title, one-line description and a circular arrow.
 * The title link is stretched over the whole card, so there is exactly one
 * link per card for keyboard and screen-reader users.
 */
export function CourseCard({
  title,
  description,
  href,
  icon,
  media,
  headingLevel: Heading = "h3",
  className,
}: CourseCardProps) {
  return (
    <Card
      variant="interactive"
      className={cn("group relative flex h-full flex-col overflow-hidden", className)}
    >
      <div className="relative aspect-course w-full overflow-hidden bg-surface-sky">{media}</div>
      <div className="flex flex-1 items-start gap-2.5 px-3.5 py-4">
        <IconCircle icon={icon} tone="solid" size="sm" className="mt-0.5" />
        <div className="min-w-0 flex-1">
          <Heading className="text-base leading-snug font-semibold text-ink-strong">
            <Link
              href={href}
              className="rounded-sm after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-brand-500"
            >
              {title}
            </Link>
          </Heading>
          <p className="mt-1 text-sm text-ink-muted">{description}</p>
        </div>
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5"
        >
          <ArrowRight className="size-4" strokeWidth={2.5} />
        </span>
      </div>
    </Card>
  );
}
