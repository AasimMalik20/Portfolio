import {
  Archive, BellRing, Bot, BookOpen, Braces, CalendarCheck, Camera, Cloud, Database, FileChartColumn, FileText,
  Flame, Gauge, Globe, Inbox, KeyRound, ListChecks, Mail, MailX, MessageCircle, Network, NotebookText, Package,
  PenLine, PhoneCall, Play, Plug, Reply, Send, Server, ShieldCheck, ShoppingCart, Sparkles, Table, UserCheck,
  UserMinus, Users, Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/** Column 0–4 and row 0–2; fractions are fine. */
type FlowNode = [col: number, row: number, icon: LucideIcon, label: string]
/** `back` draws a return loop above the row, with a short label. */
type FlowEdge = [from: number, to: number, back?: string]
interface Flow { nodes: FlowNode[]; edges: FlowEdge[] }

const bookingSystem: Flow = {
  nodes: [
    [0, 0, PhoneCall, 'Calls'], [0, 1, MessageCircle, 'WhatsApp'], [0, 2, FileText, 'Web form'],
    [1, 1, Bot, 'AI agents'], [2, 1, CalendarCheck, 'Calendar'], [3, 1, Database, 'CRM'],
    [4, 0, BellRing, 'Reminders'], [4, 2, FileChartColumn, 'Reports'],
  ],
  edges: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7]],
}

