import { useState } from 'react'
import { useApp } from '../../store/AppContext'
import { projectProgress, projectPlannedProgress, projectStatus, itemPct, itemTechnical } from '../../utils/calculations'
import { fmtCr, fmtDate, fmtNum } from '../../utils/formatters'
import { Progress } from '../ui/Progress'

const BackArrow = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

function MiniProjectList({ projects, onSelect }) {
  const portfolio = projects.reduce((a, p) => a + p.budget, 0)
  const onTrack = projects.filter(p => projectStatus(p).overall === 'good').length
  const delayed = projects.filter(p => projectStatus(p).schedule !== 'good').length
  const cities = new Set(projects.map(p => p.city)).size

  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <div className="card p-3">
          <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Projects</div>
          <div className="text-2xl font-extrabold mt-0.5">{projects.length}</div>
          <div className="text-[10px] mt-0.5" style={{ color: 'var(--muted)' }}>{cities} cities</div>
        </div>
        <div className="card p-3">
          <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>On track</div>
          <div className="text-2xl font-extrabold mt-0.5" style={{ color: 'var(--good)' }}>{onTrack}</div>
          <div className="text-[10px] mt-0.5" style={{ color: 'var(--muted)' }}>{delayed} delayed</div>
        </div>
      </div>
      <div className="text-[10px] font-bold uppercase tracking-wider px-0.5" style={{ color: 'var(--muted)' }}>Projects</div>
      {projects.map(p => {
        const actual = projectProgress(p)
        const planned = projectPlannedProgress(p)
        const s = projectStatus(p)
        const budgetPct = Math.round((p.spent / p.budget) * 100)
        const active = p.items.find(i => i.completed < i.proposed)
        const dotColor = s.overall === 'good' ? 'var(--good)' : s.overall === 'warn' ? 'var(--warn)' : 'var(--bad)'
        const schedColor = s.schedule === 'bad' ? 'var(--bad)' : s.schedule === 'warn' ? 'var(--warn)' : 'var(--good)'
        const budgColor  = s.budget  === 'bad' ? 'var(--bad)' : s.budget  === 'warn' ? 'var(--warn)' : 'var(--good)'
        return (
          <div key={p.id} className="card p-3 cursor-pointer card-hover" onClick={() => onSelect(p.id)}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm leading-tight truncate">{p.name}</div>
                <div className="text-[10px]" style={{ color: 'var(--muted)' }}>{p.city} · {p.type}</div>
              </div>
              <span style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, marginTop: 4, display: 'inline-block', background: dotColor }} />
            </div>
            <div className="mt-2">
              <div className="flex justify-between text-[10px] mb-1" style={{ color: 'var(--muted)' }}>
                <span>{active ? active.name : 'Complete'}</span>
                <span><b style={{ color: 'var(--ink)' }}>{actual.toFixed(1)}%</b> · {planned.toFixed(0)}% plan</span>
              </div>
              <Progress value={actual} />
            </div>
            <div className="flex gap-3 mt-1.5 text-[10px]" style={{ color: 'var(--muted)' }}>
              <span>Budget <b style={{ color: budgColor }}>{budgetPct}%</b></span>
              <span>Schedule <b style={{ color: schedColor }}>{(actual - planned) >= 0 ? '+' : ''}{(actual - planned).toFixed(1)}%</b></span>
            </div>
          </div>
        )
      })}
    </>
  )
}

function MiniProjectDetail({ project: p, onBack }) {
  const actual = projectProgress(p)
  const planned = projectPlannedProgress(p)
  const s = projectStatus(p)
  const budgetPct = Math.round((p.spent / p.budget) * 100)
  return (
    <>
      <button onClick={onBack} className="flex items-center gap-1 text-xs font-semibold -mb-1" style={{ color: 'var(--brand-2)' }}>
        <BackArrow /> Portfolio
      </button>
      <div className="card p-3">
        <div className="font-bold text-sm">{p.name}</div>
        <div className="text-[10px] mb-2" style={{ color: 'var(--muted)' }}>{p.city} · {p.type} · {p.siteEngineer}</div>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <div>
            <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Completion</div>
            <div className="text-lg font-extrabold">{actual.toFixed(2)}%</div>
            <div className="text-[10px]" style={{ color: 'var(--muted)' }}>vs {planned.toFixed(0)}% planned</div>
          </div>
          <div>
            <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Budget</div>
            <div className="text-lg font-extrabold" style={s.budget === 'bad' ? { color: 'var(--bad)' } : {}}>{fmtCr(p.spent)}</div>
            <div className="text-[10px]" style={{ color: 'var(--muted)' }}>{budgetPct}% of {fmtCr(p.budget)}</div>
          </div>
        </div>
        <Progress value={actual} />
      </div>
      <div className="card p-3">
        <div className="font-bold text-xs mb-2">Stage progress</div>
        <div className="space-y-2">
          {p.items.map(i => (
            <div key={i.id}>
              <div className="flex justify-between text-[10px]">
                <span className="font-semibold">{i.name}</span>
                <span style={{ color: 'var(--muted)' }}>{fmtNum(i.completed)}/{i.proposed} · <b style={{ color: 'var(--ink)' }}>{itemTechnical(i).toFixed(1)}</b>/{i.weightage}</span>
              </div>
              <Progress value={itemPct(i)} className="mt-0.5" />
            </div>
          ))}
        </div>
      </div>
      {p.updates.length > 0 && (
        <div className="card p-3">
          <div className="font-bold text-xs mb-2">Recent updates</div>
          {p.updates.slice(0, 3).map((u, idx) => (
            <div key={idx} className="border-l-2 pl-2 mb-2" style={{ borderColor: 'var(--brand-2)' }}>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>{fmtDate(u.when)} · {u.who}</div>
              <div className="text-xs">{u.text}</div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export function DevMobilePreview() {
  const { state } = useApp()
  const [selectedId, setSelectedId] = useState(null)
  const portfolio = state.projects.reduce((a, p) => a + p.budget, 0)
  const selectedProject = selectedId ? state.projects.find(p => p.id === selectedId) : null

  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="brand-grad text-white px-4 pt-4 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 grid place-items-center font-bold text-sm">AG</div>
              <div>
                <div className="text-[10px] text-white/70">Developer</div>
                <div className="font-bold text-sm leading-tight">Ankur Gosar</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-white/70">Portfolio</div>
              <div className="font-bold text-sm">{fmtCr(portfolio)}</div>
            </div>
          </div>
        </div>
        <div className="flex-1 scroll-y" style={{ background: 'var(--bg)' }}>
          <div className="p-3 space-y-3">
            {selectedProject
              ? <MiniProjectDetail project={selectedProject} onBack={() => setSelectedId(null)} />
              : <MiniProjectList projects={state.projects} onSelect={setSelectedId} />
            }
          </div>
        </div>
      </div>
    </div>
  )
}
