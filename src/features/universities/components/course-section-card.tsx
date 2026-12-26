import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

interface CourseSectionCardProps {
  readonly headingId: string;
  readonly title: string;
  readonly id?: string | undefined;
  /** Optional chip or link shown on the right of the title. */
  readonly aside?: ReactNode;
  readonly className?: string | undefined;
  readonly children: ReactNode;
}

/** White section card: orange bar + title, optional right-side chip/link. */
export function CourseSectionCard({
  headingId,
  title,
  id,
  aside,
  className,
  children,
}: CourseSectionCardProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("cb-card", id && "cb-section-anchor", className)}
    >
      <div className="cb-card-head">
        <span aria-hidden="true" className="cb-card-bar" />
        <h2 id={headingId} className="cb-card-title">
          {title}
        </h2>
        {aside ? <div className="cb-card-aside">{aside}</div> : null}
      </div>
      {children}
    </section>
  );
}
