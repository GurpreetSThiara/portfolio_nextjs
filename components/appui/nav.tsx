"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/appui/status-badge"
import { NAV_ITEMS, IDENTITY, STATUS_LABELS } from "@/constant"
import { scrollToSection } from "@/lib/utils"

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button
          onClick={() => scrollToSection("hero")}
          className="font-mono text-sm text-signal-ink transition-colors hover:text-signal-amber"
        >
          gurpreet<span className="text-signal-ink-dim">@</span>thiara
          <span className="text-signal-ink-dim">:~$</span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="group font-mono text-sm text-signal-ink-dim transition-colors hover:text-signal-ink"
            >
              <span className="text-signal-cyan">./</span>
              {item.label}
              <span className="block h-px max-w-0 bg-signal-amber transition-all duration-300 group-hover:max-w-full" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <StatusBadge label={STATUS_LABELS.online} className="hidden lg:inline-flex" />
          <Button asChild variant="outline" size="sm" className="hidden gap-2 border-border font-mono text-xs sm:inline-flex">
            <a href={IDENTITY.resumePath} download={IDENTITY.resumeFileName} target="_blank" rel="noopener noreferrer">
              <Download className="h-3.5 w-3.5" />
              resume
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
