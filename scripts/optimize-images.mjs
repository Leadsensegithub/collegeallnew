import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const IMAGES_DIR = path.join(PUBLIC_DIR, "images");
const OUTPUT_DIR = path.join(PUBLIC_DIR, "images-opt");
const SRC_DIR = path.join(ROOT, "src");
const MANIFEST_PATH = path.join(ROOT, "src", "generated", "image-manifest.json");
const COMPACT_MAP_PATH = path.join(ROOT, "src", "generated", "image-loader-map.json");
const REPORT_PATH = path.join(ROOT, "docs", "image-optimization-manifest-report.json");

const RASTER_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MIN_SOURCE_BYTES = 2048;
const WEBP_QUALITY = 78;
const AVIF_QUALITY = 50;
const AVIF_EFFORT = 3;
const WEBP_EFFORT = 4;

const FORCE_REBUILD = process.argv.includes("--force");

/**
 * Per-asset quality & resolution overrides for detailed group photographs in the
 * homepage hero where facial clarity, clothing detail, and clean edges take priority.
 * When `preserveOriginalAtNativeWidth` is true and the source is already WebP, the
 * native-width WebP variant copies the original source bytes directly to avoid any
 * lossy generation loss.
 */
const HIGH_QUALITY_HERO_OVERRIDES = {
  "/images/home/banner-n-hd.webp": {
    widths: [2400, 3200, 3840],
    webpQuality: 95,
    webpEffort: 6,
    alphaQuality: 100,
    smartSubsample: false,
    preserveOriginalAtNativeWidth: true,
    skipAvif: true,
  },
  "/images/home/Ls-group-t-hd.webp": {
    widths: [960, 1280, 1600, 2000],
    webpQuality: 95,
    webpEffort: 6,
    alphaQuality: 100,
    smartSubsample: false,
    preserveOriginalAtNativeWidth: true,
    skipAvif: true,
  },
  "/images/home/banner-n.webp": {
    widths: [640, 1080, 1440, 1920],
    webpQuality: 92,
    webpEffort: 5,
    alphaQuality: 95,
    avifQuality: 82,
    avifEffort: 4,
    chromaSubsampling: "4:4:4",
    preserveOriginalAtNativeWidth: true,
  },
  "/images/home/Ls-group-t.webp": {
    widths: [640, 960, 1280],
    webpQuality: 92,
    webpEffort: 5,
    alphaQuality: 95,
    avifQuality: 82,
    avifEffort: 4,
    chromaSubsampling: "4:4:4",
    preserveOriginalAtNativeWidth: true,
  },
};

function getAssetConfig(srcUrl) {
  return HIGH_QUALITY_HERO_OVERRIDES[srcUrl] ?? null;
}

function walkFiles(dir, predicate = () => true) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, predicate));
    } else if (entry.isFile() && predicate(full)) {
      results.push(full);
    }
  }
  return results;
}

function toPosixRelative(absPath, baseDir) {
  return path.relative(baseDir, absPath).split(path.sep).join("/");
}

function collectReferencedImagePaths() {
  const codeFiles = walkFiles(SRC_DIR, (f) =>
    /\.(ts|tsx|js|jsx|css|mjs|cjs)$/.test(f) && !f.includes("image-manifest.json"),
  );
  const refs = new Set();
  const pattern = /\/images\/[A-Za-z0-9_./%-]+\.(?:jpg|jpeg|png|webp)/gi;

  for (const file of codeFiles) {
    const text = fs.readFileSync(file, "utf8");
    let match;
    while ((match = pattern.exec(text)) !== null) {
      try {
        refs.add(decodeURIComponent(match[0]));
      } catch {
        refs.add(match[0]);
      }
    }
  }
  return refs;
}

