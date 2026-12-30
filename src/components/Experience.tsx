import { FolderSymbol } from './FolderIcon'
import './Experience.css'

const positions = [
  {
    title: 'IT Operations Monitoring Assistant',
    organization: 'UC Irvine — Office of Information Technology',
    team: 'Network Operations Center',
    dates: 'Aug 2026 – Present',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="19" r="2.5" />
        <circle cx="19" cy="19" r="2.5" />
        <path d="M12 7.5V12M5 16.5V14a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2.5" />
      </svg>
    ),
    tone: 'blue',
    highlights: [
      'Monitor 150+ applications and 125+ business workflows, triaging incidents and coordinating engineering escalations.',
      'Analyze 400+ automated batch processes and help standardize incident escalation procedures.',
    ],
    tags: ['ServiceNow', 'Netreo', 'Pingdom', 'AEO-Zena', 'Confluence'],
  },
  {
    title: 'Project Management Intern',
    organization: 'Asian American Economic Development Enterprise (AAEDE)',
    dates: 'Jun – Aug 2025',
    icon: (
      <svg viewBox="-22 -22 44 44">
        <FolderSymbol name="Experience" />
      </svg>
    ),
    tone: 'lavender',
    highlights: [
      "Coordinated planning and logistics for AAEDE's 14th Annual Job and Career Fair, collaborating with seven partner agencies to serve 750+ job seekers and 120+ employers.",
      'Built an employer tracking system that helped reduce vendor no-shows from 9.3% to 5.0%.',
    ],
    tags: ['Project Management', 'Google Sheets', 'Data Analysis'],
  },
] as const

export default function Experience() {
  return (
    <article className="experience">
      <h2>Experience</h2>
      {positions.map(position => (
        <section key={position.title}>
          <header>
            <div className="experience-icon" data-tone={position.tone} aria-hidden="true">
              {position.icon}
            </div>
            <h3>{position.title}</h3>
            <p className="experience-dates">{position.dates}</p>
          </header>
          <p className="mt-2 text-ink-muted">{position.organization}</p>
          {'team' in position && <p className="mt-1 text-sm text-ink-muted">{position.team}</p>}
          <ul className="my-3 list-disc space-y-2 pl-5 marker:text-orbit">
            {position.highlights.map(text => <li key={text}>{text}</li>)}
          </ul>
          <ul className="experience-tags" aria-label="Tools and skills">
            {position.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        </section>
      ))}
    </article>
  )
}
