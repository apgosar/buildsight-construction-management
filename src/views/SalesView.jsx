import { useState, useMemo } from 'react'
import { useApp } from '../store/AppContext'
import { fmtCr } from '../utils/formatters'
import { FloorGrid } from '../components/sales/FloorGrid'

function KpiCard({ label, value, sub, color }) {
  return (
    <div className="card p-4 text-center" style={{ borderTop: `3px solid ${color}` }}>
      <div className="text-xl sm:text-2xl font-extrabold" style={{ color }}>{value}</div>
      <div className="text-xs font-semibold mt-0.5">{label}</div>
      {sub && <div className="text-[10px] mt-0.5" style={{ color: 'var(--muted)' }}>{sub}</div>}
    </div>
  )
}

const STATUS_COLORS = { Sold: '#dc2626', Unsold: '#16a34a', Tenant: '#d97706' }

export function SalesView() {
  const { state } = useApp()
  const [projectId, setProjectId] = useState(state.projects[0]?.id ?? null)
  const [filters, setFilters] = useState({ floor: '', structure: '', status: '' })

  const project = state.projects.find(p => p.id === projectId)
  const units = project?.units ?? []

  // KPIs
  const sold   = units.filter(u => u.status === 'Sold')
  const unsold = units.filter(u => u.status === 'Unsold')
  const tenant = units.filter(u => u.status === 'Tenant')
  const totalRevenue    = sold.reduce((s, u) => s + (u.saleValue   ?? 0), 0)
  const totalReceivable = sold.reduce((s, u) => s + (u.receivable  ?? 0), 0)

  // Filter option lists
  const floorOptions = useMemo(() => {
    const seen = new Set()
    const opts = []
    ;[...units].sort((a, b) => b.floor - a.floor).forEach(u => {
      if (!seen.has(u.floor)) { seen.add(u.floor); opts.push({ value: u.floor, label: u.floorLabel }) }
    })
    return opts
  }, [units])

  const structureOptions = useMemo(() => [...new Set(units.map(u => u.structure))].sort(), [units])

  const setFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }))

  const handleProjectChange = (id) => {
    setProjectId(id)
    setFilters({ floor: '', structure: '', status: '' })
  }

  const pctSold = units.length ? ((sold.length / units.length) * 100).toFixed(0) : 0

  return (
    <div className="space-y-5 fade-in">
      {/* Header + Project selector */}
      <div className="card p-4 sm:p-5">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div>
            <h1 className="text-xl font-extrabold">Sales Dashboard</h1>
            <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
              Click any unit to view full details
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {state.projects.map(p => (
            <button
              key={p.id}
              onClick={() => handleProjectChange(p.id)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: projectId === p.id ? 'var(--brand)' : 'var(--bg)',
                color:      projectId === p.id ? '#fff'         : 'var(--muted)',
                border:     `1px solid ${projectId === p.id ? 'var(--brand)' : 'var(--line)'}`,
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <KpiCard label="Total Units"  value={units.length}     color="var(--brand)"   />
        <KpiCard label="Sold"         value={sold.length}      color="#dc2626"        sub={`${pctSold}% inventory`} />
        <KpiCard label="Available"    value={unsold.length}    color="#16a34a"        />
        <KpiCard label="Tenant"       value={tenant.length}    color="#d97706"        />
        <KpiCard
          label="Sale Value"
          value={fmtCr(totalRevenue)}
          color="var(--brand-2)"
          sub={`${fmtCr(totalReceivable)} receivable`}
        />
      </div>

      {/* Filter bar + Grid */}
      <div className="card p-4 sm:p-5">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-5 items-end">
          {/* Floor */}
          <div>
            <div className="text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--muted)' }}>Floor</div>
            <select
              value={filters.floor}
              onChange={e => setFilter('floor', e.target.value)}
              className="rounded-lg px-3 py-1.5 text-sm"
              style={{ border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)' }}
            >
              <option value="">All Floors</option>
              {floorOptions.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Structure */}
          <div>
            <div className="text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--muted)' }}>Structure</div>
            <select
              value={filters.structure}
              onChange={e => setFilter('structure', e.target.value)}
              className="rounded-lg px-3 py-1.5 text-sm"
              style={{ border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)' }}
            >
              <option value="">All Types</option>
              {structureOptions.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Status */}
          <div>
            <div className="text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--muted)' }}>Status</div>
            <div className="flex gap-1">
              {['', 'Sold', 'Unsold', 'Tenant'].map(s => (
                <button
                  key={s}
                  onClick={() => setFilter('status', s)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  style={{
                    background: filters.status === s
                      ? (s ? STATUS_COLORS[s] : 'var(--brand)')
                      : 'var(--bg)',
                    color: filters.status === s ? '#fff' : 'var(--muted)',
                    border: '1px solid var(--line)',
                  }}
                >
                  {s || 'All'}
                </button>
              ))}
            </div>
          </div>

          {/* Clear filters */}
          {(filters.floor || filters.structure || filters.status) && (
            <button
              onClick={() => setFilters({ floor: '', structure: '', status: '' })}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold"
              style={{ color: 'var(--muted)', border: '1px solid var(--line)', background: 'var(--bg)' }}
            >
              ✕ Clear
            </button>
          )}

          {/* Legend */}
          <div className="flex gap-4 ml-auto text-xs items-center flex-wrap" style={{ color: 'var(--muted)' }}>
            {[
              { label: 'Sold',      bg: '#fee2e2', border: '#dc2626' },
              { label: 'Available', bg: '#dcfce7', border: '#16a34a' },
              { label: 'Tenant',    bg: '#fef3c7', border: '#d97706' },
            ].map(({ label, bg, border }) => (
              <span key={label} className="flex items-center gap-1.5">
                <span style={{ width: 12, height: 12, borderRadius: 3, display: 'inline-block', background: bg, border: `1.5px solid ${border}` }} />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Grid */}
        <FloorGrid units={units} filters={filters} />
      </div>
    </div>
  )
}
