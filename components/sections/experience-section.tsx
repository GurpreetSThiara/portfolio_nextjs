import { Container } from "@/components/appui/container"
import { SectionHeading } from "@/components/appui/section-heading"
import { ExperienceEntry } from "@/components/appui/experience-entry"
import { EXPERIENCE } from "@/constant"

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading index="03" kicker="experience" title="Career, as a commit log." />

        <div>
          {EXPERIENCE.map((entry) => (
            <ExperienceEntry key={entry.id} entry={entry} />
          ))}
        </div>
      </Container>
    </section>
  )
}
