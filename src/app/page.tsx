import { HomeClient, type HomeSection } from '@/components/HomeClient'
import { AboutSection } from '@/components/sections/AboutSection'
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { ProofSection } from '@/components/sections/ProofSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { StackSection } from '@/components/sections/StackSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { fetchAllSheetData } from '@/lib/sheets'
import { getSiteCopyValue } from '@/lib/site-copy'
import { buildJsonLd, resolveSiteUrl } from '@/lib/site-metadata'

export const revalidate = 300

export default async function Home() {
  const data = await fetchAllSheetData()
  const copy = data.siteCopy
  const auditUrl = data.settings.audit_url?.trim()
  const introUrl = data.settings.intro_url?.trim()
  const bookingUrl = auditUrl || introUrl
  const cvUrl = data.contact.cv_url || data.contact.resume_url
  const sections: HomeSection[] = []
  const jsonLd = buildJsonLd({
    name: data.settings.name,
    description: getSiteCopyValue(copy, 'site_description'),
    url: resolveSiteUrl(data.settings.site_url ?? process.env.NEXT_PUBLIC_SITE_URL),
    email: data.contact.email,
    linkedIn: data.contact.linkedin,
  })

  sections.push({
    id: 'home',
    label: '',
    content: <HeroSection settings={data.settings} />,
  })
  if (data.services.length > 0) sections.push({ id: 'services', label: getSiteCopyValue(copy, 'nav_services') ?? '', content: <ServicesSection services={data.services} settings={data.settings} /> })
  if (data.caseStudies.length > 0) sections.push({ id: 'work', label: getSiteCopyValue(copy, 'nav_work') ?? '', content: <CaseStudiesSection caseStudies={data.caseStudies} copy={copy} sectionId="work" /> })
  if (data.testimonials.length > 0) sections.push({ id: 'testimonials', label: '', content: <TestimonialsSection testimonials={data.testimonials} copy={copy} /> })
  if (data.proof.length > 0) sections.push({ id: 'proof', label: '', content: <ProofSection items={data.proof} /> })
  if (data.process.length > 0) sections.push({ id: 'process', label: getSiteCopyValue(copy, 'nav_process') ?? '', content: <ProcessSection process={data.process} copy={copy} /> })
  if (data.stack.length > 0 || data.skills.length > 0) sections.push({ id: 'stack', label: '', content: <StackSection stack={data.stack} skills={data.skills} settings={data.settings} /> })
  if (data.settings.about_heading?.trim() || data.settings.about_text?.trim() || data.certifications.length > 0) sections.push({ id: 'about', label: getSiteCopyValue(copy, 'nav_about') ?? '', content: <AboutSection settings={data.settings} certifications={data.certifications} copy={copy} cvUrl={cvUrl} /> })
  if (bookingUrl || data.contact.email || data.contact.linkedin || data.contact.github || data.contact.phone || data.settings.contact_heading || data.settings.contact_response_time || data.settings.contact_timezone) sections.push({ id: 'contact', label: '', content: <ContactSection contact={data.contact} settings={data.settings} copy={copy} bookingUrl={bookingUrl} /> })

  return <>
  {/* Escaping < stops Sheet text from closing the script tag */}
  {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />}
  <HomeClient
    name={data.settings.name}
    sections={sections}
    copy={copy}
    email={data.contact.email}
    auditUrl={auditUrl}
    introUrl={introUrl}
    navSlotsText={data.settings.nav_slots_text}
    navSlotsCtaText={data.settings.nav_slots_cta_text}
    navCtaText={data.settings.nav_cta_text}
    themeToggleLabel={data.settings.nav_theme_toggle_label}
    cvUrl={cvUrl}
    cvLabel={getSiteCopyValue(copy, 'hero_download_cv')}
  />
  </>
}
