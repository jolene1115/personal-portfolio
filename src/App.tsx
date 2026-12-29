import { useState } from 'react'
import DesktopIcon from './components/DesktopIcon'
import Window from './components/Window'
import Projects from './components/Projects'
import About from './components/About'
import Experience from './components/Experience'
import Extracurriculars from './components/Extracurriculars'
import Welcome from './components/Welcome'

const folders = ['About', 'Projects', 'Experience', 'Extracurriculars'] as const
const titles = ['Welcome', ...folders] as const
type Title = typeof titles[number]
const contents = { Welcome, About, Projects, Experience, Extracurriculars }

function App() {
  // Back to front. Render in stable DOM order so focusing a window never moves its nodes.
  const [stack, setStack] = useState<Title[]>(['Welcome'])

  function activate(title: Title) {
    setStack(current => current.at(-1) === title
      ? current
      : [...current.filter(item => item !== title), title])
  }

  return (
    <main className="relative min-h-screen
          bg-[radial-gradient(ellipse_at_center,#ffffff_0%,#dbeafe_50%,#93c5fd_100%)]
          flex flex-col items-center justify-center gap-6 py-6">
      <div className="empty:hidden md:fixed md:inset-2 md:right-40">
        {titles.map(title => {
          const index = stack.indexOf(title)
          if (index === -1) return null
          const Content = contents[title]
          return (
            <Window
              key={title}
              title={title}
              compact={title === 'Welcome'}
              layer={index + 1}
              offset={title === "Welcome" ? 0 : (folders.indexOf(title) - (folders.length - 1) / 2) * 24}
              active={title === stack.at(-1)}
              onActivate={() => activate(title)}
              onClose={() => setStack(current => current.filter(item => item !== title))}
            >
              <Content />
            </Window>
          )
        })}
      </div>

      <nav aria-label="Portfolio folders" className="grid grid-cols-2 gap-x-6 gap-y-3 md:fixed md:right-6 md:top-6 md:max-h-[calc(100dvh-3rem)] md:overflow-y-auto md:grid-cols-1 md:gap-6 md:p-2">
        {folders.map(name => (
          <DesktopIcon key={name} name={name} onOpen={() => activate(name)} />
        ))}
      </nav>
    </main>
  )
}

export default App
