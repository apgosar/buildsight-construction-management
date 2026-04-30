import { useState } from 'react'
import { AppProvider } from './store/AppContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Toast } from './components/ui/Toast'
import { LandingView } from './views/LandingView'
import { DeveloperView } from './views/DeveloperView'
import { ProjectDetailView } from './views/ProjectDetailView'
import { MobileView } from './views/MobileView'
import { SalesView } from './views/SalesView'

function AppContent() {
  const [view, setView] = useState('landing')
  const [projectId, setProjectId] = useState(null)

  const handleSetView = (name) => {
    setView(name)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      <Header view={view} setView={handleSetView} />
      <main className="max-w-7xl mx-auto px-3 sm:px-5 py-4 sm:py-6">
        {view === 'landing'    && <LandingView setView={handleSetView} />}
        {view === 'developer'  && <DeveloperView setView={handleSetView} setProjectId={setProjectId} />}
        {view === 'project'    && <ProjectDetailView projectId={projectId} setView={handleSetView} />}
        {view === 'mobile'     && <MobileView />}
        {view === 'sales'      && <SalesView />}
      </main>
      <Footer />
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
