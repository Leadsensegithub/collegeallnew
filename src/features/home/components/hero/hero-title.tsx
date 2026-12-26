import { cn } from "@/utils/cn";

interface HeroTitleProps {
  /** First line in navy, e.g. "Top Universities in". */
  lead: string;
  /** Second, larger line in royal blue with the yellow brush underline. */
  highlight: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/**
 * Two-line hero heading. Reads as one heading to assistive technology
 * ("Top Universities in Tamil Nadu"); the underline is decorative.
 */
export function HeroTitle({ lead, highlight, as: Heading = "h1", className }: HeroTitleProps) {
  return (
    <Heading className={cn("font-bold text-ink-strong", className)}>
      <span className="block text-4xl leading-tight tracking-tight sm:text-5xl md:text-4xl lg:text-5xl xl:text-display-sm">
        {lead}{" "}
      </span>
      <span className="relative inline-block pb-3 text-5xl leading-none tracking-tight text-primary sm:text-6xl md:text-5xl lg:text-6xl xl:text-display">
        {highlight}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 300 24"
          preserveAspectRatio="none"
          className="absolute -right-6 -bottom-1 left-1/3 h-3 text-accent sm:h-4"
        >
          <path
            d="M4 18C70 7 170 3 296 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </Heading>
  );
}
