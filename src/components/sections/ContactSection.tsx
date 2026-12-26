import { ArrowRight, Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { Magnet } from '@/components/Magnet'
import type { ContactData, SettingsData } from '@/lib/sheets'
import { getSiteCopyValue, type SiteCopy } from '@/lib/site-copy'
import { isValidHttpUrl } from '@/lib/portfolio-content'

export function ContactSection({ contact, settings, copy, bookingUrl }: {
  contact: ContactData
  settings: SettingsData
  copy: SiteCopy
  bookingUrl?: string
}) {
  const heading = settings.contact_heading?.trim()
  const ctaText = settings.contact_cta_text?.trim()
  const responseTime = settings.contact_response_time?.trim()
  const timezone = settings.contact_timezone?.trim()
  const phone = contact.phone?.trim()
  const links = [
    { href: contact.email && `mailto:${contact.email}`, key: 'contact_email_label', Icon: Mail },
    { href: contact.whatsapp, key: 'contact_whatsapp_label', Icon: MessageCircle },
    { href: contact.linkedin, key: 'contact_linkedin_label', Icon: Linkedin },
    { href: contact.github, key: 'contact_github_label', Icon: Github },
    { href: phone && `tel:${phone.replace(/[^\d+]/g, '')}`, key: 'contact_phone_label', Icon: Phone },
  ].filter(link => link.href)
  if (!heading && !(bookingUrl && ctaText) && !responseTime && !timezone && links.length === 0) return null

  return (
    <section id="contact" className="py-20">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card px-6 pb-40 pt-16 text-center sm:px-12 sm:pb-52 sm:pt-24">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-72 [mask-image:linear-gradient(transparent_12%,black)]">
            <div className="floor absolute -inset-x-1/2 bottom-0 h-[40rem]" />
          </div>
          <div aria-hidden="true" className="hero-glow absolute inset-x-0 bottom-0 mx-auto h-72 max-w-3xl" />
          <div aria-hidden="true" className="beam" />
          <div className="relative">
            {heading && <h2 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-6xl sm:leading-[1.05]">{heading}</h2>}
            {bookingUrl && ctaText && (
              <Magnet className="-mb-6 mt-2"><a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="key key-primary inline-flex items-center gap-3 !rounded-2xl px-5 py-5 text-base font-semibold [--key-depth:11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card sm:px-10 sm:text-xl">
                {ctaText}<ArrowRight aria-hidden="true" className="size-5" />
              </a></Magnet>
            )}
            {responseTime && <p className="mt-6 text-muted-foreground">{responseTime}</p>}
            {timezone && <p className="mt-1 text-sm text-muted-foreground">{timezone}</p>}
            <ul className="mt-10 flex flex-wrap justify-center gap-x-3 gap-y-5">
              {links.map(({ href, key, Icon }) => (
                <li key={key}>
                  <a
                    href={href}
                    target={isValidHttpUrl(href) ? '_blank' : undefined}
                    rel={isValidHttpUrl(href) ? 'noopener noreferrer' : undefined}
                    className="key inline-flex items-center gap-2 px-4 py-3 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon aria-hidden="true" className="size-4" />{getSiteCopyValue(copy, key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
