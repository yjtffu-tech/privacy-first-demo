import { MetadataRoute } from 'next'
import { SITE_URL, SHOULD_NOINDEX } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      disallow: SHOULD_NOINDEX ? '/' : '',
    },
    ...(SHOULD_NOINDEX ? {} : { sitemap: `${SITE_URL}/sitemap.xml` }),
  }
}
