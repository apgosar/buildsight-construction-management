import { fmtCr, fmtDate } from '../../utils/formatters'

const PALETTE = ['#1e4a7d','#3b82f6','#0ea5e9','#f59e0b','#10b981','#8b5cf6']

export function BudgetTab({ project: p }) {
  const remaining = p.budget - p.spent
  const budgetPct = Math.min(100, (p.spent / p.budget) * 100)
  const sum = p.expenses.reduce((a, e) => a + e.amount, 0)
  const sorted = [...p.expenses].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <div className="card p-5 lg:col-span-2">
        <div className="font-bold mb-3">Budget vs spent</div>
        <div className="flex items-end gap-6 flex-wrap">
          <div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>Total budget</div>
            <div className="text-3xl font-extrabold">{fmtCr(p.budget)}</div>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>Spent so far</div>
            <div className="text-3xl font-extrabold" style={p.spent > p.budget ? { color: 'var(--bad)' } : {}}>{fmtCr(p.spent)}</div>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>Remaining</div>
            <div className="text-3xl font-extrabold" style={{ color: remaining < 0 ? 'var(--bad)' : 'var(--good)' }}>{fmtCr(remaining)}</div>
          </div>
        </div>
        <div className="mt-4 progress" style={{ height: 14 }}>
          <div style={{
            width: `${budgetPct}%`,
            height: '100%',
            borderRadius: 999,
            background: p.spent > p.budget ? '#ef4444' : 'linear-gradient(90deg,#1e4a7d,#3b82f6)',
          }} />
        </div>

        <div className="font-bold mt-6 mb-3">Spend by category</div>
        {p.expenses.map((e, i) => (
          <div key={e.id} className="mb-3">
            <div className="flex justify-between text-sm">
              <span className="font-semibold">{e.category}</span>
              <span>{fmtCr(e.amount)} <span className="text-xs" style={{ color: 'var(--muted)' }}>({Math.round((e.amount / sum) * 100)}%)</span></span>
            </div>
            <div className="h-2 rounded-full mt-1 overflow-hidden" style={{ background: '#eef1f7' }}>
              <div style={{ width: `${(e.amount / sum) * 100}%`, height: '100%', background: PALETTE[i % PALETTE.length] }} />
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <div className="font-bold mb-3">Recent expenses</div>
        <div className="divide-y" style={{ borderColor: 'var(--line)' }}>
          {sorted.map(e => (
            <div key={e.id} className="py-2.5 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{e.category}</div>
                <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{fmtDate(e.date)}</div>
              </div>
              <div className="font-bold">{fmtCr(e.amount)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
