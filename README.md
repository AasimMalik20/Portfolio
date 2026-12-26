# Aasim Malik Portfolio

Next.js portfolio content is read server-side from a private Google Sheet.

## Google Sheets setup

1. Enable the Google Sheets API in a Google Cloud project and create a service account.
2. Share the spreadsheet with the service-account email as a Viewer.
3. Copy the required values from `.env.example` to `.env.local`. Keep the private key secret; do not commit `.env.local` or service-account key files.
4. For Firebase App Hosting, configure `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, and `GOOGLE_PRIVATE_KEY` as runtime secrets/environment variables. Configure `REVALIDATE_SECRET` as well if using the on-edit webhook.

The homepage displays usable rows from the Projects, CaseStudies, Experience, Skills, Certifications, Services, Testimonials, Posts, Stack, and Process tabs. The tools keyboard combines the Skills and Stack tabs: every visible skill appears, plus any stack tool that Skills does not already name. Experience and Education rows are read but not shown. Rows marked `visible=FALSE` are hidden; blank visibility values remain visible. Projects can appear alongside linked case studies, and the Sheet's visible column can be used to hide duplicates. Posts appear when the Posts tab has rows or a Reddit username is configured. Empty sections are omitted, and Sheet data is cached for five minutes. See the [Sheets design](./docs/superpowers/specs/2026-11-10-sheets-portfolio-design.md) for tab columns and the [Apps Script webhook](./apps-script/onEdit.js) for optional on-edit revalidation.

## CMS copy and contact schema

The optional `SiteCopy` tab is a key/value table with `key`, `value`, and an optional `visible` column (`FALSE` hides a row). It overrides the built-in labels and headings in `src/lib/site-copy.ts`; anything missing or blank uses the default there. `seo_title`, `seo_description`, and `work_heading` in `Settings` also override those defaults. Set the public origin with `site_url` in `Settings`.

Each `CaseStudies` row with a `slug` gets a page at `/case-studies/<slug>`, built from its `problem`, `solution`, `how_it_works`, `challenges`, `result`, `stack`, `role`, and `status` columns. Put one step per line in `how_it_works` and `challenges`. The small workflow diagrams are defined per slug in `src/components/WorkflowDiagram.tsx`.

The `Contact` tab is also a key/value table and supports the optional `visible` column. `audit_call_url` and `intro_call_url` are separate visibility-aware keys:

| Key | Initial value for the Sheet |
| --- | --- |
| `audit_call_url` | `https://cal.com/aasim-malik/audit` |
| `intro_call_url` | `https://cal.com/aasim-malik/intro-chat` |
| `max_project_capacity` | `5` (example; set your real maximum) |
| `current_projects` | `2` (example; set your active project count) |

These URLs are initial values for the user to enter in the Sheet. They are not application defaults. The app reads Sheet data in this CMS; it does not write back to Google Sheets.
The capacity rows are optional. When configured, set both values to whole-number counts; the navbar displays `current_projects/max_project_capacity` spots booked. If omitted, it says “Now booking workflow audits”; invalid or partial counts show a neutral configuration warning. Blank `visible` values remain visible, or use `TRUE` explicitly. The navbar uses `audit_call_url` first for the Workflow audit CTA (falling back to legacy `booking_url`) and keeps `intro_call_url` separate for Intro chat.

## Development

```sh
npm run dev
npm run typecheck
npm run build
```
