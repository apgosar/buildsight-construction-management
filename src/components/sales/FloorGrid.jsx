import { useState } from 'react'
import { FlatDetail } from './FlatDetail'

const STATUS_CONFIG = {
  Sold:   { bg: '#fee2e2', border: '#dc2626', text: '#991b1b' },
  Unsold: { bg: '#dcfce7', border: '#16a34a', text: '#15803d' },
  Tenant: { bg: '#fef3c7', border: '#d97706', text: '#92400e' },
}

function UnitCell({ unit, dimmed, onClick }) {
  const sc = STATUS_CONFIG[unit.status] ?? STATUS_CONFIG.Unsold
  return (
    <button
      onClick={() => onClick(unit)}
      title={`${unit.flatNo} — ${unit.status}${unit.customerName ? ` · ${unit.customerName}` : ''}`}
      style={{
        background: dimmed ? '#f8fafc' : sc.bg,
        border: `1.5px solid ${dimmed ? '#e2e8f0' : sc.border}`,
        color: dimmed ? '#cbd5e1' : sc.text,
        borderRadius: 6,
        padding: '5px 8px',
        minWidth: 54,
        fontSize: 11,
        fontWeight: 600,
        cursor: 'pointer',
        opacity: dimmed ? 0.35 : 1,
        transition: 'opacity 0.15s, transform 0.1s',
        textAlign: 'center',
        lineHeight: 1.3,
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={e => { if (!dimmed) e.currentTarget.style.transform = 'scale(1.06)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
    >
      <div>{unit.flatNo}</div>
      {unit.structure && (
        <div style={{ fontSize: 9, fontWeight: 400, opacity: 0.75, marginTop: 1 }}>{unit.structure}</div>
      )}
    </button>
  )
}

export function FloorGrid({ units, filters }) {
  const [selected, setSelected] = useState(null)

  // Group units by floor, descending
  const byFloor = {}
  for (const u of units) {
    if (!byFloor[u.floor]) byFloor[u.floor] = []
    byFloor[u.floor].push(u)
  }
  const floors = Object.keys(byFloor).map(Number).sort((a, b) => b - a)

  const hasFilter = filters.floor !== '' || filters.structure !== '' || filters.status !== ''

  function matches(u) {
    if (filters.floor !== '' && u.floor !== Number(filters.floor)) return false
    if (filters.structure !== '' && u.structure !== filters.structure) return false
    if (filters.status !== '' && u.status !== filters.status) return false
    return true
  }

  if (units.length === 0) {
    return (
      <div className="py-10 text-center" style={{ color: 'var(--muted)' }}>
        No units data available for this project.
      </div>
    )
  }

  return (
    <>
      <div className="overflow-x-auto pb-2">
        <div style={{ minWidth: 340 }}>
          {floors.map(floor => {
            const flUnits = byFloor[floor]
            const anyMatch = !hasFilter || flUnits.some(u => matches(u))
            if (hasFilter && !anyMatch) return null

            return (
              <div key={floor} className="flex items-center gap-2 mb-1.5">
                <div
                  style={{
                    width: 76,
                    flexShrink: 0,
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'var(--muted)',
                    textAlign: 'right',
                    paddingRight: 8,
                  }}
                >
                  {flUnits[0]?.floorLabel}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {flUnits.map(u => (
                    <UnitCell
                      key={u.id}
                      unit={u}
                      dimmed={hasFilter && !matches(u)}
                      onClick={setSelected}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {selected && <FlatDetail unit={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