// Drawn from each case study's `how_it_works` steps in the Sheet, keyed by slug.
export const flows: Record<string, Flow> = {
  'ai-booking-system': bookingSystem,
  'tony-voice-ai': bookingSystem, // Old slug; delete once the Sheet uses the new one
  'lead-enrichment-pipeline': {
    nodes: [[0, 0, Table, 'Lead lists'], [0, 2, Globe, 'Websites'], [1, 1, Gauge, 'AI scoring'], [2, 1, PenLine, 'AI copy'], [3, 1, UserCheck, 'Approval'], [4, 1, Send, 'Campaign']],
    edges: [[0, 2], [1, 2], [2, 3], [3, 4], [4, 5]],
  },
  'human-in-the-loop-email-drafting': {
    nodes: [[0, 1, Table, 'Leads'], [1.33, 1, Sparkles, 'AI draft'], [2.67, 1, UserCheck, 'You approve'], [4, 1, Send, 'Send']],
    edges: [[0, 1], [1, 2], [2, 3], [2, 1, 'Redo']],
  },
  'email-to-crm-sync': {
    nodes: [[0, 0, Reply, 'Reply'], [0, 1, MailX, 'Bounce'], [0, 2, UserMinus, 'Opt-out'], [2, 1, Workflow, 'n8n'], [4, 0.5, Database, 'CRM'], [4, 1.6, FileChartColumn, 'Digest']],
    edges: [[0, 3], [1, 3], [2, 3], [3, 4], [3, 5]],
  },
  'workflow-engineering-toolkit': {
    nodes: [[0, 1, BookOpen, 'Rules'], [1.33, 1, Sparkles, 'Claude skill'], [2.67, 1, Braces, 'Workflow'], [4, 1, Play, 'Runs in n8n']],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0, 'Every failure becomes a rule']],
  },
  'ai-knowledge-management-mcp': {
    nodes: [[0, 1, Bot, 'Claude'], [2, 1, Plug, 'MCP'], [4, 0.4, NotebookText, 'Notes'], [4, 1.6, Workflow, 'Workflows']],
    edges: [[0, 1], [1, 2], [1, 3]],
  },
  'cold-email-infrastructure': {
    nodes: [[0, 1, Globe, 'Domains'], [1, 1, ShieldCheck, 'DNS auth'], [2, 1, Inbox, 'Inboxes'], [3, 0.4, Flame, 'Warmup'], [3, 1.6, ListChecks, 'Verified list'], [4, 1, Send, 'Campaign']],
    edges: [[0, 1], [1, 2], [2, 3], [3, 5], [4, 5]],
  },
  'ecommerce-post-purchase-automation': {
    nodes: [[0, 1, ShoppingCart, 'Order'], [2, 1, Workflow, 'Klaviyo'], [4, 0.4, Package, 'Product'], [4, 1.6, Mail, '10 emails']],
    edges: [[0, 1], [1, 2], [1, 3]],
  },
  'zero-data-loss-cloud-migration': {
    nodes: [[0, 1, Cloud, 'Old cloud'], [1, 1, Camera, 'Snapshot'], [2, 1, Server, 'New server'], [3, 0.4, ShieldCheck, 'Verify'], [4, 0.4, Globe, 'Go live'], [3.5, 1.7, Archive, 'Nightly backup']],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]],
  },
  'secure-self-hosted-platform': {
    nodes: [[0, 1, Users, 'Team'], [1.33, 1, Network, 'Gateway'], [2.67, 0.4, KeyRound, 'Vault + 2FA'], [2.67, 1.6, Bot, 'Agent app'], [4, 0.4, Archive, 'Backups']],
    edges: [[0, 1], [1, 2], [1, 3], [2, 4]],
  },
  'gohighlevel-crm-automation': {
    nodes: [[0, 0, FileText, 'Forms'], [0, 1, PhoneCall, 'Calls'], [0, 2, Globe, 'Ads'], [1.5, 1, Database, 'CRM'], [2.75, 1, MessageCircle, 'Follow-up'], [4, 1, CalendarCheck, 'Booked']],
    edges: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5]],
  },
  'ai-agent-business-operations': {
    nodes: [[0, 1, Inbox, 'Request'], [1.33, 1, Bot, 'AI agent'], [2.67, 0, Database, 'CRM'], [2.67, 1, Mail, 'Email'], [2.67, 2, Table, 'Sheets'], [4, 1, UserCheck, 'Approval']],
    edges: [[0, 1], [1, 2], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5]],
  },
  'ai-customer-support-chatbot': {
    nodes: [[0, 0.4, Globe, 'Website'], [0, 1.6, MessageCircle, 'WhatsApp'], [1.5, 1, Bot, 'Chatbot'], [2.75, 1, BookOpen, 'Your info'], [4, 0.4, Reply, 'Answer'], [4, 1.6, Users, 'Your team']],
    edges: [[0, 2], [1, 2], [2, 3], [3, 4], [3, 5]],
  },
  'rag-chatbot-company-documents': {
    nodes: [[0, 1, FileText, 'Documents'], [1.33, 1, Database, 'Index'], [2.67, 1, Sparkles, 'AI answer'], [4, 1, BookOpen, 'Source']],
    edges: [[0, 1], [1, 2], [2, 3]],
  },
  'invoice-processing-automation': {
    nodes: [[0, 1, Mail, 'Invoice'], [1.33, 1, Sparkles, 'AI reads'], [2.67, 1, ListChecks, 'Checks'], [4, 0.4, Table, 'Accounts'], [4, 1.6, UserCheck, 'Review']],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4]],
  },
  'client-onboarding-automation': {
    nodes: [[0, 1, PenLine, 'Signed'], [1.5, 1, Workflow, 'Make'], [3, 0, Archive, 'Folder'], [3, 1, ListChecks, 'Tasks'], [3, 2, FileText, 'Invoice'], [4, 1, Mail, 'Welcome']],
    edges: [[0, 1], [1, 2], [1, 3], [1, 4], [3, 5]],
  },
  'social-media-content-automation': {
    nodes: [[0, 1, NotebookText, 'Idea'], [1.33, 1, Sparkles, 'AI posts'], [2.67, 1, UserCheck, 'You approve'], [4, 1, Send, 'Scheduled']],
    edges: [[0, 1], [1, 2], [2, 3], [2, 1, 'Edit']],
  },
  'web-scraping-data-automation': {
    nodes: [[0, 1, Globe, 'Websites'], [1.33, 1, Braces, 'Scraper'], [2.67, 1, Sparkles, 'AI cleanup'], [4, 0.4, Table, 'Sheet'], [4, 1.6, Database, 'CRM']],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4]],
  },
}

