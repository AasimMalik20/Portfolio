import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { CaseStudyStatus } from '@/components/CaseStudyStatus'
import { InView } from '@/components/InView'
import { WorkflowDiagram } from '@/components/WorkflowDiagram'
import { ThemeToggleButton } from '@/components/theme-toggle-button'
import { Button } from '@/components/ui/button'
import { isValidHttpUrl, selectCaseStudies } from '@/lib/portfolio-content'
import { fetchAllSheetData } from '@/lib/sheets'
import { getSiteCopyValue } from '@/lib/site-copy'

export const revalidate = 300

type Props = { params: Promise<{ slug: string }> }

async function load(params: Props['params']) {
  const { slug } = await params
  const data = await fetchAllSheetData()
  const all = selectCaseStudies(data.caseStudies).filter(item => item.slug.trim())
  const index = all.findIndex(item => item.slug === decodeURIComponent(slug))
  return { data, study: all[index], next: all.length > 1 ? all[(index + 1) % all.length] : undefined }
}

export async function generateStaticParams() {
  const { caseStudies } = await fetchAllSheetData()
  return selectCaseStudies(caseStudies).filter(item => item.slug.trim()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { study, data } = await load(params)
  if (!study) return {}
  const title = data.settings.name ? `${study.title} | ${data.settings.name}` : study.title
  const url = `/case-studies/${encodeURIComponent(study.slug)}`
  return {
    title,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { type: 'article', title, description: study.summary, url },
    twitter: { card: 'summary_large_image', title, description: study.summary },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { data, study, next } = await load(params)
  if (!study) notFound()

  const { settings, siteCopy: copy } = data
  const label = (key: string) => getSiteCopyValue(copy, key)
  const bookingUrl = settings.audit_url?.trim() || settings.intro_url?.trim()
  const ctaText = settings.contact_cta_text?.trim()

  return (
    <div className="min-h-screen">
      <header className="shell flex h-20 items-center justify-between">
        <Link href="/#work" className="inline-flex items-center gap-2 rounded-sm text-sm font-medium hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ArrowLeft aria-hidden="true" className="size-4" />{label('case_back_label')}
        </Link>
        <ThemeToggleButton copy={copy} />
      </header>

      <main>
        <article className="shell pb-20 pt-10">
          <CaseStudyStatus status={study.status} />
          <h1 className="mt-4 max-w-4xl text-balance text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.1]">{study.title}</h1>
          <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-muted-foreground">{study.summary}</p>

          <InView className="workflow-canvas mt-10 rounded-3xl border border-border bg-card px-4 py-8 empty:hidden sm:px-10">
            <WorkflowDiagram slug={study.slug} className="mx-auto w-full max-w-3xl" />
          </InView>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-20">
            <div className="max-w-[65ch] space-y-12 leading-relaxed">
              {study.problem && <Block heading={label('case_challenge_label')}><p>{study.problem}</p></Block>}
              {study.solution && <Block heading={label('case_solution_label')}><p>{study.solution}</p></Block>}
              {study.how_it_works.length > 0 && (
                <Block heading={label('case_steps_label')}>
                  <ol>
                    {study.how_it_works.map((step, index) => (
                      <li key={step} className="relative flex gap-5 pb-6 last:pb-0">
                        {index < study.how_it_works.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-4 top-8 w-px bg-border" />}
                        <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-sm font-medium tabular-nums text-primary">{index + 1}</span>
                        <p className="pt-0.5">{step}</p>
                      </li>
                    ))}
                  </ol>
                </Block>
              )}
              {study.challenges.length > 0 && (
                <Block heading={label('case_challenges_label')}>
                  <ul className="list-disc space-y-3 pl-5 marker:text-primary">
                    {study.challenges.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </Block>
              )}
            </div>

            <aside className="order-first space-y-8 self-start lg:sticky lg:top-10 lg:order-none">
              {study.result && <Block small heading={label('case_result_label')}><p className="font-medium leading-relaxed">{study.result}</p></Block>}
              {study.role && <Block small heading={label('case_role_label')}><p className="text-sm leading-relaxed text-muted-foreground">{study.role}</p></Block>}
              {study.stack.length > 0 && (
                <Block small heading={label('case_stack_label')}>
                  <ul className="flex flex-wrap gap-2">
                    {study.stack.map(tool => <li key={tool} className="rounded-md bg-secondary px-2.5 py-1 text-sm">{tool}</li>)}
                  </ul>
                </Block>
              )}
              {isValidHttpUrl(study.url) && (
                <a href={study.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline">
                  Visit project<ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              )}
            </aside>
          </div>
        </article>

        <div className="border-t border-border">
          <div className="shell flex flex-col gap-10 py-14 md:flex-row md:items-center md:justify-between">
            {next && (
              <Link href={`/case-studies/${encodeURIComponent(next.slug)}`} className="group max-w-lg rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="text-sm text-muted-foreground">{label('case_next_label')}</span>
                <span className="mt-1 block text-balance text-lg font-medium group-hover:text-primary">
                  {next.title}<ArrowRight aria-hidden="true" className="ml-2 inline size-4" />
                </span>
              </Link>
            )}
            {bookingUrl && ctaText && <Button size="lg" asChild><a href={bookingUrl} target="_blank" rel="noopener noreferrer">{ctaText}</a></Button>}
          </div>
        </div>
      </main>
    </div>
  )
}

function Block({ heading, small = false, children }: { heading?: string; small?: boolean; children: React.ReactNode }) {
  return (
    <section>
      {heading && <h2 className={small ? 'mb-2 text-sm text-muted-foreground' : 'mb-4 text-2xl font-semibold tracking-tight'}>{heading}</h2>}
      {children}
    </section>
  )
}
