import 'server-only'

import * as simpleIcons from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'

const paths = new Map(
  (Object.values(simpleIcons) as SimpleIcon[]).map(icon => [icon.slug, icon.path]),
)

/** SVG path for a brand logo, or undefined when simple-icons does not carry it. */
export function getIconPath(slug: string | undefined): string | undefined {
  return slug ? paths.get(slug.trim().toLowerCase()) : undefined
}
