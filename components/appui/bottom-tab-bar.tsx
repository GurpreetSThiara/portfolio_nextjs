"use client"

import { BOTTOM_TAB_ITEMS } from "@/constant"
import { useActiveSection } from "@/hooks/use-active-section"
import { scrollToSection, cn } from "@/lib/utils"

const TAB_IDS = BOTTOM_TAB_ITEMS.map((item) => item.id)

export function BottomTabBar() {
  const activeId = useActiveSection(TAB_IDS)

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-4">
        {BOTTOM_TAB_ITEMS.map((item) => {
          const isActive = activeId === item.id
          return (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex w-full flex-col items-center gap-1 py-3 font-mono text-[10px] uppercase tracking-wide transition-colors",
                  isActive ? "text-signal-amber" : "text-signal-ink-dim",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
