"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/appui/status-badge"
import { NAV_ITEMS, IDENTITY } from "@/constant"
import { scrollToSection, cn } from "@/lib/utils"

export function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavigate = (id: string) => {
    scrollToSection(id)
    setIsOpen(false)
  }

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
              onClick={() => handleNavigate(item.id)}
              className="group font-mono text-sm text-signal-ink-dim transition-colors hover:text-signal-ink"
            >
              <span className="text-signal-cyan">./</span>
              {item.label}
              <span className="block h-px max-w-0 bg-signal-amber transition-all duration-300 group-hover:max-w-full" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <StatusBadge label="available" className="hidden lg:inline-flex" />
          <Button asChild variant="outline" size="sm" className="hidden gap-2 border-border font-mono text-xs sm:inline-flex">
            <a href={IDENTITY.resumePath} download={IDENTITY.resumeFileName} target="_blank" rel="noopener noreferrer">
              <Download className="h-3.5 w-3.5" />
              resume
            </a>
          </Button>
          <Button
            onClick={() => setIsOpen((prev) => !prev)}
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-b border-border bg-background md:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavigate(item.id)}
                    className={cn(
                      "w-full py-3 text-left font-mono text-sm text-signal-ink-dim transition-colors hover:text-signal-ink",
                    )}
                  >
                    <span className="text-signal-cyan">./</span>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
