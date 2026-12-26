import type { MetadataRoute } from 'next'
import { fetchAllSheetData } from '@/lib/sheets'
import { resolveSiteUrl } from '@/lib/site-metadata'
import { selectCaseStudies } from '@/lib/portfolio-content'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await fetchAllSheetData()
  const siteUrl = resolveSiteUrl(data.settings.site_url ?? process.env.NEXT_PUBLIC_SITE_URL)
  if (!siteUrl) return []

  const paths = selectCaseStudies(data.caseStudies)
    .filter(item => item.slug.trim())
    .map(item => `/case-studies/${encodeURIComponent(item.slug)}`)
  return ['/', ...paths].map(path => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: new Date(),
  }))
}
