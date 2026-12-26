'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import type { SimpleIcon } from 'simple-icons'
import {
  siAnthropic,
  siGooglegemini,
  siMake,
  siN8n,
  siNotion,
  siZapier,
} from 'simple-icons'

const customIcons: Record<string, ReactNode> = {
  vapi: (
    <svg aria-hidden="true" className="h-full w-full fill-current" focusable="false" viewBox="0 0 256 163">
      <path d="M105.353 77.064c13.224 6.78 28.266 3.32 37.838-8.038a688 688 0 0 0 17.807-22.213a30.56 30.56 0 0 1 24.145-11.973a29.9 29.9 0 0 1 27.743 18.74l42.998 106.879c.562 1.402-1.032 2.712-2.256 1.832c-12.88-9.208-52.622-37.044-82.82-51.875c-12.952-6.35-27.55-3.3-36.732 7.82c-8.077 9.79-16.935 21.815-23.391 30.832a31.49 31.49 0 0 1-25.547 13.27a30.76 30.76 0 0 1-28.53-19.303L.116 2.135C-.48.648 1.359-.681 2.55.397c15.426 14.009 63.854 56.703 102.803 76.667" />
    </svg>
  ),
  mondaycom: (
    <svg aria-hidden="true" className="h-full w-full fill-current" focusable="false" viewBox="0 0 256 156">
      <path fill="#f62b54" d="M31.846 153.489a31.97 31.97 0 0 1-27.86-16.167a30.91 30.91 0 0 1 .875-31.823l57.373-90.096A31.99 31.99 0 0 1 90.556.015a31.93 31.93 0 0 1 27.41 16.896c5.349 10.113 4.68 22.28-1.725 31.774L58.904 138.78a31.98 31.98 0 0 1-27.058 14.709" />
      <path fill="#fc0" d="M130.256 153.488c-11.572 0-22.22-6.187-27.812-16.13a30.81 30.81 0 0 1 .875-31.737l57.264-89.89A31.94 31.94 0 0 1 188.93.016c11.669.255 22.244 6.782 27.592 16.993a30.81 30.81 0 0 1-2.066 31.92l-57.252 89.889a31.93 31.93 0 0 1-26.948 14.671" />
      <ellipse cx="226.466" cy="125.324" fill="#00ca72" rx="29.538" ry="28.918" />
    </svg>
  ),
  chatgpt: (
    <svg aria-hidden="true" className="h-full w-full fill-current" focusable="false" viewBox="0 0 256 260">
      <path d="M239.184 106.203a64.72 64.72 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.72 64.72 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.67 64.67 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.77 64.77 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483m-97.56 136.338a48.4 48.4 0 0 1-31.105-11.255l1.535-.87l51.67-29.825a8.6 8.6 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601M37.158 197.93a48.35 48.35 0 0 1-5.781-32.589l1.534.921l51.722 29.826a8.34 8.34 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803M23.549 85.38a48.5 48.5 0 0 1 25.58-21.333v61.39a8.29 8.29 0 0 0 4.195 7.316l62.874 36.272l-21.845 12.636a.82.82 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466 41.695l-63.08-36.63L161.73 77.86a.82.82 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.54 8.54 0 0 0-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.72.72 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391zM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87l-51.67 29.825a8.6 8.6 0 0 0-4.246 7.367zm11.868-25.58L128.067 97.3l28.188 16.218v32.434l-28.086 16.218l-28.188-16.218z" />
    </svg>
  ),
}

const icons: Record<string, SimpleIcon> = {
  anthropic: siAnthropic,
  claude: siAnthropic,
  gemini: siGooglegemini,
  googlegemini: siGooglegemini,
  make: siMake,
  n8n: siN8n,
  notion: siNotion,
  zapier: siZapier,
}

const cos20 = Math.cos(Math.PI / 9)
const sin20 = Math.sin(Math.PI / 9)
const cos45 = Math.SQRT1_2
const sin45 = Math.SQRT1_2

function getLogoIcon(name: string) {
  return icons[name.toLowerCase().replace(/[^a-z0-9]/g, '')]
}

function OrbitLogo({
  name,
  angle,
  rotation,
  mobileHidden,
}: {
  name: string
  angle: number
  rotation: ReturnType<typeof useMotionValue<number>>
  mobileHidden: boolean
}) {
  const radians = (value: number) => ((value + angle) * Math.PI) / 180
  const yPlane = useTransform(rotation, value => {
    const theta = radians(value)
    return -Math.cos(theta) * sin20 + Math.sin(theta) * cos20
  })
  const x = useTransform(rotation, value => {
    const theta = radians(value)
    return `${42 * (Math.cos(theta) * cos20 + Math.sin(theta) * sin20)}%`
  })
  const y = useTransform(yPlane, value => `${6 + 42 * value * cos45}%`)
  const depth = useTransform(yPlane, value => value * sin45)
  const z = useTransform(depth, value => value * 28)
  const scale = useTransform(depth, value => value > 0 ? 1.1 : 0.7)
  const opacity = useTransform(depth, value => value > 0 ? 1 : 0.5)
  const zIndex = useTransform(depth, value => value > 0 ? 2 : 0)
  const icon = getLogoIcon(name)
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, '')
  const customIcon = customIcons[normalizedName]
  // Near-black marks follow the text colour so they stay visible in dark mode
  const brandColor = icon && !/^[0-3].[0-3].[0-3].$/.test(icon.hex)
    ? `#${icon.hex}`
    : normalizedName === 'chatgpt' ? '#74aa9c' : 'currentColor'

  return (
    <motion.div
      aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center text-foreground ${mobileHidden ? 'hidden sm:flex' : ''}`}
      style={{ x, y, z, scale, opacity, zIndex }}
    >
      {icon ? (
        <svg
          aria-hidden="true"
          className="size-7 fill-current sm:size-8"
          focusable="false"
          style={{ color: brandColor }}
          viewBox="0 0 24 24"
        >
          <path d={icon.path} />
        </svg>
      ) : customIcon ? (
        <span
          className="block size-7 sm:size-8"
          style={{ color: brandColor }}
        >
          {customIcon}
        </span>
      ) : (
        <span className="text-xs font-semibold">{initials}</span>
      )}
    </motion.div>
  )
}

export function HeroOrbit({
  logos,
}: {
  logos?: string
}) {
  const rotation = useMotionValue(0)
  const prefersReducedMotion = useReducedMotion()
  const animation = useRef<ReturnType<typeof animate> | null>(null)
  const names = logos?.split(',').map(name => name.trim()).filter(Boolean) ?? []

  useEffect(() => {
    if (prefersReducedMotion || names.length === 0) return

    animation.current = animate(rotation, 360, {
      duration: 28,
      ease: 'linear',
      repeat: Infinity,
    })

    return () => animation.current?.stop()
  }, [logos, names.length, prefersReducedMotion, rotation])

  if (names.length === 0) return null

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-clip [transform-style:preserve-3d]"
      onMouseEnter={() => animation.current?.pause()}
      onMouseLeave={() => animation.current?.play()}
    >
      {names.map((name, index) => (
        <OrbitLogo
          key={`${name}-${index}`}
          angle={(index * 360) / names.length}
          mobileHidden={index >= 3}
          name={name}
          rotation={rotation}
        />
      ))}
    </div>
  )
}
