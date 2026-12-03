import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { m } from 'motion/react'
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GitHubIcon } from '@/components/shared/BrandIcons'
import { SkillBadge } from '@/components/shared/SkillBadge'
import { getProject } from '@/data/projects'
import { usePageTitle } from '@/hooks/usePageTitle'
import NotFound from '@/pages/NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  usePageTitle(project?.title ?? 'Project not found')

  if (!project) return <NotFound />

  const { links } = project

  return (
    <m.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20"
    >
      <Link
        to="/projects"
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 rounded-md text-sm"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> All projects
      </Link>

      <header className="mt-8">
        <p className="text-primary text-sm font-medium tracking-wide uppercase">
          {project.categories.join(' · ')}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        {project.context && (
          <p className="text-muted-foreground mt-3 font-mono text-sm">
            {project.context}
          </p>
        )}
        <p className="text-muted-foreground mt-5 max-w-3xl text-lg">
          {project.summary}
        </p>

        {(links.live || links.repo || links.docs) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {links.live && (
              <Button asChild>
                <a href={links.live} target="_blank" rel="noopener noreferrer">
                  View live <ExternalLink />
                </a>
              </Button>
            )}
            {links.repo && (
              <Button variant="outline" asChild>
                <a href={links.repo} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon /> Source code
                </a>
              </Button>
            )}
            {links.docs && (
              <Button variant="outline" asChild>
                <a href={links.docs} target="_blank" rel="noopener noreferrer">
                  <BookOpen /> Documentation
                </a>
              </Button>
            )}
          </div>
        )}
      </header>

      <div className="mt-14 space-y-12">
        <Section title="Technologies">
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li key={t}>
                <SkillBadge className="px-2.5 py-1 text-sm">{t}</SkillBadge>
              </li>
            ))}
          </ul>
        </Section>

        {project.problem && (
          <Section title="Problem">
            <p className="text-muted-foreground">{project.problem}</p>
          </Section>
        )}
        {project.solution && (
          <Section title="Solution">
            <p className="text-muted-foreground">{project.solution}</p>
          </Section>
        )}

        <BulletSection title="Features" items={project.features} />
        <BulletSection title="My Contributions" items={project.contributions} />
        <BulletSection title="Challenges" items={project.challenges} />
        <BulletSection title="Lessons Learned" items={project.lessons} />

        {project.images && project.images.length > 0 && (
          <Section title="Screenshots">
            <div className="grid gap-4 sm:grid-cols-2">
              {project.images.map((img) => {
                const src = `${import.meta.env.BASE_URL}${img.src}`
                return (
                  // Uniform 16:9 frames so tall phone screenshots don't dominate;
                  // each opens at full size in a new tab.
                  <a
                    key={img.src}
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-background-secondary hover:border-primary/60 block aspect-video overflow-hidden rounded-lg border p-2 transition-colors"
                  >
                    <img
                      src={src}
                      alt={img.alt}
                      loading="lazy"
                      className="size-full object-contain"
                    />
                    <span className="sr-only">
                      (opens full size in a new tab)
                    </span>
                  </a>
                )
              })}
            </div>
          </Section>
        )}
      </div>
    </m.article>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function BulletSection({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null
  return (
    <Section title={title}>
      <ul className="text-muted-foreground marker:text-primary space-y-2">
        {items.map((item) => (
          <li key={item} className="ml-5 list-disc pl-1">
            {item}
          </li>
        ))}
      </ul>
    </Section>
  )
}
