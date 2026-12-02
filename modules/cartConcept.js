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
import { formatCLP, openOverlay, closeOverlay, showToast } from '../core/ui.js';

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

export function renderOrderReceiptModal() {
  const s = store.get();
  const lang = getLang();
  const body = document.getElementById('orderReceiptBody');
  const r = s.lastOrderReceipt;
  if (!body || !r) return;

  const nextRankMsg = r.nextRank
    ? (lang === 'es'
        ? `${Math.max(0, r.nextRank.minPts - r.newLifetime)} pts para rango ${pick(r.nextRank.name)}`
        : `${Math.max(0, r.nextRank.minPts - r.newLifetime)} pts to ${pick(r.nextRank.name)} rank`)
    : (lang === 'es' ? 'Rango Máximo Alcanzado ✓' : 'Max Community Rank Achieved ✓');

  const foodDays = Math.max(2, Math.round((r.netTotal * 0.45) / 1400));

  body.innerHTML = `
    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
      <span class="badge-pill acid">✓ ${r.synced ? (lang === 'es' ? 'Pedido Registrado en Planilla' : 'Order Synced Live') : (lang === 'es' ? 'Pedido Confirmado' : 'Order Confirmed')}</span>
      <span class="badge-pill teal">#${r.orderId}</span>
      ${r.leveledUp ? `<span class="badge-pill coral">★ ${lang === 'es' ? '¡Subiste de Rango!' : 'Rank Up!'}</span>` : ''}
    </div>

    <h2 style="font-size:1.55rem; margin-bottom:4px;">
      ${lang === 'es' ? '¡Gracias por Apoyar a la Manada!' : 'Thank You for Supporting the Pack!'}
    </h2>
    <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:16px;">
      ${r.itemsSummary}
    </p>

    <div class="receipt-pts-hero">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <span class="micro-label" style="color:var(--acid-bright);">${lang === 'es' ? 'Puntos Acreditados en tu Cuenta' : 'Points Credited to Your Account'}</span>
          <strong class="display-font" style="display:block; font-size:2rem; color:#FFFFFF; margin-top:2px;">+${r.ptsEarned} ${pick(LOYALTY.currencyName)}</strong>
          <small style="color:rgba(255,255,255,0.82); font-size:0.78rem;">
            ${lang === 'es' ? `Multiplicador aplicado: ${r.mult}× · Nuevo saldo: ${r.newBalance} pts` : `Multiplier applied: ${r.mult}× · New balance: ${r.newBalance} pts`}
          </small>
        </div>
        <div style="text-align:right;">
          <span class="wc-chip">${pick(r.rankName)}</span>
        </div>
      </div>
      <div style="margin-top:12px;">
        <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:rgba(255,255,255,0.85); margin-bottom:5px;">
          <span>${lang === 'es' ? 'Progreso de Rango' : 'Rank Progress'}</span>
          <span>${nextRankMsg}</span>
        </div>
        <div class="prog-track" style="background:rgba(255,255,255,0.20);">
          <div class="prog-fill" style="width:${r.rankPct}%; background:var(--acid);"></div>
        </div>
      </div>
    </div>

    <div class="receipt-breakdown">
      <div class="receipt-row"><span>${lang === 'es' ? 'Subtotal' : 'Subtotal'}</span><strong>${formatCLP(r.subtotal)}</strong></div>
      ${r.memberDiscount > 0 ? `<div class="receipt-row" style="color:var(--success);"><span>${lang === 'es' ? 'Descuento Socio (15% OFF)' : 'Guardian Member (15% OFF)'}</span><strong>-${formatCLP(r.memberDiscount)}</strong></div>` : ''}
      ${r.couponDiscount > 0 ? `<div class="receipt-row" style="color:var(--teal);"><span>${lang === 'es' ? 'Cupón Puntos' : 'Points Coupon'} (${r.couponCode})</span><strong>-${formatCLP(r.couponDiscount)}</strong></div>` : ''}
      <div class="receipt-row receipt-total">
        <span>${lang === 'es' ? 'Total Neto Registrado' : 'Net Order Total'}</span>
        <strong>${formatCLP(r.netTotal)}</strong>
      </div>
    </div>

    <div class="receipt-impact-note">
      <strong style="color:var(--teal);">${lang === 'es' ? 'Impacto Directo Registrado:' : 'Direct Rescue Impact Logged:'}</strong>
      ${lang === 'es'
        ? `Esta compra aporta aprox. <strong>${foodDays} días de alimento</strong> y suma <strong>+${r.units} unidad(es)</strong> a la campaña de verano.`
        : `This order funds approx. <strong>${foodDays} days of food</strong> and adds <strong>+${r.units} unit(s)</strong> to our summer campaign.`}
    </div>

    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:18px;">
      <button type="button" class="btn btn-primary" style="flex:1;" id="rcOpenMemberLedgerBtn">
        ${lang === 'es' ? 'Abrir mi Centro de Miembro →' : 'Open My Member Panel →'}
      </button>
      <button type="button" class="btn btn-glass" id="rcContinueBtn">
        ${lang === 'es' ? 'Seguir Explorando' : 'Keep Exploring'}
      </button>
    </div>
  `;

  document.getElementById('rcOpenMemberLedgerBtn')?.addEventListener('click', () => {
    closeOverlay('orderReceiptModal');
    store.update(st => { st.loyalty.memberTab = 'ledger'; });
    openOverlay('memberModal');
  });

  document.getElementById('rcContinueBtn')?.addEventListener('click', () => {
    closeOverlay('orderReceiptModal');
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
      <div style="text-align:center; padding:24px 14px; background:var(--bg-soft); border-radius:var(--radius-md); border:1px solid var(--glass-border);">
        <p style="color:var(--text-secondary); font-size:0.9rem; font-weight:700;">
          ${lang === 'es' ? 'Tu Bolsa de Rescate está vacía.' : 'Your Rescue Bag is empty.'}
        </p>
        <p style="color:var(--text-muted); font-size:0.8rem; margin:6px 0 14px;">
          ${lang === 'es'
            ? 'Agrega equipamiento de la tienda o carga un pedido de ejemplo para probar la acumulación de puntos.'
            : 'Add boutique gear or load a sample order to demo live points accumulation.'}
        </p>
        <button type="button" class="btn btn-acid btn-sm" id="bagEmptyDemoBtn">
          ${lang === 'es' ? '⚡ Llenar Carrito Demo ($31.800)' : '⚡ Load Demo Cart ($31.800)'}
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
          <div style="flex:1; min-width:0;">
            <strong style="font-size:0.86rem; display:block; color:var(--text-primary);">${item.name}</strong>
            <small style="color:var(--text-muted);">
              ${formatCLP(item.price)} ${lang === 'es' ? 'c/u' : 'each'} · <span style="color:var(--teal); font-weight:700;">+${linePts} pts</span>
            </small>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="Decrease quantity">−</button>
            <strong style="min-width:18px; text-align:center; font-size:0.88rem;">${item.qty}</strong>
            <button type="button" class="qty-btn" data-qty-idx="${idx}" data-qty-delta="1" aria-label="Increase quantity">+</button>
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
          <span class="micro-label" style="color:var(--teal); display:block;">${lang === 'es' ? 'Recompensa de esta Compra' : 'Points From This Order'}</span>
          <strong style="font-size:0.96rem; color:var(--text-primary);">
            ${lang === 'es' ? `Ganarás +${summary.ptsInfo.earned} Puntos Galgo` : `You will earn +${summary.ptsInfo.earned} Galgo Points`}
          </strong>
        </div>
        <span class="badge-pill acid">${summary.ptsInfo.mult}× · ${tierLabel.split(' ')[0]}</span>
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
              const active = summary.couponObj && summary.couponObj.code === c.code;
              return `
                <button type="button" class="coupon-chip ${active ? 'active' : ''}" data-toggle-coupon="${c.code}">
                  ${active ? '✓ ' : ''}${c.code} (-${formatCLP(c.amountCLP)})
                </button>
              `;
            }).join('')}
          </div>`
        : `<div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:6px;">
            ${lang === 'es'
              ? `Sin cupones activos. Canjea ${couponCostPts} pts en tu Panel o carga Socio Demo.`
              : `No active coupons yet. Redeem ${couponCostPts} pts in Member Panel or load Demo Member.`}
          </div>`;

      const guardrailNotice = (summary.couponObj && !summary.couponEligible)
        ? `<div style="font-size:0.74rem; color:var(--coral-deep); font-weight:600; margin-top:6px;">
            ${lang === 'es'
              ? `⚠ Cupón ${summary.couponObj.code} requiere compra mínima de ${formatCLP(summary.minOrderCLP)} (faltan ${formatCLP(summary.couponMissingCLP)}).`
              : `⚠ Coupon ${summary.couponObj.code} requires a ${formatCLP(summary.minOrderCLP)} min. order (${formatCLP(summary.couponMissingCLP)} more needed).`}
          </div>`
        : `<div style="font-size:0.71rem; color:var(--text-muted); margin-top:6px;">
            ${lang === 'es'
              ? `Resguardo de margen: máx. 1 cupón por pedido · mínimo ${formatCLP(summary.minOrderCLP)}.`
              : `Margin guardrail: max 1 coupon per order · ${formatCLP(summary.minOrderCLP)} min. subtotal.`}
          </div>`;

      couponZone.innerHTML = `
        <span class="micro-label" style="color:var(--teal); display:block; margin-bottom:6px;">
          ${lang === 'es' ? 'Cupones de Puntos Galgo' : 'Galgo Points Coupons'}
        </span>
        ${chipsHtml}
        <form id="bagCouponForm" style="display:flex; gap:6px; margin-top:6px;">
          <input id="bagCouponInput" type="text" value="${summary.couponObj ? summary.couponObj.code : ''}"
                 placeholder="${lang === 'es' ? 'Código (ej. GALGO3K-DEMO)' : 'Code (e.g. GALGO3K-DEMO)'}"
                 style="flex:1; padding:8px 10px; font-size:16px; border-radius:10px; border:1px solid var(--glass-border-strong); background:#FFFFFF;" />
          <button type="submit" class="btn btn-glass btn-sm" style="min-height:44px; padding:4px 12px; font-size:0.78rem;">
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
           <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
             <button type="button" class="link-btn" style="margin-left:0;" id="bagUnlockBtn">Activar Guardián →</button>
             <button type="button" class="link-btn" id="bagLoadDemoMemberBtn">⚡ Simular Socio Guardián</button>
           </div>`
        : `<div>With <strong>Guardian ($12k/mo)</strong> you save <strong>${formatCLP(summary.guardDisc)}</strong> today &amp; earn <strong>+${summary.guardPts} pts (1.5×)</strong> <small>(+${summary.extraPtsWithGuardian} extra pts)</small>.</div>
           <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px;">
             <button type="button" class="link-btn" style="margin-left:0;" id="bagUnlockBtn">Unlock Guardian →</button>
             <button type="button" class="link-btn" id="bagLoadDemoMemberBtn">⚡ Simulate Guardian</button>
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
            ? '⚡ Socio Guardián Demo activado: 15% OFF, 1.5× puntos y cupón GALGO3K-DEMO disponibles.'
            : '⚡ Demo Guardian active: 15% OFF, 1.5× points & GALGO3K-DEMO coupon ready.'
        );
      });
    } else {
      nudgeEl.style.display = 'none';
    }
  }

  if (subEl) subEl.textContent = formatCLP(summary.subtotal);
  if (discEl) discEl.textContent = '-' + formatCLP(summary.memberDiscount);
  if (discRow) discRow.style.opacity = s.memberDiscountActive ? '1' : '0.45';

  if (couponRow && couponValEl) {
    couponRow.style.display = summary.couponDiscount > 0 ? 'flex' : 'none';
    couponValEl.textContent = '-' + formatCLP(summary.couponDiscount);
  }
  if (totalEl) totalEl.textContent = formatCLP(summary.netTotal);

  if (document.getElementById('orderReceiptModal')?.classList.contains('open')) {
    renderOrderReceiptModal();
  }
}

export function initCartConcept() {
  document.getElementById('bagDemoFillBtn')?.addEventListener('click', fillDemoCart);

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

    closeOverlay('bagDrawer');
    renderOrderReceiptModal();
    openOverlay('orderReceiptModal');
  });
}
