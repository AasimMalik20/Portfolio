import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { CaseStudiesSection } from './CaseStudiesSection'
import { flows, WorkflowDiagram } from '@/components/WorkflowDiagram'

const study = { client: '', summary: 'Summary', tags: [], how_it_works: [], challenges: [], stack: [] }

it('links each case study to its page and skips rows without a slug', () => {
  const markup = renderToStaticMarkup(
    <CaseStudiesSection
      copy={{ work_heading: 'Selected work' }}
      caseStudies={[
        { ...study, order: 1, slug: 'ai-booking-system', title: 'First' },
        { ...study, order: 2, slug: 'second', title: 'Second' },
        { ...study, order: 3, slug: '', title: 'No page' },
      ]}
    />,
  )
  expect(markup).toContain('href="/case-studies/ai-booking-system"')
  expect(markup).toContain('href="/case-studies/second"')
  expect(markup).not.toContain('No page')
})

it('never shows a made-up labelled diagram for an unknown case study', () => {
  expect(renderToStaticMarkup(<WorkflowDiagram slug="unknown" />)).toBe('')
  expect(renderToStaticMarkup(<WorkflowDiagram slug="ai-booking-system" />)).toContain('AI agents')
})

it('only wires nodes that exist, and never leaves a node unconnected', () => {
  for (const [slug, { nodes, edges }] of Object.entries(flows)) {
    const wired = new Set(edges.flatMap(([from, to]) => [from, to]))
    expect([...wired].sort(), slug).toEqual(nodes.map((_, index) => index))
  }
})
