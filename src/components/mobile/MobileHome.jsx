import { useApp } from '../../store/AppContext'
import { projectProgress, projectPlannedProgress, itemPct } from '../../utils/calculations'
import { fmtDate, fmtNum } from '../../utils/formatters'
import { Progress } from '../ui/Progress'

export function MobileHome({ project: p, onUpdateTab, onExpenseTab }) {
  const { addNote, showToast } = useApp()
  const overall = projectProgress(p)
  const planned = projectPlannedProgress(p)
  const next = p.items.find(i => i.completed < i.proposed)

  const handleQuickNote = () => {
    const text = window.prompt('Add a quick site note:')
    if (!text) return
    addNote(p.id, text, p.siteEngineer)
    showToast('Note added')
  }

  return (
    <>
      <div className="card p-4">
        <div className="text-xs" style={{ color: 'var(--muted)' }}>Today</div>
        <div className="font-extrabold">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: '2-digit', month: 'short' })}</div>
        <div className="mt-3 text-sm">{p.name}</div>
        <div className="text-xs" style={{ color: 'var(--muted)' }}>{p.city} • {p.type}</div>
        <div className="mt-3">
          <div className="flex justify-between text-xs">
            <span>Overall completion</span>
            <span><b>{overall.toFixed(2)}%</b> · {planned.toFixed(0)}% planned</span>
          </div>
          <Progress value={overall} className="mt-1" />
        </div>
      </div>

      <div className="card p-4">
        <div className="text-xs" style={{ color: 'var(--muted)' }}>Next active stage</div>
        <div className="font-extrabold">{next ? next.name : 'All stages complete'}</div>
        {next && (
          <>
            <div className="mt-2 flex justify-between text-xs">
              <span>{fmtNum(next.completed)} / {next.proposed} done</span>
              <span><b>{itemPct(next).toFixed(0)}%</b></span>
            </div>
            <Progress value={itemPct(next)} className="mt-1" />
            <button
              onClick={onUpdateTab}
              className="mt-3 w-full text-white rounded-xl py-2.5 font-semibold"
              style={{ background: 'var(--brand)' }}
            >
              Update stage progress
            </button>
          </>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={onExpenseTab} className="card p-3 text-left">
          <div className="text-xl">💸</div>
          <div className="font-bold mt-1 text-sm">Log expense</div>
          <div className="text-[11px]" style={{ color: 'var(--muted)' }}>Materials, labor, etc.</div>
        </button>
        <button onClick={handleQuickNote} className="card p-3 text-left">
          <div className="text-xl">📝</div>
          <div className="font-bold mt-1 text-sm">Daily note</div>
          <div className="text-[11px]" style={{ color: 'var(--muted)' }}>Add a quick update</div>
        </button>
      </div>

      <div className="card p-4">
        <div className="text-xs mb-2" style={{ color: 'var(--muted)' }}>Recent updates</div>
        {p.updates.slice(0, 4).length ? p.updates.slice(0, 4).map((u, idx) => (
          <div key={idx} className="border-l-2 pl-3 py-1.5" style={{ borderColor: 'var(--brand-2)' }}>
            <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{fmtDate(u.when)} • {u.who}</div>
            <div className="text-sm">{u.text}</div>
          </div>
        )) : <div className="text-sm" style={{ color: 'var(--muted)' }}>No updates yet.</div>}
      </div>
    </>
  )
}
