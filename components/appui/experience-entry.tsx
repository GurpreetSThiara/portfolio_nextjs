import { Reveal } from "@/components/appui/reveal"
import { StatusBadge } from "@/components/appui/status-badge"
import { TagList } from "@/components/appui/tag-list"
import type { ExperienceEntry as ExperienceEntryType } from "@/types/portfolio"

interface ExperienceEntryProps {
  entry: ExperienceEntryType
}

export function ExperienceEntry({ entry }: ExperienceEntryProps) {
  return (
    <Reveal className="border-t border-border py-10 first:border-t-0 first:pt-0">
      <article className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="font-mono text-xs text-signal-cyan">#{entry.hash}</div>
          <div className="mt-2 font-mono text-xs text-signal-ink-dim">{entry.period}</div>
          <div className="font-mono text-xs text-signal-ink-dim">{entry.location}</div>
          {entry.status === "current" && <StatusBadge label="current role" className="mt-3" />}
        </div>

        <div className="space-y-5 md:col-span-9">
          <div>
            <h3 className="text-xl font-semibold text-signal-ink">{entry.company}</h3>
            <div className="mt-2 space-y-1.5">
              {entry.roles.map((role) => (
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
