'use client'

import { useEffect, useRef, type HTMLAttributes } from 'react'

/** Marks itself `data-in` the first time it scrolls into view; globals.css does the animating. */
export function InView({ amount = 0.3, ...props }: HTMLAttributes<HTMLDivElement> & { amount?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.in = ''
      observer.disconnect()
    }, { threshold: amount })
    observer.observe(element)
    return () => observer.disconnect()
  }, [amount])

  return <div ref={ref} data-view="" {...props} />
}
