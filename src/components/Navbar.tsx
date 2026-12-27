'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { ThemeToggleButton } from './theme-toggle-button'

interface NavbarProps {
  name: string | undefined
  navSlotsText: string | undefined
  navSlotsCtaText: string | undefined
  auditUrl: string | undefined
  introUrl: string | undefined
  navCtaText: string | undefined
  themeToggleLabel: string | undefined
}

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const focusClasses =
  'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-accent)] focus-visible:ring-offset-2'

export default function Navbar({
  name,
  navSlotsText,
  navSlotsCtaText,
  auditUrl,
  introUrl,
  navCtaText,
  themeToggleLabel,
}: NavbarProps) {
  const [visibleLinks, setVisibleLinks] = useState(links)
  const [activeHref, setActiveHref] = useState<string>()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reducedMotion = useReducedMotion()
  const mobileNavRef = useRef<HTMLDivElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const displayName = name?.trim()
  const slotText = navSlotsText?.trim()
  const slotCtaText = navSlotsCtaText?.trim()
  const desktopAuditUrl = auditUrl?.trim()
  const mobileCtaText = navCtaText?.trim()
  const externalIntroUrl = introUrl?.trim()
  const toggleLabel = themeToggleLabel?.trim()
  const initials = displayName
    ?.split(/\s+/)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase()
  const surfaceClasses = `border border-[var(--nav-border)] text-[var(--nav-text)] backdrop-blur transition-[background-color,box-shadow] duration-200 ${
    scrolled
      ? 'bg-[var(--nav-surface-scrolled)] shadow-lg'
      : 'bg-[var(--nav-surface)] shadow-md'
  }`

  useEffect(() => {
    const availableLinks = links.filter(link =>
      Boolean(document.getElementById(link.href.slice(1))),
    )
    setVisibleLinks(availableLinks)

    const sections = availableLinks
      .map(link => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      entries => {
        const intersecting = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        const activeSection = intersecting[0]?.target as HTMLElement | undefined
        if (activeSection) setActiveHref(`#${activeSection.id}`)
      },
      { rootMargin: '-25% 0px -65% 0px' },
    )

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 20)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!mobileNavRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsideClick)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsideClick)
    }
  }, [menuOpen])

  const logo = displayName && initials ? (
    <a
      href="#top"
      aria-label={`Go to ${displayName} home`}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--nav-dark)] text-sm font-bold text-[var(--nav-dark-text)] ${focusClasses}`}
    >
      {initials}
    </a>
  ) : null

  const themeToggle = toggleLabel ? (
    <ThemeToggleButton copy={{ a11y_theme_toggle: toggleLabel }} />
  ) : null

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-12 w-full max-w-6xl items-center gap-2 md:gap-3"
      >
        {slotText && slotCtaText && desktopAuditUrl && (
          <a
            href={desktopAuditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden h-12 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition hover:-translate-y-0.5 hover:border-[var(--nav-accent)] md:flex ${surfaceClasses} ${focusClasses}`}
          >
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full bg-[var(--nav-accent)] ${
                reducedMotion ? '' : 'animate-pulse'
              }`}
            />
            <span className="hidden lg:inline">{slotText}</span>
            <span className="font-bold">{slotCtaText}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        )}

        <div
          className={`hidden h-12 min-w-0 flex-1 items-center gap-3 rounded-full px-3 md:flex ${surfaceClasses}`}
        >
          {logo}
          <div className="flex min-w-0 flex-1 items-center justify-evenly">
            {visibleLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                aria-current={activeHref === href ? 'location' : undefined}
                className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-[var(--nav-accent)] ${focusClasses} ${
                  activeHref === href ? 'text-[var(--nav-accent)]' : 'text-[var(--nav-text)]'
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {themeToggle && (
          <div
            className={`hidden h-12 w-12 shrink-0 items-center justify-center rounded-full md:flex ${surfaceClasses}`}
          >
            {themeToggle}
          </div>
        )}

        <div ref={mobileNavRef} className="relative w-full md:hidden">
          <div className={`flex h-12 items-center justify-between gap-2 rounded-full px-2 ${surfaceClasses}`}>
            {displayName && (
              <div className="flex min-w-0 items-center gap-2">
                {logo}
                <span className="truncate text-sm font-semibold">{displayName}</span>
              </div>
            )}
            {mobileCtaText && desktopAuditUrl && (
              <a
                href={desktopAuditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`shrink-0 rounded-full bg-[var(--nav-accent)] px-4 py-2 text-sm font-semibold text-[var(--nav-dark-text)] transition hover:-translate-y-0.5 hover:opacity-90 ${focusClasses}`}
              >
                {mobileCtaText}
              </a>
            )}
            <button
              ref={menuToggleRef}
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="navbar-mobile-menu"
              onClick={() => setMenuOpen(open => !open)}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--nav-dark)] text-[var(--nav-dark-text)] ${focusClasses}`}
            >
              {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {menuOpen && (
              <motion.div
                id="navbar-mobile-menu"
                initial={reducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
                className={`absolute inset-x-0 top-full mt-2 rounded-3xl p-3 shadow-lg ${surfaceClasses}`}
              >
                <div className="flex flex-col items-center">
                  {visibleLinks.map(({ label, href }) => (
                    <a
                      key={href}
                      href={href}
                      aria-current={activeHref === href ? 'location' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`w-full rounded-2xl px-5 py-3 text-center text-base font-medium transition-colors hover:bg-[var(--nav-border)] hover:text-[var(--nav-accent)] ${focusClasses} ${
                        activeHref === href ? 'text-[var(--nav-accent)]' : 'text-[var(--nav-text)]'
                      }`}
                    >
                      {label}
                    </a>
                  ))}
                  {themeToggle}
                  {externalIntroUrl && (
                    <a
                      href={externalIntroUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className={`w-full rounded-2xl px-5 py-3 text-center text-base font-medium transition-colors hover:text-[var(--nav-accent)] ${focusClasses}`}
                    >
                      Intro chat
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  )
}
