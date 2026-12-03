import type { Project, ProjectCategory } from '@/types/project'

export interface ProjectFilter {
  query: string
  category: ProjectCategory | null
  technology: string | null
}

/** Case-insensitive search over title, summary, technologies, and categories. */
export function filterProjects(projects: Project[], filter: ProjectFilter) {
  const q = filter.query.trim().toLowerCase()
  return projects.filter((p) => {
    if (filter.category && !p.categories.includes(filter.category)) return false
    if (filter.technology && !p.technologies.includes(filter.technology))
      return false
    if (!q) return true
    return [p.title, p.summary, ...p.technologies, ...p.categories].some((s) =>
      s.toLowerCase().includes(q),
    )
  })
}