function pickResponsiveWidths(srcWidth, relUrl) {
  const override = getAssetConfig(relUrl);
  if (override?.widths) {
    return Array.from(
      new Set(
        override.widths
          .map((w) => Math.min(w, srcWidth))
          .filter((w) => w >= 48),
      ),
    ).sort((a, b) => a - b);
  }

  const isHeroOrBanner =
    /\/(banner-|hero-|campus|ggu-hero|admission-banner|psb-campus)/i.test(relUrl);

  let targets;
  if (isHeroOrBanner && srcWidth >= 960) {
    targets = [480, 640, 828, 1080, 1440];
    if (srcWidth > 1440) targets.push(Math.min(srcWidth, 1920));
  } else if (srcWidth >= 800) {
    targets = [384, 640, 960];
  } else if (srcWidth >= 420) {
    targets = [320, 480, srcWidth];
  } else {
    targets = [Math.min(srcWidth, 256), srcWidth];
  }

  const widths = Array.from(
    new Set(
      targets
        .map((w) => Math.min(w, srcWidth))
        .filter((w) => w >= 48),
    ),
  ).sort((a, b) => a - b);

  if (widths.length === 0) widths.push(srcWidth);
  return widths;
}

function sha256Short(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").slice(0, 8);
}

function loadExistingManifest() {
  if (FORCE_REBUILD || !fs.existsSync(MANIFEST_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  } catch {
    return {};
  }
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanupStaleVariants(outDir, baseName, activeHash) {
  if (!fs.existsSync(outDir)) return;
  const prefix = `${baseName}.`;
  for (const file of fs.readdirSync(outDir)) {
    if (
      file.startsWith(prefix) &&
      !file.startsWith(`${baseName}.${activeHash}-`) &&
      /\.(avif|webp)$/.test(file)
    ) {
      fs.unlinkSync(path.join(outDir, file));
    }
  }
}

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function run() {
  const referenced = collectReferencedImagePaths();
  const allRasterFiles = walkFiles(IMAGES_DIR, (f) => {
    const ext = path.extname(f).toLowerCase();
    return RASTER_EXTS.has(ext);
  });

  const existingManifest = loadExistingManifest();
  const nextManifest = {};
  const reportItems = [];
  const failed = [];
  let generatedCount = 0;
  let skippedIncrementalCount = 0;
  let skippedUnreferencedCount = 0;
  let skippedAnimatedOrTinyCount = 0;
  let totalOrigBytes = 0;
  let totalLargestWebpBytes = 0;
  let totalLargestAvifBytes = 0;

  ensureDir(OUTPUT_DIR);
  ensureDir(path.dirname(MANIFEST_PATH));
  ensureDir(path.dirname(REPORT_PATH));

  for (const absPath of allRasterFiles) {
    const relFromImages = toPosixRelative(absPath, IMAGES_DIR);
    const srcUrl = `/images/${relFromImages}`;

    if (!referenced.has(srcUrl)) {
      skippedUnreferencedCount += 1;
      continue;
    }

    const buf = fs.readFileSync(absPath);
    if (buf.length < MIN_SOURCE_BYTES) {
      skippedAnimatedOrTinyCount += 1;
      continue;
    }

    let meta;
    try {
      meta = await sharp(buf, { animated: false }).metadata();
    } catch (err) {
      failed.push({ srcUrl, error: `metadata: ${String(err)}` });
      continue;
    }

    // Preserve animated WebP frames untouched (e.g. Admission Journey animations)
    if (meta.pages && meta.pages > 1) {
      skippedAnimatedOrTinyCount += 1;
      continue;
    }

    const srcWidth = meta.width ?? 0;
    const srcHeight = meta.height ?? 0;
    if (srcWidth <= 0 || srcHeight <= 0) {
      failed.push({ srcUrl, error: "invalid dimensions" });
      continue;
    }

    const hash = sha256Short(buf);
    const ext = path.extname(relFromImages);
    const relNoExt = relFromImages.slice(0, -ext.length);
    const relDir = path.posix.dirname(relNoExt);
    const baseName = path.posix.basename(relNoExt);
    const outDir = path.join(OUTPUT_DIR, relDir === "." ? "" : relDir);
    const widths = pickResponsiveWidths(srcWidth, srcUrl);
    const assetOverride = getAssetConfig(srcUrl);
    const settingsSignature = assetOverride
      ? `hq-${assetOverride.webpQuality}-${assetOverride.avifQuality}-${assetOverride.chromaSubsampling ?? "default"}-${assetOverride.preserveOriginalAtNativeWidth ? "orig" : "enc"}`
      : `std-${WEBP_QUALITY}-${AVIF_QUALITY}`;
    const variantHash = assetOverride
      ? sha256Short(Buffer.concat([buf, Buffer.from(settingsSignature)]))
      : hash;

    // Check incremental cache
    const prev = existingManifest[srcUrl];
    const allFilesExist =
      prev &&
      prev.hash === variantHash &&
      prev.widths.length === widths.length &&
      prev.widths.every((w, i) => w === widths[i]) &&
      prev.widths.every((w) => {
        const webpUrl = prev.webp?.[String(w)];
        if (!webpUrl || !fs.existsSync(path.join(PUBLIC_DIR, webpUrl))) return false;
        const avifUrl = prev.avif?.[String(w)];
        if (avifUrl && !fs.existsSync(path.join(PUBLIC_DIR, avifUrl))) return false;
        return true;
      });

    if (allFilesExist) {
      nextManifest[srcUrl] = prev;
      skippedIncrementalCount += 1;
      totalOrigBytes += buf.length;
      const largestW = widths[widths.length - 1];
      const largestWebp = prev.webp[String(largestW)];
      const largestAvif = prev.avif[String(largestW)];
      const wBytes = fs.statSync(path.join(PUBLIC_DIR, largestWebp)).size;
      const aBytes = largestAvif
        ? fs.statSync(path.join(PUBLIC_DIR, largestAvif)).size
        : wBytes;
      totalLargestWebpBytes += wBytes;
      totalLargestAvifBytes += aBytes;
      continue;
    }

    ensureDir(outDir);
    cleanupStaleVariants(outDir, baseName, variantHash);

    const webpMap = {};
    const avifMap = {};
    const generatedDetails = [];

    try {
      for (const w of widths) {
        const resized = sharp(buf)
          .rotate()
          .resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" });

        const webpFile = `${baseName}.${variantHash}-${w}.webp`;
        const webpAbs = path.join(outDir, webpFile);
        const shouldCopyOriginalWebp =
          Boolean(assetOverride?.preserveOriginalAtNativeWidth) &&
          ext.toLowerCase() === ".webp" &&
          w === srcWidth;

        const webpBuf = shouldCopyOriginalWebp
          ? buf
          : await resized
              .clone()
              .webp({
                quality: assetOverride?.webpQuality ?? WEBP_QUALITY,
                effort: assetOverride?.webpEffort ?? WEBP_EFFORT,
                ...(assetOverride?.alphaQuality !== undefined
                  ? { alphaQuality: assetOverride.alphaQuality }
                  : {}),
                ...(assetOverride?.smartSubsample ? { smartSubsample: true } : {}),
              })
              .toBuffer();
        fs.writeFileSync(webpAbs, webpBuf);
        const webpUrl = `/images-opt/${relDir === "." ? "" : `${relDir}/`}${webpFile}`;
        webpMap[String(w)] = webpUrl;

        const avifFile = `${baseName}.${variantHash}-${w}.avif`;
        const avifAbs = path.join(outDir, avifFile);
        let avifBytes = null;

        if (!assetOverride?.skipAvif) {
          const avifBuf = await resized
            .clone()
            .avif({
              quality: assetOverride?.avifQuality ?? AVIF_QUALITY,
              effort: assetOverride?.avifEffort ?? AVIF_EFFORT,
              ...(assetOverride?.chromaSubsampling
                ? { chromaSubsampling: assetOverride.chromaSubsampling }
                : {}),
            })
            .toBuffer();

          if (avifBuf.length < webpBuf.length) {
            fs.writeFileSync(avifAbs, avifBuf);
            const avifUrl = `/images-opt/${relDir === "." ? "" : `${relDir}/`}${avifFile}`;
            avifMap[String(w)] = avifUrl;
            avifBytes = avifBuf.length;
          } else if (fs.existsSync(avifAbs)) {
            fs.unlinkSync(avifAbs);
          }
        } else if (fs.existsSync(avifAbs)) {
          fs.unlinkSync(avifAbs);
        }

        const outH = Math.round((srcHeight * w) / srcWidth);
        generatedDetails.push({
          width: w,
          height: outH,
          webpBytes: webpBuf.length,
          avifBytes,
        });
      }

      const avifWidths = Object.keys(avifMap)
        .map(Number)
        .sort((a, b) => a - b);

      nextManifest[srcUrl] = {
        hash: variantHash,
        width: srcWidth,
        height: srcHeight,
        widths,
        avifWidths,
        webp: webpMap,
        avif: avifMap,
      };

      const maxVariant = generatedDetails[generatedDetails.length - 1];
      const webpPct = Math.round((1 - maxVariant.webpBytes / buf.length) * 100);
      const avifPct =
        maxVariant.avifBytes !== null
          ? Math.round((1 - maxVariant.avifBytes / buf.length) * 100)
          : null;

      totalOrigBytes += buf.length;
      totalLargestWebpBytes += maxVariant.webpBytes;
      totalLargestAvifBytes += maxVariant.avifBytes ?? maxVariant.webpBytes;
      generatedCount += 1;

      reportItems.push({
        srcUrl,
        srcDimensions: `${srcWidth}x${srcHeight}`,
        originalBytes: buf.length,
        largestWebpBytes: maxVariant.webpBytes,
        webpSavingPct: webpPct,
        largestAvifBytes: maxVariant.avifBytes,
        avifSavingPct: avifPct,
        variants: generatedDetails,
      });
    } catch (err) {
      failed.push({ srcUrl, error: String(err) });
    }
  }

  // Sort manifest keys deterministically for clean git diffs
  const sortedManifest = {};
  const compactMap = {};
  for (const key of Object.keys(nextManifest).sort()) {
    const entry = nextManifest[key];
    sortedManifest[key] = entry;
    compactMap[key] = [entry.hash, entry.widths, entry.avifWidths];
  }
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(sortedManifest, null, 2)}\n`);
  fs.writeFileSync(COMPACT_MAP_PATH, `${JSON.stringify(compactMap)}\n`);

  const summary = {
    generatedAt: new Date().toISOString(),
    referencedRasterImages: Object.keys(sortedManifest).length,
    newlyGenerated: generatedCount,
    skippedIncremental: skippedIncrementalCount,
    skippedUnreferenced: skippedUnreferencedCount,
    skippedAnimatedOrTiny: skippedAnimatedOrTinyCount,
    failedCount: failed.length,
    totalOriginalBytes: totalOrigBytes,
    totalLargestWebpBytes,
    totalLargestAvifBytes,
    overallWebpReductionPct:
      totalOrigBytes > 0 ? Math.round((1 - totalLargestWebpBytes / totalOrigBytes) * 100) : 0,
    overallAvifReductionPct:
      totalOrigBytes > 0 ? Math.round((1 - totalLargestAvifBytes / totalOrigBytes) * 100) : 0,
    failed,
    items: reportItems.sort((a, b) => b.originalBytes - a.originalBytes),
  };
  fs.writeFileSync(REPORT_PATH, `${JSON.stringify(summary, null, 2)}\n`);

  const lines = [
    "=== CollegeAll Build-Time Image Optimization ===",
    `Active manifest entries: ${summary.referencedRasterImages}`,
    `Newly generated:         ${summary.newlyGenerated}`,
    `Skipped (incremental):   ${summary.skippedIncremental}`,
    `Skipped (unreferenced):  ${summary.skippedUnreferenced}`,
    `Skipped (animated/tiny): ${summary.skippedAnimatedOrTiny}`,
    `Failed:                  ${summary.failedCount}`,
    `Original total (active): ${formatKB(totalOrigBytes)} -> WebP: ${formatKB(totalLargestWebpBytes)} (-${summary.overallWebpReductionPct}%) | AVIF: ${formatKB(totalLargestAvifBytes)} (-${summary.overallAvifReductionPct}%)`,
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
  if (failed.length > 0) {
    console.error("Failed conversions:", failed);
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
