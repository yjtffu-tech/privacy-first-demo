import { MetadataRoute } from 'next'
import { toolsConfig, toolCategories } from '@/lib/tools-config'
import { A_LAYER_SLUGS } from '@/lib/launch-layer'
import { competitorsData } from '@/lib/alternatives-data'
import { ALTERNATIVES_ENABLED, SITE_URL, SHOULD_NOINDEX } from '@/lib/site-config'

const LAST_MODIFIED = new Date('2026-11-27T00:00:00.000Z')

export default function sitemap(): MetadataRoute.Sitemap {
  // Hidden copies must not publish a sitemap of pages they ask robots to ignore.
  if (SHOULD_NOINDEX) return []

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
    lastModified: LAST_MODIFIED,
    changeFrequency: (route === '' || route === '/tools' ? 'daily' : 'monthly') as 'daily' | 'monthly',
    priority: route === '' ? 1 : route === '/tools' ? 0.9 : route === '/about' ? 0.7 : 0.5,
  }))

  const listedTools = toolsConfig.filter((tool) => A_LAYER_SLUGS.has(tool.slug))
  const listedCategoryIds = new Set(listedTools.map((tool) => tool.category))

  const categoryRoutes = toolCategories
    .filter((cat) => listedCategoryIds.has(cat.id))
    .map((cat) => ({
      url: `${SITE_URL}/tools/${cat.id}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

  const toolRoutes = listedTools.map((tool) => ({
    url: `${SITE_URL}/tools/${tool.category}/${tool.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const alternativeRoutes = ALTERNATIVES_ENABLED
    ? Object.keys(competitorsData).map((slug) => ({
        url: `${SITE_URL}/alternatives/${slug}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'monthly' as const,
        priority: 0.5,
      }))
    : []

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes, ...alternativeRoutes]
}
