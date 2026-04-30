export function fmtCr(amt) {
  const cr = amt / 10000000
  if (cr >= 100) return '₹' + cr.toFixed(0) + ' Cr'
  return '₹' + cr.toFixed(1) + ' Cr'
}

export function fmtDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function fmtNum(n) {
  return Number.isInteger(n) ? n : Number(n.toFixed(2))
}
