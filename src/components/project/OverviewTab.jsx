import { projectProgress, projectPlannedProgress, projectStatus, itemPct, itemTechnical } from '../../utils/calculations'
import { fmtDate, fmtNum } from '../../utils/formatters'
import { Progress } from '../ui/Progress'

export function OverviewTab({ project: p, onViewStages }) {
  const actual = projectProgress(p)
  const planned = projectPlannedProgress(p)
  const s = projectStatus(p)

  const health = [
    {
      label: 'Schedule',
      kind: s.schedule,
      value: ((actual - planned) >= 0 ? '+' : '') + (actual - planned).toFixed(1) + '%',
      sub: 'actual vs planned',
    },
    {
      label: 'Budget',
      kind: s.budget,
      value: Math.round((p.spent / p.budget) * 100) + '%',
      sub: 'of budget spent',
    },
    {
      label: 'Pace',
      kind: actual >= planned ? 'good' : actual >= planned - 10 ? 'warn' : 'bad',
      value: actual >= planned ? 'Steady' : 'Slowing',
      sub: 'recent 30-day trend',
    },
  ]

  const colorFor = (kind) => kind === 'bad' ? 'var(--bad)' : kind === 'warn' ? 'var(--warn)' : 'var(--good)'

  const topItems = [...p.items].sort((a, b) => itemTechnical(b) - itemTechnical(a)).slice(0, 6)

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <div className="card p-5 lg:col-span-2">
        <div className="font-bold mb-3">Project health</div>
        <div className="grid sm:grid-cols-3 gap-3">
          {health.map(c => (
            <div key={c.label} className="p-4 rounded-xl" style={{ background: 'var(--bg)' }}>
              <div className="text-xs" style={{ color: 'var(--muted)' }}>{c.label}</div>
              <div className="text-2xl font-extrabold mt-1" style={{ color: colorFor(c.kind) }}>{c.value}</div>
              <div className="text-[11px] mt-1" style={{ color: 'var(--muted)' }}>{c.sub}</div>
            </div>
          ))}
        </div>

        <div className="font-bold mt-6 mb-3">Top contributors to overall %</div>
        <div className="space-y-3">
          {topItems.map(i => (
            <div key={i.id}>
              <div className="flex justify-between text-sm">
                <span className="font-semibold">{i.name}</span>
                <span style={{ color: 'var(--muted)' }}>
                  {fmtNum(i.completed)} / {i.proposed} •{' '}
                  <b style={{ color: 'var(--ink)' }}>{itemTechnical(i).toFixed(2)}</b> of {i.weightage}
                </span>
              </div>
              <Progress value={itemPct(i)} className="mt-1" />
            </div>
          ))}
        </div>
        <div className="mt-4 text-right">
          <button onClick={onViewStages} className="text-sm font-semibold hover:underline" style={{ color: 'var(--brand-2)' }}>
            View full stage report →
          </button>
        </div>
      </div>

      <div className="card p-5">
        <div className="font-bold mb-3">Recent updates</div>
        <div className="space-y-3">
          {p.updates.length ? p.updates.map((u, idx) => (
            <div key={idx} className="border-l-2 pl-3" style={{ borderColor: 'var(--brand-2)' }}>
              <div className="text-xs" style={{ color: 'var(--muted)' }}>{fmtDate(u.when)} • {u.who}</div>
              <div className="text-sm">{u.text}</div>
            </div>
          )) : <div className="text-sm" style={{ color: 'var(--muted)' }}>No updates yet.</div>}
        </div>
      </div>
    </div>
  )
}
