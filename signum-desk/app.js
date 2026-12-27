const INDUSTRIES = {
  bowling: {
    initials: 'PS',
    shopName: 'Pinecrest Pro Shop',
    shopSub: 'Oakridge Bowl · Custom App',
    accentLight: '#0f6b66',
    accentDark: '#3fa99b',
    searchPlaceholder: 'Find bowler or ball…',
    nav: ['Today', 'Calendar', 'Bowlers & Specs', 'Inventory', 'Orders', 'Quotes', 'Money', 'Feedback'],
    activeNavIndex: 2,
    suite: ['SignumLedger Books'],
    heading: 'Bowlers & Specs',
    headingSub: 'Digital Drill Spec Cards, weight-by-weight stock, and bowler history.',
    primaryBtn: '+ New Bowler',
    cardTitle: 'Drill Spec Card',
    customerName: 'Sample Card: Jordan Rivera',
    badge: 'Paper Photo Saved',
    fields: [
      ['Hand / Style', 'RH · 2-Handed (No Thumb)'],
      ['MF / RF Span', '4 1/4" · 4 5/16"'],
      ['PAP', '5" → · 1/2" ↑'],
      ['Axis Tilt / Rotation', '11° · 52°'],
    ],
    stockTitle: 'Phaze II Shelf',
    stockBadge: '6 On Hand',
    variants: [
      ['12 lb', '0'],
      ['13 lb', '0'],
      ['14 lb', '2'],
      ['15 lb', '3'],
      ['16 lb', '1'],
    ],
    adapterTitle: 'Catalog & Distributor Links',
    adapterDesc: 'Pull ball details, finishes, and photos straight onto your shelf — alongside approved distributor ordering wired right in.',
    attributionHtml: '<a href="https://www.bowwwl.com" target="_blank" rel="noopener noreferrer">Data provided by bowwwl.com</a>',
  },
  bike: {
    initials: 'HB',
    shopName: 'Harbor Bike Shop',
    shopSub: 'Service & Fitting · Custom App',
    accentLight: '#1d4e89',
    accentDark: '#6ca0dc',
    searchPlaceholder: 'Find rider or bike…',
    nav: ['Today', 'Calendar', 'Riders & Bikes', 'Parts & Tires', 'Orders', 'Quotes', 'Money', 'Feedback'],
    activeNavIndex: 2,
    suite: ['SignumLedger Books'],
    heading: 'Riders & Bikes',
    headingSub: 'Custom Bike Fit Cards, frame sizes, and service history together.',
    primaryBtn: '+ New Rider',
    cardTitle: 'Bike Fit Card',
    customerName: 'Sample Card: Alex Mercer',
    badge: 'Custom Setup',
    fields: [
      ['Serial Number', 'HB-2026-4419'],
      ['Drivetrain', '1×12 Gravel'],
      ['Tire PSI', '42 F / 46 R'],
      ['Fit Notes', 'Shorten stem 10mm next visit'],
    ],
    stockTitle: 'Helmet & Tire Stock',
    stockBadge: '11 On Hand',
    variants: [
      ['S', '2'],
      ['M', '4'],
      ['L', '3'],
      ['XL', '2'],
    ],
    adapterTitle: 'Simple Stock Entry',
    adapterDesc: 'Add your parts right from the counter — or let us hook up your favorite supplier list later.',
    attributionHtml: 'Tailored to how your shop runs',
  },
  detailing: {
    initials: 'AD',
    shopName: 'Apex Detail Studio',
    shopSub: 'Coatings & Care · Custom App',
    accentLight: '#2d6a4f',
    accentDark: '#64b890',
    searchPlaceholder: 'Find client or vehicle…',
    nav: ['Today', 'Schedule', 'Vehicles & Clients', 'Supplies', 'Restock', 'Estimates', 'Money', 'Reviews'],
    activeNavIndex: 2,
    suite: ['SignumLedger Books'],
    heading: 'Vehicles & Clients',
    headingSub: 'Vehicle Condition Cards, coating history, and bottle-to-gallon stock.',
    primaryBtn: '+ New Client',
    cardTitle: 'Vehicle Condition Card',
    customerName: 'Sample Card: Samira Patel',
    badge: 'Coating Active',
    fields: [
      ['Vehicle', '2024 Rivian R1S'],
      ['Finish Type', 'Metallic Clearcoat'],
      ['Protection', '5-Yr Ceramic Coating'],
      ['Next Topper', 'Every 6 Months'],
    ],
    stockTitle: 'Ceramic Wash Soap',
    stockBadge: '5 On Hand',
    variants: [
      ['16 oz', '2'],
      ['32 oz', '1'],
      ['1 gal', '2'],
      ['5 gal', '0'],
    ],
    adapterTitle: 'Only What You Need',
    adapterDesc: 'Extra helpers stay tucked away unless you ask for them — no clutter from other industries.',
    attributionHtml: 'Clean, focused daily view',
  },
  guitar: {
    initials: 'GT',
    shopName: 'Bridgewood Guitar Bench',
    shopSub: 'Setups & Repairs · Custom App',
    accentLight: '#9a3412',
    accentDark: '#e28863',
    searchPlaceholder: 'Find player or guitar…',
    nav: ['Today', 'Bench Calendar', 'Players & Guitars', 'Strings & Parts', 'Parts Orders', 'Quotes', 'Money', 'Feedback'],
    activeNavIndex: 2,
    suite: ['SignumLedger Books'],
    heading: 'Players & Guitars',
    headingSub: 'Instrument Setup Sheets replacing tangled paper tags for good.',
    primaryBtn: '+ New Player',
    cardTitle: 'Setup Spec Sheet',
    customerName: 'Sample Card: Chris Bennett',
    badge: 'Bench Verified',
    fields: [
      ['Instrument', 'Stratocaster · Sunburst'],
      ['Preferred Tuning', 'Eb Standard'],
      ['String Gauge', '.010 – .046 Nickel'],
      ['Action @ 12th', '1.6 mm Bass / 1.4 mm Treble'],
    ],
    stockTitle: 'Nickel String Packs',
    stockBadge: '18 On Hand',
    variants: [
      ['.009', '6'],
      ['.010', '8'],
      ['.011', '3'],
      ['.012', '1'],
    ],
    adapterTitle: 'Easy Parts Ordering',
    adapterDesc: 'Send orders to your favorite supplier by email, copy your list, or open their website — zero passwords saved.',
    attributionHtml: 'Fits right at the repair bench',
  },
  custom: {
    initials: 'YB',
    shopName: 'Your Business Name',
    shopSub: 'Your Own Name & Logo',
    accentLight: '#8a5a19',
    accentDark: '#dfa456',
    searchPlaceholder: 'Find anything…',
    nav: ['Today', 'Your Calendar', 'Your People', 'Your Items', 'Your Orders', 'Quotes', 'Money', 'Notes'],
    activeNavIndex: 2,
    suite: ['Optional Companions'],
    heading: 'Your Custom Home',
    headingSub: 'Pick your own tab names, card blanks, dropdown choices, and colors.',
    primaryBtn: '+ Quick Add',
    cardTitle: 'Your Custom Card',
    customerName: 'Built from your quick answers',
    badge: 'Made to Fit',
    fields: [
      ['Choice Menu', 'Your exact options'],
      ['Item or Model', 'Any ID, size, or model'],
      ['Important Dates', 'Follow-ups & reminders'],
      ['Notes Box', 'History & personal details'],
    ],
    stockTitle: 'Your Sizes',
    stockBadge: 'Your Labels',
    variants: [
      ['Small', '4'],
      ['Med', '2'],
      ['Large', '7'],
      ['Std', '1'],
    ],
    adapterTitle: 'Your Everyday Tools',
    adapterDesc: 'We connect only the tools you already rely on so every screen stays calm, fast, and easy to teach.',
    attributionHtml: 'Change anytime as you grow',
  },
}

