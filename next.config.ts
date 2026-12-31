import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A second local dev server can set NEXT_DIST_DIR so it does not share .next with the first.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Rebrand: Exora Orchards -> Aurchards. Any request to the old domain goes permanently to the same
      // path on www.aurchards.com. The Google verification file is excluded so the old Search Console
      // property stays verified for the "Change of address" tool.
      {
        source: "/:path((?!google6468c647434ad3b6\\.html$).*)",
        has: [{ type: "host", value: "(www\\.)?exoraorchards\\.com" }],
        destination: "https://www.aurchards.com/:path",
        statusCode: 301, // 301 (not Next's default 308) so Search Console's Change of address validates cleanly
      },
      { source: "/returns", destination: "/", permanent: true },
      { source: "/blog/pomegranate-farming-profit-per-acre", destination: "/blog", permanent: true },
      { source: "/blog/farmland-vs-fd-mutual-funds-real-estate", destination: "/blog", permanent: true },
      { source: "/blog/is-agricultural-income-tax-free-india", destination: "/blog/agricultural-income-tax-benefits-india", permanent: true },
      // Pages hidden for now: temporary redirects, so they can be switched back on by deleting these lines.
      // Old address of the "Why Aurchards" page, kept so existing links still work.
      { source: "/why-exora", destination: "/why-aurchards", permanent: true },
      { source: "/why-exora/:path*", destination: "/why-aurchards", permanent: true },
      ...["/why-aurchards", "/how-it-works", "/master-plan", "/faq"].flatMap((p) => [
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
