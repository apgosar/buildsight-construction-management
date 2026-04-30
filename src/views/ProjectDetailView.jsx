import { useState } from 'react'
import { useApp } from '../store/AppContext'
import { projectProgress, projectPlannedProgress, projectStatus } from '../utils/calculations'
import { fmtCr, fmtDate } from '../utils/formatters'
import { statusPill } from '../components/ui/Pill'
import { OverviewTab } from '../components/project/OverviewTab'
import { StagesTab } from '../components/project/StagesTab'
import { BudgetTab } from '../components/project/BudgetTab'
import { ScheduleTab } from '../components/project/ScheduleTab'
import { ResourcePlanningTab } from '../components/project/ResourcePlanningTab'

const BackArrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const TABS = ['overview', 'stages', 'budget', 'schedule', 'resources']
const TAB_LABELS = { overview: 'Overview', stages: 'Stage Report', budget: 'Budget', schedule: 'Schedule', resources: '🏗️ Resources' }

export function ProjectDetailView({ projectId, setView }) {
  const { state } = useApp()
  const [tab, setTab] = useState('overview')
  const p = state.projects.find(x => x.id === projectId)

  if (!p) return null

  const actual  = projectProgress(p)
  const planned = projectPlannedProgress(p)
  const s       = projectStatus(p)

  return (
    <section className="fade-in">
      <button
        onClick={() => setView('developer')}
        className="text-sm mb-3 inline-flex items-center gap-1 hover:underline"
        style={{ color: 'var(--muted)' }}
      >
        <BackArrow /> Back to portfolio
      </button>

      {/* Project header */}
      <div className="card p-5">
        <div className="flex items-start justify-between gap-2 sm:gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-extrabold">{p.name}</h1>
              {statusPill(s.overall)}
            </div>
            <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
              {p.city} • {p.type} • Engineer: <b>{p.siteEngineer}</b>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-6 text-sm w-full sm:w-auto">
            <div>
              <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Completion</div>
              <div className="text-base sm:text-xl font-extrabold">{actual.toFixed(2)}%</div>
              <div className="text-[11px]" style={{ color: 'var(--muted)' }}>vs {planned.toFixed(0)}% planned</div>
            </div>
            <div>
              <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Budget</div>
              <div className="text-base sm:text-xl font-extrabold">{fmtCr(p.spent)}</div>
              <div className="text-[11px]" style={{ color: 'var(--muted)' }}>of {fmtCr(p.budget)}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Timeline</div>
              <div className="text-base sm:text-xl font-extrabold">{fmtDate(p.endDate)}</div>
              <div className="text-[11px]" style={{ color: 'var(--muted)' }}>started {fmtDate(p.startDate)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div
        className="card p-1.5 mt-4 flex overflow-x-auto gap-1"
        style={{ background: 'var(--bg)', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}
      >
        {TABS.map(t => (
          <button
            key={t}
            className={`tab-btn ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {tab === 'overview'   && <OverviewTab         project={p} onViewStages={() => setTab('stages')} />}
        {tab === 'stages'     && <StagesTab           project={p} />}
        {tab === 'budget'     && <BudgetTab           project={p} />}
        {tab === 'schedule'   && <ScheduleTab         project={p} />}
        {tab === 'resources'  && <ResourcePlanningTab project={p} />}
      </div>
    </section>
  )
}
