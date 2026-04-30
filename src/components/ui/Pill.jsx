export function Pill({ kind, children }) {
  return (
    <span className={`pill pill-${kind}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {children}
    </span>
  )
}

export function statusPill(status) {
  if (status === 'good') return <Pill kind="good">On track</Pill>
  if (status === 'warn') return <Pill kind="warn">Watch</Pill>
  return <Pill kind="bad">At risk</Pill>
}
