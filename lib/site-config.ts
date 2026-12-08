/**
 * Single source of truth for site identity, canonical URL and indexability.
 * NEXT_PUBLIC_APP_URL is required at build time: no hardcoded domain fallback.
 */
const rawAppUrl = process.env.NEXT_PUBLIC_APP_URL

if (!rawAppUrl) {
  throw new Error(
    'NEXT_PUBLIC_APP_URL is required. Set it to the canonical site origin (e.g. https://example.com) before building.'
  )
}

let appUrl: URL
try {
  appUrl = new URL(rawAppUrl)
} catch {
  throw new Error(`NEXT_PUBLIC_APP_URL must be an absolute URL, received: ${rawAppUrl}`)
}

if (appUrl.protocol !== 'https:' && appUrl.hostname !== 'localhost') {
  throw new Error(`NEXT_PUBLIC_APP_URL must use https (except localhost), received: ${rawAppUrl}`)
}

export const SITE_URL = appUrl.origin
export const SITE_NAME = 'Leyunke Tools'
export const CONTACT_EMAIL = 'tool@leyunke.com'

/**
 * Fallback `lastmod` for the sitemap, used only when neither the build epoch
 * (SOURCE_DATE_EPOCH) nor a local git checkout is available. Bump it whenever
 * published copy changes so a git-less build does not claim an older date than
 * the content it ships.
 */
export const CONTENT_REVISED = '2026-12-03T00:00:00.000Z'

/** FORCE_NOINDEX is intentionally server-side only (not NEXT_PUBLIC). */
export const FORCE_NOINDEX = process.env.FORCE_NOINDEX === '1'

/** Preview deployments and explicit opt-out stay hidden from search engines. */
export const SHOULD_NOINDEX =
  FORCE_NOINDEX ||
  (Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production')

/** Legacy comparison copy is unverified: opt in only after fact-check and rewrite. */
export const ALTERNATIVES_ENABLED = process.env.ENABLE_ALTERNATIVES === '1'
export const ALTERNATIVES_NOINDEX = !ALTERNATIVES_ENABLED

export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || ''
