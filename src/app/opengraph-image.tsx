import { ogImage, ogSize } from '@/lib/og-image'
import { fetchAllSheetData } from '@/lib/sheets'
import { getSiteCopyValue } from '@/lib/site-copy'

export const size = ogSize
export const contentType = 'image/png'
export const revalidate = 300

export default async function Image() {
  const { settings, siteCopy } = await fetchAllSheetData()
  const title = getSiteCopyValue(siteCopy, 'site_title') ?? ''
  return ogImage(settings.hero_headline?.trim() || title, title)
}
