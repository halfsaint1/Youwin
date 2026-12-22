import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  distDir: process.env.YOUWIN_PREVIEW_BUILD === "1" ? ".next-preview" : ".next",
  images: {
    minimumCacheTTL: 86400,
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1200, 1440, 1920, 2048],
  },
  async headers() {
    const policy = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "form-action 'self' mailto:",
      "script-src 'self' 'unsafe-inline'" +
        (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
      "connect-src 'self'" +
        (process.env.NODE_ENV === "development" ? " ws:" : ""),
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: policy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/blog-news/scholarships-international-students-guide",
        destination:
          "https://youwinconsult.com/blog-news/scholarships-for-nigerian-students-study-abroad",
        permanent: true,
      },
      {
        source: "/blog-news/uk-student-visa-guide-nigerian-students",
        destination:
          "https://youwinconsult.com/blog-news/uk-student-visa-requirements-nigeria",
        permanent: true,
      },
      {
        source: "/blog-news/top-10-tips-studying-abroad-2025",
        destination:
          "https://youwinconsult.com/blog-news/study-in-uk-from-nigeria",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.youwinconsult\\.com" }],
        destination: "https://youwinconsult.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
