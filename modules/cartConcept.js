import { COMMERCE } from '../data/commerce.js';
import {
  LOYALTY,
  getMemberTierKey,
  getMemberRankInfo,
  computeOrderPoints,
  grantPoints,
  applyDemoMemberPreset
} from '../data/loyalty.js';
import { store } from '../core/store.js';
import { submitToFormBridge } from '../core/formBridge.js';
import { getLang, pick } from '../core/i18n.js';
import { formatCLP, openOverlay, closeOverlay, onOverlayClose, showToast } from '../core/ui.js';

let bagShowingReceipt = false;

function showBagCartView() {
  bagShowingReceipt = false;
  document.getElementById('bagCartView')?.classList.remove('hidden');
  const receiptEl = document.getElementById('bagReceiptView');
  if (receiptEl) {
    receiptEl.classList.add('hidden');
    receiptEl.innerHTML = '';
  }
}

export function addToCart(item) {
  store.update(st => {
    const existing = st.cart.find(c => c.id === item.id);
    if (existing) existing.qty += 1;
    else st.cart.push({ ...item, qty: 1 });
  });
  const lang = getLang();
  showToast(lang === 'es' ? `Agregado a tu Bolsa: ${item.name}` : `Added to Rescue Bag: ${item.name}`);
}

export function computeCartSummary(s) {
  const subtotal = s.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const units = s.cart.reduce((sum, i) => sum + i.qty * (i.unitsPerItem || 1), 0);
  const memberDiscount = s.memberDiscountActive ? Math.round(subtotal * 0.15) : 0;

  // Margin Guardrail v3.1: max 1 coupon per order + minimum order subtotal ($20.000 CLP)
  let couponObj = null;
  if (s.appliedCouponCode && s.loyalty?.activeCoupons?.length) {
    couponObj = s.loyalty.activeCoupons.find(
      c => !c.used && c.code.toUpperCase() === s.appliedCouponCode.toUpperCase()
    ) || null;
  }

  const minOrderCLP = couponObj?.minOrderCLP || LOYALTY.rules.couponMinOrderCLP || 20000;
  const couponEligible = Boolean(couponObj && subtotal >= minOrderCLP);
  const couponMissingCLP = couponObj ? Math.max(0, minOrderCLP - subtotal) : 0;

  const afterMember = Math.max(0, subtotal - memberDiscount);
  const couponDiscount = couponEligible
    ? Math.min(couponObj.amountCLP, afterMember)
    : 0;
  const netTotal = Math.max(0, afterMember - couponDiscount);
  const ptsInfo = computeOrderPoints(netTotal, s);

  const guardDisc = Math.round(subtotal * 0.15);
  const guardAfterMember = Math.max(0, subtotal - guardDisc);
  const guardCouponDisc = couponEligible ? Math.min(couponObj.amountCLP, guardAfterMember) : 0;
  const guardNet = Math.max(0, guardAfterMember - guardCouponDisc);
  const guardBase = Math.floor((guardNet / 1000) * LOYALTY.rules.ptsPer1000CLP);
  const guardPts = Math.round(guardBase * 1.5);

  return {
    subtotal,
    units,
    memberDiscount,
    couponObj,
    minOrderCLP,
    couponEligible,
    couponMissingCLP,
    couponDiscount,
    netTotal,
    ptsInfo,
    guardDisc,
    guardPts,
    extraPtsWithGuardian: Math.max(0, guardPts - ptsInfo.earned)
  };
}

function fillDemoCart() {
  const lang = getLang();
  const collar = COMMERCE.products.find(p => p.id === 'p1');
  const tee = COMMERCE.products.find(p => p.id === 'p5');
  if (!collar || !tee) return;

  store.update(st => {
    const items = [
      { id: collar.id, name: pick(collar.name), price: collar.price, unitsPerItem: 1 },
      { id: tee.id, name: pick(tee.name), price: tee.price, unitsPerItem: 1 }
    ];
    items.forEach(it => {
      const ex = st.cart.find(c => c.id === it.id);
      if (ex) ex.qty += 1;
      else st.cart.push({ ...it, qty: 1 });
    });
  });

  showToast(
    lang === 'es'
      ? '⚡ Carrito Demo cargado: Martingale + Polera Run Free ($31.800 CLP).'
      : '⚡ Demo Cart loaded: Martingale Collar + Run Free Tee ($31.800 CLP).'
  );
}

