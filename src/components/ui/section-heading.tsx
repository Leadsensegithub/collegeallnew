import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  title: ReactNode;
  description?: ReactNode;
  /** "center" with `ruled` reproduces "Popular Courses" (title between two lines). */
  align?: "left" | "center";
  ruled?: boolean;
  as?: "h2" | "h3";
  /** Smaller title, used inside panels ("Top Universities in Tamil Nadu"). */
  size?: "default" | "compact";
  id?: string;
  className?: string;
}

export function SectionHeading({
  title,
  description,
  align = "left",
  ruled = false,
  as: Heading = "h2",
  size = "default",
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("flex flex-col gap-2", centered && "items-center text-center", className)}>
      <div className={cn("flex w-full items-center gap-6", centered && "justify-center")}>
        {ruled ? (
          <span aria-hidden="true" className="hidden h-0.5 flex-1 bg-primary/70 md:block" />
        ) : null}
        <Heading
          id={id}
          className={cn(
            "text-ink-strong",
            size === "default" ? "text-2xl font-bold sm:text-3xl lg:text-h2" : "text-2xl font-bold",
          )}
        >
          {title}
        </Heading>
        {ruled ? (
          <span aria-hidden="true" className="hidden h-0.5 flex-1 bg-primary/70 md:block" />
        ) : null}
      </div>
      {description ? (
        <p
          className={cn(
            "text-ink-muted",
            size === "default" ? "text-base sm:text-lg" : "text-base",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
