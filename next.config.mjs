/** @type {import('next').NextConfig} */

// Keep indexability rules in sync with lib/site-config.ts.
const forceNoindex = process.env.FORCE_NOINDEX === '1'
const isVercelPreview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production'
const shouldNoindex = forceNoindex || isVercelPreview

// G7: same-origin-only CSP. `CSP_MODE=report` emits Report-Only for a
// observation deployment; `CSP_MODE=enforce` emits the enforcing header.
// The policy is intentionally strict: script-src uses 'unsafe-inline' (no
// nonce) per decision, and blob: is allowed for media and workers because the
// Monaco and FFmpeg engines create blob Workers/audio URLs at runtime.
const cspValue = [
  "default-src 'self'",
  // blob: is needed for client-side download of in-memory result files
  // (URL.createObjectURL + fetch) and never reaches the network.
  "connect-src 'self' blob:",
  "img-src 'self' data: blob:",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "media-src 'self' blob:",
  // 'unsafe-eval' is required for WebAssembly.instantiate (FFmpeg core).
  // It does not permit external scripts; script-src stays 'self' + inline.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "worker-src 'self' blob:",
  "form-action 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join('; ')
const cspHeader = process.env.CSP_MODE === 'enforce'
  ? { key: 'Content-Security-Policy', value: cspValue }
  : process.env.CSP_MODE === 'report'
    ? { key: 'Content-Security-Policy-Report-Only', value: cspValue }
    : null

const cacheHeaders = [
  {
    source: '/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif)',
    headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
  },
  {
    source: '/:all*(woff|woff2|ttf|otf|eot)',
    headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
  },
  {
    source: '/_next/static/:path*',
    headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
  },
]

const nextConfig = {
  // Optional isolated build output. Useful when the workspace safe-delete guard
  // blocks Next from clearing its own .next/trace cache in one operation.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      ...(shouldNoindex
        ? [{
            source: '/:path*',
            headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' }],
          }]
        : []),
      ...(cspHeader ? [{ source: '/:path*', headers: [cspHeader] }] : []),
      ...cacheHeaders,
    ]
  },
  // Office converters were first published under /tools/document/* before the
  // category was folded into the document group at /tools/pdf/*. Permanent
  // redirects keep the earlier URLs and whatever they earned pointing at the
  // real pages instead of returning 404.
  async redirects() {
    return [
      {
        source: '/tools/document/:slug',
        destination: '/tools/pdf/:slug',
        permanent: true,
      },
      {
        source: '/tools/document',
        destination: '/tools/pdf',
        permanent: true,
      },
    ]
  },
  // Explicit empty Turbopack config: Next 16 defaults to Turbopack and rejects
  // a webpack-only config. ffmpeg/wasm tools are not in the first release.
  turbopack: {},
}

export default nextConfig
