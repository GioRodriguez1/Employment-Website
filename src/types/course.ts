export const courseSubjects = [
  'Computer Science',
  'Mathematics',
  'Statistics',
  'Philosophy',
] as const

export type CourseSubject = (typeof courseSubjects)[number]

export interface Course {
  /** URL segment: /coursework/<slug> */
  slug: string
  /** Catalog number, e.g. "CS 400". */
  code: string
  title: string
  subject: CourseSubject
  /** Term for a course not yet taken, e.g. "Spring 2027". Omit once completed. */
  upcoming?: string
  /** One or two sentences shown on cards and as the detail overview. */
  description: string
  topics: string[]
  /** Languages, frameworks, and tools used in the course. */
  technologies: string[]
  skills: string[]
  /** Slugs from data/projects.ts. */
  relatedProjects?: string[]
  /** Optional detail-page section; hidden when empty. */
  assignments?: string[]
}
