// ─── helpers ──────────────────────────────────────────────────────────────────
function floorLabel(n) {
  if (n === 0) return 'Ground'
  const s = ['th','st','nd','rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0]) + ' Floor'
}

function resiUnit(floor, pos, structure, unitShare, area, sqmt, status, extra = {}) {
  const suffix = String(pos).padStart(2, '0')
  return {
    id: `r${floor}-${pos}`,
    flatNo: `${floor}${suffix}`,
    floor,
    floorLabel: floorLabel(floor),
    unitShare,
    structure,
    type: 'Resi',
    carpetAreaSqft: area,
    carpetAreaSqmt: sqmt,
    status,
    bookingDate: null,
    saleValue: null,
    receivable: null,
    customerName: null,
    contactNo: null,
    agreementDone: false,
    homeLoan: false,
    bankHL: null,
    ...extra,
  }
}

// ─── Skyline Heights ──────────────────────────────────────────────────────────
export function skylineUnits() {
  const u = []

  // Ground — Shops (all Tenant)
  const shops = [
    { flatNo: 'SHOP 1', area: 329, sqmt: 30.57, customerName: 'Vijay Kothawade',        contactNo: '9820012345', bookingDate: '2023-11-07', agreementDone: true },
    { flatNo: 'SHOP 2', area: 321, sqmt: 29.82, customerName: null },
    { flatNo: 'SHOP 3', area: 249, sqmt: 23.13, customerName: null },
    { flatNo: 'SHOP 4', area: 321, sqmt: 29.82, customerName: null },
    { flatNo: 'SHOP 5', area: 249, sqmt: 23.13, customerName: 'Dharmesh Sanghavi / Bhavesh Sanghavi / Geeta Sanghavi', contactNo: '9821023456', bookingDate: '2023-11-07', agreementDone: true },
    { flatNo: 'SHOP 6', area: 329, sqmt: 30.57, customerName: 'Nitin Patel and Usha Patel', contactNo: '9819034567', bookingDate: '2023-11-07', agreementDone: true },
  ]
  shops.forEach((s, i) => u.push({
    id: `sh-${i + 1}`, floor: 0, floorLabel: 'Ground', unitShare: 'Tenant',
    structure: 'Shop', type: 'Shop', status: 'Tenant',
    carpetAreaSqft: s.area, carpetAreaSqmt: s.sqmt,
    saleValue: null, receivable: null, homeLoan: false, bankHL: null,
    ...s,
  }))

  // 1st Floor — Offices (Developer)
  const off1 = [
    { flatNo: '101', area: 602.25, sqmt: 55.95, status: 'Unsold' },
    { flatNo: '102', area: 323.78, sqmt: 30.08, status: 'Sold',   customerName: 'Kunjan Maniar',          contactNo: '9820045678', bookingDate: '2024-11-18', saleValue: 8748000,  receivable: 1312200,  agreementDone: true, homeLoan: true,  bankHL: 'ICICI' },
    { flatNo: '103', area: 510.64, sqmt: 47.44, status: 'Unsold' },
    { flatNo: '104', area: 463.07, sqmt: 43.02, status: 'Unsold' },
    { flatNo: '105', area: 378.46, sqmt: 35.16, status: 'Sold',   customerName: 'Anisha Siddharth Maniar', contactNo: '9821056789', bookingDate: '2024-10-28', saleValue: 10395000, receivable: 1559250, agreementDone: true, homeLoan: true,  bankHL: 'ICICI' },
    { flatNo: '106', area: 449.07, sqmt: 41.72, status: 'Unsold' },
  ]
  off1.forEach((o, i) => u.push({
    id: `of1-${i + 1}`, floor: 1, floorLabel: '1st Floor', unitShare: 'Developer',
    structure: 'Office', type: 'Office',
    carpetAreaSqft: o.area, carpetAreaSqmt: o.sqmt,
    bookingDate: null, saleValue: null, receivable: null,
    customerName: null, contactNo: null, agreementDone: false, homeLoan: false, bankHL: null,
    ...o,
  }))

  // 2nd Floor — Offices (Developer, Unsold)
  const off2 = [
    { flatNo: '201', area: 3224.57, sqmt: 299.57 },
    { flatNo: '202', area: 479.64,  sqmt: 44.57  },
  ]
  off2.forEach((o, i) => u.push({
    id: `of2-${i + 1}`, floor: 2, floorLabel: '2nd Floor', unitShare: 'Developer',
    structure: 'Office', type: 'Office', status: 'Unsold',
    carpetAreaSqft: o.area, carpetAreaSqmt: o.sqmt,
    bookingDate: null, saleValue: null, receivable: null,
    customerName: null, contactNo: null, agreementDone: false, homeLoan: false, bankHL: null, flatNo: o.flatNo,
  }))

  // Residential floors 3–22 (4 units per floor: 2BHK, 3BHK, 3BHK-Tenant, 1BHK)
  // Structure per position: [2BHK-Dev, 3BHK-Dev, 3BHK-Tenant, 1BHK-Dev]
  const SLOTS = [
    { pos: 1, structure: '2BHK', unitShare: 'Developer', area: 669.41, sqmt: 62.19 },
    { pos: 2, structure: '3BHK', unitShare: 'Developer', area: 778.56, sqmt: 72.33 },
    { pos: 3, structure: '3BHK', unitShare: 'Tenant',    area: 780.61, sqmt: 72.52 },
    { pos: 4, structure: '1BHK', unitShare: 'Developer', area: 472.22, sqmt: 43.87 },
  ]

  // Specific overrides from the actual spreadsheet data
  const OVERRIDES = {
    '601': { status: 'Unsold',  bookingDate: '2025-06-30' },
    '602': { status: 'Tenant',  customerName: 'Manish Shah',                     agreementDone: true },
    '604': { status: 'Unsold' },
    '701': { status: 'Sold',   customerName: 'Nidhi Jayesh Sonpal',              contactNo: '9822067890', bookingDate: '2025-07-02',  saleValue: 15543760, receivable: 14043760, agreementDone: true },
    '702': { status: 'Sold',   customerName: 'Anshul Mehta / Heena Mehta',       contactNo: '9823078901', bookingDate: '2023-11-07',  saleValue: 15306571, receivable: 3061314,  agreementDone: true },
    '703': { status: 'Tenant', customerName: 'Rajesh Acherekar',                 agreementDone: true },
    '704': { status: 'Sold',   customerName: 'Sudha Vitthal Prabhu',             contactNo: '9824089012', bookingDate: '2024-08-29',  saleValue: 7400000,  receivable: 1326000,  agreementDone: true, homeLoan: false },
    '801': { status: 'Sold',   customerName: 'Aashish Domai',                    contactNo: '9825090123', bookingDate: '2024-11-18',  saleValue: 16510920, receivable: 3302186,  agreementDone: true, homeLoan: true,  bankHL: 'BOI' },
    '802': { status: 'Sold',   customerName: 'Madan Kumar Thakkar',              contactNo: '9826001234', bookingDate: '2024-12-01',  saleValue: 14662000, receivable: 3245380,  agreementDone: true },
    '803': { status: 'Tenant', customerName: 'Melvyn Monteiro',                  agreementDone: true },
    '804': { status: 'Sold',   customerName: 'Darshan Dipesh Siddhpura',         contactNo: '9827012345', bookingDate: '2025-04-03',  saleValue: 13200000, receivable: 2640000,  agreementDone: true },
    '901': { status: 'Sold',   customerName: 'Manmohan Pandurang Tambe / Sunita Manmohan Tambe', contactNo: '9828023456', bookingDate: '2024-02-29', saleValue: 12185000, receivable: 1563150, agreementDone: true },
    '902': { status: 'Tenant', customerName: 'Manish Gandhi',                    agreementDone: true },
    '903': { status: 'Tenant', customerName: 'Chetan Bhatia',                    agreementDone: true },
    '904': { status: 'Sold',   customerName: 'Krishna Haresh Zaveri',            contactNo: '9829034567', bookingDate: '2025-04-26',  saleValue: 12069040, receivable: 2613808,  agreementDone: true },
    '1001': { status: 'Unsold' },
    '1002': { status: 'Tenant', customerName: 'Jayvant Phanse',                  agreementDone: true },
    '1003': { status: 'Tenant', customerName: 'Jayshree and Ameet Mehta',        agreementDone: true },
    '1004': { status: 'Sold',  customerName: 'Manorama Moreshwar Tawde',         contactNo: '9830045678', bookingDate: '2024-10-24', saleValue: 8961600, receivable: 1792320, agreementDone: true },
  }

  // Default status distribution: lower floors are mostly sold, higher ones less so
  function defaultStatus(floor, pos) {
    if (pos === 3) return 'Tenant' // slot 3 is always Tenant
    if (floor <= 8)  return Math.random() > 0.3 ? 'Sold' : 'Unsold'
    if (floor <= 14) return Math.random() > 0.5 ? 'Sold' : 'Unsold'
    return 'Unsold'
  }

  // Seed the random generator deterministically
  let seed = 42
  function seededRandom() {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff
    return (seed >>> 0) / 0xffffffff
  }

  function detStatus(floor, pos) {
    if (pos === 3) return 'Tenant'
    const r = seededRandom()
    if (floor <= 8)  return r > 0.3 ? 'Sold' : 'Unsold'
    if (floor <= 14) return r > 0.5 ? 'Sold' : 'Unsold'
    if (floor <= 18) return r > 0.75 ? 'Sold' : 'Unsold'
    return 'Unsold'
  }

  for (let floor = 3; floor <= 22; floor++) {
    for (const slot of SLOTS) {
      const flatNo = `${floor}${String(slot.pos).padStart(2, '0')}`
      const ov = OVERRIDES[flatNo] ?? {}
      const defaultSt = detStatus(floor, slot.pos)
      const status = ov.status ?? defaultSt
      const basePrice = slot.structure === '2BHK' ? 12000000 : slot.structure === '3BHK' ? 15000000 : 8000000
      const sv = ov.saleValue ?? (status === 'Sold' ? Math.round(basePrice * (1 + (floor - 3) * 0.025)) : null)
      u.push(resiUnit(floor, slot.pos, slot.structure, slot.unitShare, slot.area, slot.sqmt, status, {
        ...ov,
        agreementDone: ov.agreementDone ?? status === 'Sold',
        saleValue: sv,
        receivable: ov.receivable ?? (sv ? Math.round(sv * 0.18) : null),
      }))
    }
  }

  return u
}

// ─── Green Valley Villas ──────────────────────────────────────────────────────
export function greenValleyUnits() {
  const names = ['Ashok Patil','Sunita Rao','Rajiv Sharma','','Priya Nair','Manoj Kulkarni','','','Neha Desai','Vikram Joshi','','Kavita Singh']
  const dates  = ['2025-01-10','2025-02-15','2024-11-20',null,'2025-03-05','2024-09-12',null,null,'2025-01-28','2024-12-01',null,null]
  const prices = [18500000,19200000,17800000,null,20500000,18000000,null,null,21000000,19500000,null,null]

  return Array.from({ length: 12 }, (_, i) => {
    const sold = !!names[i]
    return {
      id: `gv-${i + 1}`, flatNo: `VILLA ${i + 1}`, floor: 0, floorLabel: 'Ground',
      unitShare: 'Developer', structure: 'Villa', type: 'Resi',
      carpetAreaSqft: 2200 + (i % 3) * 150, carpetAreaSqmt: Math.round((2200 + (i % 3) * 150) * 0.0929),
      status: sold ? 'Sold' : 'Unsold',
      bookingDate: dates[i], saleValue: prices[i], receivable: prices[i] ? Math.round(prices[i] * 0.2) : null,
      customerName: names[i] || null, contactNo: sold ? `980${i}012345` : null,
      agreementDone: sold, homeLoan: i === 1 || i === 4, bankHL: i === 1 ? 'SBI' : i === 4 ? 'HDFC' : null,
    }
  })
}

// ─── Marina Towers ────────────────────────────────────────────────────────────
export function marinaTowersUnits() {
  const u = []

  // G: retail units
  const retail = [
    { flatNo: 'R-01', area: 850, sqmt: 79, status: 'Sold', customerName: 'Al Noor Trading LLC' },
    { flatNo: 'R-02', area: 620, sqmt: 58, status: 'Sold', customerName: 'Coffee Republic' },
    { flatNo: 'R-03', area: 1100, sqmt: 102, status: 'Sold', customerName: 'Marina Pharmacy' },
    { flatNo: 'R-04', area: 480, sqmt: 45, status: 'Unsold' },
    { flatNo: 'R-05', area: 480, sqmt: 45, status: 'Unsold' },
    { flatNo: 'R-06', area: 700, sqmt: 65, status: 'Sold', customerName: 'Spinneys Minimart' },
  ]
  retail.forEach((r, i) => u.push({
    id: `mt-g${i + 1}`, floor: 0, floorLabel: 'Ground', unitShare: 'Developer',
    structure: 'Shop', type: 'Shop',
    carpetAreaSqft: r.area, carpetAreaSqmt: r.sqmt,
    status: r.status, customerName: r.customerName || null,
    bookingDate: r.status === 'Sold' ? '2024-03-01' : null,
    saleValue: r.status === 'Sold' ? r.area * 45000 : null,
    receivable: r.status === 'Sold' ? Math.round(r.area * 45000 * 0.1) : null,
    contactNo: null, agreementDone: r.status === 'Sold', homeLoan: false, bankHL: null, flatNo: r.flatNo,
  }))

  // 1-5: Commercial offices
  for (let fl = 1; fl <= 5; fl++) {
    for (let pos = 1; pos <= 4; pos++) {
      const flatNo = `${fl}0${pos}`
      const st = fl <= 3 ? 'Sold' : pos <= 2 ? 'Sold' : 'Unsold'
      u.push({
        id: `mt-${fl}-${pos}`, flatNo, floor: fl, floorLabel: floorLabel(fl),
        unitShare: 'Developer', structure: 'Office', type: 'Office',
        carpetAreaSqft: 950, carpetAreaSqmt: 88,
        status: st, customerName: st === 'Sold' ? 'Corporate Tenant' : null,
        bookingDate: st === 'Sold' ? '2024-06-01' : null,
        saleValue: st === 'Sold' ? 4500000 : null, receivable: st === 'Sold' ? 450000 : null,
        contactNo: null, agreementDone: st === 'Sold', homeLoan: false, bankHL: null,
      })
    }
  }

  // 6-30: Residential
  const names30 = ['Ahmed Al Rashid','Sarah Connor','James Morrison','Priya Kumar','','Liu Wei','Fatima Al Zahra','','Robert Chen','','Aisha Mohammed','Tom Bradley','','Yuki Tanaka','','David Wilson','Leila Hassan','','Marco Rossi','','Raj Mehta','','','Sophie Martin','Carlos Rivera','','','Nadia Petrov','','']
  for (let fl = 6; fl <= 30; fl++) {
    const slots = [
      { pos: 1, structure: '2BHK', area: 1320, sqmt: 123 },
      { pos: 2, structure: '3BHK', area: 1850, sqmt: 172 },
      { pos: 3, structure: '3BHK', area: 1850, sqmt: 172 },
      { pos: 4, structure: '4BHK', area: 2400, sqmt: 223 },
    ]
    slots.forEach(slot => {
      const nameIdx = (fl - 6) * 1 + (slot.pos - 1)
      const cname = nameIdx < names30.length ? names30[nameIdx] : ''
      const st = cname ? 'Sold' : fl <= 20 && slot.pos <= 2 ? 'Sold' : 'Unsold'
      const bp = slot.structure === '2BHK' ? 3200000 : slot.structure === '3BHK' ? 4500000 : 6200000
      const sv = st === 'Sold' ? Math.round(bp * (1 + (fl - 6) * 0.015)) : null
      u.push({
        id: `mt-${fl}-${slot.pos}`, flatNo: `${fl}0${slot.pos}`, floor: fl, floorLabel: floorLabel(fl),
        unitShare: 'Developer', structure: slot.structure, type: 'Resi',
        carpetAreaSqft: slot.area, carpetAreaSqmt: slot.sqmt,
        status: st, customerName: cname || null,
        bookingDate: st === 'Sold' ? '2024-09-15' : null,
        saleValue: sv, receivable: sv ? Math.round(sv * 0.15) : null,
        contactNo: null, agreementDone: st === 'Sold', homeLoan: st === 'Sold' && slot.pos === 1, bankHL: null,
      })
    })
  }
  return u
}

// ─── Coral Gardens ────────────────────────────────────────────────────────────
export function coralGardensUnits() {
  const u = []
  const suiteCats = ['Garden Suite','Sea View Suite','Deluxe Suite','Presidential Suite']
  for (let fl = 1; fl <= 4; fl++) {
    for (let pos = 1; pos <= 6; pos++) {
      const cat = suiteCats[Math.min(pos - 1, 3)]
      const st = fl === 1 ? 'Unsold' : 'Unsold'
      u.push({
        id: `cg-${fl}-${pos}`, flatNo: `${fl}0${pos}`, floor: fl, floorLabel: floorLabel(fl),
        unitShare: 'Developer', structure: cat, type: 'Resi',
        carpetAreaSqft: 600 + pos * 80, carpetAreaSqmt: Math.round((600 + pos * 80) * 0.0929),
        status: st, customerName: null, contactNo: null,
        bookingDate: null, saleValue: null, receivable: null,
        agreementDone: false, homeLoan: false, bankHL: null,
      })
    }
  }
  return u
}
