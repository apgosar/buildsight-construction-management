import { useState } from 'react'
import { useApp } from '../store/AppContext'
import { projectStatus } from '../utils/calculations'
import { KPIRow } from '../components/developer/KPIRow'
import { ProjectCard } from '../components/developer/ProjectCard'

export function DeveloperView({ setView, setProjectId }) {
  const { state } = useApp()
  const [filter, setFilter] = useState('all')

  const filtered = state.projects.filter(p => {
    if (filter === 'all') return true
    const s = projectStatus(p)
    if (filter === 'onTrack')    return s.overall === 'good'
    if (filter === 'delayed')    return s.schedule !== 'good'
    if (filter === 'overBudget') return s.budget === 'bad'
    return true
  })

  const openProject = (id) => {
    setProjectId(id)
    setView('project')
  }

  return (
    <section className="fade-in">
      <div className="flex items-end justify-between mb-4 gap-3 flex-wrap">
        <div>
          <div className="text-xs uppercase tracking-wider" style={{ color: 'var(--muted)' }}>Welcome back, {state.developer.name}</div>
          <h1 className="text-xl sm:text-2xl font-extrabold">Portfolio Overview</h1>
        </div>
        <select
          className="card px-3 py-2 text-sm"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="all">All projects</option>
          <option value="onTrack">On track</option>
          <option value="delayed">Delayed</option>
          <option value="overBudget">Over budget</option>
        </select>
      </div>

      <KPIRow />

      {filtered.length === 0 ? (
        <div className="card p-8 text-center" style={{ color: 'var(--muted)' }}>No projects match this filter.</div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map(p => (
            <ProjectCard key={p.id} project={p} onClick={() => openProject(p.id)} />
          ))}
        </div>
      )}
    </section>
  )
}
