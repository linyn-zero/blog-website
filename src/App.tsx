import { useState } from 'react'
import { ProjectList } from './components/ProjectList'
import { Sidebar } from './components/Sidebar'
import { ToyBox } from './components/ToyBox'

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="shell">
      <Sidebar
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((open) => !open)}
      />
      <main className="content">
        <ToyBox />
        <ProjectList />
      </main>
    </div>
  )
}
