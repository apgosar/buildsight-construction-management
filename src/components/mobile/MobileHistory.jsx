import { fmtDate } from '../../utils/formatters'

export function MobileHistory({ project: p }) {
  return (
    <div className="card p-4">
      <div className="font-bold mb-2">All updates</div>
      {p.updates.length ? p.updates.map((u, idx) => (
        <div key={idx} className="border-l-2 pl-3 py-2" style={{ borderColor: 'var(--brand-2)' }}>
          <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{fmtDate(u.when)} • {u.who}</div>
          <div className="text-sm">{u.text}</div>
        </div>
      )) : <div className="text-sm" style={{ color: 'var(--muted)' }}>No updates yet.</div>}
    </div>
  )
}
