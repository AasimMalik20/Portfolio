export type SiteCopy = Record<string, string>

/** Used when the Sheet has no SiteCopy tab or a key is blank. Sheet values always win. */
export const DEFAULT_SITE_COPY: SiteCopy = {
  site_title: 'Aasim Malik | AI Automation Engineer',
  site_description:
    'AI automation engineer building production n8n workflows, voice agents, WhatsApp automation and lead pipelines.',
  nav_services: 'Services',
  nav_work: 'Work',
  nav_process: 'Process',
  nav_about: 'About',
  work_heading: 'Selected work',
  process_heading: 'How I work',
  testimonials_heading: 'What clients say',
  education_heading: 'Education',
  certifications_heading: 'Certifications',
  case_challenge_label: 'The problem',
  case_solution_label: 'The solution',
  case_steps_label: 'How it works',
  case_challenges_label: 'What was hard',
  case_result_label: 'Result',
  case_stack_label: 'Built with',
  case_role_label: 'My role',
  view_case_study_label: 'Read the case study',
  work_more_label: 'See more projects',
  case_back_label: 'All work',
  case_next_label: 'Next case study',
  process_deliverable_label: 'You get:',
  contact_email_label: 'Email',
  contact_phone_label: 'Phone',
  contact_whatsapp_label: 'WhatsApp',
  contact_linkedin_label: 'LinkedIn',
  contact_github_label: 'GitHub',
  a11y_theme_toggle: 'Toggle light/dark theme',
  footer_copyright: '©',
}

/** Merge copy sources, later ones winning; blank values never replace a real one. */
export function resolveSiteCopy(...sources: Readonly<Record<string, string | undefined>>[]): SiteCopy {
  const copy: SiteCopy = { ...DEFAULT_SITE_COPY }
  for (const source of sources) {
    for (const [key, value] of Object.entries(source)) {
      if (value?.trim()) copy[key] = value
    }
  }
  return copy
}

export function getSiteCopyValue(
  copy: Readonly<Record<string, string>>,
  key: string,
): string | undefined {
  const value = copy[key]
  return typeof value === 'string' && value.trim() ? value : undefined
}
