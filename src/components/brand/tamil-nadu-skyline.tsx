import { cn } from "@/utils/cn";

/**
 * Decorative line-art skyline evoking Tamil Nadu architecture: temple
 * gopurams, Indo-Saracenic domes and mandapams. Original artwork generated
 * from simple geometry (not traced from any photo or third-party image).
 *
 * Colour comes from `currentColor`, so set it with a text-* utility.
 * Always decorative (aria-hidden).
 */

const VIEW_W = 1440;
const VIEW_H = 140;
const GROUND = 132;

/** Small deterministic PRNG so the server and client render the same art. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const f = (n: number) => Math.round(n * 10) / 10;

/** Stacked-tier temple tower with a barrel-vault crown and finials. */
export function gopuramPath(
  cx: number,
  ground: number,
  width: number,
  height: number,
  tiers = 6,
): string {
  const parts: string[] = [];
  const baseH = height * 0.22;
  let half = width / 2;
  let y = ground;
  // Base block with an arched doorway.
  parts.push(`M${f(cx - half)} ${f(y)}V${f(y - baseH)}H${f(cx + half)}V${f(y)}`);
  const doorW = width * 0.18;
  parts.push(
    `M${f(cx - doorW / 2)} ${f(y)}V${f(y - baseH * 0.6)}A${f(doorW / 2)} ${f(doorW / 2)} 0 0 1 ${f(cx + doorW / 2)} ${f(y - baseH * 0.6)}V${f(y)}`,
  );
  y -= baseH;
  // Tiers (talas): sloping sides, an overhanging cornice on top of each, and a
  // row of small arched niches (kudus).
  const tierH = (height * 0.62) / tiers;
  const overhang = width * 0.035;
  for (let i = 0; i < tiers; i++) {
    const nextHalf = half - width * 0.05;
    const top = y - tierH;
    parts.push(
      `M${f(cx - half)} ${f(y)}L${f(cx - nextHalf)} ${f(top)}`,
      `M${f(cx + half)} ${f(y)}L${f(cx + nextHalf)} ${f(top)}`,
      `M${f(cx - nextHalf - overhang)} ${f(top)}H${f(cx + nextHalf + overhang)}`,
    );
    const span = (half + nextHalf) * 0.9;
    const niches = Math.max(1, Math.floor(span / 9));
    const r = Math.min(tierH * 0.28, (span / niches) * 0.28);
    const nicheBase = y - tierH * 0.18;
    for (let n = 0; n < niches; n++) {
      const nx = cx - span / 2 + (span / niches) * (n + 0.5);
      parts.push(
        `M${f(nx - r)} ${f(nicheBase)}V${f(nicheBase - r)}A${f(r)} ${f(r)} 0 0 1 ${f(nx + r)} ${f(nicheBase - r)}V${f(nicheBase)}`,
      );
    }
    half = nextHalf;
    y = top;
  }
  // Barrel-vault crown (shala) with curled ends, and a row of finials (kalasams).
  const crownH = height * 0.09;
  const hw = half + overhang;
  parts.push(
    `M${f(cx - hw)} ${f(y)}V${f(y - crownH * 0.35)}Q${f(cx - hw)} ${f(y - crownH * 1.1)} ${f(cx)} ${f(y - crownH)}Q${f(cx + hw)} ${f(y - crownH * 1.1)} ${f(cx + hw)} ${f(y - crownH * 0.35)}V${f(y)}`,
    `M${f(cx - hw)} ${f(y - crownH * 0.35)}q${f(-overhang * 1.4)} ${f(-1)} ${f(-overhang * 1.2)} ${f(-crownH * 0.45)}`,
    `M${f(cx + hw)} ${f(y - crownH * 0.35)}q${f(overhang * 1.4)} ${f(-1)} ${f(overhang * 1.2)} ${f(-crownH * 0.45)}`,
  );
  const finials = hw > 18 ? 5 : 3;
  for (let k = 0; k < finials; k++) {
    const fx = cx - hw * 0.65 + ((hw * 1.3) / (finials - 1)) * k;
    const fy = y - crownH * 1.02;
    const kr = Math.max(1.2, width * 0.012);
    parts.push(
      `M${f(fx - kr)} ${f(fy)}a${f(kr)} ${f(kr)} 0 1 1 ${f(kr * 2)} 0`,
      `M${f(fx)} ${f(fy - kr)}V${f(fy - kr * 3.2)}`,
    );
  }
  return parts.join("");
}

