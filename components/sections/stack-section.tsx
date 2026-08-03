import { Container } from "@/components/appui/container"
import { SectionHeading } from "@/components/appui/section-heading"
import { Reveal } from "@/components/appui/reveal"
import { SKILL_GROUPS } from "@/constant"

export default function StackSection() {
  return (
    <section id="stack" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading index="02" kicker="stack" title="The toolbox." />

        <Reveal>
          <div className="border border-border bg-signal-surface font-mono text-sm">
            <div className="flex items-center justify-between border-b border-border px-5 py-3 text-xs text-signal-ink-dim">
              <span>package.json</span>
              <span className="text-signal-ink-faint">dependencies</span>
            </div>
            <div className="space-y-3 p-5 sm:p-6">
              <div className="text-signal-ink-dim">{"{"}</div>
              {SKILL_GROUPS.map((group, groupIndex) => (
                <div key={group.id} className="pl-5">
                  <span className="text-signal-cyan">&quot;{group.label}&quot;</span>
                  <span className="text-signal-ink-dim">: [</span>
                  <div className="flex flex-wrap gap-x-2 gap-y-1.5 py-1.5 pl-5">
                    {group.items.map((item, itemIndex) => (
                      <span key={item} className="text-signal-ink">
                        &quot;{item}&quot;
                        {itemIndex < group.items.length - 1 && <span className="text-signal-ink-dim">,</span>}
                      </span>
                    ))}
                  </div>
                  <span className="text-signal-ink-dim">]{groupIndex < SKILL_GROUPS.length - 1 ? "," : ""}</span>
                </div>
              ))}
              <div className="text-signal-ink-dim">{"}"}</div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
