import { useApp } from '../store/AppContext'

const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M3 21V9l9-6 9 6v12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M9 21v-7h6v7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

export function Header({ view, setView }) {
  const { resetData } = useApp()
  const nav = (name) => (
    <button
      onClick={() => setView(name)}
      className={`nav-link px-2 sm:px-3 py-2 ${view === name || (view === 'project' && name === 'developer') || (view === 'sales' && name === 'sales') ? 'active' : ''}`}
    >
      {name === 'landing'   && 'Home'}
      {name === 'developer' && <><span className="hidden sm:inline">Developer</span><span className="sm:hidden">Dev</span></>}
      {name === 'mobile'    && <><span className="hidden sm:inline">Site Engineer</span><span className="sm:hidden">Engineer</span></>}
      {name === 'sales'     && 'Sales'}
    </button>
  )

  return (
    <header className="brand-grad text-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-white/15 grid place-items-center">
            <HomeIcon />
          </div>
          <div>
            <div className="font-extrabold tracking-tight">BuildSight</div>
            <div className="text-[11px] text-white/60 -mt-0.5 hidden sm:block">Construction Management</div>
          </div>
        </div>
        <nav className="flex items-center gap-1 sm:gap-2 text-sm">
          {nav('landing')}
          {nav('developer')}
          {nav('mobile')}
          {nav('sales')}
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-white/70 hidden sm:block">Mockup • localStorage demo</span>
          <button
            onClick={resetData}
            className="text-xs bg-white/10 hover:bg-white/20 px-2 sm:px-3 py-1.5 rounded-lg"
          >
            <span className="hidden sm:inline">Reset data</span>
            <span className="sm:hidden">Reset</span>
          </button>
        </div>
      </div>
    </header>
  )
}
