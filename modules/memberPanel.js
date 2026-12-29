import { CAMPAIGN } from '../data/campaign.js';
import { COMMERCE } from '../data/commerce.js';
import {
  LOYALTY,
  getMemberTierKey,
  getMemberMultiplier,
  getMemberRankInfo,
  grantPoints,
  applyDemoMemberPreset
} from '../data/loyalty.js';
import { store } from '../core/store.js';
import { getLang, pick } from '../core/i18n.js';
import { formatCLP, openOverlay, closeOverlay, showToast, bindTablistKeyboard, bindClickableRowKeyboard } from '../core/ui.js';
import { downloadWalletCardPNG } from './subscriptions.js';

function redeemReward(rewardId) {
  const s = store.get();
  const lang = getLang();
  const rw = LOYALTY.rewards.find(r => r.id === rewardId);
  if (!rw) return;

  if (s.loyalty.points < rw.costPts) {
    showToast(
      lang === 'es'
        ? `Te faltan ${rw.costPts - s.loyalty.points} Puntos Galgo para este canje.`
        : `You need ${rw.costPts - s.loyalty.points} more Galgo Points for this reward.`
    );
    return;
  }

  const code = `FGC-${rw.id.slice(3, 7).toUpperCase()}-${Date.now().toString().slice(-3)}`;
  store.update(st => {
    grantPoints(st, -rw.costPts, 'redeem', {
      en: `Redeemed: ${rw.title.en}`,
      es: `Canje: ${rw.title.es}`
    }, 1, code);

    st.loyalty.redeemedRewards.unshift({
      id: 'RW-' + Date.now().toString().slice(-4),
      rewardId: rw.id,
      date: new Date().toISOString().slice(0, 10),
      code,
      title: rw.title
    });

    if (rw.type === 'coupon') {
      st.loyalty.activeCoupons.unshift({
        code,
        amountCLP: rw.amountCLP,
        label: rw.title,
        used: false
      });
    }
  });

  showToast(
    lang === 'es'
      ? `¡Canje exitoso! Código ${code} guardado en tu Centro de Miembro.`
      : `Reward redeemed! Code ${code} saved in your Member Panel.`
  );
}

function checkInEventDemo(eventId) {
  const s = store.get();
  const lang = getLang();
  const ev = CAMPAIGN.events.find(e => e.id === eventId);
  if (!ev) return;

  if (s.loyalty.checkedInEventIds.includes(eventId)) {
    showToast(lang === 'es' ? 'Asistencia ya verificada para este evento.' : 'Attendance already verified for this event.');
    return;
  }

  store.update(st => {
    if (!st.rsvpedEventIds.includes(eventId)) {
      st.rsvpedEventIds.push(eventId);
      st.attendees += 1;
    }
    st.loyalty.checkedInEventIds.push(eventId);
    grantPoints(st, LOYALTY.rules.eventCheckinPts, 'checkin', {
      en: `QR Check-in · ${ev.title.en}`,
      es: `Check-in QR · ${ev.title.es}`
    }, 1, pick(ev.location));
  });

  showToast(
    lang === 'es'
      ? `¡Check-in QR verificado! +${LOYALTY.rules.eventCheckinPts} Puntos Galgo acreditados.`
      : `QR Check-in verified! +${LOYALTY.rules.eventCheckinPts} Galgo Points credited.`
  );
}

