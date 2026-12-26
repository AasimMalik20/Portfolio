import type { SettingsData, Skill, StackItem } from '@/lib/sheets'
import { mergeTools } from '@/lib/portfolio-content'
import { getIconPath } from '@/lib/tool-icons'
import { ToolKeyboard, type Tool } from './ToolKeyboard'

export function StackSection({ stack, skills, settings }: { stack: StackItem[]; skills: Skill[]; settings: SettingsData }) {
  const heading = settings.stack_heading?.trim()
  const tools: Tool[] = mergeTools(skills, stack).map(tool => ({
    name: tool.name.trim(),
    category: tool.category.trim(),
    icon: getIconPath(tool.icon_slug),
    level: 'level' in tool ? tool.level : undefined,
    years: 'years' in tool ? tool.years : undefined,
  }))
  if (tools.length === 0 || !heading) return null

  return (
    <section id="stack" className="py-20">
      <div className="shell">
        <ToolKeyboard heading={heading} tools={tools} />
      </div>
    </section>
  )
}
