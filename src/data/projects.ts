import type { Project } from '@/types/project'

const CS639 = 'CS 639: AI-Assisted Software Development · two-person team'

// Order here is the default display order.
// Optional sections (problem, solution, contributions, challenges, lessons,
// images) appear on the detail page once filled in.
export const projects: Project[] = [
  {
    slug: 'cybersecurity-certification-practice',
    title: 'Cybersecurity Certification Practice',
    summary:
      'A web application that helps users prepare for cybersecurity certification exams through interactive practice quizzes.',
    categories: ['Cybersecurity', 'Frontend Development'],
    technologies: ['React', 'JavaScript', 'JSON', 'Git'],
    features: ['Interactive practice quizzes for certification exam prep'],
    featured: true,
    links: {
      live: 'https://cs571-s26.github.io/p206/',
    },
  },
  {
    slug: 'course-copilot',
    title: 'Course Copilot',
    summary:
      "A study assistant where a team of AI agents turns a course's syllabus, schedule, notes, and GitLab repos into always-current views: what's due, what's been covered, on-demand quizzes, and whether a project repo is on track.",
    categories: [
      'Artificial Intelligence',
      'Cybersecurity',
      'Full-Stack Development',
      'Academic Projects',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'SQLAlchemy',
      'MySQL',
      'Redis',
      'Docker',
      'Gemini (Vertex AI)',
      'MCP',
    ],
    features: [
      'AI agents that track deadlines, course topic coverage, quizzes, and project repo progress',
      'Orchestrator that runs agents in dependency order, caches results, and re-runs them when their inputs change',
      'Grounding verification: a judge model checks every output item against its cited evidence and drops unsupported ones',
      'Encrypted storage for GitLab access tokens',
      'MCP server so external AI clients can query the assistant',
      'Token and cost tracking for every model call',
    ],
    context: CS639,
    featured: true,
    links: {
      repo: 'https://github.com/GioRodriguez1/Course-Copilot',
    },
    problem:
      'Course information is scattered across syllabus pages, schedules, notes, and repositories. AI agents that read it can be misled by untrusted content, overreach with their tools, or cite evidence that does not support their claims.',
    solution:
      'A shared harness coordinates specialized agents over ingested course resources. Agents may only call tools on an allowlist, within a fixed budget. Untrusted content is clearly marked in prompts, and every output item is checked against its cited evidence before it reaches the dashboard.',
    contributions: [
      'Built the Repo Progress agent, which inspects a repository using git log, file listings, and file reads, and assesses progress against upcoming deadlines',
      'Built the Assignment Tracker page in React, with a "Check now" button and an expandable trace of the tool calls behind each assessment',
      'Implemented the shared tool loop, which enforces each agent’s tool allowlist and call budget in code',
      'Implemented security infrastructure: repository path confinement (blocking traversal, absolute paths, .git access, and symlink escapes) and untrusted-content marking for prompts',
      'Worked on encrypted credential storage (AES-256-GCM) for GitLab tokens, passing them to Git in an auth header instead of the URL',
      'Built the MCP server’s tools and resources, with input validation and redaction of credential fields',
      'Wrote security regression tests for unauthorized tool calls, path traversal, prompt-injection markers, evidence verification, and MCP input handling',
      'Ran full-stack integration tests in isolated Docker environments against the real Gemini model',
    ],
    challenges: [
      'A real-model test showed the Deadline agent assigning the wrong year to dates like "Nov 17." Verification accepted them because the cited text had no year, so Repo Progress discarded every deadline as already past. It showed that a citation can be accurate while its interpretation is wrong',
      'AI-written redaction code missed credentials stored under JSON keys like password and api_key, and Unicode control characters could break the untrusted-content markers. I fixed both and added regression tests that failed before each fix and passed after',
    ],
    lessons: [
      'Grounding needs both accurate citations and a correct reading of them. A passing verification step is not proof of correctness',
      'Enforce limits in code, not in prompts. When the model asked for a seventh tool call, the harness refused it',
      'Treat model output and AI-written code as untrusted until tests verify them',
      'Test realistic end-to-end workflows and inspect intermediate outputs, not just final success statuses',
    ],
  },
  {
    slug: 'qna-application',
    title: 'QnA Application',
    summary:
      'A Piazza-style course Q&A board, extended with an AI auto-responder that answers student questions from course materials using a local retrieval-augmented generation (RAG) pipeline.',
    categories: [
      'Artificial Intelligence',
      'Full-Stack Development',
      'Academic Projects',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'MySQL',
      'Redis',
      'ChromaDB',
      'Ollama',
      'Docker',
    ],
    features: [
      'Course-scoped question board with categories, search, and threaded answers',
      'Separate student, staff, and admin apps',
      'Staff tools to verify answers and close threads',
      'AI auto-responder that answers from course materials and cites its sources',
      'Resource ingestion from URLs and file uploads, with side-by-side chunking and embedding profiles',
      'Evaluation harness that compares RAG configurations against ground-truth questions',
    ],
    context: CS639,
    featured: true,
    links: {
      repo: 'https://github.com/GioRodriguez1/QNA-App',
    },
    problem:
      'Students often ask questions that the syllabus, schedule, or earlier threads already answer, so course staff spend time repeating themselves.',
    solution:
      'Course materials are chunked, embedded, and stored in ChromaDB. When a student posts a question, the most relevant passages are retrieved and a local Qwen model drafts a cited answer. The AI stays quiet when nothing relevant clears the similarity threshold, or when staff have already answered.',
    contributions: [
      'Built the local RAG pipeline: shared clients for the Infinity embedding server, ChromaDB, and Ollama, plus the services that retrieve course content and generate answers',
      'Ran the RAG evaluation with my teammate, comparing chunking strategies, embedding models, similarity thresholds, prompts, and generation models on 14 ground-truth questions',
      'Deployed the full stack to a cloud VM with a production Docker Compose configuration',
      'Wrote tests for the RAG pipeline, AI-generated posts, and the /rag/compare endpoint',
      'Documented the student, staff, and admin frontends',
    ],
    challenges: [
      'Bigger was not better. The larger embedding model was about 50 times slower and answered an off-topic question, because its similarity scores sat in a different range than our threshold was calibrated for. The larger generation model made the worst error in the whole evaluation',
      'A second review of our design doc found 10 blocking issues, 9 of them introduced by our own fixes. One was a lock taken twice that would have deadlocked every live answer',
      'The production configuration passed validation but still failed on the VM, so I had to troubleshoot it through logs and by checking how the services actually connected',
    ],
    lessons: [
      'Compare accuracy, answer quality, and cost before assuming a larger model is better',
      'On our data, retrieval precision limited answer quality more than the generation model did',
      'A configuration that passes a check can still fail in the real environment. Integration tests and logs matter',
      'Update the design first, then the code',
    ],
    images: [
      {
        src: 'projects/qna-application/staff-resources.png',
        alt: 'Staff resource page showing course materials ingested into two chunking profiles for the AI auto-responder',
      },
      {
        src: 'projects/qna-application/student-thread.png',
        alt: 'Student view of a question thread with a staff-verified answer',
      },
    ],
  },
  {
    slug: 'buzzer',
    title: 'Buzzer Quiz Game',
    summary:
      'A Jackbox-inspired, real-time quiz platform for classrooms. A host runs the game on a big screen while up to 250 players join by QR code and answer from their phones.',
    categories: ['Full-Stack Development', 'Academic Projects'],
    technologies: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'Socket.IO',
      'MySQL',
      'Redis',
      'Docker',
    ],
    features: [
      'Live game rooms that players join by QR code or room code, including as guests',
      'Multiple choice, true/false, fill-in-the-blank, and multi-select questions',
      'Accuracy-based and participation-based scoring',
      'Live answer distribution on the host screen',
      'Separate host, player, and admin apps',
      'Session reports and score exports',
    ],
    context: CS639,
    featured: false,
    links: {
      repo: 'https://github.com/GioRodriguez1/Buzzer-App',
    },
    contributions: [
      'Restructured the Host and Admin apps so hosts can manage their own games, questions, rosters, and session reports, which were previously admin-only. This included tying games to courses and removing the old per-user game access model',
      'Designed and built a light and dark theme system with shared UI components (buttons, cards, inputs, badges, theme toggle) across all three apps',
      'Fixed cross-course room creation, and added course validation when creating and updating games',
      'Wrote integration tests for host capabilities and scoring configuration',
      'Created sample quiz games',
      'Wrote the frontend context files that AI tools use to navigate the codebase',
    ],
    challenges: [
      'Removing the old game access model would have broken the Host’s Play flow and the JSON import flow. Design reviews caught both, plus a test fixture and a seed script, before any code was written',
      'Describing a UI in words was hard. After testing every screen by hand, I gave screen-by-screen feedback to get the layout right',
    ],
    lessons: [
      'Trace how a change moves through models, schemas, services, routes, frontend, and tests',
      'Keep AI context files current. Stale docs led to wrong assumptions',
      'Fresh-session design reviews catch missing dependencies before they become bugs',
    ],
    images: [
      {
        src: 'projects/buzzer/host-lobby.png',
        alt: 'Host lobby screen with a QR code, room code, and player count',
      },
      {
        src: 'projects/buzzer/host-question.png',
        alt: 'Host screen showing a multiple choice question with a countdown timer',
      },
      {
        src: 'projects/buzzer/player-question.png',
        alt: 'Player phone screen with four colored answer buttons',
      },
    ],
  },
  {
    slug: 'side-scroller-game',
    title: 'Side-Scroller Game',
    summary:
      'A space-themed 2D platformer built with TypeScript and p5.js. Working in a two-person team, we took over an existing game codebase, fixed its bugs, and extended it with new mechanics, levels, art, and sound.',
    categories: ['Game Development', 'Academic Projects'],
    technologies: [
      'TypeScript',
      'p5.js',
      'Vitest',
      'ESLint',
      'Prettier',
      'GitLab CI/CD',
      'Claude Code',
    ],
    features: [
      'Three levels with parallax space backgrounds',
      'Shield system: enemy hits cost a shield and knock the player back instead of ending the run',
      'Double jump',
      'Shield power-ups and fuel-cell collectibles',
      'Space-themed art and sound, starring an astronaut Bucky Badger',
      'In-game player instructions in the settings menu',
      'CI pipeline that checks formatting, linting, and unit tests on every merge request, and deploys the game to GitLab Pages',
    ],
    context: CS639,
    featured: true,
    links: {
      repo: 'https://github.com/GioRodriguez1/Side-Scroller-Game',
      live: 'https://side-scroller-grodriguez34-smalmheiri-8785b7.pages.doit.wisc.edu',
    },
    problem:
      'Start from an unfamiliar TypeScript game with a planted bug and a failing CI pipeline, then fix it, add original features, and give the game a cohesive new look and sound, all through a professional team workflow with a protected main branch and reviewed merge requests.',
    solution:
      'We used Claude Code to map out the codebase, worked in feature branches merged through merge requests, and kept the pipeline green by writing unit tests for every change. We re-themed the game around space, with alien enemies, moon-rock terrain, and an astronaut Bucky Badger.',
    contributions: [
      'Designed and built the shield system: side collisions with enemies consume a shield, destroy the enemy, and knock the player back, with instant death only once shields run out',
      "Fixed a bug where sprite updates reapplied a stale copy of the player's position, silently undoing the knockback every frame",
      'Wrote 8 unit tests covering shield use, knockback direction, and edge cases',
      'Replaced the text lives counter with a shield-icon HUD and a space-themed font',
      'Re-skinned enemies and pickups as aliens, UFOs, fuel cells, a space portal, and a pulsing shield power-up that grants an extra shield',
      'Swapped in sci-fi sound effects, including a pickup sound when a shield is granted',
      'Redesigned level 1 with elevated platforming and more enemies, and fixed a white-screen crash in level 2 caused by an invalid map character',
      'Added player instructions to the settings menu',
    ],
    challenges: [
      'AI-generated level layouts often left gaps too narrow for the player to fit through, so I redesigned level 1 by hand for more control',
      'Getting AI-generated art to line up as consistent animation frames. I solved it by having Claude write detailed image-generation prompts for ChatGPT',
    ],
    lessons: [
      'Navigating an unfamiliar codebase, and writing prompts that return information I can quickly digest',
      'Setting up an AI coding assistant to explain and plan before it writes code',
      'Working in feature branches and merging into a protected main branch through merge requests',
    ],
  },
  {
    slug: 'campuspulse',
    title: 'CampusPulse',
    summary:
      'A student productivity and wellness application developed for Android.',
    categories: ['Mobile Development'],
    technologies: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'MVVM'],
    features: [
      'Academic scheduling',
      'Assignment management',
      'Navigation between application screens',
      'Student productivity tools',
      'Wellness-related functionality',
    ],
    featured: false,
    links: {},
  },
]

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug)
}
