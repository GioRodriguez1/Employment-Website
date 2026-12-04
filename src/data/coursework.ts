import type { Course } from '@/types/course'

// Order here is the default display order.
// Descriptions follow the UW–Madison catalog; verify details before deploying.
export const courses: Course[] = [
  {
    slug: 'cs-542',
    code: 'CS 542',
    title: 'Introduction to Software Security',
    subject: 'Computer Science',
    upcoming: 'Spring 2027',
    description:
      'How to think like an attacker, a designer, and an analyst: secure design and threat modeling, secure programming against common vulnerability classes, in-depth vulnerability assessment, and automated assessment tools including fuzz testing.',
    topics: [
      'Thinking like an attacker',
      'Secure design principles',
      'Threat modeling (STRIDE, DREAD, PASTA)',
      'Numeric errors',
      'Serialization and exceptions',
      'SQL, command, code, and XML injection',
      'Directory traversal',
      'XSS, CSRF, and session management',
      'CORS',
      'First Principles Vulnerability Assessment (FPVA)',
      'Static and dependency analysis',
      'Fuzz testing',
    ],
    technologies: [
      'OWASP ZAP',
      'Microsoft Threat Modeling Tool',
      'Snyk',
      'AFL++',
    ],
    skills: [
      'Designing secure programs with a structured threat-modeling methodology',
      'Writing code that avoids common vulnerability classes',
      'Performing an in-depth vulnerability assessment',
      'Using automated tools to find security flaws in code',
    ],
  },
  {
    slug: 'cs-577',
    code: 'CS 577',
    title: 'Introduction to Algorithms',
    subject: 'Computer Science',
    upcoming: 'Spring 2027',
    description:
      'Design and analysis of efficient algorithms, including proofs of correctness and running time, and an introduction to computational intractability.',
    topics: [
      'Divide and conquer',
      'Greedy algorithms',
      'Dynamic programming',
      'Network flow',
      'Reductions',
      'NP-completeness',
    ],
    technologies: [],
    skills: [
      'Designing algorithms for new problems',
      'Proving correctness and analyzing running time',
    ],
  },
  {
    slug: 'cs-639',
    code: 'CS 639',
    title: 'AI-Assisted Software Development',
    subject: 'Computer Science',
    description:
      'Team-based software engineering with AI coding assistants, from full-stack web apps to LLM-powered agents, with an emphasis on testing, CI, and security.',
    topics: [
      'React',
      'TypeScript',
      'REST APIs',
      'FastAPI',
      'SQL databases',
      'Docker',
      'Large language models',
      'Retrieval-augmented generation',
      'AI agents',
      'Prompt engineering',
      'AI security',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'SQL',
      'Docker',
      'GitLab CI/CD',
      'Claude Code',
    ],
    skills: [
      'Working in a protected-branch, merge-request workflow',
      'Directing AI coding assistants and reviewing their output',
      'Writing unit, integration, and security regression tests',
      'Designing and securing LLM agent systems',
    ],
    relatedProjects: [
      'course-copilot',
      'qna-application',
      'buzzer',
      'side-scroller-game',
    ],
  },
  {
    slug: 'cs-571',
    code: 'CS 571',
    title: 'Building User Interfaces',
    subject: 'Computer Science',
    description:
      'Design and implementation of user interfaces for web and mobile, covering interaction design principles, usability, and accessibility.',
    topics: [
      'Interaction design',
      'Usability evaluation',
      'Accessibility',
      'Component-based UI',
      'Web and mobile interfaces',
    ],
    technologies: ['JavaScript', 'React', 'React Native', 'HTML', 'CSS'],
    skills: [
      'Building React component hierarchies',
      'Managing UI state',
      'Designing accessible interfaces',
    ],
    relatedProjects: ['cybersecurity-certification-practice'],
  },
  {
    slug: 'cs-570',
    code: 'CS 570',
    title: 'Human-Computer Interaction',
    subject: 'Computer Science',
    description:
      'User-centered software design: methods for understanding user needs, designing and prototyping interface solutions, and evaluating their usability, applied through two team design projects.',
    topics: [
      'HCI principles',
      'User research methods',
      'User-centered design',
      'Prototyping',
      'Usability evaluation',
      'Iterative design process',
    ],
    technologies: [],
    skills: [
      'Applying user-centered design methods to new design problems',
      'Researching user needs and expectations',
      'Evaluating interfaces with usability techniques',
      'Designing and presenting solutions as part of a three-person team',
    ],
  },
  {
    slug: 'cs-407',
    code: 'CS 407',
    title: 'Foundations of Mobile Systems and Applications',
    subject: 'Computer Science',
    description:
      'Design and development of mobile applications, including UI design, app architecture, data storage, and use of device sensors and services.',
    topics: [
      'Mobile app architecture',
      'Declarative UI',
      'Navigation',
      'Local data persistence',
      'Device sensors and services',
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'Android Studio'],
    skills: [
      'Structuring apps with MVVM',
      'Building multi-screen Android apps',
    ],
    relatedProjects: ['campuspulse'],
  },
  {
    slug: 'cs-400',
    code: 'CS 400',
    title: 'Programming III',
    subject: 'Computer Science',
    description:
      'Advanced data structures and team-based software development, with a focus on choosing and implementing efficient data structures for larger programs.',
    topics: [
      'Balanced search trees',
      'Hash tables',
      'Graphs and graph algorithms',
      'Algorithm analysis',
      'Software design and testing',
    ],
    technologies: ['Java', 'JUnit', 'Git', 'Linux', 'Bash'],
    skills: [
      'Implementing advanced data structures',
      'Analyzing runtime complexity',
      'Collaborating on a shared codebase',
    ],
  },
  {
    slug: 'cs-354',
    code: 'CS 354',
    title: 'Machine Organization and Programming',
    subject: 'Computer Science',
    description:
      'Fundamental structures of computer systems and the C programming language, focusing on low-level interrelationships and performance: virtual memory, heap management, caching, assembly, signals, and linking.',
    topics: [
      'C programming',
      'Virtual address space and virtual memory',
      'Dynamic memory allocation',
      'Memory hierarchy and caching',
      'Assembly language',
      'Interrupts and signals',
      'Compiling, linking, and loading',
    ],
    technologies: ['C', 'Assembly', 'Bash'],
    skills: [
      'Relating high-level code to assembly and machine structures',
      'Implementing a dynamic memory allocator',
      'Reorganizing code and data for cache performance',
      'Writing C programs that send and handle signals',
    ],
  },
  {
    slug: 'cs-300',
    code: 'CS 300',
    title: 'Programming II',
    subject: 'Computer Science',
    description:
      'Object-oriented programming and introductory data structures, with an emphasis on program design, testing, and debugging.',
    topics: [
      'Object-oriented design',
      'Inheritance and interfaces',
      'Recursion',
      'Linked lists, stacks, and queues',
      'Binary search trees',
      'Sorting and searching',
    ],
    technologies: ['Java'],
    skills: [
      'Designing object-oriented programs',
      'Writing tests for my own code',
      'Debugging systematically',
    ],
  },
  {
    slug: 'cs-252',
    code: 'CS 252',
    title: 'Introduction to Computer Engineering',
    subject: 'Computer Science',
    description:
      'How computers work from the bottom up: logic gates and digital circuits, a simple processor’s design, and programming it in machine and assembly language.',
    topics: [
      'Binary data representation',
      'Boolean logic and gates',
      'Combinational and sequential circuits',
      'Von Neumann architecture',
      'Machine and assembly language',
    ],
    technologies: ['LC-3 Assembly'],
    skills: [
      'Reasoning about hardware-level execution',
      'Writing low-level assembly programs',
    ],
  },
  {
    slug: 'cs-200',
    code: 'CS 200',
    title: 'Programming I',
    subject: 'Computer Science',
    description:
      'Introduction to programming and problem solving, from variables and control flow to methods, arrays, and simple classes.',
    topics: [
      'Variables and data types',
      'Control flow',
      'Methods',
      'Arrays',
      'Classes and objects',
    ],
    technologies: ['Java'],
    skills: [
      'Breaking problems into steps',
      'Writing and debugging small programs',
    ],
  },
  {
    slug: 'phil-244',
    code: 'PHIL 244',
    title: 'Introductory AI and Data Ethics',
    subject: 'Philosophy',
    description:
      'Ethical and policy issues in AI, analytics, and big data, grounded in moral theory and applied to case studies in criminal justice, medicine, privacy, and automation.',
    topics: [
      'Consequentialism, deontology, and virtue ethics',
      'AI and personhood',
      'Machine bias and algorithmic fairness',
      'Inductive risk in AI design',
      'Echo chambers and democracy',
      'AI companions',
      'Data and privacy',
      'Automation and the future of work',
    ],
    technologies: [],
    skills: [
      'Reconstructing and critiquing arguments',
      'Applying ethical frameworks to real-world AI case studies',
      'Writing argumentative analysis',
      'Explaining technical ethics to a public audience',
    ],
  },
]

export function getCourse(slug: string | undefined) {
  return courses.find((c) => c.slug === slug)
}
