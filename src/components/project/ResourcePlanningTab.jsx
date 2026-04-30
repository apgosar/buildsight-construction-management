import { useState } from 'react'
import { predictResources, isCategoryComplete, categoryStagesSummary } from '../../utils/resourceCalculations'
import { Progress } from '../ui/Progress'
import { fmtNum } from '../../utils/formatters'

// ─── Icons ────────────────────────────────────────────────────────────────────

const HardHatIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/>
    <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/>
    <path d="M4 15v-3a8 8 0 0 1 16 0v3"/>
  </svg>
)

const BrickIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="5" rx="1"/>
    <rect x="2" y="14" width="20" height="5" rx="1"/>
    <line x1="7" y1="7" x2="7" y2="3"/><line x1="17" y1="7" x2="17" y2="3"/>
    <line x1="12" y1="14" x2="12" y2="12"/><line x1="5" y1="19" x2="5" y2="22"/>
    <line x1="19" y1="19" x2="19" y2="22"/>
  </svg>
)

const CraneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22V8"/><path d="M4 12 12 8l8 4"/>
    <path d="M4 12v3l4 2"/><path d="M12 8V3"/>
    <path d="M12 3l6 3"/><line x1="12" y1="15" x2="12" y2="22"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n) {
  return Math.round(n).toLocaleString('en-IN')
}

function horizonLabel(h) {
  if (h === null) return 'next stage only'
  return `next ${h} days`
}

// ─── Small sub-components ─────────────────────────────────────────────────────

