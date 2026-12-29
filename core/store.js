const STORAGE_KEY = 'fgc_omega_v3_0_state';

export const DEFAULT_STATE = {
  lang: 'en',
  billingMode: 'monthly',
  selectedPlanId: 'guardian',
  customAmountCLP: 0,
  selectedDogName: 'Coco (Lampa, RM)',
  donorName: 'Pedro',
  donorEmail: 'pedro@uoh.cl',
  subscribers: 85,
  contractedMonthlyMRRDelta: 0,
  simSubscribers: 85,
  selectedDonutIdx: 0,
  selectedChartMonth: 11,
  oneTimeDonationsCount: 0,
  oneTimeTotalCLP: 0,
  lastOneTimeReceipt: null,
  // Phase 3
  selectedRegionId: 'ohiggins',
  selectedHotspotIdx: 0,
  baSliderPct: 50,
  packFilter: 'all',
  storyOffset: 0,
  // Phase 4
  shopFilter: 'all',
  activeStudioTab: 'merchlab',
  previewMemberPrices: false,
  dressStudio: {
    dogTone: 'fawn',
    dogBody: '#CFA06E',
    dogLegs: '#B48454',
    coat: '#0C5A5C',
    coatName: 'Petrol Teal',
    collar: '#EE6C35',
    collarName: 'Warm Coral',
    snood: '#C7F25A',
    snoodName: 'Acid Lime'
  },
  teeStudio: {
    side: 'front',
    design: 'runfree',
    color: '#0C5A5C',
    ink: '#FFFFFF',
    accent: '#C7F25A',
    colorName: 'Petrol Teal',
    fit: 'Unisex Boxy',
    size: 'M'
  },
  // Phase 5 (Campaign, Media Studio & Institutional Hub)
  eventFilter: 'all',
  rsvpedEventIds: [],
  attendees: 142,
  merchSold: 218,
  csrSponsors: 3,
  activeReelIdx: 0,
  reelSpeed: 1,
  docFilter: 'all',
  pollVoteId: null,
  // Phase 6 (Live Community, FAQ & Adoption)
  openFaqIdx: 0,
  likedArtIds: [],
  wallNotes: [],
  // Phase 8 (Member Control Center & Loyalty Points Engine)
  loyalty: {
    points: 0,
    lifetimePoints: 0,
    memberTab: 'overview',
    checkedInEventIds: [],
    activeCoupons: [],
    redeemedRewards: [],
    purchaseHistory: [],
    ledger: []
  },
  // Phase 10 (Merch Designer 2.0 & PoC Project Generator)
  merchLab: {
    support: 'tee',
    color: '#0B585B',
    ink: '#FFFFFF',
    accent: '#C4F052',
    colorName: 'Petrol Teal',
    edition: 'runfree',
    side: 'front',
    customText: 'RANCAGUA · 2026',
    scale: 'M',
    posY: 'center',
    batchQty: 100
  },
  pocProjects: [
    {
      id: 'POC-2601',
      sku: 'FGC-TEE-RUN-TEA-26',
      date: '2026-11-26',
      support: 'tee',
      supportName: { en: 'Organic Boxy Tee (200gsm)', es: 'Polera Orgánica Boxy (200g)' },
      color: '#0B585B',
      ink: '#FFFFFF',
      accent: '#C4F052',
      colorName: 'Petrol Teal',
      edition: 'runfree',
      editionLabel: 'Run Free Classic',
      side: 'front',
      customText: 'RUN FREE · CHILE',
      scale: 'M',
      posY: 'center',
      technique: { en: 'Water-based screen print (2 inks)', es: 'Serigrafía al agua (2 tintas)' },
      material: { en: '100% Combed Organic Cotton 200gsm', es: '100% Algodón Orgánico Peinado 200g' },
      sizeCurve: 'XS 8% · S 20% · M 34% · L 24% · XL 10% · XXL 4%',
      batchQty: 300,
      unitCostCLP: 5100,
      retailCLP: 16900
    },
    {
      id: 'POC-2602',
      sku: 'FGC-HOD-PON-CHA-26',
      date: '2026-11-27',
      support: 'hoodie',
      supportName: { en: 'Solidarity Heavy Hoodie (340gsm)', es: 'Hoodie Solidario (340g)' },
      color: '#162026',
      ink: '#FFFFFF',
      accent: '#EA662E',
      colorName: 'Charcoal',
      edition: 'pongamos',
      editionLabel: '#PongamosLaPata',
      side: 'front',
      customText: 'GALGOS LIBRES',
      scale: 'L',
      posY: 'center',
      technique: { en: 'Chest embroidery + back water print', es: 'Bordado pecho + serigrafía espalda' },
      material: { en: 'Organic Brushed Fleece 340gsm', es: 'Franela Orgánica Cardada 340g' },
      sizeCurve: 'S 18% · M 36% · L 30% · XL 16%',
      batchQty: 100,
      unitCostCLP: 13900,
      retailCLP: 32900
    }
  ],
  // Phase 11-14 (Pitch Mode 2.0 + Public Share URL)
  pitchTab: 'thesis',
  publicShareUrl: '',
  // Membership & Cart
  memberDiscountActive: false,
  activeMemberTier: null,
  appliedCouponCode: null,
  lastOrderReceipt: null,
  cart: [],
  submissions: {
    csr: [],
    art: [],
    alerts: [],
    fosters: [],
    adoptions: []
  }
};

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function mergeWithDefaults(parsed) {
  const base = cloneDefaults();
  if (!parsed || typeof parsed !== 'object') return base;
  return {
    ...base,
    ...parsed,
    dressStudio: { ...base.dressStudio, ...(parsed.dressStudio || {}) },
    teeStudio: { ...base.teeStudio, ...(parsed.teeStudio || {}) },
    merchLab: { ...base.merchLab, ...(parsed.merchLab || {}) },
    pocProjects: Array.isArray(parsed.pocProjects) ? parsed.pocProjects : base.pocProjects,
    loyalty: { ...base.loyalty, ...(parsed.loyalty || {}) },
    submissions: { ...base.submissions, ...(parsed.submissions || {}) }
  };
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return cloneDefaults();
  }
}

class ReactiveStore {
  constructor() {
    this.state = loadInitialState();
    this.listeners = new Set();
  }
  get() { return this.state; }
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch {}
  }
  update(mutator) {
    mutator(this.state);
    this.persist();
    this.listeners.forEach(fn => fn(this.state));
  }
  updateSilent(mutator) {
    mutator(this.state);
    this.persist();
  }
  exportSnapshot() {
    return JSON.stringify({
      schema: 'fgc-omega-v5.0-atelier-3.1',
      exportedAt: new Date().toISOString(),
      state: this.state
    }, null, 2);
  }
  importSnapshot(rawJson) {
    const parsed = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
    const payload = parsed && parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
    if (!payload || typeof payload !== 'object') throw new Error('Invalid state payload');
    this.state = mergeWithDefaults(payload);
    this.persist();
    this.listeners.forEach(fn => fn(this.state));
  }
  resetAll() {
    const keepLang = this.state.lang;
    this.state = cloneDefaults();
    this.state.lang = keepLang;
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    this.persist();
    this.listeners.forEach(fn => fn(this.state));
  }
}

export const store = new ReactiveStore();
