import { useApp } from '../../store/AppContext'
import { projectStatus } from '../../utils/calculations'
import { fmtCr } from '../../utils/formatters'

export function KPIRow() {
  const { state } = useApp()
  const { projects } = state
  const total = projects.length
  const onTrack = projects.filter(p => projectStatus(p).overall === 'good').length
  const delayed = projects.filter(p => projectStatus(p).schedule !== 'good').length
  const overBudget = projects.filter(p => projectStatus(p).budget === 'bad').length
  const portfolio = projects.reduce((a, p) => a + p.budget, 0)
  const cities = new Set(projects.map(p => p.city)).size

  const cards = [
    { label: 'Active projects', value: total, sub: `across ${cities} cities` },
    { label: 'On track', value: onTrack, sub: 'no schedule or budget issues', color: 'var(--good)' },
    { label: 'Schedule delays', value: delayed, sub: 'behind plan by >3%', color: 'var(--warn)' },
    { label: 'Portfolio value', value: fmtCr(portfolio), sub: `${overBudget} over budget` },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
      {cards.map(c => (
        <div key={c.label} className="card p-4">
          <div className="text-xs" style={{ color: 'var(--muted)' }}>{c.label}</div>
          <div className="text-2xl font-extrabold mt-1" style={c.color ? { color: c.color } : {}}>{c.value}</div>
          <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{c.sub}</div>
        </div>
      ))}
    </div>
  )
}
