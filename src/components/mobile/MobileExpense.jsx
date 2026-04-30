import { useState } from 'react'
import { useApp } from '../../store/AppContext'
import { fmtCr, fmtDate } from '../../utils/formatters'

export function MobileExpense({ project: p }) {
  const { addExpense, showToast } = useApp()
  const [category, setCategory] = useState('Labor')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const amt = Number(amount)
    if (!amt || amt <= 0) return
    addExpense(p.id, category, amt, note)
    showToast('Expense saved')
    setAmount('')
    setNote('')
  }

  const sorted = [...p.expenses].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <div className="card p-4">
        <div className="font-bold">Log an expense</div>
        <form onSubmit={handleSubmit}>
          <label className="block text-xs mt-3" style={{ color: 'var(--muted)' }}>Category</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full mt-1 rounded-lg px-3 py-2 text-sm"
            style={{ border: '1px solid var(--line)' }}
          >
            <option>Labor</option>
            <option>Materials</option>
            <option>Equipment</option>
            <option>Permits</option>
            <option>Other</option>
          </select>

          <label className="block text-xs mt-3" style={{ color: 'var(--muted)' }}>Amount (₹)</label>
          <input
            type="number"
            min={1}
            placeholder="e.g. 500000"
            required
            value={amount}
            onChange={e => setAmount(e.target.value)}
            className="w-full mt-1 rounded-lg px-3 py-2 text-sm"
            style={{ border: '1px solid var(--line)' }}
          />

          <label className="block text-xs mt-3" style={{ color: 'var(--muted)' }}>Note (optional)</label>
          <input
            type="text"
            placeholder="e.g. cement delivery"
            value={note}
            onChange={e => setNote(e.target.value)}
            className="w-full mt-1 rounded-lg px-3 py-2 text-sm"
            style={{ border: '1px solid var(--line)' }}
          />

          <button
            type="submit"
            className="mt-4 w-full text-white rounded-xl py-2.5 font-semibold"
            style={{ background: 'var(--brand)' }}
          >
            Save expense
          </button>
        </form>
      </div>

      <div className="card p-4">
        <div className="text-xs mb-2" style={{ color: 'var(--muted)' }}>Recent expenses</div>
        <div className="divide-y" style={{ borderColor: 'var(--line)' }}>
          {sorted.slice(0, 6).map(e => (
            <div key={e.id} className="py-2 flex justify-between">
              <div>
                <div className="text-sm font-semibold">{e.category}</div>
                <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{fmtDate(e.date)}</div>
              </div>
              <div className="font-bold text-sm">{fmtCr(e.amount)}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
