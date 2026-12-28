import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { cn } from "@/utils/cn";

import type { RecruiterLogoItem } from "../data/recruiters";

export type MarqueeDirection = "left" | "right";

export interface LogoMarqueeRowSetting {
  readonly direction?: MarqueeDirection;
  readonly duration?: number;
  readonly mobileDuration?: number;
}

export interface LogoMarqueeProps {
  readonly items: readonly RecruiterLogoItem[];
  readonly rows?: number;
  readonly direction?: MarqueeDirection;
  readonly duration?: number;
  readonly mobileDuration?: number;
  readonly rowSettings?: readonly LogoMarqueeRowSetting[];
  readonly variant?: "top" | "leading" | "industry";
  readonly className?: string;
}

function splitIntoRows<T>(items: readonly T[], rowCount: number): readonly (readonly T[])[] {
  const safeCount = Math.max(1, Math.min(rowCount, items.length));
  const perRow = Math.ceil(items.length / safeCount);
  const result: (readonly T[])[] = [];
  for (let i = 0; i < safeCount; i += 1) {
    const slice = items.slice(i * perRow, (i + 1) * perRow);
    if (slice.length > 0) {
      result.push(slice);
    }
  }
  return result;
}

function LogoTileContent({ item }: { readonly item: RecruiterLogoItem }) {
  if (item.logo?.trim()) {
    return (
      <Image
        src={item.logo}
        alt={item.name}
        width={156}
        height={76}
        sizes="156px"
        className="hp-rec-logo-img"
      />
    );
  }
  return <span className="hp-rec-logo-fallback">{item.name}</span>;
}

/**
 * Pure-CSS infinite marquee band rendering two identical strips of recruiter tiles
 * for seamless `-50% -> 0` / `0 -> -50%` looping, pausing on desktop pointer hover and
 * collapsing to a horizontally scrollable strip under `prefers-reduced-motion: reduce`.
 */
export function LogoMarquee({
  items,
  rows = 1,
  direction = "left",
  duration = 36,
  mobileDuration,
  rowSettings,
  variant = "leading",
  className,
}: LogoMarqueeProps) {
  if (items.length === 0) return null;

  const rowGroups = splitIntoRows(items, rows);

  return (
    <div
      className={cn("hp-rec-marquee-rows", `is-${variant}`, className)}
      aria-hidden="true"
    >
      {rowGroups.map((rowItems, rowIndex) => {
        const setting = rowSettings?.[rowIndex];
        const rowDir: MarqueeDirection =
          setting?.direction ?? (rowIndex % 2 === 1 ? "right" : direction);
        const desktopDur = setting?.duration ?? duration;
        const mobDur = setting?.mobileDuration ?? mobileDuration ?? desktopDur;

        const trackStyle = {
          "--mq-dur": `${desktopDur}s`,
          "--mq-dur-mobile": `${mobDur}s`,
        } as CSSProperties;

        return (
          <div key={`row-${variant}-${rowIndex}`} className="hp-rec-marquee-viewport">
            <div
              className={cn(
                "hp-rec-marquee-track",
                rowDir === "right" ? "is-right" : "is-left",
              )}
              style={trackStyle}
            >
              {[0, 1].map((copyIndex) => (
                <div
                  key={`copy-${copyIndex}`}
                  className={cn(
                    "hp-rec-marquee-copy",
                    copyIndex === 1 && "is-duplicate",
                  )}
                  aria-hidden={copyIndex === 1 ? true : undefined}
                >
                  {rowItems.map((item, itemIdx) =>
                    item.href ? (
                      <Link
                        key={`${item.name}-${copyIndex}-${itemIdx}`}
                        href={item.href}
                        tabIndex={-1}
                        className="hp-rec-logo-tile"
                      >
                        <LogoTileContent item={item} />
                      </Link>
                    ) : (
                      <div
                        key={`${item.name}-${copyIndex}-${itemIdx}`}
                        className="hp-rec-logo-tile"
                      >
                        <LogoTileContent item={item} />
                      </div>
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
