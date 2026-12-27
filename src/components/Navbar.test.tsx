// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Navbar from './Navbar'

const intersectionObservers: TestIntersectionObserver[] = []

class TestIntersectionObserver implements IntersectionObserver {
  readonly root: Element | null = null
  readonly rootMargin = ''
  readonly thresholds: ReadonlyArray<number> = []

  constructor(private readonly callback: IntersectionObserverCallback) {
    intersectionObservers.push(this)
  }

  observe = (target: Element) => {
    this.callback(
      [{
        target,
        isIntersecting: true,
        intersectionRatio: 1,
        boundingClientRect: target.getBoundingClientRect(),
        intersectionRect: target.getBoundingClientRect(),
        rootBounds: null,
        time: Date.now(),
      }],
      this,
    )
  }

  disconnect() {}
  unobserve() {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
}

const props = {
  name: 'Aasim Malik',
  navSlotsText: '2/5 spots booked',
  navSlotsCtaText: 'Book an audit',
  auditUrl: 'https://example.com/audit',
  introUrl: 'https://example.com/intro',
  navCtaText: 'Book now',
  themeToggleLabel: 'Toggle theme',
}

function renderNavbar(overrides: Partial<typeof props> = {}) {
  return render(<Navbar {...props} {...overrides} />)
}

describe('Navbar', () => {
  beforeEach(() => {
    intersectionObservers.length = 0
    document.body.innerHTML = '<div id="work"></div><div id="services"></div><div id="process"></div><div id="about"></div><div id="contact"></div>'
    document.body.style.overflow = ''
    vi.stubGlobal('IntersectionObserver', TestIntersectionObserver)
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: vi.fn().mockImplementation((media: string) => ({
        matches: false,
        media,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('shows only navigation links whose target sections exist', async () => {
    document.body.innerHTML = '<div id="work"></div><div id="services"></div>'
    renderNavbar()

    await waitFor(() => {
      expect(screen.getAllByRole('link', { name: 'Work' })).toHaveLength(1)
      expect(screen.getAllByRole('link', { name: 'Services' })).toHaveLength(1)
      expect(screen.queryByRole('link', { name: 'Process' })).toBeNull()
      expect(screen.queryByRole('link', { name: 'About' })).toBeNull()
      expect(screen.queryByRole('link', { name: 'Contact' })).toBeNull()
    })

    intersectionObservers[0].observe(document.getElementById('work')!)
    await waitFor(() => {
      expect(screen.getByRole('link', { name: 'Work' }).getAttribute('aria-current')).toBe('location')
    })
  })

  it('renders the complete desktop slot pill as one external link', () => {
    const { container } = renderNavbar()
    const bookingLink = container.querySelector('nav > a[href="https://example.com/audit"]')!

    expect(bookingLink.getAttribute('href')).toBe(props.auditUrl)
    expect(bookingLink.getAttribute('target')).toBe('_blank')
    expect(bookingLink.getAttribute('rel')).toBe('noopener noreferrer')
    expect(bookingLink.querySelector('svg')).not.toBeNull()
    expect(container.querySelectorAll('a[href="https://example.com/audit"]')).toHaveLength(2)
  })

  it('hides the desktop slot pill when any required Settings value is blank', () => {
    const { container, rerender } = renderNavbar({ navSlotsText: '' })
    expect(container.querySelector('nav > a[href="https://example.com/audit"]')).toBeNull()

    rerender(<Navbar {...props} auditUrl="" />)
    expect(container.querySelector('nav > a[href=""]')).toBeNull()

    rerender(<Navbar {...props} navSlotsCtaText="" />)
    expect(container.querySelector('nav > a[href="https://example.com/audit"]')).toBeNull()
  })

  it('shows the logo, linked home, and omits empty configured controls', () => {
    const { container, rerender } = renderNavbar()
    const logo = container.querySelector('a[href="#top"]')
    expect(logo?.className).toContain('/logo-am.png')
    expect(logo?.getAttribute('aria-label')).toBe('Go to Aasim Malik home')

    rerender(
      <Navbar
        {...props}
        name=""
        navSlotsText=""
        navSlotsCtaText=""
        auditUrl=""
        introUrl=""
        navCtaText=""
        themeToggleLabel=""
      />,
    )

    expect(container.querySelectorAll('a[href="#top"]')).toHaveLength(0)
    expect(container.querySelectorAll('a[href="https://example.com/audit"]')).toHaveLength(0)
    expect(screen.queryByRole('link', { name: 'Book now' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Toggle theme' })).toBeNull()
    expect(screen.queryByText('Aasim Malik')).toBeNull()
  })

  it('closes the mobile menu on Escape, outside click, and link selection', () => {
    renderNavbar()
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    const closeButton = screen.getByRole('button', { name: 'Close menu' })
    expect(closeButton.getAttribute('aria-expanded')).toBe('true')
    expect(document.body.style.overflow).toBe('hidden')
    expect(document.getElementById(closeButton.getAttribute('aria-controls')!)).not.toBeNull()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('button', { name: 'Open menu' }).getAttribute('aria-expanded')).toBe('false')
    expect(document.body.style.overflow).toBe('')

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    fireEvent.pointerDown(document.body)
    expect(screen.getByRole('button', { name: 'Open menu' }).getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    fireEvent.click(screen.getAllByRole('link', { name: 'Work' }).at(-1)!)
    expect(screen.getByRole('button', { name: 'Open menu' }).getAttribute('aria-expanded')).toBe('false')
  })

  it('places the mobile CTA before the menu and the external intro link last in the dropdown', () => {
    const { container } = renderNavbar()
    const mobileCta = screen.getByRole('link', { name: 'Book now' })
    expect(mobileCta.getAttribute('href')).toBe(props.auditUrl)
    expect(mobileCta.getAttribute('target')).toBe('_blank')
    expect(mobileCta.getAttribute('rel')).toBe('noopener noreferrer')
    expect(mobileCta.compareDocumentPosition(screen.getByRole('button', { name: 'Open menu' })!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    const menu = container.querySelector('#navbar-mobile-menu')!
    const menuLinks = Array.from(menu.querySelectorAll('a'))
    const introLink = menuLinks.at(-1)!
    expect(introLink.textContent).toBe('Intro chat')
    expect(introLink.getAttribute('href')).toBe(props.introUrl)
    expect(introLink.getAttribute('target')).toBe('_blank')
    expect(introLink.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('omits the mobile CTA and intro action when their Settings values are missing', () => {
    renderNavbar({ auditUrl: '', navCtaText: '', introUrl: '' })
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.queryByRole('link', { name: 'Book now' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'Intro chat' })).toBeNull()
  })

  it('shows theme toggles only when the Settings accessibility label is present', () => {
    const { rerender } = renderNavbar()
    expect(screen.getAllByRole('button', { name: 'Toggle theme' })).toHaveLength(1)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getAllByRole('button', { name: 'Toggle theme' })).toHaveLength(2)

    rerender(<Navbar {...props} themeToggleLabel="" />)
    expect(screen.queryByRole('button', { name: 'Toggle theme' })).toBeNull()
  })
})
