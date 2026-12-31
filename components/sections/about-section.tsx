import { Container } from "@/components/appui/container"
import { SectionHeading } from "@/components/appui/section-heading"
import { Reveal } from "@/components/appui/reveal"
import { StatGrid } from "@/components/appui/stat-grid"
import { ABOUT_PARAGRAPHS, SECTION_COPY, STATS, TRAITS } from "@/constant"
import { ANIMATION } from "@/config"

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <SectionHeading index="01" kicker="about" title={SECTION_COPY.aboutTitle} />

        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-5 md:col-span-7">
            <div className="mb-2 font-mono text-xs uppercase tracking-wider text-signal-ink-dim">
              <span className="text-signal-cyan">{"// "}</span>about.md
            </div>
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * ANIMATION.staggerStepSeconds}>
                <p className="leading-relaxed text-signal-ink-dim">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <div className="md:col-span-5">
            <Reveal>
              <StatGrid stats={STATS} />
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRAITS.map((trait, index) => (
            <Reveal key={trait.id} delay={index * ANIMATION.staggerStepSeconds}>
              <div className="border-l-2 border-signal-border-strong pl-4">
                <trait.icon className="mb-3 h-5 w-5 text-signal-amber" />
                <h3 className="font-medium text-signal-ink">{trait.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-signal-ink-dim">{trait.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
