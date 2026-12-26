import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Navbar from './Navbar'

describe('Navbar desktop layout', () => {
  it('uses one aligned row for the slot CTA, flexible section links, and circular theme toggle', () => {
    const markup = renderToStaticMarkup(
      <Navbar
        name="Aasim Malik"
        navSlotsText="2/5 spots booked"
        navSlotsCtaText="Book an audit"
        auditUrl="https://example.com/book"
        introUrl="https://example.com/intro"
        navCtaText="Book now"
        themeToggleLabel="Toggle theme"
      />,
    )
    const container = document.createElement('div')
    container.innerHTML = markup

    const nav = container.querySelector('nav[aria-label="Primary"]')!
    const [bookingGroup, navigationGroup, themeGroup] = Array.from(nav.children) as HTMLElement[]

    expect(bookingGroup.tagName).toBe('A')
    expect(bookingGroup.getAttribute('href')).toBe('https://example.com/book')
    expect(navigationGroup.querySelector('a[href="#work"]')).not.toBeNull()
    expect(themeGroup.querySelector('button[aria-label="Toggle theme"]')).not.toBeNull()
    expect(nav.className).toContain('gap-3')
    expect(bookingGroup.className).toContain('h-12')
    expect(navigationGroup.className).toContain('flex-1')
    expect(navigationGroup.children[1].className).toContain('justify-evenly')
    expect(themeGroup.className).toContain('h-12')
    expect(themeGroup.className).toContain('w-12')
  })
})
