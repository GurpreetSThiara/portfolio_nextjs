import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  label: string
  className?: string
}

export function StatusBadge({ label, className }: StatusBadgeProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-xs text-signal-ink-dim", className)}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-green/60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-green" />
      </span>
      {label}
    </span>
  )
}
