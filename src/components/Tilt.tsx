'use client'

import type { PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Leans its content toward the mouse. Touch and reduced-motion users get a flat card. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return
    const { currentTarget: element } = event
    const box = element.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    element.style.setProperty('--tx', String(x * 2 - 1))
    element.style.setProperty('--ty', String(y * 2 - 1))
    element.style.setProperty('--px', `${x * 100}%`)
    element.style.setProperty('--py', `${y * 100}%`)
  }
  const reset = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--tx', '0')
    event.currentTarget.style.setProperty('--ty', '0')
  }

  return <div onPointerMove={move} onPointerLeave={reset} className={cn('tilt', className)}>{children}</div>
}
