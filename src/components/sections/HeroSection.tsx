import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { HeroOrbit } from './HeroOrbit'
import type { SettingsData } from '@/lib/sheets'

interface HeroSectionProps {
  settings: SettingsData
}

function getStatValue(value: string | undefined) {
  const trimmed = value?.trim()
  if (!trimmed) return undefined

  const numericValue = Number(trimmed.replace(/\+$/, ''))
  return numericValue === 0 ? undefined : trimmed
}

function getLinkTarget(url: string) {
  return url.startsWith('http') ? '_blank' : undefined
}

export function HeroSection({ settings }: HeroSectionProps) {
  const badgeText = settings.hero_badge_text?.trim()
  const eyebrow = settings.hero_eyebrow?.trim()
  const headline = settings.hero_headline?.trim()
  const subline = settings.hero_subline?.trim()
  const primaryText = settings.hero_cta_primary_text?.trim()
  const primaryUrl = settings.hero_cta_primary_url?.trim()
  const secondaryText = settings.hero_cta_secondary_text?.trim()
  const secondaryUrl = settings.hero_cta_secondary_url?.trim()
  const introText = settings.hero_intro_text?.trim()
  const introUrl = settings.intro_url?.trim()
  const orbitLogos = settings.hero_orbit_logos?.trim()
  const stats = [
    { label: 'Shipped', value: getStatValue(settings.stats_shipped) },
    { label: 'Live', value: getStatValue(settings.stats_live) },
    { label: 'Years', value: getStatValue(settings.stats_years) },
    { label: 'Certifications', value: getStatValue(settings.stats_certs) },
  ].filter((stat): stat is { label: string; value: string } => Boolean(stat.value))

  return (
    <section id="home" className="pb-16 pt-4 lg:py-16">
      <div className="shell">
        <div className="grid items-center gap-6 lg:grid-cols-[3fr_2fr] lg:gap-10">
          <div className="order-2 space-y-6 text-center lg:order-1 lg:text-left">
            {badgeText && (
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground lg:mx-0">
                <span>{badgeText}</span>
              </div>
            )}
            {eyebrow && <p className="text-balance font-medium text-primary">{eyebrow}</p>}
            {headline && <h1 className="hero-sweep text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl md:leading-[1.05]">{headline}</h1>}
            {subline && <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:mx-0">{subline}</p>}
            {(primaryText && primaryUrl) || (secondaryText && secondaryUrl) ? (
              <div className="flex flex-col justify-center gap-4 pt-4 min-[400px]:flex-row lg:justify-start">
                {primaryText && primaryUrl && (
                  <Button size="lg" asChild>
                    <a
                      href={primaryUrl}
                      rel={getLinkTarget(primaryUrl) ? 'noopener noreferrer' : undefined}
                      target={getLinkTarget(primaryUrl)}
                      className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {primaryText}<ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
                {secondaryText && secondaryUrl && (
                  <Button variant="outline" size="lg" asChild>
                    <a
                      href={secondaryUrl}
                      rel={getLinkTarget(secondaryUrl) ? 'noopener noreferrer' : undefined}
                      target={getLinkTarget(secondaryUrl)}
                      className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {secondaryText}
                    </a>
                  </Button>
                )}
              </div>
            ) : null}
            {introText && introUrl && (
              <a
                href={introUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block cursor-pointer text-sm underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {introText}
              </a>
            )}
            {stats.length > 0 && (
              <dl className="flex flex-wrap justify-center gap-x-8 gap-y-4 pt-4 lg:justify-start">
                {stats.map(({ label: statLabel, value }) => (
                  <div className="text-center lg:text-left" key={statLabel}>
                    <dt className="text-sm text-muted-foreground">{statLabel}</dt>
                    <dd className="text-2xl font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="order-1 flex items-center justify-center lg:order-2">
            <div className="relative -mt-10 aspect-square w-full max-w-[19rem] [perspective:1000px] [transform-style:preserve-3d] sm:max-w-[24rem] lg:mt-0 lg:max-w-[34rem]">
              <div aria-hidden="true" className="hero-glow absolute inset-x-0 bottom-0 top-1/4" />
              <div className="hero-rise absolute inset-0 z-[1] overflow-hidden [mask-image:linear-gradient(to_top,transparent,black_14%)]">
                {/* Center the cutout within its 16:9 transparent canvas without cropping it. */}
                <div className="absolute left-1/2 top-0 h-full w-[180%] -translate-x-[64%]">
                  <Image
                    alt={settings.hero_photo_alt?.trim() ?? ''}
                    className="object-contain object-bottom"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    src="/hero/aasim.webp"
                  />
                </div>
              </div>
              <div className="hero-burst absolute inset-0 [transform-style:preserve-3d]"><HeroOrbit logos={orbitLogos} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
