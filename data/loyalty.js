export const LOYALTY = {
  currencyName: { en: 'Galgo Points', es: 'Puntos Galgo' },
  rules: {
    ptsPer1000CLP: 10,
    welcomeBonusPts: 250,
    eventRsvpPts: 50,
    eventCheckinPts: 150,
    artSubmitPts: 100,
    couponMinOrderCLP: 20000,
    maxCouponsPerOrder: 1
  },
  multipliers: {
    visitor: { mult: 1.0, label: { en: 'Visitor (1.0×)', es: 'Visitante (1.0×)' } },
    friend: { mult: 1.0, label: { en: 'Galgo Friend (1.0×)', es: 'Amigo Galgo (1.0×)' } },
    guardian: { mult: 1.5, label: { en: 'Galgo Guardian (1.5×)', es: 'Guardián Galgo (1.5×)' } },
    protector: { mult: 2.0, label: { en: 'Pack Protector (2.0×)', es: 'Protector (2.0×)' } }
  },
  ranks: [
    { id: 'sprinter', minPts: 0, name: { en: 'Sprinter', es: 'Corredor' }, badgeTone: 'teal' },
    { id: 'guardian', minPts: 400, name: { en: 'Pack Guardian', es: 'Guardián de Manada' }, badgeTone: 'aqua' },
    { id: 'ambassador', minPts: 1000, name: { en: 'Rescue Ambassador', es: 'Embajador de Rescate' }, badgeTone: 'coral' }
  ],
  rewards: [
    {
      id: 'rw_coupon3k',
      type: 'coupon',
      costPts: 500,
      amountCLP: 3000,
      minOrderCLP: 20000,
      badgeTone: 'teal',
      title: { en: '$3.000 CLP Boutique Coupon', es: 'Cupón $3.000 CLP en Tienda' },
      desc: {
        en: 'Redeemable on orders from $20.000 CLP (1 coupon per order) — protects rescue merch margins.',
        es: 'Aplicable en compras desde $20.000 CLP (1 cupón por pedido) — resguarda el margen solidario.'
      }
    },
    {
      id: 'rw_bingo',
      type: 'pass',
      costPts: 450,
      badgeTone: 'coral',
      title: { en: 'Extra Rancagua Bingo Card', es: 'Cartón Extra Bingo Rancagua' },
      desc: {
        en: '1 additional digital card for our Jan 24 Summer Community Bingo Night.',
        es: '1 cartón digital adicional para el Bingo Comunitario de Verano (24 de enero).'
      }
    },
    {
      id: 'rw_vaccine',
      type: 'solidarity',
      costPts: 500,
      badgeTone: 'acid',
      title: { en: 'Sponsor 1 Extra Vaccine (Solidarity)', es: 'Canje Solidario: 1 Vacuna Extra' },
      desc: {
        en: 'Donate your points back to fund an antiparasitic & vaccine dose for a newly rescued galgo.',
        es: 'Dona tus puntos para financiar una vacuna y desparasitación a un galgo recién rescatado.'
      }
    },
    {
      id: 'rw_poc_drop',
      type: 'pass',
      costPts: 800,
      badgeTone: 'aqua',
      title: { en: 'Early Access · PoC Merch Capsule', es: 'Acceso Anticipado · Cápsula PoC' },
      desc: {
        en: '48-hour early access to limited Fall 2026 community-designed merch drops.',
        es: 'Acceso 48h antes al lanzamiento de poleras y hoodies limitados Otoño 2026.'
      }
    }
  ]
};

export function getMemberTierKey(state) {
  return state.activeMemberTier || 'visitor';
}

export function getMemberMultiplier(state) {
  const key = getMemberTierKey(state);
  return LOYALTY.multipliers[key]?.mult ?? 1.0;
}

