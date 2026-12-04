import type { Course, CourseSubject } from '@/types/course'

export interface CourseFilter {
  query: string
  subject: CourseSubject | null
  technology: string | null
}

/** Case-insensitive search over code, title, subject, topics, and technologies. */
export function filterCourses(courses: Course[], filter: CourseFilter) {
  const q = filter.query.trim().toLowerCase()
  return courses.filter((c) => {
    if (filter.subject && c.subject !== filter.subject) return false
    if (filter.technology && !c.technologies.includes(filter.technology))
      return false
    if (!q) return true
    return [c.code, c.title, c.subject, ...c.topics, ...c.technologies].some(
      (s) => s.toLowerCase().includes(q),
    )
  })
}
