import { Reveal } from "@/components/appui/reveal"

interface SectionHeadingProps {
  index: string
  kicker: string
  title: string
  description?: string
}

export function SectionHeading({ index, kicker, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-16">
      <div className="mb-5 flex items-center gap-3 font-mono text-sm text-signal-ink-dim">
        <span className="text-signal-amber">{index}</span>
        <span className="h-px w-10 bg-signal-border-strong" />
        <span>{kicker}</span>
      </div>
      <h2 className="text-4xl font-semibold tracking-tight text-signal-ink md:text-6xl">{title}</h2>
      {description && (
        <p className="mt-5 max-w-2xl text-pretty font-mono text-sm leading-relaxed text-signal-ink-dim">
          {description}
        </p>
      )}
    </Reveal>
  )
}
