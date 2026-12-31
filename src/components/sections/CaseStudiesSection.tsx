import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CaseStudyStatus } from '@/components/CaseStudyStatus'
import { InView } from '@/components/InView'
import { ShowMore } from '@/components/ShowMore'
import { Tilt } from '@/components/Tilt'
import { WorkflowDiagram } from '@/components/WorkflowDiagram'
import type { CaseStudy } from '@/lib/sheets'
import { selectCaseStudies } from '@/lib/portfolio-content'
import { getSiteCopyValue, type SiteCopy } from '@/lib/site-copy'

const VISIBLE = 4

interface CaseStudiesSectionProps {
  caseStudies: CaseStudy[]
  copy: SiteCopy
  sectionId?: string
}

export function CaseStudiesSection({ caseStudies, copy, sectionId = 'work' }: CaseStudiesSectionProps) {
  // Every card links to its own page, so a row without a slug has nowhere to go.
  const items = selectCaseStudies(caseStudies).filter(item => item.slug.trim())
  if (items.length === 0) return null

  return (
    <section id={sectionId} className="py-20">
      <div className="shell">
        <h2 className="section-heading">{getSiteCopyValue(copy, 'work_heading')}</h2>
        <ShowMore limit={VISIBLE} total={items.length} label={getSiteCopyValue(copy, 'work_more_label')} className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item, index) => (
            <li key={item.slug} className={index >= VISIBLE ? 'group-data-[open=false]/more:hidden' : undefined}>
              <Tilt className="h-full rounded-3xl">
                <Link
                  href={`/case-studies/${encodeURIComponent(item.slug)}`}
                  className="group relative flex h-full flex-col rounded-3xl border border-border bg-card transition-colors [transform-style:preserve-3d] hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <InView className="workflow-canvas flex h-40 items-center rounded-t-3xl border-b border-border px-4 [perspective:800px] sm:h-64 sm:px-6">
                    {item.image
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={item.image} alt="" loading="lazy" className="lean mx-auto h-4/5 rounded-xl object-cover shadow-lg" />
                      : <WorkflowDiagram slug={item.slug} placeholder className="lean w-full" />}
                  </InView>
                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                    <h3 className="text-balance text-xl font-semibold leading-snug tracking-tight">{item.title}</h3>
                    <p className="mt-2 line-clamp-2 leading-relaxed text-muted-foreground">{item.result || item.summary}</p>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-4 sm:pt-6">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                        {getSiteCopyValue(copy, 'view_case_study_label')}
                        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                      </span>
                      <CaseStudyStatus status={item.status} />
                    </div>
                  </div>
                </Link>
              </Tilt>
            </li>
          ))}
        </ShowMore>
      </div>
    </section>
  )
}