const previewFrame = document.getElementById('previewFrame')
const themeToggle = document.getElementById('themeToggle')
let currentIndustry = 'bowling'

function applyAccent() {
  const data = INDUSTRIES[currentIndustry]
  const isDark = document.documentElement.dataset.theme === 'dark'
  const accent = isDark ? data.accentDark : data.accentLight
  previewFrame.style.setProperty('--pv-accent', accent)
  previewFrame.style.setProperty(
    '--pv-accent-soft',
    isDark ? `color-mix(in srgb, ${accent} 18%, transparent)` : `color-mix(in srgb, ${accent} 11%, transparent)`
  )
}

function renderIndustry(key) {
  currentIndustry = key
  const d = INDUSTRIES[key]
  document.getElementById('pvAvatar').textContent = d.initials
  document.getElementById('pvShopName').textContent = d.shopName
  document.getElementById('pvShopSub').textContent = d.shopSub
  document.getElementById('pvSearch').innerHTML = `${d.searchPlaceholder} <kbd>Search</kbd>`
  document.getElementById('pvHeading').textContent = d.heading
  document.getElementById('pvHeadingSub').textContent = d.headingSub
  document.getElementById('pvPrimaryBtn').textContent = d.primaryBtn
  document.getElementById('pvCardTitle').textContent = d.cardTitle
  document.getElementById('pvCustomerName').textContent = d.customerName
  document.getElementById('pvBadge').textContent = d.badge
  document.getElementById('pvStockTitle').textContent = d.stockTitle
  document.getElementById('pvStockItem').textContent = d.stockBadge
  document.getElementById('pvAdapterTitle').textContent = d.adapterTitle
  document.getElementById('pvAdapterDesc').textContent = d.adapterDesc
  document.getElementById('pvAttribution').innerHTML = d.attributionHtml

  document.getElementById('pvNav').innerHTML = d.nav
    .map(
      (label, idx) =>
        `<div class="pv-nav-item ${idx === d.activeNavIndex ? 'active' : ''}"><span>${label}</span></div>`
    )
    .join('')

  document.getElementById('pvSuiteLinks').innerHTML = d.suite
    .map((item) => `<span>• ${item}</span>`)
    .join('')

  document.getElementById('pvFields').innerHTML = d.fields
    .map(
      ([k, v]) =>
        `<div class="pv-field"><div class="pv-field-k">${k}</div><div class="pv-field-v">${v}</div></div>`
    )
    .join('')

  document.getElementById('pvVariants').innerHTML = d.variants
    .map(([k, v]) => `<div class="pv-var"><span>${k}</span><strong>${v}</strong></div>`)
    .join('')

  document.querySelectorAll('.ind-tab').forEach((btn) => {
    const active = btn.dataset.industry === key
    btn.classList.toggle('active', active)
    btn.setAttribute('aria-selected', String(active))
  })

  applyAccent()
}

