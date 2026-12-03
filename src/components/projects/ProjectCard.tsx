import { Link } from 'react-router'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { GitHubIcon } from '@/components/shared/BrandIcons'
import { SkillBadge } from '@/components/shared/SkillBadge'
import type { Project } from '@/types/project'

const MAX_TECH = 5

export function ProjectCard({ project }: { project: Project }) {
  const extraTech = project.technologies.length - MAX_TECH

  return (
    <article className="group bg-background-secondary focus-within:border-primary/60 hover:border-primary/60 relative flex h-full flex-col rounded-xl border p-6 transition-colors">
      <p className="text-primary text-xs font-medium tracking-wide uppercase">
        {project.categories.join(' · ')}
      </p>

      <h2 className="mt-2 text-xl font-semibold">
        {/* Stretched link: the whole card opens the detail page. */}
        <Link
          to={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none"
        >
          {project.title}
        </Link>
      </h2>

      <p className="text-muted-foreground mt-2 flex-1">{project.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
        {project.technologies.slice(0, MAX_TECH).map((t) => (
          <li key={t}>
            <SkillBadge>{t}</SkillBadge>
          </li>
        ))}
        {extraTech > 0 && (
          <li>
            <SkillBadge>+{extraTech}</SkillBadge>
          </li>
        )}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4 border-t pt-4 text-sm">
        <span className="text-foreground inline-flex items-center gap-1 font-medium">
          View details
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        {/* z-10 keeps these links clickable above the stretched link. */}
        <div className="relative z-10 flex items-center gap-3">
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className="text-muted-foreground hover:text-foreground"
            >
              <GitHubIcon className="size-4" />
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
            >
              Live
              <ExternalLink className="size-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