const fallback: Flow = { nodes: [[0.5, 1, Inbox, 'in'], [2, 1, Workflow, 'work'], [3.5, 1, Database, 'out']], edges: [[0, 1], [1, 2]] }

const SIZE = 50
const HALF = SIZE / 2
const at = ([col, row]: FlowNode) => ({ x: 58 + col * 116, y: 30 + row * 82 })

/**
 * n8n-style node diagram, drawn on one canvas size so nodes match across cards.
 * Inside an `InView` it builds itself: wires draw, nodes pop in, then data starts moving.
 * An unknown slug renders nothing, or with `placeholder` generic nodes without made-up labels.
 */
export function WorkflowDiagram({ slug, placeholder = false, className }: { slug: string; placeholder?: boolean; className?: string }) {
  const known = flows[slug]
  if (!known && !placeholder) return null
  const { nodes, edges } = known ?? fallback
  const targets = new Set(edges.filter(([, , back]) => !back).map(([, to]) => to))
  const step = (col: number) => ({ '--step': col }) as CSSProperties

  return (
    <svg
      viewBox="0 0 580 246"
      className={cn('overflow-visible', className)}
      {...(known
        ? { role: 'img', 'aria-label': `Workflow: ${edges.map(([from, to]) => `${nodes[from][3]} to ${nodes[to][3]}`).join(', ')}` }
        : { 'aria-hidden': true })}
    >
      {edges.map(([from, to, back]) => {
        const a = at(nodes[from])
        const b = at(nodes[to])
        const bend = Math.max(24, (b.x - a.x - SIZE) / 2)
        const path = back
          ? `M${a.x} ${a.y - HALF}C${a.x} ${a.y - 82} ${b.x} ${b.y - 82} ${b.x} ${b.y - HALF}`
          : `M${a.x + HALF} ${a.y}C${a.x + HALF + bend} ${a.y} ${b.x - HALF - bend} ${b.y} ${b.x - HALF} ${b.y}`
        return (
          <g key={`${from}-${to}`} fill="none" strokeWidth={2} style={step(nodes[from][0] + 0.5)}>
            <path d={path} pathLength={100} className="wf-wire stroke-foreground/20" />
            <path d={path} pathLength={100} className="workflow-pulse stroke-primary" style={{ animationDelay: `${nodes[from][0] * 0.4}s` }} />
            {back && <text x={(a.x + b.x) / 2} y={a.y - 76} textAnchor="middle" className="wf-node fill-primary text-[18px] font-medium sm:text-[14px]">{back}</text>}
          </g>
        )
      })}
      {nodes.map((node, index) => {
        const [col, , Icon, label] = node
        const { x, y } = at(node)
        const start = !targets.has(index)
        const box = { x: x - HALF, width: SIZE, height: SIZE, rx: 13 }
        return (
          <g key={label} className="wf-node" style={step(col)}>
            <rect {...box} y={y - HALF + 6} className={start ? 'fill-[hsl(var(--primary-edge))]' : 'fill-[hsl(var(--edge))]'} />
            <rect {...box} y={y - HALF} className={start ? 'fill-primary stroke-primary' : 'fill-[hsl(var(--raised))] stroke-foreground/25'} strokeWidth={1.5} />
            <Icon x={x - 12} y={y - 12} width={24} height={24} strokeWidth={1.75} className={start ? 'text-primary-foreground' : 'text-foreground'} />
            {known && <text x={x} y={y + HALF + 23} textAnchor="middle" className="fill-muted-foreground text-[18px] sm:text-[14px]">{label}</text>}
          </g>
        )
      })}
    </svg>
  )
}