export function renderMemberPanel() {
  const s = store.get();
  const lang = getLang();
  const body = document.getElementById('memberModalBody');

  if (!s || !s.loyalty) {
    if (body) {
      body.innerHTML = `<div class="skeleton-block" aria-busy="true" aria-label="${lang === 'es' ? 'Cargando panel de miembro' : 'Loading member panel'}"></div>`;
    }
    return;
  }

  const loy = s.loyalty;
  const tierKey = getMemberTierKey(s);
  const mult = getMemberMultiplier(s);
  const tierMeta = LOYALTY.multipliers[tierKey];
  const rankInfo = getMemberRankInfo(loy.lifetimePoints);

  // Sync navbar live points badge
  const navPts = document.getElementById('navMemberPts');
  if (navPts) navPts.textContent = String(loy.points);

  if (!body) return;

  const activeTab = loy.memberTab || 'overview';
  const unusedCoupons = loy.activeCoupons.filter(c => !c.used);
  const totalSpentCLP = loy.purchaseHistory.reduce((sum, o) => sum + o.totalCLP, 0);
  const activePlan = COMMERCE.plans.find(p => p.id === s.activeMemberTier);
  const foodDaysFunded = Math.max(1, Math.round(((activePlan?.monthlyCLP || 0) + totalSpentCLP * 0.45) / 1400));
  const vetUnitsFunded = Math.max(0, Math.floor((loy.lifetimePoints / 250) + (activePlan ? 1 : 0)));

  let tabContentHtml = '';

  if (activeTab === 'overview') {
    const nextRankText = rankInfo.next
      ? (lang === 'es'
          ? `${rankInfo.next.minPts - loy.lifetimePoints} pts para rango ${pick(rankInfo.next.name)}`
          : `${rankInfo.next.minPts - loy.lifetimePoints} pts to ${pick(rankInfo.next.name)} rank`)
      : (lang === 'es' ? 'Rango Máximo Alcanzado ✓' : 'Max Rank Achieved ✓');

    tabContentHtml = `
      <div class="member-kpi-grid">
        <div class="member-stat-box">
          <span class="micro-label">${lang === 'es' ? 'Saldo Disponible' : 'Available Balance'}</span>
          <strong class="tabular-nums">${loy.points} pts</strong>
          <small>${pick(tierMeta.label)}</small>
        </div>
        <div class="member-stat-box">
          <span class="micro-label">${lang === 'es' ? 'Puntos Históricos' : 'Lifetime Points'}</span>
          <strong class="tabular-nums">${loy.lifetimePoints} pts</strong>
          <small>${pick(rankInfo.current.name)}</small>
        </div>
        <div class="member-stat-box">
          <span class="micro-label">${lang === 'es' ? 'Eventos Asistidos' : 'Events Attended'}</span>
          <strong class="tabular-nums">${loy.checkedInEventIds.length} / ${s.rsvpedEventIds.length}</strong>
          <small>${lang === 'es' ? 'Check-in / Inscritos' : 'Checked-in / RSVPed'}</small>
        </div>
        <div class="member-stat-box">
          <span class="micro-label">${lang === 'es' ? 'Cupones Activos' : 'Active Coupons'}</span>
          <strong class="tabular-nums">${unusedCoupons.length}</strong>
          <small>${s.memberDiscountActive ? '15% OFF ✓' : (lang === 'es' ? '15% bloqueado' : '15% locked')}</small>
        </div>
      </div>

      <div class="member-rank-bar">
        <div class="flex-between flex-wrap gap-xs mb-xs">
          <strong class="text-sm text-teal">${lang === 'es' ? 'Progreso de Rango Comunitario' : 'Community Rank Progress'}: ${pick(rankInfo.current.name)}</strong>
          <span class="micro-label">${nextRankText}</span>
        </div>
        <div class="prog-track"><div class="prog-fill" style="width:${rankInfo.progressPct}%;"></div></div>
      </div>

      <div class="grid-2 mt-md" style="gap:14px;">
        <div class="member-subcard">
          <span class="micro-label text-teal">${lang === 'es' ? 'Tu Impacto Directo' : 'Your Personal Rescue Impact'}</span>
          <h3 style="font-size:1.04rem; margin:6px 0 8px;">${lang === 'es' ? `Apadrinando a ${s.selectedDogName}` : `Sponsoring ${s.selectedDogName}`}</h3>
          <p class="text-sm text-secondary">
            ${lang === 'es'
              ? `Tus aportes y compras han cubierto aprox. <strong>${foodDaysFunded} días de alimento</strong> y <strong>${vetUnitsFunded} control(es) preventivo(s)</strong>.`
              : `Your shield & boutique orders cover approx. <strong>${foodDaysFunded} days of food</strong> and <strong>${vetUnitsFunded} preventive vet check(s)</strong>.`}
          </p>
          <div class="flex-row flex-wrap gap-xs mt-sm">
            <button type="button" class="btn btn-glass btn-sm" id="mpDownloadWalletBtn">${lang === 'es' ? 'Descargar Tarjeta PNG' : 'Download Wallet PNG'}</button>
            <button type="button" class="btn btn-primary btn-sm" id="mpGoShopBtn">${lang === 'es' ? 'Sumar Puntos en Tienda →' : 'Earn Points in Boutique →'}</button>
          </div>
        </div>

        <div class="member-subcard">
          <span class="micro-label text-coral">${lang === 'es' ? 'Cómo Sumar Puntos Galgo' : 'How You Earn Galgo Points'}</span>
          <ul class="member-rules-list">
            <li><strong>${LOYALTY.rules.ptsPer1000CLP} pts</strong> ${lang === 'es' ? 'por cada $1.000 CLP netos en Tienda' : 'per $1.000 CLP spent in Boutique'}</li>
            <li><strong>1.5× / 2.0×</strong> ${lang === 'es' ? 'multiplicador Guardián / Protector' : 'Guardian / Protector multiplier'}</li>
            <li><strong>+${LOYALTY.rules.eventCheckinPts} pts</strong> ${lang === 'es' ? 'Check-in QR en Bingo o Galgo-a-thon' : 'QR Check-in at Bingo or Galgo-a-thon'}</li>
            <li><strong>+${LOYALTY.rules.welcomeBonusPts} pts</strong> ${lang === 'es' ? 'bono bienvenida al activar plan mensual' : 'welcome bonus on Monthly Shield'}</li>
          </ul>
        </div>
      </div>
    `;
  } else if (activeTab === 'ledger') {
    const ledgerHtml = loy.ledger.length
      ? loy.ledger.map(item => `
          <div class="ledger-item-row">
            <div class="flex-1" style="min-width:0;">
              <strong class="text-sm" style="display:block;">${pick(item.title)}</strong>
              <small class="text-xs text-muted tabular-nums">${item.date} · ${item.id}${item.meta ? ' · ' + item.meta : ''}</small>
            </div>
            <strong class="pts-delta tabular-nums ${item.delta >= 0 ? 'pos' : 'neg'}">${item.delta >= 0 ? '+' : ''}${item.delta} pts</strong>
          </div>
        `).join('')
      : `<p class="member-empty">${lang === 'es' ? 'Aún no registras movimientos de puntos. Compra en la Tienda, inscríbete en un evento o pulsa "Cargar Socio Demo".' : 'No point transactions yet. Shop in the Boutique, RSVP to an event, or click "Load Demo Member".'}</p>`;

    const ordersHtml = loy.purchaseHistory.length
      ? loy.purchaseHistory.map((o, idx) => `
          <div class="ledger-item-row clickable-row" role="button" tabindex="0" data-mp-order-idx="${idx}" aria-label="#${o.id} · ${o.itemsSummary}">
            <div class="flex-1" style="min-width:0;">
              <strong class="text-sm" style="display:block;">#${o.id} · ${o.itemsSummary}</strong>
              <small class="text-xs text-muted tabular-nums">${o.date} · ${formatCLP(o.totalCLP)}${o.discountCLP ? ` (-${formatCLP(o.discountCLP)})` : ''}</small>
            </div>
            <strong class="pts-delta pos tabular-nums">+${o.pointsEarned} pts</strong>
            <span class="row-chevron" aria-hidden="true">›</span>
          </div>
        `).join('')
      : `<p class="member-empty">${lang === 'es' ? 'Sin compras registradas en esta sesión todavía.' : 'No orders logged in this session yet.'}</p>`;

    tabContentHtml = `
      <div class="stack-grid">
        <div>
          <span class="micro-label text-teal mb-xs" style="display:block;">${lang === 'es' ? 'Historial de Puntos Galgo' : 'Galgo Points Ledger'} (${loy.ledger.length})</span>
          <div class="member-scroll-list">${ledgerHtml}</div>
        </div>
        <div>
          <span class="micro-label text-coral mb-xs" style="display:block;">${lang === 'es' ? 'Historial de Compras Solidarias' : 'Boutique Purchase History'} (${loy.purchaseHistory.length})</span>
          <div class="member-scroll-list">${ordersHtml}</div>
        </div>
      </div>
    `;
  } else if (activeTab === 'events') {
    const rsvpedEvents = CAMPAIGN.events.filter(ev => s.rsvpedEventIds.includes(ev.id) || loy.checkedInEventIds.includes(ev.id));
    const displayEvents = rsvpedEvents.length ? rsvpedEvents : CAMPAIGN.events.slice(0, 4);

    tabContentHtml = `
      <div class="flex-between flex-wrap gap-xs mb-sm">
        <span class="micro-label text-teal">
          ${rsvpedEvents.length
            ? (lang === 'es' ? `Tus Eventos Inscritos (${rsvpedEvents.length})` : `Your Registered Events (${rsvpedEvents.length})`)
            : (lang === 'es' ? 'Próximos Eventos · Pulsa una fila para Check-in QR' : 'Upcoming Summer Events · Select any row for QR Check-in')}
        </span>
        <span class="micro-label tabular-nums">+${LOYALTY.rules.eventCheckinPts} pts / Check-in</span>
      </div>
      <div class="stack-grid-sm">
        ${displayEvents.map(ev => {
          const isChecked = loy.checkedInEventIds.includes(ev.id);
          const isRsvped = s.rsvpedEventIds.includes(ev.id);
          return `
            <div class="member-event-row ${isChecked ? '' : 'clickable-row'}" ${isChecked ? '' : `role="button" tabindex="0" data-mp-checkin="${ev.id}" aria-label="${pick(ev.title)} — Check-in QR"`}>
              <div class="flex-1" style="min-width:0;">
                <div class="flex-row flex-wrap gap-xs mb-xs">
                  ${isChecked
                    ? `<span class="status-chip">${lang === 'es' ? 'Verificado ✓ +150 pts' : 'Verified ✓ +150 pts'}</span>`
                    : `<span class="micro-label text-teal">${isRsvped ? (lang === 'es' ? 'Inscrito' : 'RSVPed') : (lang === 'es' ? 'Disponible' : 'Open')}</span>`}
                  <small class="text-xs text-muted">${pick(ev.date)}</small>
                </div>
                <strong style="font-size:0.94rem; display:block;">${pick(ev.title)}</strong>
                <small class="text-xs text-secondary">${pick(ev.location)}</small>
              </div>
              ${isChecked
                ? `<span class="micro-label text-teal tabular-nums">✓ +150 pts</span>`
                : `<span class="flex-row gap-xs"><span class="micro-label text-teal">${lang === 'es' ? 'Check-in QR' : 'QR Check-in'}</span><span class="row-chevron" aria-hidden="true">›</span></span>`}
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else {
    // Rewards tab
    const rwTypeLabel = (type) => ({
      coupon: { en: 'Coupon', es: 'Cupón' },
      impact: { en: 'Impact', es: 'Impacto' },
      perk: { en: 'Perk', es: 'Beneficio' },
      event: { en: 'Event', es: 'Evento' },
      pass: { en: 'Pass', es: 'Pase' },
      solidarity: { en: 'Solidarity', es: 'Solidario' }
    }[type]?.[lang] || type);

    const rewardsCards = LOYALTY.rewards.map(rw => {
      const canAfford = loy.points >= rw.costPts;
      return `
        <div class="member-reward-card">
          <div>
            <div class="flex-between gap-xs mb-xs">
              <strong class="text-teal tabular-nums" style="font-size:0.92rem;">${rw.costPts} pts</strong>
              <span class="micro-label">${rwTypeLabel(rw.type)}</span>
            </div>
            <h3 style="font-size:0.98rem; margin-bottom:4px;">${pick(rw.title)}</h3>
            <p class="text-xs text-secondary">${pick(rw.desc)}</p>
          </div>
          <button type="button" class="btn ${canAfford ? 'btn-acid' : 'btn-glass'} btn-sm w-full mt-sm" data-mp-redeem="${rw.id}">
            ${canAfford
              ? (lang === 'es' ? `Canjear por ${rw.costPts} pts` : `Redeem for ${rw.costPts} pts`)
              : (lang === 'es' ? `Faltan ${rw.costPts - loy.points} pts` : `Need ${rw.costPts - loy.points} more pts`)}
          </button>
        </div>
      `;
    }).join('');

    const myCodesHtml = loy.redeemedRewards.length
      ? `<div class="divider-top mt-md">
          <span class="micro-label text-teal mb-xs" style="display:block;">${lang === 'es' ? 'Tus Canjes y Códigos Activos' : 'Your Redeemed Rewards & Codes'}</span>
          <div class="stack-grid-sm">
            ${loy.redeemedRewards.map(r => {
              const activeCoupon = loy.activeCoupons.find(c => !c.used && c.code === r.code);
              return `
                <div class="ledger-item-row ${activeCoupon ? 'clickable-row' : ''}" ${activeCoupon ? `role="button" tabindex="0" data-mp-apply-coupon="${r.code}" aria-label="${r.code} — ${lang === 'es' ? 'Aplicar en Bolsa' : 'Apply in Rescue Bag'}"` : ''}>
                  <div class="flex-1" style="min-width:0;">
                    <strong class="text-sm">${pick(r.title)}</strong>
                    <div class="micro-label">${r.date}${activeCoupon ? (lang === 'es' ? ' · Aplicar en Bolsa' : ' · Apply in Bag') : ''}</div>
                  </div>
                  ${activeCoupon
                    ? `<span class="status-chip">${r.code}</span><span class="row-chevron" aria-hidden="true">›</span>`
                    : `<span class="micro-label tabular-nums">${r.code}</span>`}
                </div>
              `;
            }).join('')}
          </div>
        </div>`
      : '';

    tabContentHtml = `
      <div class="grid-2" style="gap:12px;">${rewardsCards}</div>
      ${myCodesHtml}
    `;
  }

  const memberTabsMeta = [
    { key: 'overview', label: lang === 'es' ? 'Resumen' : 'Overview' },
    { key: 'ledger', label: `${lang === 'es' ? 'Historial' : 'History'} (${loy.ledger.length})` },
    { key: 'events', label: `${lang === 'es' ? 'Mis Eventos' : 'My Events'} (${s.rsvpedEventIds.length})` },
    { key: 'rewards', label: lang === 'es' ? 'Canjes' : 'Rewards' }
  ];

  body.innerHTML = `
    <div class="member-head">
      <div>
        <div class="flex-row flex-wrap gap-xs">
          <span class="section-kicker">${pick(rankInfo.current.name)} · ${mult}× ${lang === 'es' ? 'Puntos' : 'Points'}</span>
          ${s.memberDiscountActive ? `<span class="status-chip">15% OFF ${lang === 'es' ? 'Activo' : 'Active'}</span>` : ''}
        </div>
        <h2 style="font-size:1.55rem; margin:6px 0 2px;">${lang === 'es' ? 'Centro de Control del Miembro' : 'Member Control Center'}</h2>
        <div class="text-sm text-secondary tabular-nums">
          <strong>${s.donorName || 'Pedro'}</strong> · ID FGC-2026-${String(s.subscribers).padStart(4, '0')} · <strong>${loy.points} ${pick(LOYALTY.currencyName)}</strong>
        </div>
      </div>
      <div class="flex-row flex-wrap gap-xs" style="padding-right:34px;">
        <button type="button" class="btn btn-acid btn-sm" id="mpLoadDemoBtn">
          ${lang === 'es' ? 'Cargar Socio Demo' : 'Load Demo Member'}
        </button>
      </div>
    </div>

    <div class="pill-bar member-tabs" role="tablist" aria-label="${lang === 'es' ? 'Secciones del Panel de Miembro' : 'Member Panel Sections'}" style="margin:16px 0;">
      ${memberTabsMeta.map(tb => {
        const sel = activeTab === tb.key;
        return `<button type="button" id="mpTab-${tb.key}" role="tab" aria-selected="${sel}" aria-controls="mpPanel" tabindex="${sel ? '0' : '-1'}" class="pill-btn ${sel ? 'active' : ''}" data-mp-tab="${tb.key}">${tb.label}</button>`;
      }).join('')}
    </div>

    <div id="mpPanel" role="tabpanel" aria-labelledby="mpTab-${activeTab}" tabindex="0">${tabContentHtml}</div>
  `;

  const mpTabBtns = Array.from(body.querySelectorAll('[data-mp-tab]'));
  mpTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      store.update(st => { st.loyalty.memberTab = btn.dataset.mpTab; });
    });
  });
  bindTablistKeyboard(mpTabBtns, (nextBtn) => {
    const nextKey = nextBtn.dataset.mpTab;
    store.update(st => { st.loyalty.memberTab = nextKey; });
    document.getElementById(`mpTab-${nextKey}`)?.focus();
  });

  body.querySelectorAll('[data-mp-checkin]').forEach(row => {
    const act = () => checkInEventDemo(row.dataset.mpCheckin);
    row.addEventListener('click', act);
    bindClickableRowKeyboard(row, act);
  });

  body.querySelectorAll('[data-mp-order-idx]').forEach(row => {
    const inspectOrder = () => {
      const o = store.get().loyalty.purchaseHistory[Number(row.dataset.mpOrderIdx)];
      if (!o) return;
      showToast(
        lang === 'es'
          ? `Pedido #${o.id} · ${formatCLP(o.totalCLP)} (+${o.pointsEarned} pts) · ${o.itemsSummary}`
          : `Order #${o.id} · ${formatCLP(o.totalCLP)} (+${o.pointsEarned} pts) · ${o.itemsSummary}`
      );
    };
    row.addEventListener('click', inspectOrder);
    bindClickableRowKeyboard(row, inspectOrder);
  });

  body.querySelectorAll('[data-mp-apply-coupon]').forEach(row => {
    const applyAndOpenBag = () => {
      const code = row.dataset.mpApplyCoupon;
      store.update(st => { st.appliedCouponCode = code; });
      openOverlay('bagDrawer');
      showToast(
        lang === 'es'
          ? `Cupón ${code} listo en tu Bolsa de Rescate.`
          : `Coupon ${code} ready in your Rescue Bag.`
      );
    };
    row.addEventListener('click', applyAndOpenBag);
    bindClickableRowKeyboard(row, applyAndOpenBag);
  });

  body.querySelectorAll('[data-mp-redeem]').forEach(btn => {
    btn.addEventListener('click', () => redeemReward(btn.dataset.mpRedeem));
  });

  document.getElementById('mpLoadDemoBtn')?.addEventListener('click', () => {
    store.update(st => applyDemoMemberPreset(st));
    showToast(
      lang === 'es'
        ? 'Escenario Demo cargado: Socio Guardián con 640 pts, 1 compra y 2 eventos.'
        : 'Demo Member loaded: Guardian tier with 640 pts, 1 order & 2 events.'
    );
  });

  document.getElementById('mpDownloadWalletBtn')?.addEventListener('click', downloadWalletCardPNG);
  document.getElementById('mpGoShopBtn')?.addEventListener('click', () => {
    closeOverlay('memberModal');
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  });
}

export function initMemberPanel() {
  document.getElementById('openMemberBtn')?.addEventListener('click', () => {
    renderMemberPanel();
    openOverlay('memberModal');
  });
  document.getElementById('openMemberFromWalletBtn')?.addEventListener('click', () => {
    renderMemberPanel();
    openOverlay('memberModal');
  });
  document.getElementById('dockMemberBtn')?.addEventListener('click', () => {
    renderMemberPanel();
    openOverlay('memberModal');
  });
}
