import { skylineUnits, greenValleyUnits, marinaTowersUnits, coralGardensUnits } from './salesSeed'

function makeItems({ floors, completedMap = {}, dates }) {
  const list = [
    { id: 'foundation',   name: 'Foundation',        weightage: 10, proposed: 1,      plannedStart: dates[0], plannedEnd: dates[1] },
    { id: 'plinth',       name: 'Plinth',             weightage: 2,  proposed: 1,      plannedStart: dates[1], plannedEnd: dates[2] },
    { id: 'rcc',          name: 'RCC Slabs',          weightage: 45, proposed: floors, plannedStart: dates[2], plannedEnd: dates[3] },
    { id: 'brickwork',    name: 'Brickwork',          weightage: 5,  proposed: floors, plannedStart: dates[3], plannedEnd: dates[4] },
    { id: 'extplaster',   name: 'External Plaster',   weightage: 5,  proposed: floors, plannedStart: dates[4], plannedEnd: dates[5] },
    { id: 'intplaster',   name: 'Internal Plaster',   weightage: 5,  proposed: floors, plannedStart: dates[4], plannedEnd: dates[5] },
    { id: 'firefighting', name: 'Firefighting',       weightage: 3,  proposed: floors, plannedStart: dates[5], plannedEnd: dates[6] },
    { id: 'plumbing',     name: 'Plumbing',           weightage: 3,  proposed: floors, plannedStart: dates[5], plannedEnd: dates[6] },
    { id: 'elec',         name: 'Electrification',    weightage: 3,  proposed: floors, plannedStart: dates[5], plannedEnd: dates[6] },
    { id: 'painting',     name: 'Painting',           weightage: 4,  proposed: floors, plannedStart: dates[6], plannedEnd: dates[7] },
    { id: 'flooring',     name: 'Flooring',           weightage: 7,  proposed: floors, plannedStart: dates[6], plannedEnd: dates[7] },
    { id: 'doors',        name: 'Doors and Windows',  weightage: 3,  proposed: floors, plannedStart: dates[6], plannedEnd: dates[7] },
    { id: 'lift',         name: 'Lift',               weightage: 4,  proposed: floors, plannedStart: dates[7], plannedEnd: dates[8] },
    { id: 'finishing',    name: 'Final Finishing',    weightage: 1,  proposed: floors, plannedStart: dates[7], plannedEnd: dates[8] },
  ]
  return list.map(i => ({ ...i, completed: Math.min(i.proposed, completedMap[i.id] ?? 0) }))
}

