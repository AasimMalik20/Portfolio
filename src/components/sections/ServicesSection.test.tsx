import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ServicesSection } from './ServicesSection'

const service = {
  order: 1,
  name: 'AI workflow automation',
  description: 'Reliable automations for daily operations.',
  icon_slug: 'workflow',
  cta_text: 'Discuss a workflow',
  cta_url: '#contact',
}

describe('ServicesSection', () => {
  it('renders Settings defaults and Service JSON-LD for visible services', async () => {
    const markup = renderToStaticMarkup(
      await ServicesSection({ services: [service], settings: {} }),
    )

    expect(markup).toContain('What I build')
    expect(markup).toContain('AI automation systems that run your operations.')
    expect(markup).toContain('"@type":"Service"')
    expect(markup).toContain('"name":"AI workflow automation"')
    expect(markup).toContain('"@type":"Person","name":"Aasim Malik"')
  })

  it('renders nothing when there are no visible services', async () => {
    expect(
      await ServicesSection({ services: [], settings: {} }),
    ).toBeNull()
  })

  it('uses configured Settings headings and keeps internal and external CTAs distinct', async () => {
    const markup = renderToStaticMarkup(
      await ServicesSection({
        services: [
          service,
          {
            ...service,
            order: 2,
            name: 'Lead generation',
            cta_url: 'https://example.com/leads',
          },
        ],
        settings: {
          section_title: 'Services',
          section_subtitle: 'Built for your team.',
        },
      }),
    )

    expect(markup).toContain('>Services</h2>')
    expect(markup).toContain('Built for your team.')
    expect(markup).toContain('( 001 )')
    expect(markup).toContain('rounded-3xl')
    expect(markup).toContain('p-8')
    expect(markup).toContain('href="#contact"')
    expect(markup).toContain('href="https://example.com/leads" target="_blank" rel="noopener noreferrer"')
    expect(markup).toContain('role="region"')
    expect(markup).toContain('aria-roledescription="carousel"')
    expect(markup).toContain('aria-label="Services"')
    expect(markup).toContain('aria-roledescription="slide"')
    expect(markup).toContain('basis-full')
    expect(markup).toContain('md:basis-1/2')
    expect(markup).toContain('lg:basis-1/3')
    expect(markup).toContain('embla__prev')
    expect(markup).toContain('embla__next')
    expect(markup).toContain('embla__dot')
    expect(markup).toContain('lucide-workflow')
    expect(markup).toContain('aria-hidden="true"')
  })

  it('gives the custom card its own icon and a solid booking button', async () => {
    const markup = renderToStaticMarkup(
      await ServicesSection({ services: [{ ...service, icon_slug: 'custom' }, service], settings: {} }),
    )

    expect(markup).toContain('lucide-puzzle')
    expect(markup.match(/key-primary/g)).toHaveLength(1)
  })

  it('uses the Wrench icon for an unknown service slug', async () => {
    const markup = renderToStaticMarkup(
      await ServicesSection({
        services: [{ ...service, icon_slug: 'unlisted-icon' }],
        settings: {},
      }),
    )

    expect(markup).toContain('lucide-wrench')
  })
})