export function getMemberRankInfo(lifetimePts) {
  const ranks = LOYALTY.ranks;
  let current = ranks[0];
  let next = ranks[1] || null;
  for (let i = 0; i < ranks.length; i++) {
    if (lifetimePts >= ranks[i].minPts) {
      current = ranks[i];
      next = ranks[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((lifetimePts - current.minPts) / (next.minPts - current.minPts)) * 100))
    : 100;
  return { current, next, progressPct };
}

export function computeOrderPoints(netCLP, state) {
  const base = Math.floor((Math.max(0, netCLP) / 1000) * LOYALTY.rules.ptsPer1000CLP);
  const mult = getMemberMultiplier(state);
  return { base, mult, earned: Math.round(base * mult) };
}

export function grantPoints(state, pts, type, titleObj, mult = 1, meta = '') {
  if (!state.loyalty) return;
  const amount = Math.round(pts);
  state.loyalty.points += amount;
  if (amount > 0) state.loyalty.lifetimePoints += amount;
  state.loyalty.ledger.unshift({
    id: 'PT-' + Date.now().toString().slice(-4) + Math.floor(Math.random() * 90 + 10),
    date: new Date().toISOString().slice(0, 10),
    type,
    title: titleObj,
    delta: amount,
    mult,
    meta
  });
}

export function applyDemoMemberPreset(state) {
  state.donorName = 'Pedro';
  state.donorEmail = 'pedro@uoh.cl';
  state.billingMode = 'monthly';
  state.selectedPlanId = 'guardian';
  state.activeMemberTier = 'guardian';
  state.memberDiscountActive = true;
  state.selectedDogName = "Bowie (Rancagua, O'Higgins)";
  if (state.subscribers < 86) {
    state.subscribers = 86;
    state.simSubscribers = 86;
    state.contractedMonthlyMRRDelta = 12000;
  }
  state.rsvpedEventIds = Array.from(new Set([...state.rsvpedEventIds, 'e1', 'e2']));
  state.loyalty = {
    points: 640,
    lifetimePoints: 1140,
    memberTab: state.loyalty?.memberTab || 'overview',
    checkedInEventIds: ['e2'],
    activeCoupons: [
      {
        code: 'GALGO3K-DEMO',
        amountCLP: 3000,
        minOrderCLP: LOYALTY.rules.couponMinOrderCLP,
        label: { en: '$3.000 CLP Member Coupon', es: 'Cupón Socio $3.000 CLP' },
        used: false
      }
    ],
    redeemedRewards: [
      { id: 'RW-01', rewardId: 'rw_coupon3k', date: '2026-11-22', code: 'GALGO3K-DEMO', title: { en: '$3.000 CLP Boutique Coupon', es: 'Cupón $3.000 CLP en Tienda' } }
    ],
    purchaseHistory: [
      {
        id: 'ORD-2611',
        date: '2026-11-20',
        itemsSummary: 'Anti-Slip Martingale Collar + "Run Free" Organic Tee',
        subtotalCLP: 31800,
        discountCLP: 4770,
        totalCLP: 27030,
        pointsEarned: 405
      }
    ],
    ledger: [
      { id: 'PT-904', date: '2026-11-24', type: 'checkin', title: { en: 'QR Check-in · Summer Community Bingo Night', es: 'Check-in QR · Bingo Comunitario por los Galgos' }, delta: 150, mult: 1, meta: 'Rancagua' },
      { id: 'PT-903', date: '2026-11-22', type: 'redeem', title: { en: 'Redeemed: $3.000 CLP Boutique Coupon', es: 'Canje: Cupón $3.000 CLP en Tienda' }, delta: -500, mult: 1, meta: 'GALGO3K-DEMO' },
      { id: 'PT-902', date: '2026-11-20', type: 'purchase', title: { en: 'Boutique Order #ORD-2611 ($27.030 CLP)', es: 'Compra Tienda #ORD-2611 ($27.030 CLP)' }, delta: 405, mult: 1.5, meta: '1.5× Guardian' },
      { id: 'PT-901', date: '2026-11-18', type: 'bonus', title: { en: 'Monthly Shield Activated (Galgo Guardian)', es: 'Escudo Mensual Activado (Guardián Galgo)' }, delta: 250, mult: 1, meta: 'Welcome' },
      { id: 'PT-900', date: '2026-11-18', type: 'rsvp', title: { en: 'RSVP · Closing Galgo-a-thon 2026 + Bingo', es: 'Inscripción · Galgo-a-thon 2026 + Bingo' }, delta: 100, mult: 1, meta: 'Events' }
    ]
  };
}
