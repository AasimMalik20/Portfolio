import type { ProofItem } from '@/lib/sheets'

export function ProofSection({ items }: { items: ProofItem[] }) {
  if (items.length === 0) return null
  return (
    <section className="py-12" aria-label="Results">
      <ul className="shell grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(item => {
          const label = <span className="mt-2 block text-pretty text-muted-foreground">{item.label}</span>
          return (
            <li key={item.label} className="border-t-2 border-primary pt-5">
              <strong className="block text-4xl font-bold tracking-tight [font-stretch:115%]">{item.value}</strong>
              {item.source_url
                ? <a href={item.source_url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{label}</a>
                : label}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
