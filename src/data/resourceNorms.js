// Resource norms per unit of work for each construction stage.
// Labor and materials scale linearly with units completed.
// Equipment quantities represent concurrent peak need (not cumulative).

export const CONSTRUCTION_STAGES = ['foundation', 'plinth', 'rcc', 'brickwork', 'extplaster']
export const FINISHING_STAGES    = ['intplaster', 'firefighting', 'plumbing', 'elec', 'painting', 'flooring', 'doors', 'lift', 'finishing']

export const resourceNorms = {
  // ─── CONSTRUCTION ─────────────────────────────────────────────────────────

  foundation: {
    labor: [
      { role: 'Site Supervisor',      qty: 2  },
      { role: 'Mason',                qty: 15 },
      { role: 'Helper / Labourer',    qty: 30 },
      { role: 'JCB Operator',         qty: 2  },
      { role: 'Bar Bender',           qty: 8  },
    ],
    materials: [
      { name: 'Cement (OPC 53)',          qty: 2000,  unit: 'bags' },
      { name: 'Steel (TMT bars)',          qty: 15000, unit: 'kg'   },
      { name: 'Coarse Aggregate (20mm)',   qty: 50,    unit: 'm³'   },
      { name: 'River Sand',               qty: 30,    unit: 'm³'   },
      { name: 'Waterproofing compound',   qty: 200,   unit: 'L'    },
      { name: 'PCC concrete (mix)',        qty: 12,    unit: 'm³'   },
    ],
    equipment: [
      { name: 'JCB Excavator',        qty: 2, unit: 'nos' },
      { name: 'Concrete Mixer (1 bag)', qty: 3, unit: 'nos' },
      { name: 'Needle Vibrator',      qty: 4, unit: 'nos' },
      { name: 'Dewatering Pump',      qty: 2, unit: 'nos' },
    ],
  },

  plinth: {
    labor: [
      { role: 'Mason',             qty: 10 },
      { role: 'Helper / Labourer', qty: 20 },
      { role: 'Bar Bender',        qty: 5  },
      { role: 'Site Supervisor',   qty: 1  },
    ],
    materials: [
      { name: 'Cement (OPC 53)',        qty: 800,  unit: 'bags' },
      { name: 'Steel (TMT bars)',        qty: 5000, unit: 'kg'   },
      { name: 'River Sand',             qty: 15,   unit: 'm³'   },
      { name: 'Coarse Aggregate (20mm)',qty: 25,   unit: 'm³'   },
      { name: 'DPC waterproofing',      qty: 100,  unit: 'L'    },
    ],
    equipment: [
      { name: 'Concrete Mixer', qty: 2, unit: 'nos' },
      { name: 'Needle Vibrator', qty: 2, unit: 'nos' },
      { name: 'Plate Compactor', qty: 1, unit: 'nos' },
    ],
  },

  rcc: {
    // Per slab / floor
    labor: [
      { role: 'Shuttering Carpenter',     qty: 15 },
      { role: 'Steel Fixer / Bar Bender', qty: 20 },
      { role: 'Mason',                    qty: 25 },
      { role: 'Helper / Labourer',        qty: 50 },
      { role: 'Concrete Pump Operator',   qty: 2  },
      { role: 'Site Supervisor',          qty: 2  },
    ],
    materials: [
      { name: 'Cement (OPC 53)',              qty: 600,  unit: 'bags'  },
      { name: 'Steel (TMT bars)',              qty: 4000, unit: 'kg'    },
      { name: 'River Sand',                   qty: 20,   unit: 'm³'    },
      { name: 'Coarse Aggregate (20mm)',       qty: 40,   unit: 'm³'    },
      { name: 'Plywood shuttering sheets',    qty: 500,  unit: 'sqft'  },
      { name: 'MS Props / Centering Jacks',   qty: 200,  unit: 'nos'   },
      { name: 'Binding Wire',                 qty: 150,  unit: 'kg'    },
      { name: 'Curing Compound',              qty: 50,   unit: 'L'     },
    ],
    equipment: [
      { name: 'Tower Crane',          qty: 1, unit: 'nos' },
      { name: 'Concrete Pump',        qty: 1, unit: 'nos' },
      { name: 'Transit Mixer (RMC)',  qty: 3, unit: 'nos' },
      { name: 'Needle Vibrator',      qty: 6, unit: 'nos' },
    ],
  },

  brickwork: {
    // Per floor
    labor: [
      { role: 'Mason',             qty: 20 },
      { role: 'Helper / Labourer', qty: 35 },
      { role: 'Scaffold Erector',  qty: 4  },
      { role: 'Site Supervisor',   qty: 1  },
    ],
    materials: [
      { name: 'Fly Ash Bricks (230×110×75)', qty: 15000, unit: 'nos'  },
      { name: 'Cement (PPC)',                qty: 300,   unit: 'bags'  },
      { name: 'River Sand (dry)',            qty: 10,    unit: 'm³'    },
      { name: 'Lintel Steel',               qty: 500,   unit: 'kg'    },
      { name: 'Door / Window Frames (rough)',qty: 20,    unit: 'nos'   },
    ],
    equipment: [
      { name: 'Concrete Mixer',               qty: 2, unit: 'nos'  },
      { name: 'Scaffolding Set (H-Frame)',     qty: 5, unit: 'sets' },
      { name: 'Tower Crane (block lifting)',   qty: 1, unit: 'nos'  },
    ],
  },

  extplaster: {
    // Per floor
    labor: [
      { role: 'Plasterer',         qty: 15 },
      { role: 'Helper / Labourer', qty: 25 },
      { role: 'Scaffold Erector',  qty: 5  },
    ],
    materials: [
      { name: 'Cement (PPC)',            qty: 200, unit: 'bags' },
      { name: 'River Sand (fine)',        qty: 8,   unit: 'm³'   },
      { name: 'Waterproofing Additive',  qty: 100, unit: 'L'    },
      { name: 'Chicken / GI Mesh',       qty: 200, unit: 'sqm'  },
      { name: 'Bonding Agent',           qty: 30,  unit: 'L'    },
    ],
    equipment: [
      { name: 'Ringlock Scaffolding System', qty: 8, unit: 'sets' },
      { name: 'Cement Mixer',                qty: 2, unit: 'nos'  },
    ],
  },

  // ─── FINISHING ────────────────────────────────────────────────────────────

  intplaster: {
    // Per floor
    labor: [
      { role: 'Plasterer',         qty: 12 },
      { role: 'Helper / Labourer', qty: 20 },
    ],
    materials: [
      { name: 'Cement (PPC)',        qty: 150, unit: 'bags' },
      { name: 'River Sand (fine)',    qty: 6,   unit: 'm³'   },
      { name: 'Gypsum Plaster / POP',qty: 300, unit: 'kg'   },
      { name: 'Bonding Agent',        qty: 20,  unit: 'L'    },
    ],
    equipment: [
      { name: 'Cement Mixer',              qty: 1, unit: 'nos'  },
      { name: 'Internal Scaffolding Set',  qty: 3, unit: 'sets' },
    ],
  },

  firefighting: {
    // Per floor
    labor: [
      { role: 'Fire-fighting Fitter', qty: 4 },
      { role: 'Plumber (MS Piping)',  qty: 2 },
      { role: 'Electrician (FA)',     qty: 2 },
      { role: 'Helper',               qty: 6 },
    ],
    materials: [
      { name: 'MS ERW Pipe (assorted dia)', qty: 200, unit: 'rm'  },
      { name: 'Fire Sprinkler Heads',       qty: 30,  unit: 'nos' },
      { name: 'Gate / Check Valves',        qty: 10,  unit: 'nos' },
      { name: 'Hose Reel Drum',             qty: 2,   unit: 'nos' },
      { name: 'Fire Alarm Cable (FRC)',      qty: 300, unit: 'rm'  },
      { name: 'Pipe Hangers & Clamps',      qty: 80,  unit: 'nos' },
    ],
    equipment: [
      { name: 'Pipe Threading Machine', qty: 1, unit: 'nos' },
      { name: 'Pipe Bending Machine',   qty: 1, unit: 'nos' },
      { name: 'Drilling Machine',        qty: 2, unit: 'nos' },
    ],
  },

  plumbing: {
    // Per floor
    labor: [
      { role: 'Plumber (Master)',  qty: 6  },
      { role: 'Plumber (Helper)',  qty: 10 },
    ],
    materials: [
      { name: 'CPVC Pipe (hot water)',    qty: 150, unit: 'rm'   },
      { name: 'UPVC Pipe (drainage)',     qty: 200, unit: 'rm'   },
      { name: 'CPVC Fittings (assorted)', qty: 100, unit: 'nos'  },
      { name: 'Sanitary Ware Sets',       qty: 8,   unit: 'sets' },
      { name: 'Concealed Cisterns',       qty: 4,   unit: 'nos'  },
      { name: 'Isolation Valves',         qty: 20,  unit: 'nos'  },
    ],
    equipment: [
      { name: 'Pipe Cutting Machine', qty: 1, unit: 'nos' },
      { name: 'Drilling Machine',      qty: 2, unit: 'nos' },
    ],
  },

  elec: {
    // Per floor
    labor: [
      { role: 'Electrician (Master)', qty: 6 },
      { role: 'Electrician (Helper)', qty: 8 },
      { role: 'Site Supervisor',      qty: 1 },
    ],
    materials: [
      { name: 'FR PVC Wire 2.5 sqmm',     qty: 1200, unit: 'rm'  },
      { name: 'FR PVC Wire 6 sqmm',        qty: 400,  unit: 'rm'  },
      { name: 'PVC Conduit Pipe (25mm)',    qty: 400,  unit: 'rm'  },
      { name: 'MCB (assorted ratings)',     qty: 20,   unit: 'nos' },
      { name: 'Modular Switches & Sockets', qty: 50,   unit: 'nos' },
      { name: 'GI Junction Boxes',          qty: 30,   unit: 'nos' },
      { name: 'DB / Panel Board',           qty: 2,    unit: 'nos' },
    ],
    equipment: [
      { name: 'Wire Pulling Machine', qty: 1, unit: 'nos' },
      { name: 'Drilling Machine',      qty: 2, unit: 'nos' },
      { name: 'Multimeter',            qty: 2, unit: 'nos' },
    ],
  },

  painting: {
    // Per floor
    labor: [
      { role: 'Painter (Experienced)', qty: 10 },
      { role: 'Painter (Helper)',       qty: 12 },
    ],
    materials: [
      { name: 'Acrylic Wall Putty',      qty: 200, unit: 'kg' },
      { name: 'Primer (Interior)',        qty: 80,  unit: 'L'  },
      { name: 'Interior Emulsion Paint', qty: 400, unit: 'L'  },
      { name: 'Exterior Weather Coat',   qty: 100, unit: 'L'  },
      { name: 'Sandpaper (assorted)',    qty: 50,  unit: 'nos' },
      { name: 'Paint Rollers & Brushes', qty: 20,  unit: 'nos' },
    ],
    equipment: [
      { name: 'Airless Spray Machine', qty: 2, unit: 'nos'  },
      { name: 'Scaffolding (external)',qty: 4, unit: 'sets' },
    ],
  },

  flooring: {
    // Per floor
    labor: [
      { role: 'Tile / Marble Fixer',    qty: 8  },
      { role: 'Helper',                 qty: 12 },
      { role: 'Grout & Polish Worker',  qty: 4  },
    ],
    materials: [
      { name: 'Vitrified Tiles (600×600)', qty: 250, unit: 'sqm' },
      { name: 'Tile Adhesive',             qty: 200, unit: 'kg'  },
      { name: 'Tile Grout / Joint Filler', qty: 20,  unit: 'kg'  },
      { name: 'Cement (PPC)',              qty: 100, unit: 'bags' },
      { name: 'River Sand',               qty: 4,   unit: 'm³'   },
      { name: 'White Cement',             qty: 20,  unit: 'kg'   },
    ],
    equipment: [
      { name: 'Tile Cutting Machine',  qty: 2, unit: 'nos' },
      { name: 'Floor Polishing Machine',qty: 1, unit: 'nos' },
    ],
  },

  doors: {
    // Per floor
    labor: [
      { role: 'Carpenter (Master)', qty: 8  },
      { role: 'Carpenter (Helper)', qty: 10 },
      { role: 'Hardware Fitter',    qty: 3  },
    ],
    materials: [
      { name: 'Main Door Frame (Hardwood)',        qty: 1,  unit: 'nos'  },
      { name: 'Flush Door Shutters (Interior)',    qty: 9,  unit: 'nos'  },
      { name: 'UPVC / Aluminium Window Frames',   qty: 15, unit: 'nos'  },
      { name: 'Door Hardware Sets (lock/hinge)',   qty: 10, unit: 'sets' },
      { name: 'Window Hardware (handle/stay)',     qty: 15, unit: 'sets' },
      { name: 'Sealant / Waterproofing strip',    qty: 30, unit: 'rm'   },
    ],
    equipment: [
      { name: 'Drilling Machine',      qty: 3, unit: 'nos'  },
      { name: 'Carpenter Tools Set',   qty: 4, unit: 'sets' },
    ],
  },

  lift: {
    // Per lift shaft (proposed = number of lift shafts/units in project)
    labor: [
      { role: 'Lift Technician (OEM)', qty: 4 },
      { role: 'Civil Helper',           qty: 6 },
      { role: 'Electrical Helper',      qty: 3 },
    ],
    materials: [
      { name: 'Lift Car Assembly',          qty: 1, unit: 'unit' },
      { name: 'Guide Rails (complete set)', qty: 1, unit: 'set'  },
      { name: 'Machine Room Equipment',     qty: 1, unit: 'set'  },
      { name: 'Control Panel & Wiring',     qty: 1, unit: 'set'  },
      { name: 'Landing Doors',             qty: 1, unit: 'set'  },
      { name: 'Safety Gear & Buffer',      qty: 1, unit: 'set'  },
    ],
    equipment: [
      { name: 'Mobile Crane (installation)', qty: 1, unit: 'nos' },
      { name: 'Hydraulic Jack',              qty: 2, unit: 'nos' },
    ],
  },

  finishing: {
    // Per floor — snagging, touch-ups, handover prep
    labor: [
      { role: 'Multi-trade Snagging Worker', qty: 10 },
      { role: 'Helper',                       qty: 15 },
      { role: 'Quality Inspector',            qty: 2  },
    ],
    materials: [
      { name: 'Silicone Sealant',         qty: 50, unit: 'L'   },
      { name: 'Touch-up Paint',           qty: 50, unit: 'L'   },
      { name: 'Misc Fixtures / Hardware', qty: 1,  unit: 'lot' },
      { name: 'Cleaning Materials',       qty: 1,  unit: 'lot' },
    ],
    equipment: [
      { name: 'Sealant Gun & Mixed Tools', qty: 1, unit: 'set' },
      { name: 'Industrial Vacuum Cleaner', qty: 1, unit: 'nos' },
    ],
  },
}