document.querySelectorAll('.ind-tab').forEach((btn) => {
  btn.addEventListener('click', () => renderIndustry(btn.dataset.industry))
})

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  themeToggle.textContent = next === 'dark' ? '☀ Light' : '☾ Dark'
  applyAccent()
})

function buildBriefText() {
  const val = (id) => document.getElementById(id).value.trim()
  const name = val('bfName') || '(To confirm)'
  const type = val('bfType') || '(To confirm)'
  const customers = val('bfCustomers') || '(To confirm)'
  const sizes = val('bfSizes') || 'Standard'
  const fields = val('bfFields') || '(To confirm)'
  const keep = val('bfKeep') || '(Share on our call)'
  return [
    'SignumDesk Custom Setup — Legacy Computing Services',
    '--------------------------------------------------',
    `Business Name: ${name}`,
    `Type of Business: ${type}`,
    `What We Call Customers: ${customers}`,
    `Sizes / Options Tracked: ${sizes}`,
    `Customer Card Details: ${fields}`,
    `Time-Savers / Goals: ${keep}`,
  ].join('\n')
}

function updateEmailLink() {
  const name = document.getElementById('bfName').value.trim() || 'New Shop'
  const subject = `SignumDesk Custom Setup — ${name}`
  const body = buildBriefText()
  document.getElementById('emailBriefLink').href =
    `mailto:scott@legacycomputingservices.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

['bfName', 'bfType', 'bfCustomers', 'bfSizes', 'bfFields', 'bfKeep'].forEach((id) => {
  document.getElementById(id).addEventListener('input', updateEmailLink)
})

document.getElementById('copyBriefBtn').addEventListener('click', async () => {
  const notice = document.getElementById('briefNotice')
  try {
    await navigator.clipboard.writeText(buildBriefText())
    notice.textContent = 'Copied — paste into an email or message to us.'
  } catch {
    notice.textContent = 'Ready — click "Send It Over" to open your email.'
  }
  window.setTimeout(() => {
    notice.textContent = ''
  }, 3200)
})

renderIndustry('bowling')
updateEmailLink()

// Screenshot Lightbox
const lightbox = document.getElementById('shotLightbox')
const lightboxImg = document.getElementById('lightboxImg')
const lightboxCap = document.getElementById('lightboxCap')
const lightboxClose = document.getElementById('lightboxClose')

function closeLightbox() {
  lightbox.classList.add('hidden')
  lightboxImg.src = ''
}

document.querySelectorAll('.shot-card').forEach((card) => {
  card.addEventListener('click', () => {
    lightboxImg.src = card.dataset.shot
    lightboxImg.alt = card.dataset.caption || 'Prototype screenshot'
    lightboxCap.textContent = card.dataset.caption || ''
    lightbox.classList.remove('hidden')
  })
})

lightboxClose.addEventListener('click', closeLightbox)
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox()
})
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
    closeLightbox()
  }
})
