import './Projects.css'

const projects = [
  {
    title: 'CircleBack',
    category: 'Full-Stack Development · AI',
    award: '2nd Place · ZotHacks 2026',
    description: 'An AI-powered interview and public speaking coach developed by a four-person team. Developed backend speech analysis features, integrated the Gemini API, and implemented PDF résumé extraction to generate personalized interview questions and feedback.',
    tags: ['Python', 'FastAPI', 'React', 'JavaScript', 'Gemini API'],
    image: { src: '/images/circleback.jpg', alt: 'CircleBack main screen', width: 2289, height: 1286 },
    links: [
      { label: 'GitHub', href: 'https://github.com/jolene1115/circleback' },
      { label: 'Live demo', href: 'https://circleback-zh26.vercel.app/' },
    ],
  },
  {
    title: 'Friendli',
    category: 'System Design · Backend Development',
    description: 'A location-based mobile app designed in collaboration with a five-person team. Authored technical requirements and system architecture, evaluated technology tradeoffs, and developed a backend prototype to validate two core REST API workflows.',
    tags: ['JavaScript', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    title: 'InkQuest',
    category: 'Product Design · UI/UX',
    description: 'A gamified fine motor skills development app designed by a six-person team. Synthesized 16 educator surveys and five usability sessions into product requirements, informing three design iterations and a 10+ screen Figma prototype.',
    tags: ['Figma', 'UI/UX Design', 'User Research', 'Agile'],
    image: { src: '/images/InkQuestNew.png', alt: 'InkQuest logo', width: 1629, height: 895 },
    links: [
      { label: 'Case study', href: 'https://www.figma.com/deck/N8vZmuV9HrM9mXu0VUMUeS/Case-Study-Presentation?node-id=235-2785&t=ut7rZTNy1tvipRsP-1' },
      { label: 'Prototype', href: 'https://www.figma.com/proto/3N7p6KtTfxe6zNbXxE6VIZ/Design-Process?node-id=32-2&t=B9x6km1KDFkER2vC-1' },
    ],
  },
  {
    title: 'Airport Database Backend',
    category: 'Backend Development · Databases',
    description: 'Built a SQLite backend for a Tkinter application handling 15 event types across three related tables. Implemented parameterized queries and translated database constraint errors into user-facing feedback.',
    tags: ['Python', 'SQL', 'SQLite'],
  },
  {
    title: 'Direct Messaging Client',
    category: 'Software Engineering · Networking',
    description: 'Developed a desktop messaging client using TCP sockets and JSON for client-server communication, featuring a Tkinter interface, persistent local conversation history, and automated unit tests.',
    tags: ['Python', 'TCP Sockets', 'JSON', 'Tkinter', 'pytest'],
    screenshot: { src: '/images/direct-messaging-client.webp', alt: 'Direct Messaging Client showing a contact list and conversation', width: 1586, height: 1076 },
  },
  {
    title: "Jolene's Desktop",
    category: 'Frontend Development · UI Design',
    description: 'An interactive desktop-inspired portfolio featuring draggable windows, custom illustrations, and a celestial design system.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    note: "You're exploring it right now!",
  },
]

export default function Projects() {
  return (
    <article className="projects">
      <h2>Projects</h2>
      {projects.map(project => (
        <section key={project.title}>
          <header>
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
            {project.award && (
              <p className="project-award">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 7 6 7M18 5h4q0 7-6 7M12 14v4m-4 3h8l-1-3H9Z" />
                </svg>
                {project.award}
              </p>
            )}
          </header>
          <div className={project.image ? 'project-with-image' : undefined}>
            <div>
              <p>{project.description}</p>
              {project.note && (
                <p className="mt-2 text-sm text-ink-muted"><span aria-hidden="true">✧</span> {project.note}</p>
              )}
              <ul className="project-tags" aria-label="Technologies and skills">
                {project.tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
              {project.screenshot && <img className="project-screenshot" {...project.screenshot} />}
              {project.links && (
                <div className="project-links">
                  {project.links.map(link => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label === 'GitHub' ? (
                        <svg width="18" height="18" aria-hidden="true">
                          <use href="/icons.svg#github-icon" width="18" height="18" />
                        </svg>
                      ) : null}
                      {link.label}
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
            {project.image && <img {...project.image} />}
          </div>
        </section>
      ))}
    </article>
  )
}
