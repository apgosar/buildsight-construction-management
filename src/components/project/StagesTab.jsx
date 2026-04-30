import { useApp } from '../../store/AppContext'
import { projectProgress, itemPct, itemTechnical } from '../../utils/calculations'
import { fmtNum } from '../../utils/formatters'
import { CONSTRUCTION_STAGES, FINISHING_STAGES } from '../../data/resourceNorms'

// Visual identity for each category
const CATEGORY = {
  construction: {
    label: 'Construction',
    headerBg: '#dbeafe',   // blue-100
    headerColor: '#1e3a5f',
    rowBg: '#f0f7ff',
    accent: '#1e4a7d',
    dot: '#3b82f6',
  },
  finishing: {
    label: 'Finishing',
    headerBg: '#fef3c7',   // amber-100
    headerColor: '#78350f',
    rowBg: '#fffbeb',
    accent: '#d97706',
    dot: '#f59e0b',
  },
}

function categoryOf(id) {
  if (CONSTRUCTION_STAGES.includes(id)) return 'construction'
  if (FINISHING_STAGES.includes(id))    return 'finishing'
  return null
}

function SectionHeaderRow({ category }) {
  const c = CATEGORY[category]
  return (
    <tr>
      <td
        colSpan={6}
        style={{
          background: c.headerBg,
          color: c.headerColor,
          fontWeight: 700,
          fontSize: 11,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          padding: '6px 10px',
          borderTop: `2px solid ${c.dot}`,
          borderBottom: `1px solid #d6dbe6`,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: c.dot,
            marginRight: 6,
            verticalAlign: 'middle',
          }}
        />
        {c.label} Stages
      </td>
    </tr>
  )
}

export function StagesTab({ project: p }) {
  const { updateItem } = useApp()

  const handleChange = (itemId, value, el) => {
    updateItem(p.id, itemId, value, p.siteEngineer + ' (dev edit)')
    if (el) {
      el.classList.add('saved-flash')
      setTimeout(() => el.classList.remove('saved-flash'), 1000)
    }
  }

  const total = projectProgress(p)

  // Build rows, inserting a section header whenever the category changes
  const rows = []
  let lastCat = null
  for (const i of p.items) {
    const cat = categoryOf(i.id)
    if (cat && cat !== lastCat) {
      rows.push({ type: 'header', cat })
      lastCat = cat
    }
    rows.push({ type: 'item', item: i, cat })
  }

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <div className="font-bold">Stage Completion Report</div>
          <div className="text-xs" style={{ color: 'var(--muted)' }}>
            Site engineer updates the <b style={{ color: 'var(--ink)' }}>Completed</b> column. Everything else is calculated automatically.
          </div>
        </div>
        <div className="flex items-center gap-4">
          {/* Legend */}
          <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--muted)' }}>
            <span className="flex items-center gap-1">
              <span style={{ display:'inline-block', width:8, height:8, borderRadius:'50%', background: CATEGORY.construction.dot }} />
              Construction
            </span>
            <span className="flex items-center gap-1">
              <span style={{ display:'inline-block', width:8, height:8, borderRadius:'50%', background: CATEGORY.finishing.dot }} />
              Finishing
            </span>
          </div>
          <div className="text-sm">
            <span style={{ color: 'var(--muted)' }}>Overall: </span>
            <span className="font-extrabold text-lg" style={{ color: 'var(--brand-2)' }}>{total.toFixed(2)}%</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="stage-table">
          <thead>
            <tr>
              <th>Items</th>
              <th className="num">% Weightage</th>
              <th className="num">Proposed</th>
              <th className="num" style={{ background: '#fff4e0' }}>Completed ✏️</th>
              <th className="num">% Completed</th>
              <th className="num">Technical</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              if (row.type === 'header') {
                return <SectionHeaderRow key={`hdr-${row.cat}`} category={row.cat} />
              }
              const i = row.item
              const c = CATEGORY[row.cat] ?? {}
              const done = i.completed >= i.proposed
              return (
                <tr
                  key={i.id}
                  style={{ background: done ? 'transparent' : c.rowBg }}
                >
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {/* left accent bar */}
                      <span style={{
                        display: 'inline-block',
                        width: 3,
                        height: 14,
                        borderRadius: 2,
                        background: done ? '#d1d5db' : c.accent,
                        flexShrink: 0,
                      }} />
                      <span style={{ color: done ? 'var(--muted)' : 'inherit', textDecoration: done ? 'line-through' : 'none' }}>
                        {i.name}
                      </span>
                      {done && (
                        <span style={{ fontSize: 10, color: '#059669', fontWeight: 700, marginLeft: 2 }}>✓</span>
                      )}
                    </span>
                  </td>
                  <td className="num">{i.weightage}</td>
                  <td className="num">{i.proposed}</td>
                  <td className="num">
                    <input
                      type="number"
                      min={0}
                      max={i.proposed}
                      step={0.5}
                      defaultValue={fmtNum(i.completed)}
                      key={`${i.id}-${i.completed}`}
                      onChange={e => handleChange(i.id, e.target.value, e.target)}
                      className="w-16 rounded px-1 py-1 text-right"
                      style={{ border: '1px solid var(--line)' }}
                    />
                  </td>
                  <td className="num">{itemPct(i).toFixed(0)}%</td>
                  <td className="num" style={{ fontWeight: done ? 400 : 600, color: done ? 'var(--muted)' : 'inherit' }}>
                    {itemTechnical(i).toFixed(2)}
                  </td>
                </tr>
              )
            })}
            <tr className="total">
              <td>Overall project completion</td>
              <td className="num">100</td>
              <td></td>
              <td></td>
              <td></td>
              <td className="num">{total.toFixed(2)}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
