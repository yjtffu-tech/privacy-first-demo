/** @type {import('next').NextConfig} */

// Keep indexability rules in sync with lib/site-config.ts.
const forceNoindex = process.env.FORCE_NOINDEX === '1'
const isVercelPreview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production'
const shouldNoindex = forceNoindex || isVercelPreview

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
      ...cacheHeaders,
    ]
  },
  // Explicit empty Turbopack config: Next 16 defaults to Turbopack and rejects
  // a webpack-only config. ffmpeg/wasm tools are not in the first release.
  turbopack: {},
}

export default nextConfig
