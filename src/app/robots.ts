import type { MetadataRoute } from 'next'
import { fetchAllSheetData } from '@/lib/sheets'
import { resolveSiteUrl } from '@/lib/site-metadata'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { settings } = await fetchAllSheetData()
  const siteUrl = resolveSiteUrl(settings.site_url ?? process.env.NEXT_PUBLIC_SITE_URL)

  return {
    rules: { userAgent: '*', allow: '/' },
    ...(siteUrl ? { sitemap: new URL('/sitemap.xml', siteUrl).toString() } : {}),
  }
}
