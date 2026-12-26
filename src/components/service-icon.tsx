import {
  Bot,
  Brain,
  Database,
  Mail,
  MessageCircle,
  PhoneCall,
  Plug,
  Puzzle,
  Send,
  Server,
  Workflow,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  'phone-call': PhoneCall,
  workflow: Workflow,
  send: Send,
  database: Database,
  'message-circle': MessageCircle,
  mail: Mail,
  bot: Bot,
  brain: Brain,
  server: Server,
  plug: Plug,
  custom: Puzzle,
}

export function ServiceIcon({
  slug,
  className,
}: {
  slug: string | undefined
  className: string
}) {
  const Icon = (slug ? icons[slug.trim().toLowerCase()] : undefined) ?? Wrench
  return <Icon aria-hidden="true" className={className} />
}
