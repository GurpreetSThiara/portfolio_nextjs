import { Container } from "@/components/appui/container"
import { SectionHeading } from "@/components/appui/section-heading"
import { ProjectCase } from "@/components/appui/project-case"
import { PROJECTS } from "@/constant"

export default function ProjectsSection() {
  return (
    <section id="work" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          index="04"
          kicker="work"
          title="Selected case studies."
          description="Three problems, three shipped solutions — not screenshots with a tag list."
        />

        <div>
          {PROJECTS.map((project) => (
            <ProjectCase key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  )
}
