import type { ReactNode } from "react";

interface StatusPanelProps {
  title: string;
  description: string;
  /** Short label shown above the title, e.g. "404". */
  eyebrow?: string;
  /** Actions such as a link home or a retry button. */
  children?: ReactNode;
  /** Use "alert" for errors so screen readers announce them. */
  role?: "alert" | "status";
}

/**
 * Centered message used by not-found, error and other full-page states.
 * Server-safe (no hooks), so it can be used by Server and Client Components.
 * Visual styling is intentionally minimal until the Phase 2 design system.
 */
export function StatusPanel({ title, description, eyebrow, children, role }: StatusPanelProps) {
  return (
    <section
      role={role}
      className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center"
    >
      {eyebrow ? (
        <p className="text-sm font-semibold tracking-wide text-neutral-600 uppercase">{eyebrow}</p>
      ) : null}
      <h1 className="text-3xl font-bold text-neutral-900">{title}</h1>
      <p className="text-base text-neutral-700">{description}</p>
      {children ? <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div> : null}
    </section>
  );
}
