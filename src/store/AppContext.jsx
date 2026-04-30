import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { seedData } from '../data/seed'

const STORAGE_KEY = 'buildsight_v2'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  const s = seedData()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
  return s
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [toast, setToast] = useState({ msg: '', visible: false })
  const toastTimer = useRef(null)

  const saveState = useCallback((next) => {
    setState(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }, [])

  const resetData = useCallback(() => {
    if (window.confirm('Reset all demo data to defaults?')) {
      const s = seedData()
      saveState(s)
      showToast('Demo data reset.')
    }
  }, [saveState])

  const showToast = useCallback((msg) => {
    setToast({ msg, visible: true })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 1900)
  }, [])

  const updateItem = useCallback((projectId, itemId, value, who) => {
    setState(prev => {
      const projects = prev.projects.map(p => {
        if (p.id !== projectId) return p
        const target = p.items.find(i => i.id === itemId)
        if (!target) return p
        const oldVal = target.completed
        const v = Math.max(0, Math.min(target.proposed, Number(value)))
        if (Number.isNaN(v)) return p
        const items = p.items.map(i => i.id === itemId ? { ...i, completed: v } : i)
        const pct = target.proposed ? (v / target.proposed) * 100 : 0
        const updates = v !== oldVal ? [
          {
            who: who || p.siteEngineer,
            when: new Date().toISOString().slice(0, 10),
            text: `${target.name}: completed ${v} / ${target.proposed} (${pct.toFixed(0)}%) — was ${oldVal}.`,
          },
          ...p.updates,
        ] : p.updates
        return { ...p, items, updates }
      })
      const next = { ...prev, projects }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const addExpense = useCallback((projectId, category, amount, note) => {
    setState(prev => {
      const projects = prev.projects.map(p => {
        if (p.id !== projectId) return p
        const existing = p.expenses.find(e => e.category === category)
        const expenses = existing
          ? p.expenses.map(e => e.category === category ? { ...e, amount: e.amount + amount } : e)
          : [...p.expenses, { id: 'e' + Date.now(), category, amount, date: new Date().toISOString().slice(0, 10) }]
        return {
          ...p,
          spent: p.spent + amount,
          expenses,
          updates: [
            {
              who: p.siteEngineer,
              when: new Date().toISOString().slice(0, 10),
              text: `Expense logged: ${category} ₹${(amount / 10000000).toFixed(2)} Cr${note ? ' — ' + note : ''}.`,
            },
            ...p.updates,
          ],
        }
      })
      const next = { ...prev, projects }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const addNote = useCallback((projectId, text, who) => {
    setState(prev => {
      const projects = prev.projects.map(p => {
        if (p.id !== projectId) return p
        return {
          ...p,
          updates: [
            { who: who || p.siteEngineer, when: new Date().toISOString().slice(0, 10), text },
            ...p.updates,
          ],
        }
      })
      const next = { ...prev, projects }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const setMobileProject = useCallback((id) => {
    setState(prev => {
      const next = { ...prev, currentMobileProjectId: id }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const setMobileTab = useCallback((tab) => {
    setState(prev => {
      const next = { ...prev, currentMobileTab: tab }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return (
    <AppContext.Provider value={{
      state, toast, showToast,
      resetData, updateItem, addExpense, addNote,
      setMobileProject, setMobileTab,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