function ResourceTable({ rows, cols }) {
  if (rows.length === 0) return (
    <div className="text-sm py-3 text-center" style={{ color: 'var(--muted)' }}>Nothing required for this period.</div>
  )
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr style={{ background: 'var(--bg)' }}>
            {cols.map(c => (
              <th
                key={c.key}
                className={`py-2 px-3 font-semibold text-[11px] uppercase tracking-wide border-b ${c.align === 'right' ? 'text-right' : 'text-left'}`}
                style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? '' : ''} style={{ borderBottom: '1px solid var(--line)' }}>
              {cols.map(c => (
                <td key={c.key} className={`py-2 px-3 ${c.align === 'right' ? 'text-right font-semibold tabular-nums' : ''}`}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ResourceSection({ title, icon, color, project, horizon }) {
  const category = title === 'Construction' ? 'construction' : 'finishing'
  const complete = isCategoryComplete(project, category)
  const stageSummary = categoryStagesSummary(project, category)
  const result = predictResources(project, horizon, category)
  const [activeTab, setActiveTab] = useState('labor')

  const tabs = [
    { id: 'labor',     label: `👷 Labor (${result.totalWorkers})` },
    { id: 'materials', label: `🧱 Materials (${result.materials.length})` },
    { id: 'equipment', label: `🏗️ Equipment (${result.equipment.length})` },
  ]

  const coverageText = result.stages.length === 0
    ? (complete ? 'All stages complete ✓' : 'No active stages in this horizon')
    : result.stages.map(s => {
        const u = s.units
        const label = u < 0.1 ? '<0.1' : fmtNum(parseFloat(u.toFixed(2)))
        return `${s.name} (${label} of ${s.proposed} units)`
      }).join(' + ')

  return (
    <div className="card overflow-hidden">
      {/* Section header */}
      <div className="px-5 py-4 flex items-center justify-between gap-3 flex-wrap" style={{ background: color + '12', borderBottom: '1px solid var(--line)' }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg grid place-items-center" style={{ background: color, color: '#fff' }}>
            {icon}
          </div>
          <div>
            <div className="font-extrabold">{title} Resource Planning</div>
            <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>
              Scope: {coverageText}
            </div>
          </div>
        </div>
        {complete && (
          <span className="pill pill-good"><span className="w-1.5 h-1.5 rounded-full bg-current"/>All done</span>
        )}
      </div>

      {/* Stage progress mini-bar */}
      <div className="px-5 pt-3 pb-2 grid gap-1.5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
        {stageSummary.map(s => (
          <div key={s.id} className="flex items-center gap-1.5">
            {s.done
              ? <span className="flex-shrink-0 w-4 h-4 rounded-full grid place-items-center" style={{ background: 'var(--good)', color: '#fff' }}><CheckIcon /></span>
              : <span className="flex-shrink-0 w-4 h-4 rounded-full" style={{ border: '2px solid var(--line)', background: s.pct > 0 ? 'var(--brand-2)' : 'transparent', opacity: s.pct > 0 ? 1 : 0.4 }} />
            }
            <span className="text-[11px] truncate font-medium" style={{ color: s.done ? 'var(--muted)' : 'var(--ink)', textDecoration: s.done ? 'line-through' : 'none' }}>
              {s.name}
            </span>
            <span className="text-[10px] ml-auto flex-shrink-0" style={{ color: 'var(--muted)' }}>{s.pct.toFixed(0)}%</span>
          </div>
        ))}
      </div>

      {/* Content */}
      {complete ? (
        <div className="px-5 py-6 text-center">
          <div className="text-3xl mb-2">✅</div>
          <div className="font-semibold">All {title.toLowerCase()} stages complete</div>
          <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>No resources needed for this phase.</div>
        </div>
      ) : result.stages.length === 0 ? (
        <div className="px-5 py-6 text-center" style={{ color: 'var(--muted)' }}>
          <div className="text-2xl mb-2">📅</div>
          <div className="text-sm">No active stages in this category for the selected horizon.</div>
        </div>
      ) : (
        <div className="px-5 pb-5 pt-3">
          {/* Resource sub-tabs */}
          <div className="flex gap-1 mb-4 p-1 rounded-xl" style={{ background: 'var(--bg)' }}>
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors ${activeTab === t.id ? 'bg-white shadow-sm' : ''}`}
                style={{ color: activeTab === t.id ? 'var(--brand)' : 'var(--muted)', border: activeTab === t.id ? '1px solid var(--line)' : '1px solid transparent' }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'labor' && (
            <>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--muted)' }}>Manpower requirements</span>
                <span className="pill pill-info">Total: {fmt(result.totalWorkers)} workers</span>
              </div>
              <ResourceTable
                rows={result.labor}
                cols={[
                  { key: 'key', label: 'Role' },
                  { key: 'qty', label: 'Required', align: 'right', render: r => fmt(r.qty) },
                ]}
              />
              <div className="mt-3 p-3 rounded-xl text-xs" style={{ background: 'var(--bg)', color: 'var(--muted)' }}>
                💡 These are concurrent peak requirements. Actual deployment depends on your construction schedule and site area per floor.
              </div>
            </>
          )}

          {activeTab === 'materials' && (
            <>
              <div className="mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--muted)' }}>Material procurement list</span>
              </div>
              <ResourceTable
                rows={result.materials}
                cols={[
                  { key: 'key',  label: 'Material' },
                  { key: 'qty',  label: 'Quantity', align: 'right', render: r => fmt(r.qty) },
                  { key: 'unit', label: 'Unit',     align: 'right' },
                ]}
              />
              <div className="mt-3 p-3 rounded-xl text-xs" style={{ background: 'var(--bg)', color: 'var(--muted)' }}>
                💡 Add 5–10% wastage buffer to all material quantities before placing orders. Quantities scale with remaining units of work.
              </div>
            </>
          )}

          {activeTab === 'equipment' && (
            <>
              <div className="mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--muted)' }}>Equipment & machinery</span>
              </div>
              <ResourceTable
                rows={result.equipment}
                cols={[
                  { key: 'key',  label: 'Equipment' },
                  { key: 'qty',  label: 'Qty',  align: 'right', render: r => fmt(r.qty) },
                  { key: 'unit', label: 'Unit', align: 'right' },
                ]}
              />
              <div className="mt-3 p-3 rounded-xl text-xs" style={{ background: 'var(--bg)', color: 'var(--muted)' }}>
                💡 Equipment quantities represent concurrent peak need. For multi-stage horizons, shared equipment (cranes, mixers) is not double-counted.
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Main Tab ─────────────────────────────────────────────────────────────────

const HORIZONS = [
  { value: null, label: 'Next Stage' },
  { value: 15,   label: 'Next 15 Days' },
  { value: 30,   label: 'Next 30 Days' },
]

export function ResourcePlanningTab({ project }) {
  const [horizon, setHorizon] = useState(null)

  const horizonDesc = {
    null: 'Resources needed to complete the first active stage in each category.',
    15:   'Resources required across all active stages in the next 15 days, based on planned completion rate.',
    30:   'Resources required across all active stages in the next 30 days, based on planned completion rate.',
  }

  return (
    <div className="space-y-5">
      {/* Horizon selector */}
      <div className="card p-4 flex items-start gap-4 flex-wrap">
        <div className="flex-1">
          <div className="font-bold">Planning Horizon</div>
          <div className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>{horizonDesc[horizon]}</div>
        </div>
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--bg)', flexShrink: 0 }}>
          {HORIZONS.map(h => (
            <button
              key={String(h.value)}
              onClick={() => setHorizon(h.value)}
              className="px-4 py-2 rounded-lg font-semibold text-sm transition-all"
              style={{
                background: horizon === h.value ? 'var(--brand)' : 'transparent',
                color:      horizon === h.value ? '#fff' : 'var(--muted)',
                border:     horizon === h.value ? 'none' : '1px solid transparent',
              }}
            >
              {h.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <ResourceSection
          title="Construction"
          icon={<CraneIcon />}
          color="#1e4a7d"
          project={project}
          horizon={horizon}
        />
        <ResourceSection
          title="Finishing"
          icon={<HardHatIcon />}
          color="#f59e0b"
          project={project}
          horizon={horizon}
        />
      </div>

      <div className="card p-4 text-xs" style={{ color: 'var(--muted)' }}>
        <b style={{ color: 'var(--ink)' }}>About these estimates</b> — Resource norms are based on standard Indian construction industry benchmarks per unit of work (per floor / per slab). Actual requirements vary by building design, floor plate area, contractor productivity, and local material availability. Use these figures as a planning baseline, not a final procurement schedule.
      </div>
    </div>
  )
}
