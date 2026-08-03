import type { StatItem } from "@/types/portfolio"

interface StatGridProps {
  stats: StatItem[]
}

export function StatGrid({ stats }: StatGridProps) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.id} className="bg-signal-surface px-4 py-5 text-center">
          <dd className="font-mono text-xl font-semibold text-signal-amber md:text-2xl">{stat.value}</dd>
          <dt className="mt-1 font-mono text-[11px] uppercase tracking-wider text-signal-ink-dim">{stat.label}</dt>
        </div>
      ))}
    </dl>
  )
}
