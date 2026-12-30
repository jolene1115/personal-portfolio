import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Contact from './components/Contact'
import Dock from './components/Dock'
import DesktopIcon from './components/DesktopIcon'
import Window from './components/Window'
import Projects from './components/Projects'
import About from './components/About'
import Experience from './components/Experience'
import Extracurriculars from './components/Extracurriculars'
import Welcome from './components/Welcome'

const folders = ['About', 'Projects', 'Experience', 'Extracurriculars'] as const
const titles = ['Welcome', ...folders] as const
const windowTitles = [...titles, 'Contact'] as const
type Title = typeof windowTitles[number]
const contents = { Welcome, Contact, About, Projects, Experience, Extracurriculars }

function App() {
  // Back to front. Render in stable DOM order so focusing a window never moves its nodes.
  const [stack, setStack] = useState<Title[]>(['Welcome'])

  const desktop = useRef<HTMLElement>(null)
  const focusOnOpen = useRef(false)

  useLayoutEffect(() => {
    if (!focusOnOpen.current) return
    focusOnOpen.current = false
    desktop.current?.querySelector<HTMLElement>('[data-active="true"] .window-body')?.focus()
  }, [stack])

  function close(title: Title) {
    setStack(current => current.filter(item => item !== title))
    desktop.current?.querySelector<HTMLButtonElement>(`.dock [data-window="${title}"]`)?.focus({ preventScroll: true })
  }

  useEffect(() => {
    // A title-bar drag can leave focus on document.body, outside the desktop.
    function updateFolderTabOrder(event: KeyboardEvent) {
      if (event.key !== 'Tab') return
      desktop.current?.querySelectorAll<HTMLButtonElement>('.desktop-folder').forEach(folder => {
        const { left, top, width, height } = folder.getBoundingClientRect()
        const target = document.elementFromPoint(left + width / 2, top + height / 2)
        folder.tabIndex = target?.closest('.glass-window') ? -1 : 0
      })
    }

    document.addEventListener('keydown', updateFolderTabOrder)
    return () => document.removeEventListener('keydown', updateFolderTabOrder)
  }, [])

  function activate(title: Title, launch = false) {
    // Dock and folder launches move focus, even when relaunching the front window.
    // Pointer drags and focus within windows only raise them.
    if (launch) focusOnOpen.current = true
    setStack(current => !launch && current.at(-1) === title
      ? current
      : [...current.filter(item => item !== title), title])
  }

  return (
    <main ref={desktop} className="desktop">
      <header className="desktop-bar">
        <button
          type="button"
          className="desktop-brand"
          title="Refresh desktop"
          aria-label="jolene's desktop — Refresh desktop"
          onClick={() => window.location.reload()}
        >
          <span aria-hidden="true">✧</span> jolene's desktop
        </button>
        <span>Portfolio</span>
      </header>
      <div className="workspace empty:hidden">
        {windowTitles.map(title => {
          const index = stack.indexOf(title)
          if (index === -1) return null
          const Content = contents[title]
          return (
            <Window
              key={title}
              title={title}
              layer={index + 1}
              offset={title === 'Welcome' || title === 'Contact' ? 0 : (folders.indexOf(title) - (folders.length - 1) / 2) * 24}
              active={title === stack.at(-1)}
              onActivate={() => activate(title)}
              onClose={() => close(title)}
            >
              <Content />
            </Window>
          )
        })}
      </div>

      <nav aria-label="Portfolio folders" className="desktop-folders">
        {folders.map(name => (
          <DesktopIcon key={name} name={name} onOpen={() => activate(name, true)} />
        ))}
      </nav>
      <Dock titles={titles} stack={stack} onActivate={title => activate(title, true)} />
    </main>
  )
}

export default App
