export function itemPct(item) {
  if (!item.proposed) return 0
  return (item.completed / item.proposed) * 100
}

export function itemTechnical(item) {
  return item.weightage * (item.completed / (item.proposed || 1))
}

export function projectProgress(p) {
  return p.items.reduce((s, i) => s + itemTechnical(i), 0)
}

export function projectPlannedProgress(p) {
  const today = Date.now()
  let total = 0
  for (const i of p.items) {
    const ps = new Date(i.plannedStart).getTime()
    const pe = new Date(i.plannedEnd).getTime()
    let pct
    if (today <= ps) pct = 0
    else if (today >= pe) pct = 100
    else pct = ((today - ps) / (pe - ps)) * 100
    total += i.weightage * (pct / 100)
  }
  return total
}

export function projectStatus(p) {
  const actual = projectProgress(p)
  const planned = projectPlannedProgress(p)
  const budgetPct = (p.spent / p.budget) * 100
  const delta = actual - planned
  const status = {
    schedule: delta >= -3 ? 'good' : (delta >= -10 ? 'warn' : 'bad'),
    budget:   budgetPct <= 100 ? (budgetPct <= 90 ? 'good' : 'warn') : 'bad',
  }
  status.overall = (status.schedule === 'bad' || status.budget === 'bad') ? 'bad'
                 : (status.schedule === 'warn' || status.budget === 'warn') ? 'warn'
                 : 'good'
  return status
}
