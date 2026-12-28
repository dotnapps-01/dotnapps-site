import type { NextConfig } from "next";

const prod = process.env.NODE_ENV === "production";

const baseHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }, // links carry secret tokens in the path: other sites only ever see the origin
  { key: "Permissions-Policy", value: "geolocation=(self), camera=(), microphone=(), payment=(), usb=()" }, // attendance check-in asks for the location
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(prod ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }] : []),
];

// shortcut: scripts and styles allow 'unsafe-inline' because the marketing pages are static, so they can't carry a per-request nonce;
// move to the nonce policy in the Next.js CSP guide once those pages are rendered per request. Everything else is locked to this origin.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: baseHeaders },
      // not on /f/…: uploaded files set their own policy (a PDF can't carry one without breaking Chrome's viewer)
      // (development needs eval for React's debugging, so the policy is production-only)
      ...(prod ? [{ source: "/((?!f/).*)", headers: [{ key: "Content-Security-Policy", value: csp }] }] : []),
    ];
  },
  // PGlite loads its WASM files from node_modules at runtime, so it must not be bundled.
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  // the public API lives at /v1/... (the route files are under /api/v1)
  async rewrites() {
    return [{ source: "/v1/:path*", destination: "/api/v1/:path*" }];
  },
};

export default nextConfig;
