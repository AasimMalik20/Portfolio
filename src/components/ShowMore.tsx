'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

/** A list that starts short. Items past the limit stay in the HTML, so search engines still see their links. */
export function ShowMore({ children, limit, total, label, className }: { children: ReactNode; limit: number; total: number; label: string | undefined; className: string }) {
  const [open, setOpen] = useState(false)
  const list = useRef<HTMLUListElement>(null)

  // The button disappears on click, so hand keyboard focus to the first new item
  useEffect(() => {
    if (open) list.current?.children[limit]?.querySelector('a')?.focus({ preventScroll: true })
  }, [open, limit])

  return (
    <>
      <ul ref={list} data-open={open} className={`group/more ${className}`}>{children}</ul>
      {!open && total > limit && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setOpen(true)} className="key inline-flex items-center gap-2 px-6 py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            {label} ({total - limit})
            <ChevronDown aria-hidden="true" className="size-4" />
          </button>
        </div>
      )}
    </>
  )
}
