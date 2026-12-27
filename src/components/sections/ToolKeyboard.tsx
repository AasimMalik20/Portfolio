'use client'

import { useState, type CSSProperties, type MouseEvent } from 'react'
import { InView } from '@/components/InView'

export interface Tool {
  name: string
  category: string
  icon?: string
  level?: string
  years?: number
}

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

/** Pressing a key sends a ripple through the board, reaching far keys later. */
function ripple(event: MouseEvent<HTMLButtonElement>) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const pressed = event.currentTarget
  const centre = (key: HTMLElement) => ({ x: key.offsetLeft + key.offsetWidth / 2, y: key.offsetTop + key.offsetHeight / 2 })
  const origin = centre(pressed)
  for (const key of pressed.parentElement?.querySelectorAll<HTMLElement>('.key') ?? []) {
    const { x, y } = centre(key)
    const distance = Math.hypot(x - origin.x, y - origin.y)
    const strength = Math.max(0, 1 - distance / 900)
    key.animate(
      [{ translate: '0 0' }, { translate: `0 ${10 * strength}px`, offset: 0.35 }, { translate: `0 ${-7 * strength}px`, offset: 0.65 }, { translate: '0 0' }],
      { duration: 520, delay: distance * 0.75, easing: 'ease-out' },
    )
  }
}

/** Every tool is a key. Logos sit on square keys; skills without a logo get wide ones. */
export function ToolKeyboard({ heading, tools }: { heading: string; tools: Tool[] }) {
  const [active, setActive] = useState(tools[0])
  const [category, setCategory] = useState<string>()
  const categories = [...new Set(tools.map(tool => tool.category))]
  const selectCategory = (name: string) => {
    if (category === name) return setCategory(undefined)
    setCategory(name)
    setActive(tools.find(tool => tool.category === name) ?? active)
  }
  const detail = [active.category, active.level, active.years && `${active.years} ${active.years === 1 ? 'year' : 'years'}`].filter(Boolean).join(' · ')

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="section-heading">{heading}</h2>
        <div className="lg:text-right" aria-live="polite">
          <p className="text-2xl font-semibold tracking-tight text-primary">{active.name}</p>
          <p className="mt-1 text-muted-foreground">{detail}</p>
        </div>
      </div>

      <div role="group" aria-label="Highlight a category" className="mt-8 flex flex-wrap gap-2">
        {categories.map(name => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => selectCategory(name)}
            className={`rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background ${focus}`}
          >
            {name}
          </button>
        ))}
      </div>

      <InView amount={0.15} className="mt-8 lg:[perspective:1600px]">
        <div
          className="flex flex-wrap gap-x-2 gap-y-4 rounded-[2rem] border border-border bg-secondary p-4 pb-7 sm:gap-x-3 sm:p-6 sm:pb-9 lg:[transform:rotateX(22deg)]"
          style={{ boxShadow: '0 14px 0 hsl(var(--edge)), 0 50px 60px -30px hsl(var(--shadow) / 0.45)' }}
        >
          {tools.map((tool, index) => (
            <button
              key={tool.name}
              type="button"
              aria-pressed={active.name === tool.name}
              onClick={event => { setActive(tool); ripple(event) }}
              style={{ '--step': index } as CSSProperties}
              onFocus={() => setActive(tool)}
              onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(tool) }}
              className={`key key-drop flex h-11 grow items-center justify-center gap-2 px-3 text-xs sm:h-[4.75rem] sm:flex-col font-medium ${tool.icon ? 'sm:min-w-[5.25rem]' : 'sm:min-w-[7rem] sm:text-sm'} ${category && category !== tool.category ? 'opacity-35' : ''} ${focus}`}
            >
              {tool.icon && <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0 fill-current sm:size-6"><path d={tool.icon} /></svg>}
              <span className="max-w-36 text-balance leading-tight">{tool.name}</span>
            </button>
          ))}
        </div>
      </InView>
    </>
  )
}
