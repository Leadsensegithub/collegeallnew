import type { LucideIcon } from "lucide-react";

import { cn } from "@/utils/cn";

import { BENEFITS, HERO_TRUST_STATS } from "../data/homepage-content";
import "./hero-trust-strip.css";

/** Bottom-left and bottom-right curved yellow & royal-blue framing accents matching the home reference. */
function SectionCornerWaves() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 84"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full sm:h-14 lg:h-18"
    >
      {/* Left corner swooshes */}
      <path d="M0,14 Q110,68 290,84 L0,84 Z" className="text-accent" fill="currentColor" />
      <path d="M0,34 Q95,74 245,84 L0,84 Z" className="text-primary" fill="currentColor" />
      {/* Right corner swooshes */}
      <path d="M1440,6 Q1310,66 1120,84 L1440,84 Z" className="text-accent" fill="currentColor" />
      <path d="M1440,28 Q1325,72 1170,84 L1440,84 Z" className="text-primary" fill="currentColor" />
    </svg>
  );
}

interface StatTileTheme {
  readonly from: string;
  readonly to: string;
  readonly shadowRgb: string;
  readonly iconColor: string;
}

const STAT_TILE_THEMES: readonly StatTileTheme[] = [
  { from: "#4f8cff", to: "#0b57d0", shadowRgb: "11, 87, 208", iconColor: "#ffffff" }, // Admissions
  { from: "#ffb347", to: "#f2891a", shadowRgb: "242, 137, 26", iconColor: "#ffffff" }, // Partner Universities
  { from: "#ffd45a", to: "#ff9a1f", shadowRgb: "255, 170, 30", iconColor: "#0a2a7a" }, // Placement Assistance
  { from: "#ff8a70", to: "#e53a3a", shadowRgb: "229, 58, 58", iconColor: "#ffffff" }, // Guidance & Support
  { from: "#3f7ff0", to: "#0a2a7a", shadowRgb: "10, 42, 122", iconColor: "#ffffff" }, // Trusted by
];

function formatStatValue(value: string) {
  const match = value.match(/^(.*?)([+%])$/);
  if (!match) return value;
  return (
    <>
      {match[1]}
      <span className="text-[#f2891a]">{match[2]}</span>
    </>
  );
}

function StatIconTile({
  icon: Icon,
  theme,
}: {
  icon: LucideIcon;
  theme: StatTileTheme;
}) {
  return (
    <span
      className="ca-trust-tile"
      aria-hidden="true"
      style={{
        background: `linear-gradient(145deg, ${theme.from}, ${theme.to})`,
        boxShadow: `0 10px 20px rgba(${theme.shadowRgb}, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.45)`,
        color: theme.iconColor,
      }}
    >
      <Icon aria-hidden="true" className="ca-trust-tile-icon" strokeWidth={2.1} />
    </span>
  );
}

function HighlightSparkles() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      className="ca-trust-sparkles"
    >
      <path d="M9 3L10.4 7.6L15 9L10.4 10.4L9 15L7.6 10.4L3 9L7.6 7.6L9 3Z" fill="#ffb21c" />
      <path
        d="M19 13L19.8 15.7L22.5 16.5L19.8 17.3L19 20L18.2 17.3L15.5 16.5L18.2 15.7L19 13Z"
        fill="#ffc22a"
        fillOpacity={0.8}
      />
    </svg>
  );
}

export function HeroTrustStrip() {
  return (
    <div className="relative z-10 bg-white pb-4 sm:pb-6">
      {/* Floating Light L1 Trust Stats card overlaps hero bottom wave by 28px on desktop (dots sit at 60px -> 32px clearance); 0 overlap on <lg where Slide 1 dots pill sits 12px from hero bottom */}
      <div className="relative z-10 container-site mt-0 lg:-mt-[28px]">
        <ul aria-label="CollegeAll trust highlights" className="ca-trust-card">
          {HERO_TRUST_STATS.map(({ value, label, icon }, index) => {
            const isHighlighted = index === 2;
            const hasDesktopDivider = index === 0 || index === 3;
            const isMobLeft = index === 0 || index === 3;
            const isMobRow2 = index === 3 || index === 4;
            const theme = STAT_TILE_THEMES[index] ?? STAT_TILE_THEMES[0]!;

            return (
              <li
                key={label}
                className={cn(
                  "ca-trust-cell",
                  isHighlighted && "is-highlighted",
                  hasDesktopDivider && "has-desktop-divider",
                  isMobLeft && "is-mob-left",
                  isMobRow2 && "is-mob-row2",
                )}
              >
                <StatIconTile icon={icon} theme={theme} />
                <div className="ca-trust-text">
                  <p className="ca-trust-number">{formatStatValue(value)}</p>
                  <p className="ca-trust-label">{label}</p>
                </div>
                {isHighlighted ? <HighlightSparkles /> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function WhyCollegeAll() {
  return (
    <section
      id="guidance"
      aria-labelledby="why-title"
      className="relative z-20 bg-white pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pb-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <SectionCornerWaves />
      </div>

      {/* Centered "Why Choose CollegeAll?" heading & 4 horizontal cards */}
      <div className="relative z-10 container-site">
        <div className="mx-auto max-w-xl text-center">
          <h2
            id="why-title"
            className="text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-bold tracking-tight text-ink-strong"
          >
            Why Choose <span className="text-primary">CollegeAll?</span>
          </h2>
          <div aria-hidden="true" className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-accent" />
          <p className="mt-2.5 text-sm font-medium text-ink-muted sm:text-base">
            Your Education. Our Commitment.
          </p>
        </div>

        <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4 lg:gap-5">
          {BENEFITS.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="flex items-start gap-3.5 rounded-2xl border border-border bg-white p-4 shadow-xs transition-shadow hover:shadow-card sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-sky text-primary sm:size-12">
                <Icon aria-hidden="true" className="size-5 sm:size-5.5" strokeWidth={1.85} />
              </span>
              <div className="min-w-0">
                <h3 className="text-[0.9375rem] leading-snug font-bold text-ink-strong sm:text-base">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-[0.8125rem]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