function applyCouponCode(rawCode) {
  const code = (rawCode || '').trim().toUpperCase();
  const s = store.get();
  const lang = getLang();
  if (!code) return;

  const found = s.loyalty.activeCoupons.find(c => !c.used && c.code.toUpperCase() === code);
  if (!found) {
    showToast(
      lang === 'es'
        ? `Código "${code}" no encontrado o ya utilizado. Canjea uno en tu Panel o carga Socio Demo.`
        : `Code "${code}" not found or already used. Redeem one in Member Panel or load Demo Member.`
    );
    return;
  }

  const subtotal = s.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const minOrderCLP = found.minOrderCLP || LOYALTY.rules.couponMinOrderCLP || 20000;

  store.update(st => { st.appliedCouponCode = found.code; });

  if (subtotal < minOrderCLP) {
    const diff = minOrderCLP - subtotal;
    showToast(
      lang === 'es'
        ? `Cupón ${found.code} guardado. Agrega ${formatCLP(diff)} más para activar el mínimo de ${formatCLP(minOrderCLP)}.`
        : `Coupon ${found.code} saved. Add ${formatCLP(diff)} more to reach the ${formatCLP(minOrderCLP)} minimum.`
    );
    return;
  }

  showToast(
    lang === 'es'
      ? `Cupón ${found.code} (-${formatCLP(found.amountCLP)}) aplicado al carrito.`
      : `Coupon ${found.code} (-${formatCLP(found.amountCLP)}) applied to cart.`
  );
}

