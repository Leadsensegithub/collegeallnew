import type { NextConfig } from "next";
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
    return [{ source: "/:path*", headers: securityHeaders }];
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
