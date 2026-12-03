export const projectCategories = [
  'Cybersecurity',
  'Full-Stack Development',
  'Frontend Development',
  'Mobile Development',
  'Game Development',
  'Artificial Intelligence',
  'Academic Projects',
  'Automation',
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export interface ProjectLinks {
  /** Source code (GitHub/GitLab). */
  repo?: string
  /** Live demo or deployed site. */
  live?: string
  docs?: string
}

export interface ProjectImage {
  /** Path under public/, e.g. "projects/campuspulse-home.png" (no leading slash). */
  src: string
  alt: string
}

export interface Project {
  /** URL segment: /projects/<slug> */
  slug: string
  title: string
  /** One or two sentences shown on cards and as the detail overview. */
  summary: string
  categories: ProjectCategory[]
  technologies: string[]
  features: string[]
  /** Where it was built, e.g. a course. */
  context?: string
  featured: boolean
  links: ProjectLinks
  // Optional detail-page sections; each is hidden when empty.
  problem?: string
  solution?: string
  contributions?: string[]
  challenges?: string[]
  lessons?: string[]
  images?: ProjectImage[]
}
