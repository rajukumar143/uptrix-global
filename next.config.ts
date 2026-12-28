import type { NextConfig } from "next";

const developmentScriptSource = process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'";
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; " +
      `script-src 'self' 'unsafe-inline'${developmentScriptSource} https://www.youtube.com https://www.youtube-nocookie.com https://challenges.cloudflare.com https://www.googletagmanager.com; ` +
      "style-src 'self' 'unsafe-inline'; font-src 'self' data:; " +
      "img-src 'self' data: blob: https://i.ytimg.com https://img.youtube.com https://images.unsplash.com https://www.google-analytics.com; " +
      "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://challenges.cloudflare.com https://drive.google.com; " +
      "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com;",
  },
];

// Standalone demo pages under /demo/ may be framed by this same site only (used for the Finance hero preview).
const demoFrameHeaders = securityHeaders.map((h) =>
  h.key === "X-Frame-Options" ? { key: h.key, value: "SAMEORIGIN" }
  : h.key === "Content-Security-Policy" ? { key: h.key, value: h.value.replace("frame-ancestors 'none'", "frame-ancestors 'self'") }
  : h
);

if (process.env.NODE_ENV === "production") {
  securityHeaders.push({ key: "Strict-Transport-Security", value: "max-age=31536000" });
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/demo/:path*",
        headers: demoFrameHeaders,
      },
    ];
  },
  // Upper limit for how long a CDN may show an older copy while it fetches the new one
  expireTime: 3600,
  // Shared hosting (e.g. Hostinger Business) limits how many processes a build may start.
  // Building on one core with the classic webpack builder (see "build" in package.json)
  // keeps the build within those limits.
  experimental: {
    cpus: 1,
    workerThreads: false,
    optimizePackageImports: ["marked", "zod"],
  },
  async redirects() {
    return [
      { source: "/home-2", destination: "/", permanent: true },
      { source: "/home2", destination: "/", permanent: true },
      { source: "/robot.txt", destination: "/robots.txt", permanent: true },
      { source: "/sitemap", destination: "/sitemap.xml", permanent: true },
    ];
  },
};

export default nextConfig;
