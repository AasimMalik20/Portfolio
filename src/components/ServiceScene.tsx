import { Bot, CalendarCheck, Check, Database, FileText, Lock, MessageCircle, PhoneCall, Puzzle, Quote, Webhook, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { ServiceIcon } from '@/components/service-icon'

/** A small label that hovers in front of the scene. */
function Chip({ Icon, children, className }: { Icon: LucideIcon; children: ReactNode; className: string }) {
  return (
    <span className={`float absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-[hsl(var(--raised))] px-3 py-1.5 text-xs font-medium shadow-lg ${className}`}>
      <Icon className="size-3.5 text-primary" />{children}
    </span>
  )
}

function Tile({ Icon, live, className }: { Icon: LucideIcon; live?: boolean; className: string }) {
  return <span className={`slab absolute flex size-16 items-center justify-center rounded-xl ${live ? 'slab-live' : ''} ${className}`}><Icon className="size-7" strokeWidth={1.75} /></span>
}

const bars = [0.5, 0.8, 1, 0.65, 0.9, 0.45, 0.75]

/** A phone mid-call: the caller's voice on screen, the booking popping out. */
function VoiceScene() {
  return (
    <>
      <div className="relative flex h-52 w-28 flex-col items-center justify-between rounded-[1.6rem] border border-foreground/20 bg-[hsl(var(--raised))] p-4 pt-3 shadow-2xl [transform:rotateX(12deg)_rotateY(-26deg)_rotateZ(4deg)]" style={{ boxShadow: '-1px 1px 0 hsl(var(--edge)), -2px 2px 0 hsl(var(--edge)), -3px 3px 0 hsl(var(--edge)), -4px 4px 0 hsl(var(--edge)), -5px 5px 0 hsl(var(--edge)), -6px 6px 0 hsl(var(--edge)), -24px 30px 34px hsl(var(--shadow) / 0.3)' }}>
        <span className="h-1.5 w-8 rounded-full bg-foreground/15" />
        <span className="flex h-16 items-center gap-1">
          {bars.map((height, index) => (
            <span key={index} className="bar w-1.5 rounded-full bg-primary" style={{ height: `${height * 100}%`, animationDelay: `${index * -0.27}s` }} />
          ))}
        </span>
        <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground"><PhoneCall className="size-5" /></span>
      </div>
      <Chip Icon={CalendarCheck} className="right-3 top-10 sm:right-5">Booked</Chip>
      <Chip Icon={MessageCircle} className="bottom-10 left-3 [animation-delay:-2s] sm:left-5">Confirmed</Chip>
    </>
  )
}

/** Three blocks on a factory floor with data moving between them. */
function WorkflowScene() {
  return (
    <div className="iso relative size-64 shrink-0 [scale:0.86]">
      <svg viewBox="0 0 256 256" className="absolute inset-0 size-full" fill="none" strokeWidth={4}>
        <path d="M32 128H128M128 128V32H224M128 128V224H224" className="stroke-foreground/20" />
        <path d="M32 128H128V32H224" pathLength={100} className="workflow-pulse stroke-primary" />
        <path d="M32 128H128V224H224" pathLength={100} className="workflow-pulse stroke-primary" />
      </svg>
      <Tile Icon={Webhook} className="left-0 top-24" />
      <Tile Icon={Bot} live className="left-24 top-24 [transform:translateZ(10px)]" />
      <Tile Icon={Database} className="left-48 top-0" />
      <Tile Icon={MessageCircle} className="left-48 top-48" />
    </div>
  )
}

/** A deck of leads; the scored one is dealt off the top when you hover. */
function LeadScene() {
  const cards = [
    '[transform:translate3d(26px,-26px,-60px)_rotate(9deg)] group-hover:[transform:translate3d(54px,-22px,-60px)_rotate(16deg)]',
    '[transform:translate3d(12px,-12px,-30px)_rotate(4deg)] group-hover:[transform:translate3d(12px,-22px,-30px)_rotate(5deg)]',
    '[transform:rotate(-3deg)] group-hover:[transform:translate3d(-22px,2px,30px)_rotate(-8deg)]',
  ]
  return (
    <div className="relative h-36 w-52 [transform-style:preserve-3d] [transform:rotateX(16deg)_rotateY(14deg)]">
      {cards.map((position, index) => (
        <div key={index} className={`deal absolute inset-0 rounded-2xl border border-foreground/15 bg-[hsl(var(--raised))] p-4 shadow-xl ${position}`}>
          <div className="flex items-center gap-3">
            <span className="size-9 rounded-full bg-primary/20" />
            <span className="flex-1 space-y-1.5"><span className="block h-2 w-3/4 rounded-full bg-foreground/25" /><span className="block h-2 w-1/2 rounded-full bg-foreground/10" /></span>
          </div>
          <span className="mt-5 block h-2 overflow-hidden rounded-full bg-foreground/10"><span className="block h-full rounded-full bg-primary" style={{ width: `${[40, 62, 92][index]}%` }} /></span>
          {index === 2 && <span className="mt-4 flex w-fit items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground"><Check className="size-3" />Approved</span>}
        </div>
      ))}
    </div>
  )
}

/** Sheets being read, and an answer that points back at its source. */
function KnowledgeScene() {
  return (
    <>
      <div className="relative h-44 w-32 [transform-style:preserve-3d] [transform:rotateX(18deg)_rotateY(28deg)]">
        {[-48, -24, 0].map((depth, index) => (
          <div key={depth} className="absolute inset-0 overflow-hidden rounded-xl border border-foreground/15 bg-[hsl(var(--raised))] p-4 shadow-lg" style={{ transform: `translate3d(${depth * -1.3}px, ${depth * 0.35}px, ${depth}px)` }}>
            {index === 2 && (
              <>
                <FileText className="size-5 text-primary" />
                {[90, 70, 85, 60, 80, 45].map((width, line) => <span key={line} className="mt-3 block h-1.5 rounded-full bg-foreground/15" style={{ width: `${width}%` }} />)}
                <span className="scan absolute inset-x-2 top-12 h-6 rounded-md border border-primary/60 bg-primary/20" />
              </>
            )}
          </div>
        ))}
      </div>
      <Chip Icon={Quote} className="bottom-12 left-3 sm:left-6">Answer, with source</Chip>
    </>
  )
}

/** A server rack in isometric view, lights on. */
function ServerScene() {
  return (
    <>
      <div className="iso relative size-36 [translate:0_28px]">
        {[0, 34, 68].map((height, index) => (
          <div key={height} className="slab absolute inset-0 rounded-2xl" style={{ transform: `translateZ(${height}px)` }}>
            <span className="absolute bottom-3 left-3 flex gap-1.5">
              {[0, 1, 2].map(led => <span key={led} className="led size-2 rounded-full bg-primary" style={{ animationDelay: `${(index * 3 + led) * -0.37}s` }} />)}
            </span>
            {index === 2 && <span className="absolute inset-0 flex items-center justify-center"><Database className="size-12 text-foreground/70" strokeWidth={1.5} /></span>}
          </div>
        ))}
      </div>
      <Chip Icon={Lock} className="right-3 top-8 sm:right-5">Backed up</Chip>
    </>
  )
}

/** Your tools with one gap, and the custom piece dropping into it. */
function CustomScene() {
  return (
    <>
      <div className="iso relative size-40 shrink-0 [translate:0_14px]">
        <Tile Icon={PhoneCall} className="left-0 top-0" />
        <Tile Icon={Database} className="right-0 top-0" />
        <Tile Icon={FileText} className="bottom-0 left-0" />
        <span className="absolute bottom-0 right-0 size-16 rounded-xl border-2 border-dashed border-primary/60 bg-primary/10" />
        <div className="absolute bottom-0 right-0 size-16 [transform-style:preserve-3d] [transform:translateZ(46px)]">
          <Tile Icon={Puzzle} live className="float inset-0" />
        </div>
      </div>
      <Chip Icon={Zap} className="right-3 top-8 [animation-delay:-2s] sm:right-5">Built for you</Chip>
    </>
  )
}

const scenes: Record<string, () => ReactNode> = {
  'phone-call': VoiceScene,
  workflow: WorkflowScene,
  send: LeadScene,
  database: KnowledgeScene,
  server: ServerScene,
  custom: CustomScene,
}

/** Decorative 3D scene for a service, chosen by its Sheet `icon_slug`. */
export function ServiceScene({ slug }: { slug: string | undefined }) {
  const Scene = slug ? scenes[slug.trim().toLowerCase()] : undefined
  return (
    <div aria-hidden="true" className="relative flex h-64 items-center justify-center overflow-hidden rounded-t-3xl border-b border-border bg-gradient-to-b from-primary/[0.13] to-transparent [perspective:900px]">
      {Scene ? <Scene /> : (
        <div className="iso"><span className="slab slab-live flex size-28 items-center justify-center rounded-3xl"><ServiceIcon slug={slug} className="size-12" /></span></div>
      )}
    </div>
  )
}
