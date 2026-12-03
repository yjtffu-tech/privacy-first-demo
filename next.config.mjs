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
  // 'wasm-unsafe-eval' is the narrow permission WebAssembly compilation needs
  // (FFmpeg core, pdf.js). Full 'unsafe-eval' additionally allowed eval() and
  // new Function(), which nothing in this codebase or its bundles calls, so the
  // broader grant is removed.
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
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

// Baseline hardening applied to every response. CSP and HSTS already come from
// the policy block above and from Vercel respectively; these three close the
// remaining gaps: MIME sniffing, cross-origin referrer leakage, and implicit
// access to device APIs the site never calls.
const securityHeaders = [
  // Stops browsers from re-interpreting a response as a type the server did not
  // declare, which is the usual route from an uploaded file to script execution.
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Full path stays same-origin; other origins receive the bare origin only.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // No tool calls getUserMedia, geolocation or payment APIs, so nothing here is
  // narrowed by declaring them off. Clipboard and fullscreen are left at their
  // defaults because the editors rely on them.
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()',
  },
  // Redundant with CSP frame-ancestors, kept for clients that ignore that
  // directive and for the preview builds where CSP is not emitted at all.
  { key: 'X-Frame-Options', value: 'DENY' },
]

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
      { source: '/:path*', headers: securityHeaders },
      ...cacheHeaders,
    ]
  },
  // Office converters were first published under /tools/document/* before the
  // category was folded into the document group at /tools/pdf/*. Permanent
  // redirects keep the earlier URLs and whatever they earned pointing at the
  // real pages instead of returning 404.
  //
  // The GPL corresponding source is 67 MB, which does not belong in the git
  // history or in a Vercel deployment, so it lives as a release asset and this
  // path is the address users are given. Temporary (302) on purpose: the
  // storage behind it can move without changing the published URL.
  //
  // The asset sits in the public mirror, not in the private working repo: a
  // release asset in a private repository returns 404 to anyone who is not
  // signed in, which would make the link on /licenses useless.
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
      {
        source: '/gpl/ffmpeg-core-0.12.10-corresponding-source.tar.gz',
        destination:
          'https://github.com/yjtffu-tech/privacy-first-demo/releases/download/gpl-ffmpeg-core-0.12.10-source/ffmpeg-core-0.12.10-corresponding-source.tar.gz',
        permanent: false,
      },
    ]
  },
  // Explicit empty Turbopack config: Next 16 defaults to Turbopack and rejects
  // a webpack-only config. ffmpeg/wasm tools are not in the first release.
  turbopack: {},
}

export default nextConfig