function domePath(cx: number, ground: number, width: number, height: number): string {
  const half = width / 2;
  const bodyTop = ground - height * 0.55;
  const domeR = half * 0.7;
  return [
    `M${f(cx - half)} ${f(ground)}V${f(bodyTop)}H${f(cx + half)}V${f(ground)}`,
    // windows
    ...[-0.5, 0, 0.5].map(
      (o) =>
        `M${f(cx + o * half - 3)} ${f(ground - 4)}V${f(bodyTop + 10)}A3 3 0 0 1 ${f(cx + o * half + 3)} ${f(bodyTop + 10)}V${f(ground - 4)}`,
    ),
    `M${f(cx - domeR)} ${f(bodyTop)}A${f(domeR)} ${f(domeR * 1.1)} 0 0 1 ${f(cx + domeR)} ${f(bodyTop)}`,
    `M${f(cx)} ${f(bodyTop - domeR * 1.1)}V${f(bodyTop - domeR * 1.1 - 9)}`,
  ].join("");
}

function mandapamPath(x: number, ground: number, width: number, height: number): string {
  const top = ground - height;
  const parts = [
    `M${f(x)} ${f(ground)}V${f(top)}H${f(x + width)}V${f(ground)}`,
    `M${f(x - 3)} ${f(top)}H${f(x + width + 3)}`,
  ];
  const cols = Math.max(3, Math.round(width / 9));
  for (let i = 1; i < cols; i++)
    parts.push(`M${f(x + (width / cols) * i)} ${f(ground)}V${f(top + 4)}`);
  // small shrine on the roof
  parts.push(
    `M${f(x + width * 0.35)} ${f(top)}L${f(x + width * 0.5)} ${f(top - height * 0.35)}L${f(x + width * 0.65)} ${f(top)}`,
  );
  return parts.join("");
}

function buildSkyline(seed: number): string {
  const rand = rng(seed);
  const parts: string[] = [`M0 ${GROUND}H${VIEW_W}`];
  let x = 6;
  while (x < VIEW_W - 30) {
    const r = rand();
    if (Math.abs(x - VIEW_W * 0.72) < 40) {
      // Landmark gopuram, slightly right of centre as in the reference.
      parts.push(gopuramPath(x + 40, GROUND, 80, 128, 8));
      x += 92;
    } else if (r < 0.28) {
      const w = 34 + rand() * 22;
      parts.push(gopuramPath(x + w / 2, GROUND, w, 50 + rand() * 40, 4 + Math.round(rand() * 2)));
      x += w + 6 + rand() * 10;
    } else if (r < 0.5) {
      const w = 30 + rand() * 18;
      parts.push(domePath(x + w / 2, GROUND, w, 40 + rand() * 25));
      x += w + 6 + rand() * 10;
    } else {
      const w = 28 + rand() * 40;
      parts.push(mandapamPath(x, GROUND, w, 16 + rand() * 16));
      x += w + 5 + rand() * 8;
    }
  }
  return parts.join("");
}

const SKYLINE_PATH = buildSkyline(20261130);

interface SkylineProps {
  className?: string;
}

/** Full-width skyline strip (footer, CTA banner). */
export function TamilNaduSkyline({ className }: SkylineProps) {
  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={cn("block w-full", className)}
    >
      <path
        d={SKYLINE_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

const GOPURAM_PATH = gopuramPath(100, 236, 150, 228, 9);

/** Single large gopuram line drawing (hero backdrop). */
export function GopuramIllustration({ className }: SkylineProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      aria-hidden="true"
      focusable="false"
      className={cn("block", className)}
    >
      <path
        d={GOPURAM_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
