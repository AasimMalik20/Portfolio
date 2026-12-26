export function CaseStudyStatus({ status }: { status?: string }) {
  if (!status) return null
  const live = status.toLowerCase() === 'live'
  return (
    <span className="inline-flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
      <span aria-hidden="true" className={`size-2 rounded-full ${live ? 'bg-primary' : 'border border-muted-foreground'}`} />
      {status}
    </span>
  )
}
