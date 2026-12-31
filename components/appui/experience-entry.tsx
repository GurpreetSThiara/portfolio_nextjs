import { Reveal } from "@/components/appui/reveal"
import { StatusBadge } from "@/components/appui/status-badge"
import { TagList } from "@/components/appui/tag-list"
import type { ExperienceEntry as ExperienceEntryType } from "@/types/portfolio"

interface ExperienceEntryProps {
  entry: ExperienceEntryType
}

export function ExperienceEntry({ entry }: ExperienceEntryProps) {
  return (
    <Reveal className="border-t border-border py-8 first:border-t-0 first:pt-0 sm:py-10">
      <article className="grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="order-2 md:order-1 md:col-span-3">
          <div className="font-mono text-xs text-signal-cyan">#{entry.hash}</div>
          <div className="mt-2 font-mono text-xs text-signal-ink-dim">{entry.period}</div>
          <div className="font-mono text-xs text-signal-ink-dim">{entry.location}</div>
          {entry.badge && <StatusBadge label={entry.badge} className="mt-3" />}
        </div>

        <div className="order-1 space-y-5 md:order-2 md:col-span-9">
          <div>
            <h3 className="text-xl font-semibold text-signal-ink">{entry.title}</h3>
            {entry.subtitle && <p className="mt-2 font-mono text-sm text-signal-amber">{entry.subtitle}</p>}
            <div className="mt-2 space-y-1.5">
              {entry.roles?.map((role) => (
                <div key={role.title} className="flex flex-wrap items-center gap-2 font-mono text-sm text-signal-ink-dim">
                  <span className={role.isCurrent ? "text-signal-green" : "text-signal-ink-faint"}>●</span>
                  <span className="text-signal-ink">{role.title}</span>
                  <span className="text-signal-ink-faint">— {role.period}</span>
                </div>
              ))}
            </div>
          </div>

          <ul className="grid gap-2.5 sm:grid-cols-2">
            {entry.summary.map((line) => (
              <li key={line} className="flex gap-2.5 text-sm leading-relaxed text-signal-ink-dim">
                <span className="text-signal-ink-faint">-</span>
                {line}
              </li>
            ))}
          </ul>

          <TagList tags={entry.tech} />
        </div>
      </article>
    </Reveal>
  )
}
