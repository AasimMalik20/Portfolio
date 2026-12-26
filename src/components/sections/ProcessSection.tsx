import type { ProcessStep } from '@/lib/sheets'
import { getSiteCopyValue, type SiteCopy } from '@/lib/site-copy'
import { sortBySheetOrder } from '@/lib/portfolio-content'
import { ProcessClient } from './ProcessClient'

interface ProcessSectionProps {
  process: ProcessStep[]
  copy: SiteCopy
}

export function ProcessSection({ process, copy }: ProcessSectionProps) {
  if (process.length === 0) return null

  return (
    <section id="process" className="py-20">
      <div className="shell">
        <h2 className="section-heading">{getSiteCopyValue(copy, 'process_heading')}</h2>
        <ProcessClient steps={sortBySheetOrder(process)} deliverableLabel={getSiteCopyValue(copy, 'process_deliverable_label')} />
      </div>
    </section>
  )
}
