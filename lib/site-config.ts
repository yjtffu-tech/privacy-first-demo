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
export const SITE_NAME = 'Leyun Tools'
export const CONTACT_EMAIL = 'tool@leyunke.com'

/** FORCE_NOINDEX is intentionally server-side only (not NEXT_PUBLIC). */
export const FORCE_NOINDEX = process.env.FORCE_NOINDEX === '1'

/** Preview deployments and explicit opt-out stay hidden from search engines. */
export const SHOULD_NOINDEX =
  FORCE_NOINDEX ||
  (Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production')

/** The legacy /alternatives pages are unverified and always hidden. */
export const ALTERNATIVES_NOINDEX = true

export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || ''
