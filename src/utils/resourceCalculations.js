import { resourceNorms, CONSTRUCTION_STAGES, FINISHING_STAGES } from '../data/resourceNorms'

const MS_PER_DAY = 1000 * 60 * 60 * 24

// How many units of a stage will be worked on in the given horizon.
// horizonDays === null  →  "next stage" mode: all remaining units of that stage
function unitsInHorizon(item, horizonDays) {
  const remaining = item.proposed - item.completed
  if (remaining <= 0) return 0
  if (horizonDays === null) return remaining

  const today = Date.now()
  const plannedEnd = new Date(item.plannedEnd).getTime()
  const daysLeft = Math.max(1, (plannedEnd - today) / MS_PER_DAY)
  const dailyRate = remaining / daysLeft
  // Cap at remaining so we never over-forecast
  return Math.min(remaining, dailyRate * horizonDays)
}

// Merge resource arrays by name/role, accumulating quantities.
// Equipment is treated differently: we take the peak (max) across concurrent
// stages rather than summing, since equipment is shared on-site.
function mergeResources(acc, norms, units, type) {
  for (const item of norms) {
    const key = type === 'labor' ? item.role : item.name
    const qty = type === 'equipment'
      ? item.qty                          // peak need per stage, not multiplied
      : Math.ceil(item.qty * units)       // scales linearly

    if (!acc[key]) {
      acc[key] = { qty: 0, unit: item.unit ?? '' }
    }
    if (type === 'equipment') {
      acc[key].qty = Math.max(acc[key].qty, qty)
    } else {
      acc[key].qty += qty
    }
  }
}

function toArray(acc) {
  return Object.entries(acc).map(([key, { qty, unit }]) => ({ key, qty, unit }))
}

/**
 * Predict resource requirements for a project.
 *
 * @param {object}  project      – project from state
 * @param {number|null} horizonDays – null = next stage, 15 = 15 days, 30 = 30 days
 * @param {'construction'|'finishing'} category
 * @returns {{ stages, labor, materials, equipment, totalWorkers }}
 */
export function predictResources(project, horizonDays, category) {
  const stageIds = category === 'construction' ? CONSTRUCTION_STAGES : FINISHING_STAGES

  // Determine which items are in scope
  let scopeItems
  if (horizonDays === null) {
    // Next-stage mode: only the first incomplete item in this category
    const first = project.items.find(i => stageIds.includes(i.id) && i.completed < i.proposed)
    scopeItems = first ? [first] : []
  } else {
    // Time-horizon mode: all active (partially done) items in this category
    scopeItems = project.items.filter(i => stageIds.includes(i.id) && i.completed < i.proposed)
  }

  const laborAcc     = {}
  const materialAcc  = {}
  const equipmentAcc = {}

  const stages = scopeItems.map(item => {
    const norms = resourceNorms[item.id]
    const units = unitsInHorizon(item, horizonDays)

    if (norms && units > 0) {
      mergeResources(laborAcc,    norms.labor,     units, 'labor')
      mergeResources(materialAcc, norms.materials,  units, 'material')
      mergeResources(equipmentAcc,norms.equipment,  units, 'equipment')
    }

    return {
      id:        item.id,
      name:      item.name,
      completed: item.completed,
      proposed:  item.proposed,
      remaining: item.proposed - item.completed,
      units:     units,          // units forecast for this horizon
    }
  })

  const labor     = toArray(laborAcc)
  const materials = toArray(materialAcc)
  const equipment = toArray(equipmentAcc)
  const totalWorkers = labor.reduce((s, l) => s + l.qty, 0)

  return { stages, labor, materials, equipment, totalWorkers }
}

// Check whether ALL stages in a category are complete
export function isCategoryComplete(project, category) {
  const stageIds = category === 'construction' ? CONSTRUCTION_STAGES : FINISHING_STAGES
  return project.items
    .filter(i => stageIds.includes(i.id))
    .every(i => i.completed >= i.proposed)
}

// Return all stages (complete + incomplete) in a category with their status
export function categoryStagesSummary(project, category) {
  const stageIds = category === 'construction' ? CONSTRUCTION_STAGES : FINISHING_STAGES
  return project.items
    .filter(i => stageIds.includes(i.id))
    .map(i => ({
      ...i,
      pct: i.proposed ? (i.completed / i.proposed) * 100 : 0,
      done: i.completed >= i.proposed,
    }))
}
