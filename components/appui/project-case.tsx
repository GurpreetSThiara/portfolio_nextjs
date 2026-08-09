import { ArrowUpRight, Github } from "lucide-react"
import { Reveal } from "@/components/appui/reveal"
import { TagList } from "@/components/appui/tag-list"
import type { Project } from "@/types/portfolio"

interface ProjectCaseProps {
  project: Project
}

export function ProjectCase({ project }: ProjectCaseProps) {
  return (
    <Reveal className="border-t border-border py-12 first:border-t-0 first:pt-0 sm:py-16">
      <article className="grid gap-6 md:grid-cols-12 md:gap-10">
        <div className="order-2 flex items-center gap-4 md:order-1 md:col-span-3 md:flex-col md:items-start md:justify-between">
          <span className="font-mono text-4xl font-semibold text-signal-ink-faint sm:text-5xl md:text-6xl">{project.index}</span>
          <div className="font-mono text-xs text-signal-ink-dim">
            <div>{project.domain}</div>
            <div className="mt-1">{project.timeline}</div>
          </div>
        </div>

        <div className="order-1 space-y-5 sm:space-y-7 md:order-2 md:col-span-9">
          <div>
            <h3 className="text-2xl font-semibold text-signal-ink md:text-3xl">{project.name}</h3>
            <p className="mt-2 font-mono text-sm text-signal-amber">{project.tagline}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-wider text-signal-ink-dim">
                <span className="text-signal-cyan">{"// "}</span>problem
              </div>
              <p className="text-sm leading-relaxed text-signal-ink-dim">{project.problem}</p>
            </div>
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-wider text-signal-ink-dim">
                <span className="text-signal-cyan">{"// "}</span>solution
              </div>
              <p className="text-sm leading-relaxed text-signal-ink">{project.solution}</p>
            </div>
          </div>

          <ul className="grid gap-2.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-sm text-signal-ink-dim">
                <span className="text-signal-green">✓</span>
                {feature}
              </li>
            ))}
          </ul>

          <TagList tags={project.tech} />

          <div className="flex flex-wrap gap-6 pt-1 font-mono text-sm">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-signal-ink transition-colors hover:text-signal-amber"
            >
              open ./live
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-signal-ink-dim transition-colors hover:text-signal-ink"
            >
              view ./source
              <Github className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