export function seedData() {
  return {
    developer: { name: 'Ankur Gosar', company: 'Horizon Realty' },
    projects: [
      {
        id: 'p1',
        name: 'Skyline Heights',
        city: 'Mumbai',
        type: '22-floor residential tower',
        siteEngineer: 'Ravi Kumar',
        startDate: '2025-04-01',
        endDate:   '2027-03-31',
        budget: 1450000000,
        spent:   990000000,
        items: makeItems({
          floors: 21,
          completedMap: {
            foundation: 1, plinth: 1, rcc: 22, brickwork: 21,
            extplaster: 16.5, intplaster: 17,
            firefighting: 4, plumbing: 5, elec: 6,
            painting: 0.5, flooring: 6, doors: 10.5,
            lift: 0, finishing: 0,
          },
          dates: ['2025-04-01','2025-06-15','2025-09-01','2026-08-31','2026-04-01','2026-12-15','2026-09-01','2027-02-28','2027-03-31'],
        }),
        expenses: [
          { id: 'e1', category: 'Labor',     amount: 340000000, date: '2026-04-15' },
          { id: 'e2', category: 'Materials', amount: 480000000, date: '2026-04-10' },
          { id: 'e3', category: 'Equipment', amount:  95000000, date: '2026-03-28' },
          { id: 'e4', category: 'Permits',   amount:  25000000, date: '2025-05-02' },
          { id: 'e5', category: 'Other',     amount:  50000000, date: '2026-04-20' },
        ],
        updates: [
          { who: 'Ravi Kumar', when: '2026-04-28', text: 'Slab work on floors 17–18 completed. Curing in progress.' },
          { who: 'Ravi Kumar', when: '2026-04-25', text: 'Steel delivery delayed by 2 days due to transport strike.' },
        ],
        units: skylineUnits(),
      },
      {
        id: 'p2',
        name: 'Green Valley Villas',
        city: 'Pune',
        type: '12-villa gated community',
        siteEngineer: 'Sunita Patil',
        startDate: '2025-09-01',
        endDate:   '2027-06-30',
        budget: 620000000,
        spent:  186000000,
        items: makeItems({
          floors: 12,
          completedMap: {
            foundation: 1, plinth: 1, rcc: 8, brickwork: 6,
            extplaster: 2, intplaster: 2,
            firefighting: 0, plumbing: 1, elec: 1,
            painting: 0, flooring: 0, doors: 0,
            lift: 0, finishing: 0,
          },
          dates: ['2025-09-01','2025-12-15','2026-02-01','2026-12-31','2026-08-01','2027-02-15','2026-12-01','2027-05-31','2027-06-30'],
        }),
        expenses: [
          { id: 'e1', category: 'Labor',     amount:  62000000, date: '2026-04-15' },
          { id: 'e2', category: 'Materials', amount:  88000000, date: '2026-04-10' },
          { id: 'e3', category: 'Equipment', amount:  24000000, date: '2026-03-12' },
          { id: 'e4', category: 'Permits',   amount:  12000000, date: '2025-09-15' },
        ],
        updates: [
          { who: 'Sunita Patil', when: '2026-04-27', text: 'Foundation for villas 9–12 ahead of schedule.' },
        ],
        units: greenValleyUnits(),
      },
      {
        id: 'p3',
        name: 'Marina Towers',
        city: 'Dubai',
        type: '30-floor mixed-use',
        siteEngineer: 'Aman Sheikh',
        startDate: '2024-01-15',
        endDate:   '2026-08-31',
        budget: 5400000000,
        spent:  5180000000,
        items: makeItems({
          floors: 30,
          completedMap: {
            foundation: 1, plinth: 1, rcc: 30, brickwork: 30,
            extplaster: 28, intplaster: 27,
            firefighting: 24, plumbing: 25, elec: 26,
            painting: 18, flooring: 22, doors: 20,
            lift: 7, finishing: 5,
          },
          dates: ['2024-01-15','2024-04-30','2024-08-01','2025-12-31','2025-08-01','2026-04-30','2026-01-01','2026-07-31','2026-08-31'],
        }),
        expenses: [
          { id: 'e1', category: 'Labor',     amount: 1820000000, date: '2026-04-15' },
          { id: 'e2', category: 'Materials', amount: 2400000000, date: '2026-04-12' },
          { id: 'e3', category: 'Equipment', amount:  480000000, date: '2026-03-22' },
          { id: 'e4', category: 'Permits',   amount:  180000000, date: '2024-02-02' },
          { id: 'e5', category: 'Other',     amount:  300000000, date: '2026-04-18' },
        ],
        updates: [
          { who: 'Aman Sheikh', when: '2026-04-28', text: 'Lobby finishes 70% done. Imported marble arrived from Italy.' },
          { who: 'Aman Sheikh', when: '2026-04-22', text: 'Material cost overrun: glass facade +₹12 Cr vs estimate.' },
        ],
        units: marinaTowersUnits(),
      },
      {
        id: 'p4',
        name: 'Coral Gardens',
        city: 'Goa',
        type: '4-floor boutique resort',
        siteEngineer: 'Maria Fernandes',
        startDate: '2026-02-01',
        endDate:   '2027-12-15',
        budget: 380000000,
        spent:   42000000,
        items: makeItems({
          floors: 4,
          completedMap: {
            foundation: 0.8, plinth: 0, rcc: 0, brickwork: 0,
            extplaster: 0, intplaster: 0,
            firefighting: 0, plumbing: 0, elec: 0,
            painting: 0, flooring: 0, doors: 0,
            lift: 0, finishing: 0,
          },
          dates: ['2026-02-01','2026-05-30','2026-08-01','2027-04-30','2027-02-01','2027-08-31','2027-06-01','2027-11-30','2027-12-15'],
        }),
        expenses: [
          { id: 'e1', category: 'Labor',     amount:  8000000, date: '2026-04-15' },
          { id: 'e2', category: 'Materials', amount: 18000000, date: '2026-04-10' },
          { id: 'e3', category: 'Permits',   amount: 14000000, date: '2026-02-08' },
          { id: 'e4', category: 'Other',     amount:  2000000, date: '2026-04-22' },
        ],
        updates: [
          { who: 'Maria Fernandes', when: '2026-04-26', text: 'Monsoon prep done. Foundation 80% complete.' },
        ],
        units: coralGardensUnits(),
      },
    ],
    currentMobileProjectId: 'p1',
    currentMobileTab: 'home',
  }
}
