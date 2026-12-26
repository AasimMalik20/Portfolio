import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HeroSection } from './HeroSection'

describe('HeroSection', () => {
  it('uses the Hero photo and CTA URLs from Settings', () => {
    const markup = renderToStaticMarkup(
      <HeroSection
        settings={{
          hero_badge_text: 'Automation consultant',
          availability_status: 'Available for projects',
          hero_eyebrow: 'AI systems and workflow automation',
          hero_headline: 'Automate work that matters',
          hero_subline: 'Reliable automations for growing teams.',
          hero_photo_alt: 'Aasim in his studio',
          hero_cta_primary_text: 'Book a call',
          hero_cta_primary_url: 'https://example.com/book',
          hero_cta_secondary_text: 'View work',
          hero_cta_secondary_url: '#work',
          hero_intro_text: 'Prefer a quick chat?',
          intro_url: 'https://example.com/intro',
          hero_orbit_logos: 'n8n, Vapi',
        }}
      />,
    )

    expect(markup).toContain('<h1')
    expect(markup).toContain('Automate work that matters')
    expect(markup).toContain('AI systems and workflow automation')
    expect(markup).toContain('Reliable automations for growing teams.')
    expect(markup).toContain('Automation consultant')
    expect(markup).not.toContain('Available for projects')
    expect(markup).toContain('alt="Aasim in his studio"')
    expect(markup).toContain('hero%2Faasim.webp')
    expect(markup).toContain('href="https://example.com/book"')
    expect(markup).toContain('href="#work"')
    expect(markup).toContain('href="https://example.com/intro"')
    expect(markup).toContain('target="_blank"')
    expect(markup).toContain('rel="noopener noreferrer"')
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).not.toContain('Available for projects')
  })

  it('renders configured stats and omits zero-valued stats', () => {
    const markup = renderToStaticMarkup(
      <HeroSection
        settings={{
          hero_headline: 'Automate work that matters',
          stats_shipped: '4',
          stats_live: '0',
          stats_years: '0+',
          stats_certs: '',
        }}
      />,
    )

    expect(markup).toContain('<dd class="text-2xl font-semibold">4</dd>')
    expect(markup).toContain('Shipped')
    expect(markup).not.toContain('Live</dt>')
  })

  it('renders a recognizable vector mark for every configured orbit brand', () => {
    const markup = renderToStaticMarkup(
      <HeroSection
        settings={{
          hero_orbit_logos: 'n8n,make,zapier,claude,gemini,vapi,monday.com,chatgpt,notion',
        }}
      />,
    )

    expect(markup.match(/<svg/g)).toHaveLength(9)
    expect(markup).not.toContain('rounded-full border border-border bg-background/90')
  })

  it('omits the orbit when the configured logo list is blank', () => {
    const markup = renderToStaticMarkup(
      <HeroSection settings={{ hero_orbit_logos: ' ,  ' }} />,
    )

    expect(markup).not.toContain('fill-current')
  })

  it('does not render empty Settings values as visible copy', () => {
    const markup = renderToStaticMarkup(
      <HeroSection
        settings={{
          hero_headline: '   ',
          hero_eyebrow: '',
          hero_subline: '  ',
          hero_badge_text: '',
          hero_cta_primary_text: '',
          hero_cta_primary_url: 'https://example.com/book',
        }}
      />,
    )

    expect(markup).not.toContain('<h1')
    expect(markup).not.toContain('href="https://example.com/book"')
  })

  it('shows only CTAs whose text and URLs are both configured', () => {
    const markup = renderToStaticMarkup(
      <HeroSection
        settings={{
          hero_cta_primary_text: 'Book',
          hero_cta_primary_url: 'mailto:hello@example.com',
          hero_cta_secondary_text: 'Work',
          hero_cta_secondary_url: '',
          hero_intro_text: 'Talk',
          intro_url: undefined,
        }}
      />,
    )

    expect(markup).toContain('href="mailto:hello@example.com"')
    expect(markup).not.toContain('>Work</a>')
    expect(markup).not.toContain('>Talk</a>')
    expect(markup).not.toContain('target="_blank"')
  })
})
