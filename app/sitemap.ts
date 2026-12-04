import { execFileSync } from 'node:child_process'
import { MetadataRoute } from 'next'
import { toolsConfig, toolCategories } from '@/lib/tools-config'
import {
  A_LAYER_SLUGS,
  isIndexableCategory,
} from '@/lib/launch-layer'
import { competitorsData } from '@/lib/alternatives-data'
import {
  ALTERNATIVES_ENABLED,
  CONTENT_REVISED,
  SITE_URL,
  SHOULD_NOINDEX,
} from '@/lib/site-config'

/**
 * `lastmod` has to describe the deployed content, not a date someone typed
 * once. Prefer the build epoch (reproducible, set by CI when it knows the
 * revision), then the commit timestamp of the working tree, then the build
 * time itself. Vercel does not ship a .git dir and exposes no commit-time
 * variable, so a fixed fallback used to leave every page stamped with an old
 * date while the deployed content had changed. Falling back to "now" (this
 * function runs at build time) keeps lastmod honest; CONTENT_REVISED stays as
 * the floor so a clock skew cannot move it backwards.
 */
function resolveLastModified(): Date {
  const epoch = process.env.SOURCE_DATE_EPOCH
  if (epoch) {
    const fromEpoch = new Date(Number(epoch) * 1000)
    if (!Number.isNaN(fromEpoch.getTime())) return fromEpoch
  }

  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    const fromGit = new Date(iso)
    if (!Number.isNaN(fromGit.getTime())) return fromGit
  } catch {
    // No git binary or no repository (Vercel build, tarball export).
  }

  const builtAt = new Date()
  const floor = new Date(CONTENT_REVISED)
  return builtAt > floor ? builtAt : floor
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Hidden copies must not publish a sitemap of pages they ask robots to ignore.
  if (SHOULD_NOINDEX) return []

  const lastModified = resolveLastModified()

  // /alternatives returns 404 until ENABLE_ALTERNATIVES=1 after a rewrite/fact-check.
  const staticRoutes = [
    '',
    '/tools',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-policy',
    '/credits',
    '/licenses',
    ...(ALTERNATIVES_ENABLED ? ['/alternatives'] : []),
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: (route === '' || route === '/tools' ? 'daily' : 'monthly') as 'daily' | 'monthly',
    priority: route === '' ? 1 : route === '/tools' ? 0.9 : route === '/about' ? 0.7 : 0.5,
  }))

  const listedTools = toolsConfig.filter((tool) => A_LAYER_SLUGS.has(tool.slug))

  // Category pages follow their children: a category that has fewer than the
  // threshold of indexable tools stays out of the sitemap and out of the index,
  // because every card on it would point at a noindex page.
  const categoryRoutes = toolCategories
    .map((cat) => ({
      cat,
      slugs: toolsConfig
        .filter((tool) => tool.category === cat.id)
        .map((tool) => tool.slug),
    }))
    .filter(({ slugs }) => isIndexableCategory(slugs))
    .map(({ cat }) => ({
      url: `${SITE_URL}/tools/${cat.id}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

  const toolRoutes = listedTools.map((tool) => ({
    url: `${SITE_URL}/tools/${tool.category}/${tool.slug}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const alternativeRoutes = ALTERNATIVES_ENABLED
    ? Object.keys(competitorsData).map((slug) => ({
        url: `${SITE_URL}/alternatives/${slug}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.5,
      }))
    : []

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes, ...alternativeRoutes]
}
