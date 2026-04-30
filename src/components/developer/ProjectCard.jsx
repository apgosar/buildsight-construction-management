import { projectProgress, projectPlannedProgress, projectStatus, itemPct } from '../../utils/calculations'
import { fmtCr, fmtDate, fmtNum } from '../../utils/formatters'
import { statusPill } from '../ui/Pill'
import { Progress } from '../ui/Progress'

export function ProjectCard({ project: p, onClick }) {
  const actual = projectProgress(p)
  const planned = projectPlannedProgress(p)
  const s = projectStatus(p)
  const budgetPct = Math.round((p.spent / p.budget) * 100)
  const lastUpdate = p.updates[0]
  const active = p.items.find(i => i.completed < i.proposed)

  const scheduleColor = s.schedule === 'bad' ? 'var(--bad)' : s.schedule === 'warn' ? 'var(--warn)' : 'var(--good)'
  const budgetColor   = s.budget   === 'bad' ? 'var(--bad)' : s.budget   === 'warn' ? 'var(--warn)' : 'var(--good)'

  return (
    <div className="card card-hover p-5 cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-extrabold text-lg leading-tight">{p.name}</div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{p.city} • {p.type}</div>
        </div>
        {statusPill(s.overall)}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs mb-1" style={{ color: 'var(--muted)' }}>
          <span>Overall completion</span>
          <span><b style={{ color: 'var(--ink)' }}>{actual.toFixed(2)}%</b> · {planned.toFixed(0)}% planned</span>
        </div>
        <Progress value={actual} />
      </div>

      <div className="grid grid-cols-3 gap-1 sm:gap-3 mt-4 text-sm">
        <div>
          <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Budget</div>
          <div className="font-bold">{fmtCr(p.spent)} <span className="text-xs font-normal" style={{ color: 'var(--muted)' }}>/ {fmtCr(p.budget)}</span></div>
          <div className="text-[11px] mt-0.5" style={{ color: budgetColor }}>{budgetPct}% spent</div>
        </div>
        <div>
          <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Schedule</div>
          <div className="font-bold">{(actual - planned) >= 0 ? '+' : ''}{(actual - planned).toFixed(1)}%</div>
          <div className="text-[11px] mt-0.5" style={{ color: scheduleColor }}>vs plan</div>
        </div>
        <div>
          <div className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>Active stage</div>
          <div className="font-bold truncate">{active ? active.name : 'Complete'}</div>
          <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>
            {active ? `${fmtNum(active.completed)} / ${active.proposed}` : '—'}
          </div>
        </div>
      </div>

      {lastUpdate && (
        <div className="mt-4 p-3 rounded-xl text-sm" style={{ background: 'var(--bg)' }}>
          <div className="flex items-center justify-between">
            <span className="tag">Latest update</span>
            <span className="text-[11px]" style={{ color: 'var(--muted)' }}>{fmtDate(lastUpdate.when)} • {lastUpdate.who}</span>
          </div>
          <div className="mt-1">{lastUpdate.text}</div>
        </div>
      )}
    </div>
  )
}
