'use client'

import type { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import { getSiteCopyValue, type SiteCopy } from '@/lib/site-copy'

export interface HomeSection {
  id: string
  label: string
  content: ReactNode
}

interface HomeClientProps {
  name: string | undefined
  sections: HomeSection[]
  copy: SiteCopy
  email?: string
  auditUrl: string | undefined
  introUrl: string | undefined
  navSlotsText: string | undefined
  navSlotsCtaText: string | undefined
  navCtaText: string | undefined
  themeToggleLabel: string | undefined
  cvUrl?: string
  cvLabel?: string
}

export function HomeClient({
  name,
  sections,
  copy,
  email,
  auditUrl,
  introUrl,
  navSlotsText,
  navSlotsCtaText,
  navCtaText,
  themeToggleLabel,
  cvUrl,
  cvLabel,
}: HomeClientProps) {
  const displayName = name?.trim()
  const navSections = sections.filter(({ id, label }) =>
    label.trim() && ['services', 'work', 'process', 'about'].includes(id),
  ).filter((section, index, all) =>
    all.findIndex(candidate => candidate.label === section.label) === index,
  )

  return (
    <div id="top" className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar
        name={displayName}
        navSlotsText={navSlotsText}
        navSlotsCtaText={navSlotsCtaText}
        auditUrl={auditUrl}
        introUrl={introUrl}
        navCtaText={navCtaText}
        themeToggleLabel={themeToggleLabel}
      />

      <main className="flex-grow pt-24">
        {sections.map(({ id, content }) => (
          <div key={id}>{content}</div>
        ))}
      </main>

      <footer className="mt-10 border-t border-border py-8">
        <div className="shell flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navSections.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className="hover:text-foreground transition-colors">
                {label}
              </a>
            ))}
            {email?.trim() && (
              <a href={`mailto:${email.trim()}`} className="hover:text-foreground transition-colors">
                {email.trim()}
              </a>
            )}
            {cvUrl && cvLabel && <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">{cvLabel}</a>}
          </div>
          {getSiteCopyValue(copy, 'footer_copyright') && displayName
            ? <span>{`${getSiteCopyValue(copy, 'footer_copyright')} ${new Date().getFullYear()} ${displayName}`}</span>
            : null}
        </div>
      </footer>
    </div>
  )
}
