/**
 * Security headers. The site is fully static: no API routes, no server actions,
 * no database. The only outbound requests are the application form posting to
 * Google Forms (or Formspree), so the policy below allows exactly that and nothing else.
 *
 * script-src keeps 'unsafe-inline' because Next.js inlines its hydration scripts;
 * nonces would force every page to render dynamically. With no user-generated
 * content on the site there is nothing for an attacker to inject into.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self' https://docs.google.com https://formspree.io",
  "form-action 'self' https://docs.google.com https://formspree.io",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    // Sprints were discontinued in Dec 2026; keep old links and search results working.
    return [{ source: "/sprints", destination: "/bootcamp", permanent: true }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};
export default nextConfig;
