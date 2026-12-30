import { FolderSymbol, type FolderName } from './FolderIcon'

type Shortcut = 'Welcome' | FolderName
type Title = Shortcut | 'Contact'

type DockProps = {
  titles: readonly Shortcut[]
  stack: readonly Title[]
  onActivate: (title: Title) => void
}

const profiles = [
  { name: 'GitHub', href: 'https://github.com/jolene1115' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/jolene-k/' },
]

export default function Dock({ titles, stack, onActivate }: DockProps) {
  function windowProps(title: Title) {
    return {
      'data-window': title,
      'aria-expanded': stack.includes(title),
      'aria-current': stack.at(-1) === title || undefined,
      onClick: () => {
        onActivate(title)
        // On a scrolled phone, reveal the window above the folder grid.
        if (window.scrollY > 0) window.scrollTo(0, 0)
      },
    }
  }

  return (
    <nav className="dock" aria-label="Desktop dock">
      {titles.map(title => {
        const label = title === 'Welcome' ? 'Home' : title
        return (
          <button
            key={title}
            type="button"
            aria-label={title === 'Welcome' ? 'Home · Welcome' : title}
            {...windowProps(title)}
          >
            <svg viewBox="-22 -22 44 44" aria-hidden="true">
              {title === 'Welcome' ? (
                <path d="M-17 -2 0-17 17-2V14Q17 17 14 17H5V3H-5V17H-14Q-17 17-17 14Z"
                  fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
              ) : <FolderSymbol name={title} />}
            </svg>
            <span aria-hidden="true">{label}</span>
          </button>
        )
      })}
      <div className="dock-divider" aria-hidden="true" />
      {profiles.map(({ name, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer"
          aria-label={name + ' (opens in a new tab)'}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {name === 'GitHub' ? (
              <use href="/icons.svg#github-icon" width="24" height="24" />
            ) : (
              <>
                <circle cx="5" cy="5" r="2.1" />
                <path d="M3.2 9H7v12H3.2zM10 9h3.6v1.7c.8-1.3 2.1-2 3.8-2 3.3 0 4.6 2 4.6 5.6V21h-3.8v-6.2c0-2-.6-2.9-2.1-2.9s-2.3 1.1-2.3 3V21H10z" />
              </>
            )}
          </svg>
          <span aria-hidden="true">{name}</span>
        </a>
      ))}
      <button type="button" aria-label="Contact" {...windowProps('Contact')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
          <path d="m3.5 6.5 8.5 6.4 8.5-6.4" />
        </svg>
        <span aria-hidden="true">Contact</span>
      </button>
    </nav>
  )
}
