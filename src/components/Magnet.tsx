'use client'

import type { PointerEvent, ReactNode } from 'react'

/** Pulls its child toward a nearby mouse. Idea from React Bits' Magnet. */
export function Magnet({ children, className = '' }: { children: ReactNode; className?: string }) {
  const pull = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${(event.clientX - box.left - box.width / 2) * 0.16}px`)
    event.currentTarget.style.setProperty('--my', `${(event.clientY - box.top - box.height / 2) * 0.28}px`)
  }
  const release = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--mx', '0px')
    event.currentTarget.style.setProperty('--my', '0px')
  }

  return (
    <div onPointerMove={pull} onPointerLeave={release} className={`magnet inline-block p-8 ${className}`}>
      <div className="magnet-body">{children}</div>
    </div>
  )
}
