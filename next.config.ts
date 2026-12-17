import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A second local dev server can set NEXT_DIST_DIR so it does not share .next with the first.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/returns", destination: "/", permanent: true },
      { source: "/blog/pomegranate-farming-profit-per-acre", destination: "/blog", permanent: true },
      // Pages hidden for now: temporary redirects, so they can be switched back on by deleting these lines.
      ...["/why-exora", "/how-it-works", "/master-plan"].flatMap((p) => [
        { source: p, destination: "/", permanent: false },
        { source: `${p}/:path*`, destination: "/", permanent: false },
      ]),
    ];
  },
  async headers() {
    return [
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
