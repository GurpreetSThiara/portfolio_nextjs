import { cn } from "@/lib/utils"

interface CursorBlinkProps {
  className?: string
}

export function CursorBlink({ className }: CursorBlinkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block h-[0.9em] w-[0.5em] translate-y-[0.1em] animate-blink bg-signal-amber", className)}
    />
  )
}
