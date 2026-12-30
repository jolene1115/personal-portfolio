import './Extracurriculars.css'

const activities = [
  {
    name: 'Space Telescope Project at UCI',
    role: 'Internal Affairs Officer',
    dates: 'Oct 2026 – Present',
    description: 'Support internal operations for a student-led space telescope project, processing 124 technical member applications and maintaining meeting minutes and project documentation.',
    tags: ['Leadership', 'Project Operations', 'Documentation'],
    tone: 'blue',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="m6 10 12-7 3 6-13 5zM17 2l5 8M6.5 11 2 13l1.5 3 4.5-2M12 13v8m0-7-5 7m5-7 5 7" />
      </svg>
    ),
  },
  {
    name: 'Women in Information and Computer Sciences (WICS) at UCI',
    role: 'Mentee',
    dates: 'Sep 2025 – Present',
    description: 'Participate in mentorship, professional development, and networking opportunities within the women in computing community.',
    tone: 'lavender',
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2 20v-1a7 5 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5q4 1 4 5.5" />
      </svg>
    ),
  },
  {
    name: 'KKAP UCI (K-pop Performance Team)',
    role: 'Dance Team Member',
    dates: 'Sep 2025 – Present',
    description: 'Participate in weekly K-pop dance workshops and perform at on-campus and off-campus events.',
    tone: 'rose',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M8 18V6l12-3v12M8 10l12-3" />
        <ellipse cx="5" cy="18" rx="3" ry="2.5" />
        <ellipse cx="17" cy="15" rx="3" ry="2.5" />
      </svg>
    ),
  },
]

export default function Extracurriculars() {
  return (
    <article className="extracurriculars">
      <h2>Extracurriculars</h2>
      <div className="activity-grid">
        {activities.map(activity => (
          <section key={activity.name} className="activity" data-tone={activity.tone}>
            <header>
              <div className="activity-icon" aria-hidden="true">{activity.icon}</div>
              <h3>{activity.name}</h3>
            </header>
            <div className="activity-meta">
              <p>{activity.role}</p>
              <p>{activity.dates}</p>
            </div>
            <p>{activity.description}</p>
            {activity.tags && (
              <ul aria-label="Skills">
                {activity.tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  )
}
