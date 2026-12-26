import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

import { HeroFadeIn } from "./motion-reveal";

export interface HeroBreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

interface EditorialHeroProps {
  breadcrumbs: readonly HeroBreadcrumbItem[];
  eyebrow: string;
  headingLead: string;
  headingHighlight?: string;
  description: string;
  image: {
    src: string;
    alt: string;
    objectPositionClass?: string;
  };
  variant?: "light" | "navy";
  actions?: ReactNode;
  highlights?: readonly string[];
}

export function EditorialHero({
  breadcrumbs,
  eyebrow,
  headingLead,
  headingHighlight,
  description,
  image,
  variant = "light",
  actions,
  highlights,
}: EditorialHeroProps) {
  const isNavy = variant === "navy";

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-border",
        isNavy
          ? "bg-linear-to-br from-navy-deep via-brand-900 to-brand-700 text-ink-inverse"
          : "bg-linear-to-r from-surface-sky/85 via-surface to-brand-50 text-ink-strong",
      )}
    >
      {/* Subtle architectural accent */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-24 right-0 size-80 rounded-full blur-3xl",
          isNavy ? "bg-brand-400/20" : "bg-brand-200/45",
        )}
      />

      <div className="relative z-10 container-site pt-5 pb-8 sm:pt-7 sm:pb-11 lg:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className={cn(
            "mb-4 text-xs sm:text-sm",
            isNavy ? "text-ink-inverse-muted" : "text-ink-muted",
          )}
        >
          <ol className="flex flex-wrap items-center gap-1.5">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {idx > 0 ? (
                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        "size-3.5",
                        isNavy ? "text-ink-inverse-muted" : "text-ink-subtle",
                      )}
                    />
                  ) : null}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className={cn(
                        "hover:underline",
                        isNavy ? "hover:text-ink-inverse" : "hover:text-primary",
                      )}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className={cn("font-semibold", isNavy ? "text-ink-inverse" : "text-navy")}
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          {/* Left Copy Column */}
          <HeroFadeIn>
            <span className="inline-flex items-center rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground shadow-xs">
              {eyebrow}
            </span>

            <h1
              className={cn(
                "mt-3.5 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-tight",
                isNavy ? "text-ink-inverse" : "text-navy",
              )}
            >
              {headingLead}{" "}
              {headingHighlight ? (
                <span className={isNavy ? "text-accent" : "text-primary"}>{headingHighlight}</span>
              ) : null}
            </h1>

            <p
              className={cn(
                "mt-3 max-w-xl text-sm leading-relaxed font-medium sm:text-base",
                isNavy ? "text-ink-inverse-muted" : "text-ink-muted",
              )}
            >
              {description}
            </p>

            {highlights?.length ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold",
                      isNavy
                        ? "border-white/25 bg-white/10 text-ink-inverse"
                        : "border-border bg-white/95 text-ink-strong shadow-xs",
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}

            {actions ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>
            ) : null}
          </HeroFadeIn>

          {/* Right Framed Image Column */}
          <HeroFadeIn delay={0.1}>
            <div
              className={cn(
                "relative aspect-16/10 w-full overflow-hidden rounded-2xl shadow-panel sm:aspect-16/9 lg:aspect-16/10",
                isNavy ? "border-2 border-accent/60 bg-navy" : "border border-border bg-surface",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                unoptimized
                priority
                sizes="(max-width: 1023px) 100vw, 45vw"
                className={cn("object-cover", image.objectPositionClass ?? "object-center")}
              />
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-x-0 bottom-0 h-1.5",
                  isNavy ? "bg-accent" : "bg-primary",
                )}
              />
            </div>
          </HeroFadeIn>
        </div>
      </div>
    </section>
  );
}
