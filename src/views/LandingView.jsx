import { useApp } from '../store/AppContext'

const features = [
  {
    icon: '📊',
    title: 'Weighted Progress Tracking',
    desc: 'Every stage has a weightage. Complete a slab, the overall % updates instantly — no formulas needed.',
    color: '#1e4a7d',
  },
  {
    icon: '💰',
    title: 'Budget Control',
    desc: 'Track spend vs budget with a live expense breakdown. Spot overruns before they spiral.',
    color: '#059669',
  },
  {
    icon: '🏗️',
    title: 'Resource Planning',
    desc: 'Get labor, material, and equipment estimates for the next stage or next 30 days — automatically.',
    color: '#d97706',
  },
  {
    icon: '🏠',
    title: 'Sales Dashboard',
    desc: 'Color-coded floor grid showing Sold, Unsold, and Tenant units. Filter by floor, type, or status.',
    color: '#7c3aed',
  },
]

const devSteps = [
  'Open the Portfolio to see all projects at a glance with live completion %.',
  'Click any project for stage breakdown, budget tracking, and Gantt schedule.',
  'Use Resource Planning to forecast labor, materials, and equipment.',
  'Monitor unit sales across all projects from the Sales dashboard.',
]

const engSteps = [
  'Open Site Engineer view on any phone browser — no app install needed.',
  'Select your assigned project from the dropdown.',
  'Tap +/− to update the completed count for each construction stage.',
  'Progress syncs instantly for the developer to see.',
]

const stats = [
  { num: '4',       label: 'Active Projects' },
  { num: '₹764 Cr', label: 'Portfolio Value' },
  { num: '244',     label: 'Units Tracked' },
  { num: '14',      label: 'Build Stages' },
]

export function LandingView({ setView }) {
  return (
    <section className="fade-in space-y-5">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f2a4a 0%, #1e4a7d 60%, #1d4ed8 100%)' }}
      >
        <div className="px-6 sm:px-12 pt-12 sm:pt-16 pb-10 text-white text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', display: 'inline-block' }} />
            Construction Management Platform
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Track. Predict.<br />
            <span style={{ color: '#60a5fa' }}>Deliver on time.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.68)' }}>
            Real-time construction progress, budget control, resource planning, and sales tracking — built for Indian real estate developers and their site teams.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <button
              onClick={() => setView('developer')}
              className="px-6 py-3 rounded-xl font-bold text-sm sm:text-base transition-opacity hover:opacity-90"
              style={{ background: '#fff', color: '#0f2a4a' }}
            >
              Developer Dashboard →
            </button>
            <button
              onClick={() => setView('mobile')}
              className="px-6 py-3 rounded-xl font-bold text-sm sm:text-base transition-opacity hover:opacity-80"
              style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)' }}
            >
              Site Engineer View
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="px-6 py-5 text-center text-white"
              style={{ borderRight: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}
            >
              <div className="text-2xl sm:text-3xl font-black">{s.num}</div>
              <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <div>
        <div className="text-center mb-5">
          <h2 className="text-xl sm:text-2xl font-extrabold">Everything on one platform</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
            No spreadsheets. No WhatsApp updates. No guesswork.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(f => (
            <div key={f.title} className="card p-5 card-hover">
              <div
                className="w-11 h-11 rounded-xl grid place-items-center text-2xl mb-4"
                style={{ background: f.color + '18' }}
              >
                {f.icon}
              </div>
              <div className="font-bold text-sm mb-1.5">{f.title}</div>
              <div className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Role guides ──────────────────────────────────────────────────── */}
      <div className="grid md:grid-cols-2 gap-4">

        {/* Developer */}
        <div className="card p-6 flex flex-col">
          <div
            className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
            style={{ background: '#e8eef9', color: '#1e4a7d' }}
          >
            For Developers
          </div>
          <h3 className="text-lg font-extrabold mb-4">Stay on top of every project, always</h3>
          <ul className="space-y-3 flex-1 mb-6">
            {devSteps.map((s, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="w-5 h-5 rounded-full grid place-items-center text-white flex-shrink-0 mt-0.5 text-[11px] font-bold"
                  style={{ background: '#1e4a7d' }}
                >
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{s}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={() => setView('developer')}
            className="w-full py-3 rounded-xl font-bold text-sm text-white"
            style={{ background: 'var(--brand)' }}
          >
            Open Developer Dashboard
          </button>
        </div>

        {/* Site Engineer */}
        <div className="card p-6 flex flex-col">
          <div
            className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
            style={{ background: '#fff4e0', color: '#8a4b00' }}
          >
            For Site Engineers
          </div>
          <h3 className="text-lg font-extrabold mb-4">One number per stage. That's it.</h3>
          <ul className="space-y-3 flex-1 mb-6">
            {engSteps.map((s, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="w-5 h-5 rounded-full grid place-items-center text-white flex-shrink-0 mt-0.5 text-[11px] font-bold"
                  style={{ background: '#d97706' }}
                >
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{s}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={() => setView('mobile')}
            className="w-full py-3 rounded-xl font-bold text-sm text-white"
            style={{ background: '#d97706' }}
          >
            Open Site Engineer View
          </button>
        </div>
      </div>

      {/* ── Sales callout ─────────────────────────────────────────────────── */}
      <div
        className="card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        style={{ borderLeft: '4px solid #7c3aed' }}
      >
        <div className="text-4xl flex-shrink-0">🏠</div>
        <div className="flex-1 min-w-0">
          <div className="font-extrabold">Sales Dashboard</div>
          <div className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
            View Sold, Unsold, and Tenant units across all projects in a color-coded floor grid. Click any unit for full customer and financial details.
          </div>
        </div>
        <button
          onClick={() => setView('sales')}
          className="px-5 py-2.5 rounded-xl font-bold text-sm text-white flex-shrink-0"
          style={{ background: '#7c3aed' }}
        >
          View Sales →
        </button>
      </div>

    </section>
  )
}
