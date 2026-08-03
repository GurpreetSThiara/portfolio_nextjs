import { ArrowUpRight } from "lucide-react"
import { SOCIAL_LINKS } from "@/constant"
import { cn } from "@/lib/utils"

interface SocialLinksProps {
  variant?: "cards" | "inline"
  className?: string
}

export function SocialLinks({ variant = "cards", className }: SocialLinksProps) {
  if (variant === "inline") {
    return (
      <ul className={cn("flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm", className)}>
        {SOCIAL_LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal-ink-dim transition-colors hover:text-signal-amber"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className={cn("grid grid-cols-1 gap-3 sm:grid-cols-3", className)}>
      {SOCIAL_LINKS.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-sm border border-border bg-signal-surface p-4 transition-colors hover:border-signal-amber/40 hover:bg-signal-surface-hover"
          >
            <span className="min-w-0">
              <span className="block font-mono text-sm font-medium text-signal-ink">{link.label}</span>
              <span className="block truncate font-mono text-xs text-signal-ink-dim">{link.handle}</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-signal-ink-dim transition-colors group-hover:text-signal-amber" />
          </a>
        </li>
      ))}
    </ul>
  )
}
