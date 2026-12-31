import { Container } from "@/components/appui/container"
import { SectionHeading } from "@/components/appui/section-heading"
import { ProjectCase } from "@/components/appui/project-case"
import { PROJECTS, SECTION_COPY } from "@/constant"

export default function ProjectsSection() {
  return (
    <section id="work" className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          index="04"
          kicker="work"
          title="Selected case studies."
          description={SECTION_COPY.workDescription}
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