export function renderInlineBagReceipt() {
  const s = store.get();
  const lang = getLang();
  const cartView = document.getElementById('bagCartView');
  const receiptView = document.getElementById('bagReceiptView');
  const r = s.lastOrderReceipt;
  if (!receiptView || !r) return;

  const nextRankMsg = r.nextRank
    ? (lang === 'es'
        ? `${Math.max(0, r.nextRank.minPts - r.newLifetime)} pts para rango ${pick(r.nextRank.name)}`
        : `${Math.max(0, r.nextRank.minPts - r.newLifetime)} pts to ${pick(r.nextRank.name)} rank`)
    : (lang === 'es' ? 'Rango Máximo Alcanzado ✓' : 'Max Community Rank Achieved ✓');

  const foodDays = Math.max(2, Math.round((r.netTotal * 0.45) / 1400));

  cartView?.classList.add('hidden');
  receiptView.classList.remove('hidden');

  receiptView.innerHTML = `
    <div class="flex-row flex-wrap gap-xs mb-sm">
      <span class="status-chip">✓ ${r.synced ? (lang === 'es' ? 'Pedido Sincronizado en Google Sheets' : 'Order Synced to Google Sheets') : (lang === 'es' ? 'Pedido Confirmado (Cola Local)' : 'Order Confirmed (Local Queue)')}</span>
      <span class="micro-label tabular-nums">#${r.orderId}</span>
      ${r.leveledUp ? `<span class="status-chip">★ ${lang === 'es' ? '¡Subiste de Rango!' : 'Rank Up!'}</span>` : ''}
    </div>

    <h3 class="heading-md mb-xs" tabindex="-1" id="bagReceiptHeading">
      ${lang === 'es' ? '¡Gracias por Apoyar a la Manada!' : 'Thank You for Supporting the Pack!'}
    </h3>
    <p class="text-sm text-secondary mb-md">
      ${r.itemsSummary}
    </p>

    <div class="receipt-pts-hero">
      <div class="flex-between flex-wrap gap-sm">
        <div>
          <span class="micro-label text-acid-bright">${lang === 'es' ? 'Puntos Acreditados en tu Cuenta' : 'Points Credited to Your Account'}</span>
          <strong class="display-font tabular-nums" style="display:block; font-size:1.8rem; color:var(--text-inverse); margin-top:2px;">+${r.ptsEarned} ${pick(LOYALTY.currencyName)}</strong>
          <small class="text-xs" style="color:var(--text-inverse);">
            ${lang === 'es' ? `Multiplicador: ${r.mult}× · Nuevo saldo: ${r.newBalance} pts` : `Multiplier: ${r.mult}× · New balance: ${r.newBalance} pts`}
          </small>
        </div>
        <div>
          <span class="wc-chip">${pick(r.rankName)}</span>
        </div>
      </div>
      <div class="mt-sm">
        <div class="flex-between text-xs mb-xs" style="color:var(--text-inverse);">
          <span>${lang === 'es' ? 'Progreso de Rango' : 'Rank Progress'}</span>
          <span>${nextRankMsg}</span>
        </div>
        <div class="prog-track prog-track--inverse">
          <div class="prog-fill" style="width:${r.rankPct}%; background:var(--acid);"></div>
        </div>
      </div>
    </div>

    <div class="receipt-breakdown">
      <div class="receipt-row"><span>${lang === 'es' ? 'Subtotal' : 'Subtotal'}</span><strong class="tabular-nums">${formatCLP(r.subtotal)}</strong></div>
      ${r.memberDiscount > 0 ? `<div class="receipt-row" style="color:var(--success-deep);"><span>${lang === 'es' ? 'Descuento Socio (15% OFF)' : 'Guardian Member (15% OFF)'}</span><strong class="tabular-nums">-${formatCLP(r.memberDiscount)}</strong></div>` : ''}
      ${r.couponDiscount > 0 ? `<div class="receipt-row text-teal"><span>${lang === 'es' ? 'Cupón Puntos' : 'Points Coupon'} (${r.couponCode})</span><strong class="tabular-nums">-${formatCLP(r.couponDiscount)}</strong></div>` : ''}
      <div class="receipt-row receipt-total">
        <span>${lang === 'es' ? 'Total Neto Registrado' : 'Net Order Total'}</span>
        <strong class="tabular-nums">${formatCLP(r.netTotal)}</strong>
      </div>
    </div>

    <div class="receipt-impact-note">
      <strong class="text-teal">${lang === 'es' ? 'Impacto Directo Registrado:' : 'Direct Rescue Impact Logged:'}</strong>
      ${lang === 'es'
        ? `Esta compra aporta aprox. <strong>${foodDays} días de alimento</strong> y suma <strong>+${r.units} unidad(es)</strong> a la campaña de verano.`
        : `This order funds approx. <strong>${foodDays} days of food</strong> and adds <strong>+${r.units} unit(s)</strong> to our summer campaign.`}
    </div>

    <div class="stack-grid-sm mt-md">
      <button type="button" class="btn btn-primary w-full" id="rcOpenMemberLedgerBtn">
        ${lang === 'es' ? 'Abrir Panel de Socio →' : 'Open Member Panel →'}
      </button>
      <div class="flex-row flex-wrap gap-xs">
        <button type="button" class="btn btn-glass btn-sm flex-1" id="rcBackToBagBtn">
          ${lang === 'es' ? '← Volver a la Bolsa' : '← Back to Bag'}
        </button>
        <button type="button" class="btn btn-glass btn-sm flex-1" id="rcContinueBtn">
          ${lang === 'es' ? 'Seguir Explorando' : 'Keep Exploring'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('rcBackToBagBtn')?.addEventListener('click', () => {
    showBagCartView();
    renderCartConcept();
  });

  document.getElementById('rcOpenMemberLedgerBtn')?.addEventListener('click', () => {
    showBagCartView();
    store.update(st => { st.loyalty.memberTab = 'ledger'; });
    openOverlay('memberModal');
  });

  document.getElementById('rcContinueBtn')?.addEventListener('click', () => {
    closeOverlay('bagDrawer');
  });
}

export function renderCartConcept() {
  const s = store.get();
  const lang = getLang();
  const itemsEl = document.getElementById('cartDrawerItems');
  const subEl = document.getElementById('bagSubtotalVal');
  const discRow = document.getElementById('bagDiscountRow');
  const discEl = document.getElementById('bagDiscountVal');
  const couponRow = document.getElementById('bagCouponRow');
  const couponValEl = document.getElementById('bagCouponVal');
  const totalEl = document.getElementById('cartDrawerTotal');
  const ptsEl = document.getElementById('bagPointsPreview');
  const couponZone = document.getElementById('bagCouponZone');
  const nudgeEl = document.getElementById('bagMemberNudge');
  if (!itemsEl) return;

  const summary = computeCartSummary(s);
  const tierKey = getMemberTierKey(s);
  const tierLabel = pick(LOYALTY.multipliers[tierKey].label);
  const couponCostPts = LOYALTY.rewards.find(r => r.id === 'rw_coupon3k')?.costPts || 500;

  if (!s.cart.length) {
    itemsEl.innerHTML = `
      <div class="text-center" style="padding:24px 14px; background:var(--bg-soft); border-radius:var(--radius-md); border:1px solid var(--border-hairline);">
        <p class="text-secondary text-sm" style="font-weight:700;">
          ${lang === 'es' ? 'Tu Bolsa de Rescate está vacía.' : 'Your Rescue Bag is empty.'}
        </p>
        <p class="text-muted text-xs mt-xs mb-sm">
          ${lang === 'es'
            ? 'Agrega equipamiento de la tienda o carga un pedido de ejemplo para probar la acumulación de puntos.'
            : 'Add boutique gear or load a sample order to demo live points accumulation.'}
        </p>
        <button type="button" class="btn btn-acid btn-sm" id="bagEmptyDemoBtn">
          ${lang === 'es' ? 'Llenar Carrito Demo ($31.800)' : 'Load Demo Cart ($31.800)'}
        </button>
      </div>
    `;
    document.getElementById('bagEmptyDemoBtn')?.addEventListener('click', fillDemoCart);
  } else {
    itemsEl.innerHTML = s.cart.map((item, idx) => {
      const lineTotal = item.price * item.qty;
      const linePts = computeOrderPoints(s.memberDiscountActive ? Math.round(lineTotal * 0.85) : lineTotal, s).earned;
      return `
        <div class="bag-item-row">
          <div class="flex-1" style="min-width:0;">
            <strong class="text-sm" style="display:block; color:var(--text-primary);">${item.name}</strong>
            <small class="text-muted tabular-nums">
              ${formatCLP(item.price)} ${lang === 'es' ? 'c/u' : 'each'} · <span class="text-teal" style="font-weight:700;">+${linePts} pts</span>
            </small>
          </div>
          <div class="flex-row gap-xs">
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="${lang === 'es' ? 'Disminuir cantidad' : 'Decrease quantity'}">−</button>
            <strong class="tabular-nums text-center text-sm" style="min-width:18px;">${item.qty}</strong>
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-qty-delta="1" aria-label="${lang === 'es' ? 'Aumentar cantidad' : 'Increase quantity'}">+</button>
          </div>
        </div>
      `;
    }).join('');

    itemsEl.querySelectorAll('[data-qty-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.qtyIdx);
        const delta = Number(btn.dataset.qtyDelta);
        store.update(st => {
          if (!st.cart[idx]) return;
          st.cart[idx].qty += delta;
          if (st.cart[idx].qty <= 0) st.cart.splice(idx, 1);
        });
      });
    });
  }

  if (ptsEl) {
    if (s.cart.length > 0) {
      ptsEl.style.display = 'flex';
      ptsEl.innerHTML = `
        <div>
          <span class="micro-label text-teal" style="display:block;">${lang === 'es' ? 'Recompensa de esta Compra' : 'Points From This Order'}</span>
          <strong class="tabular-nums" style="font-size:0.96rem; color:var(--text-primary);">
            ${lang === 'es' ? `Ganarás +${summary.ptsInfo.earned} Puntos Galgo` : `You will earn +${summary.ptsInfo.earned} Galgo Points`}
          </strong>
        </div>
        <span class="micro-label text-teal tabular-nums">${summary.ptsInfo.mult}× · ${tierLabel.split(' ')[0]}</span>
      `;
    } else {
      ptsEl.style.display = 'none';
    }
  }

  if (couponZone) {
    const unused = (s.loyalty?.activeCoupons || []).filter(c => !c.used);
    if (s.cart.length > 0) {
      couponZone.style.display = 'block';
      const chipsHtml = unused.length
        ? `<div class="coupon-chips-row">
            ${unused.map(c => {
              const active = Boolean(summary.couponObj && summary.couponObj.code === c.code);
              return `
                <button type="button" class="coupon-chip ${active ? 'active' : ''}" data-toggle-coupon="${c.code}" aria-pressed="${active}">
                  ${active ? '✓ ' : ''}${c.code} (-${formatCLP(c.amountCLP)})
                </button>
              `;
            }).join('')}
          </div>`
        : `<div class="text-xs text-muted mb-xs">
            ${lang === 'es'
              ? `Sin cupones activos. Canjea ${couponCostPts} pts en tu Panel o carga Socio Demo.`
              : `No active coupons yet. Redeem ${couponCostPts} pts in Member Panel or load Demo Member.`}
          </div>`;

      const guardrailNotice = (summary.couponObj && !summary.couponEligible)
        ? `<div class="text-xs text-coral mt-xs" style="font-weight:600;">
            ${lang === 'es'
              ? `⚠ Cupón ${summary.couponObj.code} requiere compra mínima de ${formatCLP(summary.minOrderCLP)} (faltan ${formatCLP(summary.couponMissingCLP)}).`
              : `⚠ Coupon ${summary.couponObj.code} requires a ${formatCLP(summary.minOrderCLP)} min. order (${formatCLP(summary.couponMissingCLP)} more needed).`}
          </div>`
        : `<div class="text-xs text-muted mt-xs">
            ${lang === 'es'
              ? `Resguardo de margen: máx. 1 cupón por pedido · mínimo ${formatCLP(summary.minOrderCLP)}.`
              : `Margin guardrail: max 1 coupon per order · ${formatCLP(summary.minOrderCLP)} min. subtotal.`}
          </div>`;

      couponZone.innerHTML = `
        <label for="bagCouponInput" class="micro-label text-teal mb-xs" style="display:block;">
          ${lang === 'es' ? 'Cupones de Puntos Galgo' : 'Galgo Points Coupons'}
        </label>
        ${chipsHtml}
        <form id="bagCouponForm" class="flex-row gap-xs mt-xs">
          <input id="bagCouponInput" type="text" value="${summary.couponObj ? summary.couponObj.code : ''}"
                 placeholder="${lang === 'es' ? 'Código (ej. GALGO3K-DEMO)' : 'Code (e.g. GALGO3K-DEMO)'}"
                 class="bag-coupon-input flex-1" />
          <button type="submit" class="btn btn-glass btn-sm">
            ${lang === 'es' ? 'Aplicar' : 'Apply'}
          </button>
        </form>
        ${guardrailNotice}
      `;

      couponZone.querySelectorAll('[data-toggle-coupon]').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.dataset.toggleCoupon;
          store.update(st => {
            st.appliedCouponCode = st.appliedCouponCode === code ? null : code;
          });
        });
      });

      document.getElementById('bagCouponForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        applyCouponCode(document.getElementById('bagCouponInput')?.value);
      });
    } else {
      couponZone.style.display = 'none';
    }
  }

  if (nudgeEl) {
    if (!s.memberDiscountActive && summary.subtotal > 0) {
      nudgeEl.style.display = 'block';
      nudgeEl.innerHTML = lang === 'es'
        ? `<div>Con <strong>Guardián ($12k/mes)</strong> ahorras <strong>${formatCLP(summary.guardDisc)}</strong> hoy y ganas <strong>+${summary.guardPts} pts (1.5×)</strong> <small>(+${summary.extraPtsWithGuardian} pts extra)</small>.</div>
           <div class="flex-row flex-wrap gap-sm mt-xs">
             <button type="button" class="link-btn" style="margin-left:0;" id="bagUnlockBtn">Activar Guardián →</button>
             <button type="button" class="link-btn" id="bagLoadDemoMemberBtn">Simular Socio Guardián</button>
           </div>`
        : `<div>With <strong>Guardian ($12k/mo)</strong> you save <strong>${formatCLP(summary.guardDisc)}</strong> today &amp; earn <strong>+${summary.guardPts} pts (1.5×)</strong> <small>(+${summary.extraPtsWithGuardian} extra pts)</small>.</div>
           <div class="flex-row flex-wrap gap-sm mt-xs">
             <button type="button" class="link-btn" style="margin-left:0;" id="bagUnlockBtn">Unlock Guardian →</button>
             <button type="button" class="link-btn" id="bagLoadDemoMemberBtn">Simulate Guardian</button>
           </div>`;

      document.getElementById('bagUnlockBtn')?.addEventListener('click', () => {
        closeOverlay('bagDrawer');
        store.update(st => { st.billingMode = 'monthly'; st.selectedPlanId = 'guardian'; });
        document.getElementById('checkoutCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });

      document.getElementById('bagLoadDemoMemberBtn')?.addEventListener('click', () => {
        store.update(st => applyDemoMemberPreset(st));
        showToast(
          lang === 'es'
            ? 'Socio Guardián Demo activado: 15% OFF, 1.5× puntos y cupón GALGO3K-DEMO disponibles.'
            : 'Demo Guardian active: 15% OFF, 1.5× points & GALGO3K-DEMO coupon ready.'
        );
      });
    } else {
      nudgeEl.style.display = 'none';
    }
  }

  if (subEl) subEl.textContent = formatCLP(summary.subtotal);
  if (discEl) discEl.textContent = '-' + formatCLP(summary.memberDiscount);
  if (discRow) discRow.classList.toggle('is-dimmed', !s.memberDiscountActive);

  if (couponRow && couponValEl) {
    couponRow.style.display = summary.couponDiscount > 0 ? 'flex' : 'none';
    couponValEl.textContent = '-' + formatCLP(summary.couponDiscount);
  }
  if (totalEl) totalEl.textContent = formatCLP(summary.netTotal);

  if (bagShowingReceipt && s.lastOrderReceipt && document.getElementById('bagDrawer')?.classList.contains('open')) {
    renderInlineBagReceipt();
  } else if (!bagShowingReceipt) {
    document.getElementById('bagCartView')?.classList.remove('hidden');
    document.getElementById('bagReceiptView')?.classList.add('hidden');
  }
}

export function initCartConcept() {
  onOverlayClose((closedId) => {
    if (closedId === 'bagDrawer') {
      showBagCartView();
    }
  });

  document.getElementById('bagDemoFillBtn')?.addEventListener('click', () => {
    if (bagShowingReceipt) showBagCartView();
    fillDemoCart();
  });

  document.getElementById('bagCheckoutBtn')?.addEventListener('click', async () => {
    const s = store.get();
    const lang = getLang();
    if (!s.cart.length) {
      showToast(lang === 'es' ? 'Agrega al menos un producto o pulsa "Llenar Carrito Demo".' : 'Add an item or click "Load Demo Cart" first!');
      return;
    }

    const summary = computeCartSummary(s);
    const orderId = 'ORD-' + Date.now().toString().slice(-4);
    const itemsSummary = s.cart.map(i => `${i.qty}× ${i.name}`).join(', ');
    const prevRankId = getMemberRankInfo(s.loyalty.lifetimePoints).current.id;
    const usedCouponCode = (summary.couponEligible && summary.couponObj) ? summary.couponObj.code : null;
    const customerName = (s.donorName || '').trim() || 'Visitante Tienda';
    const customerEmail = (s.donorEmail || '').trim();

    const bridgeRes = await submitToFormBridge('boutique_order', {
      id: orderId,
      name: customerName,
      email: customerEmail,
      itemsSummary,
      units: summary.units,
      subtotal: summary.subtotal,
      discount: summary.memberDiscount + summary.couponDiscount,
      couponCode: usedCouponCode || '',
      amount: summary.netTotal,
      pointsEarned: summary.ptsInfo.earned,
      date: new Date().toISOString().slice(0, 10)
    });

    bagShowingReceipt = true;

    store.update(st => {
      st.merchSold += summary.units;

      if (usedCouponCode) {
        const c = st.loyalty.activeCoupons.find(x => x.code === usedCouponCode && !x.used);
        if (c) c.used = true;
        st.appliedCouponCode = null;
      }

      st.loyalty.purchaseHistory.unshift({
        id: orderId,
        date: new Date().toISOString().slice(0, 10),
        itemsSummary,
        subtotalCLP: summary.subtotal,
        discountCLP: summary.memberDiscount + summary.couponDiscount,
        couponCode: usedCouponCode,
        totalCLP: summary.netTotal,
        pointsEarned: summary.ptsInfo.earned
      });

      grantPoints(st, summary.ptsInfo.earned, 'purchase', {
        en: `Boutique Order #${orderId} (${formatCLP(summary.netTotal)})`,
        es: `Compra Tienda #${orderId} (${formatCLP(summary.netTotal)})`
      }, summary.ptsInfo.mult, `${summary.ptsInfo.mult}×`);

      const newRankInfo = getMemberRankInfo(st.loyalty.lifetimePoints);
      st.lastOrderReceipt = {
        orderId,
        date: new Date().toISOString().slice(0, 10),
        itemsSummary,
        units: summary.units,
        subtotal: summary.subtotal,
        memberDiscount: summary.memberDiscount,
        couponCode: usedCouponCode,
        couponDiscount: summary.couponDiscount,
        netTotal: summary.netTotal,
        ptsEarned: summary.ptsInfo.earned,
        mult: summary.ptsInfo.mult,
        newBalance: st.loyalty.points,
        newLifetime: st.loyalty.lifetimePoints,
        leveledUp: newRankInfo.current.id !== prevRankId,
        rankName: newRankInfo.current.name,
        rankPct: newRankInfo.progressPct,
        nextRank: newRankInfo.next,
        synced: Boolean(bridgeRes.delivered)
      };

      st.cart = [];
    });

    renderInlineBagReceipt();
    const drawerPanel = document.querySelector('#bagDrawer .glass-drawer');
    if (drawerPanel) drawerPanel.scrollTop = 0;
    requestAnimationFrame(() => {
      document.getElementById('bagReceiptHeading')?.focus({ preventScroll: true });
    });
  });
}
