export function Progress({ value, className = '' }) {
  return (
    <div className={`progress ${className}`}>
      <div style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}
