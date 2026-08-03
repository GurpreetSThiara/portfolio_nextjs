import { cn } from "@/lib/utils"

interface TagListProps {
  tags: string[]
  className?: string
}

export function TagList({ tags, className }: TagListProps) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-sm border border-border bg-signal-surface px-2.5 py-1 font-mono text-xs text-signal-ink-dim"
        >
          <span className="text-signal-cyan">--</span>
          {tag}
        </li>
      ))}
    </ul>
  )
}
