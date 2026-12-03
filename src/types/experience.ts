export interface Experience {
  id: string
  employer: string
  position: string
  location: string
  /** Display text, e.g. "May 2026". */
  start: string
  /** Display text, or "Present" for a current role. */
  end: string
  highlights: string[]
  /** Tools, frameworks, and skills used in the role. */
  skills: string[]
}
