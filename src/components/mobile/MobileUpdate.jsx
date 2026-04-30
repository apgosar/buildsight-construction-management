import { useApp } from '../../store/AppContext'
import { projectProgress, itemPct, itemTechnical } from '../../utils/calculations'
import { fmtNum } from '../../utils/formatters'
import { Progress } from '../ui/Progress'

export function MobileUpdate({ project: p }) {
  const { updateItem, showToast } = useApp()
  const overall = projectProgress(p)

  const handleStep = (itemId, item, delta) => {
    const newVal = Math.max(0, Math.min(item.proposed, item.completed + delta))
    updateItem(p.id, itemId, newVal, p.siteEngineer)
    showToast('Saved · dashboard updated')
  }

  const handleChange = (itemId, value) => {
    updateItem(p.id, itemId, value, p.siteEngineer)
    showToast('Saved · dashboard updated')
  }

  return (
    <>
      <div className="card p-3">
        <div className="text-xs" style={{ color: 'var(--muted)' }}>Overall completion</div>
        <div className="flex items-end justify-between">
          <div className="text-3xl font-extrabold" style={{ color: 'var(--brand-2)' }}>{overall.toFixed(2)}%</div>
          <div className="text-xs" style={{ color: 'var(--muted)' }}>updates instantly →</div>
        </div>
        <Progress value={overall} className="mt-2" />
      </div>

      <div className="card p-3">
        <div className="font-bold text-sm mb-1">Update completed count</div>
        <div className="text-[11px] mb-3" style={{ color: 'var(--muted)' }}>Tap +/− or type the number completed. Saves automatically.</div>
        <div className="space-y-3">
          {p.items.map(i => (
            <div key={i.id} className="border-b pb-3 last:border-b-0 last:pb-0" style={{ borderColor: 'var(--line)' }}>
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-2">
                  <div className="font-semibold text-sm leading-tight">{i.name}</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>Weight {i.weightage} · Proposed {i.proposed}</div>
                </div>
                <div className="stepper">
                  <button onClick={() => handleStep(i.id, i, -1)} aria-label="decrease">−</button>
                  <input
                    type="number"
                    min={0}
                    max={i.proposed}
                    step={0.5}
                    value={fmtNum(i.completed)}
                    onChange={e => handleChange(i.id, e.target.value)}
                  />
                  <button onClick={() => handleStep(i.id, i, +1)} aria-label="increase">+</button>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px]" style={{ color: 'var(--muted)' }}>
                <span>
                  {itemPct(i).toFixed(0)}% of stage · contributes{' '}
                  <b style={{ color: 'var(--ink)' }}>{itemTechnical(i).toFixed(2)}</b> / {i.weightage}
                </span>
              </div>
              <Progress value={itemPct(i)} className="mt-1" />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
