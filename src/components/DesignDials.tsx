'use client'

import { useEffect } from 'react'
import { DialRoot, useDialKit } from 'dialkit'
import 'dialkit/styles.css'

/** Development-only panel. Copy values you like into the variables in globals.css. */
export default function DesignDials() {
  const { tilt, keyDepth, pulseSpeed, motionSpeed } = useDialKit('Motion and depth', {
    motionSpeed: [1, 0.3, 4],
    pulseSpeed: [2.4, 0.6, 6],
    tilt: [7, 0, 20],
    keyDepth: [7, 0, 16],
    replay: { type: 'action' },
  }, {
    onAction: () => {
      const views = document.querySelectorAll<HTMLElement>('[data-view]')
      views.forEach(view => delete view.dataset.in)
      setTimeout(() => views.forEach(view => { view.dataset.in = '' }), 400)
    },
  })

  useEffect(() => {
    const { style } = document.documentElement
    style.setProperty('--motion', String(motionSpeed))
    style.setProperty('--tilt-max', `${tilt}deg`)
    style.setProperty('--key-depth', `${keyDepth}px`)
    style.setProperty('--pulse-speed', `${pulseSpeed}s`)
  }, [motionSpeed, tilt, keyDepth, pulseSpeed])

  return <DialRoot position="bottom-right" defaultOpen={false} />
}
