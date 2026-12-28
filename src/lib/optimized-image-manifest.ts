import loaderMapData from "@/generated/image-loader-map.json";

export type CompactImageEntry = readonly [
  hash: string,
  widths: readonly number[],
  avifWidths: readonly number[],
];

const LOADER_MAP = loaderMapData as unknown as Readonly<Record<string, CompactImageEntry>>;

function stripExtension(srcPath: string): string {
  const dot = srcPath.lastIndexOf(".");
  return dot === -1 ? srcPath : srcPath.slice(0, dot);
}

function buildVariantPath(
  srcPath: string,
  hash: string,
  width: number,
  ext: "webp" | "avif",
): string {
  const relNoExt = stripExtension(srcPath.slice("/images/".length));
  return `/images-opt/${relNoExt}.${hash}-${width}.${ext}`;
}

export function getOptimizedEntry(src: string): CompactImageEntry | undefined {
  if (!src.startsWith("/images/")) return undefined;
  const clean = src.split("?")[0]?.split("#")[0] ?? src;
  return LOADER_MAP[clean];
}

export function pickClosestWidth(widths: readonly number[], requestedWidth: number): number {
  for (const w of widths) {
    if (w >= requestedWidth) return w;
  }
  return widths[widths.length - 1] ?? requestedWidth;
}

export function getOptimizedWebpUrl(src: string, requestedWidth: number): string {
  const clean = src.split("?")[0]?.split("#")[0] ?? src;
  const entry = getOptimizedEntry(clean);
  if (!entry) return src;
  const [hash, widths] = entry;
  const chosen = pickClosestWidth(widths, requestedWidth);
  return buildVariantPath(clean, hash, chosen, "webp");
}

export function getOptimizedSrcSets(src: string): {
  readonly avifSrcSet?: string;
  readonly webpSrcSet?: string;
  readonly fallbackSrc: string;
} {
  const clean = src.split("?")[0]?.split("#")[0] ?? src;
  const entry = getOptimizedEntry(clean);
  if (!entry) {
    return { fallbackSrc: src };
  }
  const [hash, widths, avifWidths] = entry;
  const webpSrcSet = widths
    .map((w) => `${buildVariantPath(clean, hash, w, "webp")} ${w}w`)
    .join(", ");
  const avifSrcSet =
    avifWidths.length > 0
      ? avifWidths.map((w) => `${buildVariantPath(clean, hash, w, "avif")} ${w}w`).join(", ")
      : undefined;
  const fallbackWidth = widths[widths.length - 1]!;
  return {
    ...(avifSrcSet ? { avifSrcSet } : {}),
    ...(webpSrcSet ? { webpSrcSet } : {}),
    fallbackSrc: buildVariantPath(clean, hash, fallbackWidth, "webp"),
  };
}
