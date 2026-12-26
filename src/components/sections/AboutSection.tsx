import { ArrowUpRight, BadgeCheck, Download } from 'lucide-react'
import type { CSSProperties } from 'react'
import { InView } from '@/components/InView'
import type { Certification, SettingsData } from '@/lib/sheets'
import { getSiteCopyValue, type SiteCopy } from '@/lib/site-copy'
import { isValidHttpUrl } from '@/lib/portfolio-content'
import { getIconPath } from '@/lib/tool-icons'

export function AboutSection({ settings, certifications, copy, cvUrl }: { settings: SettingsData; certifications: Certification[]; copy: SiteCopy; cvUrl?: string }) {
  const heading = settings.about_heading?.trim()
  const text = settings.about_text?.trim()
  const cvLabel = getSiteCopyValue(copy, 'hero_download_cv')
  if (!heading && !text && certifications.length === 0) return null

  return (
    <section id="about" className="py-20">
      <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {heading && <h2 className="section-heading text-balance">{heading}</h2>}
          {text && <p className="mt-6 max-w-[60ch] whitespace-pre-line text-lg leading-relaxed text-muted-foreground">{text}</p>}
          {cvUrl && cvLabel && (
            <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="key mt-8 inline-flex items-center gap-2 px-5 py-3 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Download aria-hidden="true" className="size-4" />{cvLabel}
            </a>
          )}
        </div>
        {certifications.length > 0 && (
          <InView>
            <h3 className="text-xl font-semibold tracking-tight">{getSiteCopyValue(copy, 'certifications_heading')}</h3>
            {/* Cards overlap like a wallet; each keeps its name and issuer in view. */}
            <ul className="mt-6 [perspective:1100px]">
              {certifications.map((cert, index) => {
                const logo = getIconPath(cert.issuer.replace(/\(.*?\)/g, '').replace(/\s+/g, ''))
                const linked = isValidHttpUrl(cert.credential_url)
                const Card = linked ? 'a' : 'div'
                return (
                  <li key={cert.name} className={`fan ${index ? '-mt-10' : ''}`} style={{ '--step': index } as CSSProperties}>
                    <Card
                      {...(linked ? { href: cert.credential_url, target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="wallet group relative flex items-start gap-4 rounded-3xl border border-foreground/15 bg-gradient-to-b from-card to-secondary p-5 pb-16 shadow-[0_-10px_24px_-14px_hsl(var(--shadow)/0.35)] hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                        {logo ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current"><path d={logo} /></svg> : <BadgeCheck aria-hidden="true" className="size-5" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium leading-snug">{cert.name}</span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">{cert.issuer}</span>
                      </span>
                      {linked && <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-primary" />}
                    </Card>
                  </li>
                )
              })}
            </ul>
          </InView>
        )}
      </div>
    </section>
  )
}
