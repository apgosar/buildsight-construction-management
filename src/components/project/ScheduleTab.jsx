import { itemPct } from '../../utils/calculations'
import { fmtNum } from '../../utils/formatters'

export function ScheduleTab({ project: p }) {
  const dates = p.items.flatMap(i => [i.plannedStart, i.plannedEnd]).map(d => new Date(d).getTime())
  const minT = Math.min(...dates)
  const maxT = Math.max(...dates)
  const totalSpan = maxT - minT
  const today = Date.now()
  const todayPct = ((today - minT) / totalSpan) * 100

  const months = []
  const cur = new Date(minT)
  cur.setDate(1)
  while (cur.getTime() <= maxT) {
    months.push(new Date(cur))
    cur.setMonth(cur.getMonth() + 1)
  }
  const monthLabel = d => d.toLocaleDateString('en-GB', { month: 'short', year: '2-digit' })

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-3">
        <div className="font-bold">Planned vs actual timeline</div>
        <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--muted)' }}>
          <span className="inline-flex items-center gap-2"><span className="w-4 h-2 rounded" style={{ background: '#cdd9ec' }} />Planned</span>
          <span className="inline-flex items-center gap-2"><span className="w-4 h-2 rounded" style={{ background: 'var(--brand-2)' }} />Actual</span>
          <span className="inline-flex items-center gap-2"><span className="w-px h-3" style={{ background: 'var(--bad)' }} />Today</span>
        </div>
      </div>

      <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
        <div style={{ minWidth: 760 }}>
          <div className="grid" style={{ gridTemplateColumns: '220px 1fr' }}>
            <div />
            <div className="relative">
              <div className="flex text-[10px] border-b pb-1" style={{ color: 'var(--muted)', borderColor: 'var(--line)' }}>
                {months.map((d, i) => <div key={i} style={{ flex: 1, textAlign: 'center' }}>{monthLabel(d)}</div>)}
              </div>
            </div>
          </div>

          {p.items.map(i => {
            const ps = new Date(i.plannedStart).getTime()
            const pe = new Date(i.plannedEnd).getTime()
            const planLeft  = ((ps - minT) / totalSpan) * 100
            const planWidth = ((pe - ps) / totalSpan) * 100
            const actWidth  = planWidth * (itemPct(i) / 100)
            return (
              <div key={i.id} className="grid" style={{ gridTemplateColumns: '220px 1fr' }}>
                <div className="text-sm py-3 pr-3 border-r" style={{ borderColor: 'var(--line)' }}>
                  <div className="font-semibold">{i.name}</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{fmtNum(i.completed)} / {i.proposed} done</div>
                </div>
                <div className="gantt-row gantt-grid">
                  <div className="gantt-bar plan" style={{ left: `${planLeft}%`, width: `${planWidth}%` }} />
                  <div className="gantt-bar actual" style={{ left: `${planLeft}%`, width: `${actWidth}%` }} />
                  {todayPct >= 0 && todayPct <= 100 && (
                    <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${todayPct}%`, width: 1, background: 'var(--bad)' }} />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
