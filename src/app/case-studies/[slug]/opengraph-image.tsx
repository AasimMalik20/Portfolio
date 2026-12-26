import { notFound } from 'next/navigation'
import { ogImage, ogSize } from '@/lib/og-image'
import { fetchAllSheetData } from '@/lib/sheets'

export const size = ogSize
export const contentType = 'image/png'
export const revalidate = 300

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { caseStudies, settings } = await fetchAllSheetData()
  const study = caseStudies.find(item => item.slug === decodeURIComponent(slug))
  if (!study) notFound()
  return ogImage(study.title, settings.name ?? '')
}
