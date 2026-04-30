import { useApp } from '../store/AppContext'
import { MobileHome } from '../components/mobile/MobileHome'
import { MobileUpdate } from '../components/mobile/MobileUpdate'
import { MobileExpense } from '../components/mobile/MobileExpense'
import { MobileHistory } from '../components/mobile/MobileHistory'

const icons = {
  home: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M3 11l9-8 9 8M5 9.5V21h14V9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  update: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M9 11l3 3 8-8M20 12v7H4V5h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  expense: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M3 7h18M3 12h18M3 17h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  history: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 8v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
}

const TAB_LABELS = { home: 'Home', update: 'Update', expense: 'Expenses', history: 'History' }

export function MobileView() {
  const { state, setMobileProject, setMobileTab } = useApp()
  const tab = state.currentMobileTab || 'home'
  const project = state.projects.find(p => p.id === state.currentMobileProjectId) || state.projects[0]

  return (
    <section className="fade-in">
      {/* Header */}
      <div className="brand-grad text-white rounded-2xl px-5 pt-5 pb-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 grid place-items-center font-extrabold text-sm">RK</div>
            <div>
              <div className="text-xs text-white/60">Site Engineer</div>
              <div className="font-bold">Ravi Kumar</div>
            </div>
          </div>
          <button className="w-9 h-9 rounded-full bg-white/15 grid place-items-center" title="Notifications">🔔</button>
        </div>
        <div className="text-[11px] text-white/60 mb-1">Assigned project</div>
        <select
          value={state.currentMobileProjectId}
          onChange={e => setMobileProject(e.target.value)}
          className="w-full rounded-xl px-3 py-2.5 text-sm font-semibold text-white bg-white/10 border border-white/20"
          style={{ appearance: 'none' }}
        >
          {state.projects.map(p => (
            <option key={p.id} value={p.id} style={{ color: '#000', background: '#fff' }}>{p.name} — {p.city}</option>
          ))}
        </select>
      </div>

      {/* Tab nav */}
      <div
        className="card p-1.5 mb-4 flex gap-1"
        style={{ position: 'sticky', top: 0, zIndex: 10 }}
      >
        {['home', 'update', 'expense', 'history'].map(t => (
          <button
            key={t}
            onClick={() => setMobileTab(t)}
            className="flex-1 py-2 px-1 rounded-xl text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 transition-all"
            style={{
              background: tab === t ? 'var(--brand)' : 'transparent',
              color: tab === t ? '#fff' : 'var(--muted)',
            }}
          >
            {icons[t]}
            <span>{TAB_LABELS[t]}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {tab === 'home'    && <MobileHome    project={project} onUpdateTab={() => setMobileTab('update')} onExpenseTab={() => setMobileTab('expense')} />}
        {tab === 'update'  && <MobileUpdate  project={project} />}
        {tab === 'expense' && <MobileExpense project={project} />}
        {tab === 'history' && <MobileHistory project={project} />}
      </div>
    </section>
  )
}
