import type { NextConfig } from "next";

// Fail fast if a production build is triggered with localhost/missing site URL or placeholder tokens.
if (process.env.APP_ENV?.trim().toLowerCase() === "production") {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? process.env.NEXT_PUBLIC_APP_URL)?.trim() ?? "";
  if (!siteUrl || !/^https:\/\//i.test(siteUrl) || /(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\.invalid)/i.test(siteUrl)) {
    throw new Error(
      `Invalid production SEO configuration: NEXT_PUBLIC_APP_URL must be an https:// production origin when APP_ENV=production (got "${siteUrl || "unset"}").`,
    );
  }
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // No includeSubDomains/preload until the production domain plan is agreed.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  // A Content-Security-Policy is deliberately deferred until the third-party
  // script decisions (analytics, chat, ads) are made. See docs/ARCHITECTURE.md.
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/optimized-image-loader.ts",
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
  // Legacy collegeall.com URLs all end in "/". Keep the same canonical shape.
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  ...(process.env.NEXT_OUTPUT === "standalone" ? { output: "standalone" as const } : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Content-hashed build-time generated variants (`<name>.<hash8>-<width>.(avif|webp)`)
        // are safely immutable; mutable `/images/*` source paths are intentionally excluded.
        source: "/images-opt/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/university-suggestions",
        destination: "/universities/",
        statusCode: 301,
      },
      {
        source: "/university-suggestions/",
        destination: "/universities/",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
