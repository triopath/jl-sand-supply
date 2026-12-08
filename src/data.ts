export type Kind = 'river' | 'msand' | 'agg' | 'brick' | 'kankara'

export interface Material {
  id: Kind
  name: string
  short: string
  tagline: string
  desc: string
  grades: string[]
  uses: string
  rateLabel: string
}

export const MATERIALS: Material[] = [
  {
    id: 'river',
    name: 'River Sand',
    short: 'River sand',
    tagline: 'IS 383-grade washed river sand',
    desc: 'Naturally occurring, washed and graded river sand from licensed Krishna–Godavari quarries. Clean, silt-free and reliable for structural and finishing work.',
    grades: ['Fine grade for plastering', 'Coarse grade for RCC and concrete', 'IS 383 compliant'],
    uses: 'Plastering · RCC work · Concrete mixing · Masonry',
    rateLabel: 'river sand',
  },
  {
    id: 'msand',
    name: 'M Sand / Robo Sand',
    short: 'M sand',
    tagline: 'Manufactured crushed-stone sand',
    desc: 'Cubical, graded manufactured sand made by crushing hard granite. A consistent, eco-friendly alternative to river sand for concrete, plastering and structural work.',
    grades: ['Concrete grade M sand', 'Plastering grade M sand', 'Multiple grades available'],
    uses: 'Concrete · Plastering · RCC slabs · Foundations',
    rateLabel: 'M sand / robo sand',
  },
  {
    id: 'agg',
    name: 'Aggregate / Jelly',
    short: 'Aggregate',
    tagline: 'IS 383-grade crushed granite',
    desc: 'Hard, durable crushed granite in multiple sizes for structural concrete, PCC, road work and drainage. Washed and graded to IS 383 standards.',
    grades: ['10mm', '20mm', '40mm'],
    uses: 'Slabs · Columns · Beams · Foundations · PCC · Road work',
    rateLabel: 'aggregate (10mm / 20mm / 40mm)',
  },
  {
    id: 'brick',
    name: 'Red Bricks',
    short: 'Red bricks',
    tagline: 'Karimnagar first-class red clay bricks',
    desc: 'Strong, uniform red clay bricks from Karimnagar. Wire-cut and IS 1077 grades available for house, apartment and wall construction.',
    grades: ['First-class (IS 1077 Grade A)', 'Wire-cut bricks', 'Second-class (Grade B)'],
    uses: 'Houses · Apartments · Walls · Foundations · Compound walls',
    rateLabel: 'red bricks',
  },
  {
    id: 'kankara',
    name: 'Kankara',
    short: 'Kankara',
    tagline: 'Construction-grade kankara',
    desc: 'Locally sourced kankara and related construction material for filling, sub-base and general building requirements across Hyderabad.',
    grades: ['Construction grade', 'Fill material', 'Sub-base material'],
    uses: 'Site filling · Sub-base · Levelling · General construction',
    rateLabel: 'kankara',
  },
]

export const STAGES = [
  {
    n: '01',
    title: 'Sourced at the quarry',
    body: 'River sand from licensed Krishna–Godavari quarries, granite from crushers, bricks from Karimnagar. Quarry-direct, so there is no middleman between the pit and your site.',
  },
  {
    n: '02',
    title: 'Washed and graded',
    body: 'Sand is washed to remove silt and graded to IS 383. Aggregate is graded into 10, 20 and 40 mm so each size does its own job in your concrete.',
  },
  {
    n: '03',
    title: 'Measured before it leaves',
    body: 'Every lorry is measured before dispatch. You get the volume you ordered, with no short loads and no guessing at the gate.',
  },
  {
    n: '04',
    title: 'Receipted on every load',
    body: 'A delivery receipt travels with each lorry. For contractors running multiple loads a day, that paper trail is what keeps site accounts clean.',
  },
  {
    n: '05',
    title: 'Delivered, same or next day',
    body: 'Lorries run across Hyderabad, Secunderabad and Cyberabad, seven days a week. Single load for a house, scheduled fleets for an apartment project.',
  },
]

export const LORRIES = [
  {
    name: '10-Wheel Lorry',
    cft: '80–100 CFT',
    max: 100,
    note: 'Individual home builders and small sites with limited access.',
    axles: 2,
  },
  {
    name: '14-Wheel Lorry',
    cft: '120–150 CFT',
    max: 150,
    note: 'Balanced capacity for medium projects and contractor supply.',
    axles: 3,
  },
  {
    name: '20-Ton Lorry',
    cft: 'Bulk load',
    max: 200,
    note: 'High-volume loads for apartment projects and large construction sites.',
    axles: 4,
  },
]

