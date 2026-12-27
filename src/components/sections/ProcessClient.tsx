'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Bot, CalendarCheck, Database, Inbox, MessageCircle } from 'lucide-react'
import type { ProcessStep } from '@/lib/sheets'

// One automation, five blocks. `loose` is where each block lies before anything is planned.
const blocks = [
  { Icon: Inbox, x: 12, y: 140, loose: 'translate(34px, -112px) rotate(-24deg)' },
  { Icon: Bot, x: 140, y: 140, loose: 'translate(-96px, 96px) rotate(17deg)' },
  { Icon: CalendarCheck, x: 268, y: 12, loose: 'translate(-104px, 30px) rotate(31deg)' },
  { Icon: Database, x: 268, y: 140, loose: 'translate(8px, 22px) rotate(-14deg)' },
  { Icon: MessageCircle, x: 268, y: 268, loose: 'translate(-92px, -18px) rotate(-38deg)' },
]
const wires = ['M48 176H176H304', 'M48 176H176V48H304', 'M48 176H176V304H304']

/** Discover: scattered. Design: a dashed plan. Build: solid blocks. Launch: running. */
function Stage({ phase }: { phase: number }) {
  return (
    <div aria-hidden="true" className="stage flex h-full items-center justify-center [perspective:1200px]">
      {/* `scale` stays its own property: a Tailwind scale class would replace the isometric transform */}
      <div className="iso relative size-[22rem] shrink-0 [scale:0.62] sm:[scale:0.7] lg:[scale:1]">
        <div className="workflow-canvas absolute -inset-8 rounded-[2.5rem] border border-border bg-card" />
        <svg viewBox="0 0 352 352" fill="none" strokeWidth={4} className={`absolute inset-0 size-full transition-opacity duration-700 ${phase === 0 ? 'opacity-0' : ''}`}>
          {wires.map(wire => <path key={wire} d={wire} strokeDasharray={phase < 2 ? '8 8' : undefined} className={phase < 2 ? 'stroke-primary/60' : 'stroke-foreground/25'} />)}
          {phase === 3 && wires.map(wire => <path key={wire} d={wire} pathLength={100} className="workflow-pulse stroke-primary" />)}
        </svg>
        {blocks.map(({ Icon, x, y, loose }, index) => (
          <span
            key={index}
            className={`absolute flex size-[4.5rem] items-center justify-center rounded-2xl transition-all duration-700 ease-out ${phase === 1 ? 'border-2 border-dashed border-primary bg-background text-primary' : 'slab'} ${phase === 3 ? 'slab-live' : ''}`}
            style={{
              left: x,
              top: y,
              transitionDelay: `${index * 70}ms`,
              transform: phase === 0 ? loose : `translateZ(${[0, 0, 10, 26][phase]}px)`,
            }}
          >
            <Icon className="size-8" strokeWidth={1.75} />
          </span>
        ))}
      </div>
    </div>
  )
}

export function ProcessClient({ steps, deliverableLabel }: { steps: ProcessStep[]; deliverableLabel?: string }) {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  // The green line fills exactly as far as you have scrolled
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 55%', 'end 55%'] })

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
      }
    }, { rootMargin: '-55% 0px -44% 0px' })
    listRef.current?.querySelectorAll('li').forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  // The last step always shows the running system, however many steps the Sheet has.
  const phase = active === steps.length - 1 ? 3 : Math.min(active, 2)

  return (
    <div className="mt-6 lg:grid lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div className="sticky top-20 z-10 h-56 overflow-hidden sm:h-72 bg-background lg:order-2 lg:top-24 lg:h-[calc(100vh-8rem)] lg:max-h-[40rem] lg:overflow-visible">
        <Stage phase={phase} />
      </div>
      <ol ref={listRef} className="relative">
        <motion.span aria-hidden="true" role="presentation" className="absolute inset-y-0 left-0 w-0.5 origin-top bg-primary" style={{ scaleY: scrollYProgress }} />
        {steps.map((step, index) => (
          <li
            key={step.title + index}
            data-step={index}
            aria-current={index === active ? 'step' : undefined}
            className="group flex min-h-[16rem] flex-col justify-center border-l-2 border-border pl-6 lg:min-h-[22rem] lg:pl-8"
          >
            <span aria-hidden="true" className="text-6xl font-semibold tabular-nums w-fit tracking-tighter origin-left text-foreground/20 transition duration-500 group-aria-[current=step]:scale-110 group-aria-[current=step]:text-primary lg:text-7xl">{step.step || index + 1}</span>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">{step.title}</h3>
            {step.description && <p className="mt-2 max-w-sm text-lg leading-relaxed text-muted-foreground">{step.description}</p>}
            {step.deliverable && <p className="mt-2 text-sm text-muted-foreground"><span className="font-medium text-foreground">{deliverableLabel}</span> {step.deliverable}</p>}
            {(step.duration || step.timeframe) && <p className="mt-2 text-sm text-muted-foreground">{step.duration || step.timeframe}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}
