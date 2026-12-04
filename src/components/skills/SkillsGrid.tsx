import { Link } from 'react-router'
import {
  ArrowRight,
  Brain,
  Code,
  Database,
  HardDrive,
  LayoutTemplate,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { projects } from '@/data/projects'
import { cn } from '@/lib/utils'
import { evidenceCount, getSkillEvidence } from '@/lib/skillEvidence'
import type { Skill, SkillCategory } from '@/types/skill'

const categoryIcons: Record<SkillCategory, LucideIcon> = {
  'Programming Languages': Code,
  'Frontend Development': LayoutTemplate,
  'Backend Development': Server,
  Databases: Database,
  'Mobile Development': Smartphone,
  'Developer Tools': Wrench,
  Cybersecurity: ShieldCheck,
  Networking: Network,
  'IT Infrastructure': HardDrive,
  'Artificial Intelligence': Brain,
}

// Skills that exist as a technology filter on the Projects page.
const projectTechnologies = new Set(projects.flatMap((p) => p.technologies))

interface SkillsGridProps {
  groups: { category: SkillCategory; skills: Skill[] }[]
  selected: string | null
  onSelect: (name: string | null) => void
}

export function SkillsGrid({ groups, selected, onSelect }: SkillsGridProps) {
  return (
    // Cards in a row share a height so rows look even. While a skill is open,
    // top-align instead so its neighbor doesn't stretch into a tall empty card.
    <ul className={cn('grid gap-6 md:grid-cols-2', selected && 'items-start')}>
      {groups.map(({ category, skills }) => {
        const Icon = categoryIcons[category]
        const active = skills.find((s) => s.name === selected)
        const panelId = `skill-panel-${category.replace(/\W+/g, '-')}`
        return (
          <li
            key={category}
            className="bg-background-secondary rounded-xl border p-6"
          >
            <h2 className="flex items-center gap-2.5 text-lg font-semibold">
              <Icon className="text-primary size-5" aria-hidden="true" />
              {category}
            </h2>

            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => {
                const isActive = skill.name === selected
                return (
                  <li key={skill.name}>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={isActive ? panelId : undefined}
                      onClick={() => onSelect(isActive ? null : skill.name)}
                      className={cn(
                        'rounded-md border px-2.5 py-1 font-mono text-sm transition-colors',
                        isActive
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground',
                      )}
                    >
                      {skill.name}
                    </button>
                  </li>
                )
              })}
            </ul>

            {active && (
              <EvidencePanel
                id={panelId}
                skill={active}
                showProjectsLink={projectTechnologies.has(active.name)}
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}

function EvidencePanel({
  id,
  skill,
  showProjectsLink,
}: {
  id: string
  skill: Skill
  showProjectsLink: boolean
}) {
  const evidence = getSkillEvidence(skill)
  const total = evidenceCount(evidence)

  return (
    <div id={id} className="mt-5 border-t pt-5">
      <p className="text-sm font-medium">
        Where I’ve used {skill.name}
        <span className="text-muted-foreground font-normal">
          {' '}
          · {total} {total === 1 ? 'source' : 'sources'}
        </span>
      </p>

      <div className="mt-3 space-y-4 text-sm">
        <EvidenceList
          title="Experience"
          items={evidence.experience.map((e) => ({
            key: e.id,
            to: `/experience#${e.id}`,
            label: e.position,
            detail: e.employer,
          }))}
        />
        <EvidenceList
          title="Projects"
          items={evidence.projects.map((p) => ({
            key: p.slug,
            to: `/projects/${p.slug}`,
            label: p.title,
          }))}
        />
        <EvidenceList
          title="Coursework"
          items={evidence.courses.map((c) => ({
            key: c.slug,
            to: `/coursework/${c.slug}`,
            label: `${c.code}: ${c.title}`,
          }))}
        />
        <EvidenceList
          title="Certifications"
          items={evidence.certifications.map((c) => ({
            key: c.name,
            to: '/about#certifications',
            label: c.name,
            detail: c.issuer,
          }))}
        />
      </div>

      {showProjectsLink && evidence.projects.length > 1 && (
        <Link
          to={`/projects?tech=${encodeURIComponent(skill.name)}`}
          className="text-primary mt-4 inline-flex items-center gap-1 text-sm font-medium hover:underline"
        >
          Browse {skill.name} projects
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

function EvidenceList({
  title,
  items,
}: {
  title: string
  items: { key: string; to: string; label: string; detail?: string }[]
}) {
  if (items.length === 0) return null
  return (
    <div>
      <h3 className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
        {title}
      </h3>
      <ul className="mt-1.5 space-y-1">
        {items.map((item) => (
          <li key={item.key}>
            <Link to={item.to} className="hover:text-primary hover:underline">
              {item.label}
            </Link>
            {item.detail && (
              <span className="text-muted-foreground"> · {item.detail}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
