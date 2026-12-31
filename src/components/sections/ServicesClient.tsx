'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Service } from '@/lib/sheets'
import { isExternalLink } from '@/lib/portfolio-content'
import { ServiceIcon } from '@/components/service-icon'
import { ServiceScene } from '@/components/ServiceScene'
import { Tilt } from '@/components/Tilt'

interface ServicesClientProps {
  services: Service[]
  title: string
  subtitle: string
}

// Phones swipe instead: the arrows would cover the card text there
const arrowClasses = 'absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 shadow-lg md:flex items-center justify-center rounded-full border border-border bg-card transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40'

export function ServicesClient({ services, title, subtitle }: ServicesClientProps) {
  const reducedMotion = useReducedMotion()
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: true, dragFree: false })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [snapCount, setSnapCount] = useState(services.length)
  const [canScrollPrev, setCanScrollPrev] = useState(services.length > 1)
  const [canScrollNext, setCanScrollNext] = useState(services.length > 1)
  const pointerStart = useRef<{ x: number; y: number } | null>(null)
  const didDrag = useRef(false)

  const updateControls = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setSnapCount(emblaApi.scrollSnapList().length)
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    updateControls()
    emblaApi.on('select', updateControls)
    emblaApi.on('reInit', updateControls)
    return () => {
      emblaApi.off('select', updateControls)
      emblaApi.off('reInit', updateControls)
    }
  }, [emblaApi, updateControls])

  if (services.length === 0) return null

  const preventClickAfterDrag = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!didDrag.current) return
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <section id="services" className="py-20">
      <div className="shell">
        <header className="mb-10 space-y-2">
          <h2 className="section-heading">{title}</h2>
          <p className="text-lg text-muted-foreground">{subtitle}</p>
        </header>

        <div>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Services"
            className="relative"
            onKeyDown={event => {
              if (event.key === 'ArrowLeft') {
                event.preventDefault()
                emblaApi?.scrollPrev()
              }
              if (event.key === 'ArrowRight') {
                event.preventDefault()
                emblaApi?.scrollNext()
              }
            }}
          >
            <div
              ref={emblaRef}
              className="-my-6 cursor-grab py-6 [overflow-clip-margin:12px] [overflow:clip] active:cursor-grabbing"
              onPointerDown={event => {
                pointerStart.current = { x: event.clientX, y: event.clientY }
                didDrag.current = false
              }}
              onPointerMove={event => {
                if (!pointerStart.current) return
                if (Math.hypot(event.clientX - pointerStart.current.x, event.clientY - pointerStart.current.y) > 5) {
                  didDrag.current = true
                }
              }}
              onPointerUp={() => {
                pointerStart.current = null
                window.setTimeout(() => { didDrag.current = false }, 0)
              }}
              onPointerCancel={() => {
                pointerStart.current = null
                didDrag.current = false
              }}
            >
              <div className="-ml-4 flex">
                {services.map((service, index) => {
                  const featured = service.icon_slug?.trim().toLowerCase() === 'custom'
                  return (
                    // Looping moves the slide itself, so the entrance animation needs its own element
                    <div
                      key={`${service.order}-${service.name}`}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${index + 1} of ${services.length}`}
                      className="shrink-0 grow-0 basis-full select-none pl-4 md:basis-1/2 lg:basis-1/3"
                    >
                      <motion.article
                        initial={reducedMotion ? false : { opacity: 0, rotateX: -75, y: 40 }}
                        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                        viewport={{ once: true }}
                        // Cards stand up like a pop-up book
                        transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 13, delay: (index % 3) * 0.14 }}
                        style={{ transformPerspective: 1400, transformOrigin: 'bottom' }}
                        className="pop-up group h-full"
                      >
                        <Tilt className={`relative flex h-full flex-col rounded-3xl border bg-card text-card-foreground ${featured ? 'border-primary/60' : 'border-border hover:border-primary/40'}`}>
                          <ServiceScene slug={service.icon_slug} />
                          <div aria-hidden="true" className="glare pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity group-hover:opacity-100" />
                          <div className="relative flex flex-1 flex-col p-8">
                            <div className="flex items-center justify-between text-muted-foreground">
                              <span className="font-mono text-sm">( {String(index + 1).padStart(3, '0')} )</span>
                              <ServiceIcon slug={service.icon_slug} className="size-5" />
                            </div>
                            <h3 className="mt-5 text-balance text-xl font-semibold leading-snug tracking-tight text-foreground">{service.name}</h3>
                            <p className="mb-6 mt-3 text-base leading-relaxed text-muted-foreground">{service.description}</p>
                            {service.cta_text && service.cta_url && (
                              <a
                                href={service.cta_url}
                                target={isExternalLink(service.cta_url) ? '_blank' : undefined}
                                rel={isExternalLink(service.cta_url) ? 'noopener noreferrer' : undefined}
                                onClick={preventClickAfterDrag}
                                className={`group/cta mt-auto inline-flex cursor-pointer items-center gap-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${featured ? 'key key-primary w-fit px-5 py-3' : 'text-foreground underline-offset-4 hover:underline'}`}
                              >
                                {service.cta_text}
                                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/cta:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" />
                              </a>
                            )}
                          </div>
                        </Tilt>
                      </motion.article>
                    </div>
                  )
                })}
              </div>
            </div>
            <button type="button" aria-label="Previous service" disabled={!canScrollPrev} onClick={() => emblaApi?.scrollPrev()} className={`embla__prev left-0 -translate-x-1/2 ${arrowClasses}`}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-label="Next service" disabled={!canScrollNext} onClick={() => emblaApi?.scrollNext()} className={`embla__next right-0 translate-x-1/2 ${arrowClasses}`}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div className="mt-6 flex justify-center">
            {Array.from({ length: snapCount }, (_, index) => (
              <button key={index} type="button" aria-label={`Go to service ${index + 1}`} aria-current={selectedIndex === index ? 'true' : undefined} onClick={() => emblaApi?.scrollTo(index)} className="embla__dot group/dot flex size-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="size-2 rounded-full bg-foreground/20 transition-colors group-aria-[current=true]/dot:bg-primary" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
