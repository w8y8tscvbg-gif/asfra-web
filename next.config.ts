import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy. Inline scripts stay allowed (Next's own bootstrap, the Meta pixel loader and the
 * JSON-LD blocks are inline); everything else is limited to our domain plus Meta's pixel and Vercel Analytics.
 * Development also needs eval for React Refresh.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://connect.facebook.net https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.facebook.com",
  "font-src 'self' data:",
  "media-src 'self'",
  `connect-src 'self' https://www.facebook.com https://connect.facebook.net https://vitals.vercel-insights.com${dev ? " ws: http://localhost:*" : ""}`,
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

/** Addresses of the old site that Google still lists. Each goes to the page that replaced it. */
const OLD_PAGES: [string, string][] = [
  ["/services", "/para-ti"],
  ["/contact", "/contacto"],
  ["/contact-us", "/contacto"],
  ["/terms-of-service", "/terminos"],
  ["/terms", "/terminos"],
  ["/privacy-policy", "/privacidad"],
  ["/privacy", "/privacidad"],
  ["/about", "/para-ti"],
  ["/about-us", "/para-ti"],
  ["/home", "/"],
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return OLD_PAGES.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The share image (src/app/[lang]/opengraph-image.tsx) reads these files from disk at request time.
  outputFileTracingIncludes: {
    "/\\[lang\\]/opengraph-image": [
      "./node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff",
      "./node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff",
      "./node_modules/@fontsource/inter/files/inter-latin-500-normal.woff",
      "./public/brand/asfra-logo-512.png",
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