export const JOBS = [
  { job: 'Wall and ceiling plastering', sand: 'Fine river sand, or plastering-grade M sand', agg: '—' },
  { job: 'RCC slabs, columns and beams', sand: 'Coarse river sand, or concrete-grade M sand', agg: '20 mm' },
  { job: 'Foundation and PCC', sand: 'Coarse river sand, or concrete-grade M sand', agg: '40 mm' },
  { job: 'Brick masonry and compound walls', sand: 'River sand', agg: '—' },
  { job: 'Road sub-base and drainage', sand: '—', agg: '40 mm, kankara' },
  { job: 'Site filling and levelling', sand: '—', agg: 'Crusher dust, kankara' },
]

export const AGG_SIZES = [
  { size: '10 mm', uses: 'Fine concrete, tile work' },
  { size: '20 mm', uses: 'RCC slabs, columns, beams, walls, footings' },
  { size: '40 mm', uses: 'PCC, foundation, drainage, road sub-base, mass concrete' },
  { size: 'Crusher dust', uses: 'Filling, levelling' },
]

export const BRICKS = [
  {
    name: 'Karimnagar first-class',
    grade: 'IS 1077 Grade A',
    uses: 'Uniform dimensions and high compressive strength. Load-bearing walls and visible brickwork.',
  },
  {
    name: 'Wire-cut red bricks',
    grade: 'IS 1077 Grade A',
    uses: 'Sharp edges and consistent size. Exposed brick walls and high-quality masonry.',
  },
  {
    name: 'Second-class bricks',
    grade: 'IS 1077 Grade B',
    uses: 'Cost-effective for non-structural walls, partitions and general masonry.',
  },
]

export const RATE_ROWS = [
  { group: 'Sand', items: [
    { name: 'Fine river sand', unit: 'per lorry load' },
    { name: 'Coarse river sand', unit: 'per lorry load' },
    { name: 'M sand / robo sand', unit: 'per ton' },
  ] },
  { group: 'Aggregate', items: [
    { name: '10 mm aggregate', unit: 'per lorry load' },
    { name: '20 mm aggregate', unit: 'per lorry load' },
    { name: '40 mm aggregate', unit: 'per lorry load' },
    { name: 'Crusher dust', unit: 'per lorry load' },
  ] },
  { group: 'Bricks', items: [
    { name: 'First-class red bricks', unit: 'per 1,000' },
    { name: 'Wire-cut bricks', unit: 'per 1,000' },
    { name: 'Second-class bricks', unit: 'per 1,000' },
  ] },
]

export const RATE_FACTORS = [
  'Daily quarry availability',
  'Material grade',
  'Quantity',
  'Lorry size',
  'Delivery location and distance',
]

export const APPLICATIONS = [
  'House construction',
  'RCC slabs, columns & beams',
  'Wall & ceiling plastering',
  'Apartment projects',
  'Foundation & PCC work',
  'Concrete mixing',
  'Road construction',
  'Compound & boundary walls',
  'Contractor & builder supply',
  'Real-estate projects',
]

export const SERVICES = [
  'River sand supply',
  'M sand and robo sand supply',
  'Bulk sand supply',
  'Sand lorry supply',
  'Construction-material delivery',
  'Sand for house construction',
  'Sand for plastering',
  'Sand for concrete and RCC work',
  'Sand for foundation work',
  'Building-material supply for builders and contractors',
  'Bulk supply for apartment and real-estate projects',
]

export const WHY = [
  { t: 'Quarry-direct supply', d: 'Materials come straight from licensed quarries. No middlemen, better rates.' },
  { t: 'IS 383 quality', d: 'Sand and aggregate graded to IS 383 for structural reliability.' },
  { t: 'Honest loading', d: 'Every load is measured before dispatch and receipted on delivery.' },
  { t: 'Quote in 30 minutes', d: 'Call or WhatsApp and get a confirmed quote back in under half an hour.' },
  { t: 'Bulk and project pricing', d: 'Special rates for 5 or more loads, and project pricing for large orders.' },
  { t: 'Open 7 days', d: '7:00 AM to 9:00 PM, every day, so your site never waits.' },
]

