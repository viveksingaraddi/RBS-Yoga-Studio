/**
 * Next.js production configuration — tuned for Vercel.
 */
const isProd = process.env.NODE_ENV === 'production';

/**
 * Content Security Policy.
 *
 * Next.js injects inline bootstrap scripts (hydration, RSC payload), so
 * `script-src 'unsafe-inline'` is required unless middleware starts issuing
 * nonces. The policy still blocks every third-party origin the app does not
 * explicitly trust — notably it stops injected remote scripts from executing.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "script-src 'self' 'unsafe-inline' https://checkout.razorpay.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://*.cloudflarestream.com",
  "font-src 'self' data:",
  "media-src 'self' blob: https://*.cloudflarestream.com https://videodelivery.net",
  "connect-src 'self' https://api.razorpay.com https://checkout.razorpay.com https://*.cloudflarestream.com",
  "frame-src 'self' https://api.razorpay.com https://checkout.razorpay.com https://*.cloudflarestream.com",
  "form-action 'self'",
  ...(isProd ? ['upgrade-insecure-requests'] : []),
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,

  // Allow building to an isolated directory (e.g. NEXT_DIST_DIR=.next-build)
  // so `next build` doesn't collide with a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || '.next',

  // Keep large native/ESM packages out of the bundle — faster builds and it
  // avoids the "module is not defined in ES module scope" class of runtime
  // errors that bundling Razorpay/Nodemailer can cause.
  serverExternalPackages: ['@prisma/client', 'nodemailer', 'razorpay', 'bcryptjs'],

  images: {
    formats: ['image/avif', 'image/webp'],
    // Cache optimized images for a year at the edge; avoids re-optimizing
    // every cold request on a serverless deployment.
    minimumCacheTTL: 60 * 60 * 24 * 365,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'videodelivery.net', pathname: '/**' },
      { protocol: 'https', hostname: 'cloudflarestream.com', pathname: '/**' },
    ],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=()' },
          ...(isProd
            ? [{ key: 'Content-Security-Policy', value: contentSecurityPolicy }]
            : []),
        ],
      },
      {
        // Hashed, immutable build assets — safe to pin for a year.
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
    ];
  },
};

export default nextConfig;
