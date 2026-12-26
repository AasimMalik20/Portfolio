import type { Service, SettingsData } from '@/lib/sheets'
import { ServicesClient } from './ServicesClient'

interface ServicesSectionProps {
  services?: Service[]
  settings?: SettingsData
}

export async function ServicesSection({ services, settings }: ServicesSectionProps = {}) {
  if (!services || !settings) {
    const { fetchAllSheetData } = await import('@/lib/sheets')
    const sheetData = await fetchAllSheetData()
    services = services ?? sheetData.services
    settings = settings ?? sheetData.settings
  }

  if (services.length === 0) return null

  const title = settings.section_title?.trim() || 'What I build'
  const subtitle =
    settings.section_subtitle?.trim() ||
    'AI automation systems that run your operations.'
  const structuredData = JSON.stringify(
    services.map(service => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      description: service.description,
      provider: {
        '@type': 'Person',
        name: 'Aasim Malik',
      },
    })),
  ).replace(/</g, '\\u003c')

  return (
    <>
      <ServicesClient services={services} title={title} subtitle={subtitle} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
    </>
  )
}