export const AREAS = [
  'Ameerpet', 'Banjara Hills', 'Jubilee Hills', 'Madhapur', 'Gachibowli', 'Kondapur', 'Kukatpally', 'KPHB',
  'Miyapur', 'Bachupally', 'Secunderabad', 'Begumpet', 'Hitech City', 'Manikonda', 'Nizampet', 'Kompally',
  'Uppal', 'LB Nagar', 'Dilsukhnagar', 'Mehdipatnam', 'Tolichowki', 'Attapur', 'Narsingi', 'Financial District',
  'Nanakramguda', 'Lingampally', 'Chandanagar', 'Patancheru', 'Sainikpuri', 'ECIL', 'Malkajgiri', 'Tarnaka',
  'Habsiguda', 'Nacharam', 'Medchal', 'Alwal', 'Boduppal', 'Ghatkesar', 'Tellapur', 'Ameenpur', 'Shamshabad',
  'Kollur', 'Moosapet', 'Sanath Nagar', 'Erragadda', 'Panjagutta', 'Somajiguda', 'Kothapet', 'Hayathnagar', 'Quthbullapur',
]

export const REVIEWS = [
  {
    q: 'The IS 383 river sand quality is excellent and the lorry always arrives on time. Honest loading and proper delivery receipts make my job easier. JL Sand Suppliers is my go-to for every project.',
    n: 'Ramesh Reddy',
    r: 'Civil Contractor · Secunderabad',
    s: 'Google',
  },
  {
    q: 'Same-day delivery, clean material and very competitive pricing. The sand was washed and ready for plastering. Highly recommend JL Sand Suppliers for home construction.',
    n: 'Sunita Verma',
    r: 'Homeowner · Kukatpally',
    s: 'Justdial',
  },
  {
    q: 'Reliable bulk delivery for our apartment project with consistent quality across every load. Multiple-lorry scheduling was handled smoothly. Great partner for large construction sites.',
    n: 'Vijay Kumar',
    r: 'Developer · Kompally',
    s: 'Facebook',
  },
]

export const FAQS = [
  {
    q: 'What is the river sand price per lorry in Hyderabad?',
    a: 'River sand rates change daily with quarry availability, grade and delivery location. Call or WhatsApp 7674934373 and we confirm today’s rate per lorry load, usually within 30 minutes.',
  },
  {
    q: 'What is the M sand price per ton in Hyderabad?',
    a: 'M sand is priced per ton and moves with grade and distance. Message us your grade and delivery area for the confirmed rate.',
  },
  {
    q: 'What is the difference between river sand and M sand?',
    a: 'River sand is natural, with rounded grains from riverbeds. M sand is manufactured by crushing granite, so grains are angular and the grading is consistent. Both are used for concrete and plastering. We supply plastering-grade and concrete-grade M sand as well as fine and coarse river sand.',
  },
  {
    q: 'Which sand is better for plastering?',
    a: 'Fine-grade river sand or plastering-grade M sand. Both give a smooth finish when the sand is clean and well graded.',
  },
  {
    q: 'Which sand is better for concrete and RCC work?',
    a: 'Coarse-grade river sand or concrete-grade M sand, mixed with 20 mm aggregate for slabs, beams and columns, and 40 mm for PCC and foundations.',
  },
  {
    q: 'How much sand is needed for house construction?',
    a: 'It depends on the design, the number of floors and the mix. Use the calculator on this page for slabs and plastering, or send your plan on WhatsApp and we will estimate the whole job.',
  },
  {
    q: 'What is the red bricks price per 1,000 in Hyderabad?',
    a: 'Brick rates depend on grade (first-class, wire-cut or second-class), quantity and distance. Ask for a per-1,000 rate and we will quote for your site.',
  },
  {
    q: 'What is the 20mm aggregate price in Hyderabad?',
    a: 'It changes daily with crusher supply. Call or WhatsApp with your quantity and area and we will confirm today’s 20 mm rate.',
  },
  {
    q: 'Do you deliver sand, aggregate and bricks throughout Hyderabad?',
    a: 'Yes, across Hyderabad, Secunderabad, Cyberabad and nearby areas, 268 localities in all. Use the area checker on this page, or message us your location to confirm.',
  },
  {
    q: 'How can I calculate the sand quantity required for my project?',
    a: 'Use the calculator below: enter the slab or plaster dimensions and mix, and it estimates sand and aggregate in CFT and the number of lorry loads. Treat it as a planning estimate and confirm the final quantity with us.',
  },
  {
    q: 'What lorry sizes are available?',
    a: '10-wheel (roughly 80–100 CFT), 14-wheel (roughly 120–150 CFT) and 20-ton lorries for bulk loads.',
  },
  {
    q: 'Is same-day delivery available?',
    a: 'Yes, same-day and next-day delivery, depending on availability and your distance from the quarry. Order early in the day for the best chance of same-day.',
  },
  {
    q: 'Do you provide bulk and project pricing?',
    a: 'Yes. There are special rates for 5 or more loads, and project pricing for apartment and real-estate sites.',
  },
]
