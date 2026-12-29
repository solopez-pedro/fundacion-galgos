import { COMMERCE } from '../data/commerce.js';
import { LOYALTY, grantPoints } from '../data/loyalty.js';
import { FOUNDATION } from '../data/foundation.js';
import { store } from '../core/store.js';
import { submitToFormBridge } from '../core/formBridge.js';
import { bindChileanNumericInput, formatChileanInt, parseChileanInt } from '../core/inputUX.js';
import { getLang, pick } from '../core/i18n.js';
import { formatCLP, showToast, syncTablistAria, bindTablistKeyboard } from '../core/ui.js';

const MIN_CUSTOM_CLP = 1000;

function getPlan(id) {
  return COMMERCE.plans.find(p => p.id === id) || COMMERCE.plans[1];
}

function getSelectedAmount(plan, mode, customAmountCLP) {
  const custom = Number(customAmountCLP) || 0;
  if (custom >= MIN_CUSTOM_CLP) return custom;
  return mode === 'monthly' ? plan.monthlyCLP : plan.onetimeCLP;
}

function ensureCustomAmountField() {
  const form = document.getElementById('membershipForm');
  const planSelect = document.getElementById('donorPlanSelect');
  if (!form || !planSelect) return null;

  let input = document.getElementById('donorCustomAmountInput');
  if (!input) {
    const lang = getLang();
    const fieldWrap = document.createElement('div');
    fieldWrap.className = 'field';
    fieldWrap.id = 'customAmountFieldWrap';
    fieldWrap.innerHTML = `
      <label for="donorCustomAmountInput" id="customAmountLabel">${lang === 'es' ? 'Monto personalizado CLP (opcional)' : 'Custom CLP amount (optional)'}</label>
      <div class="clp-input-wrap">
        <span class="clp-prefix" aria-hidden="true">$</span>
        <input id="donorCustomAmountInput" type="text" inputmode="numeric" autocomplete="off"
               data-clp-input="1" data-max-digits="8" value="" placeholder="${lang === 'es' ? 'Ej. 15.000' : 'e.g., 15.000'}" />
        <span class="clp-suffix" aria-hidden="true">CLP</span>
      </div>
      <div class="clp-hint" id="customAmountHint"></div>
    `;
    const planField = planSelect.closest('.field') || planSelect.parentElement;
    planField.insertAdjacentElement('afterend', fieldWrap);
    input = document.getElementById('donorCustomAmountInput');

    bindChileanNumericInput(input, {
      maxDigits: 8,
      onChange: (num) => {
        store.updateSilent(st => { st.customAmountCLP = num; });
        updateCustomAmountReadouts();
      }
    });
  }
  return input;
}

function updateCustomAmountReadouts() {
  const s = store.get();
  const lang = getLang();
  const plan = getPlan(s.selectedPlanId);
  const isMonthly = s.billingMode === 'monthly';
  const custom = Number(s.customAmountCLP) || 0;
  const currentAmt = getSelectedAmount(plan, s.billingMode, custom);

  const hintEl = document.getElementById('customAmountHint');
  if (hintEl) {
    if (custom > 0 && custom < MIN_CUSTOM_CLP) {
      hintEl.className = 'clp-hint invalid';
      hintEl.textContent = lang === 'es'
        ? `Mínimo personalizado: $${formatChileanInt(MIN_CUSTOM_CLP)} CLP (usando monto del plan).`
        : `Custom minimum: $${formatChileanInt(MIN_CUSTOM_CLP)} CLP (using selected tier).`;
    } else if (custom >= MIN_CUSTOM_CLP) {
      hintEl.className = 'clp-hint';
      hintEl.textContent = lang === 'es'
        ? `Donación activa: $${formatChileanInt(custom)} CLP (${isMonthly ? 'mensual' : 'única'}).`
        : `Active donation: $${formatChileanInt(custom)} CLP (${isMonthly ? 'monthly' : 'one-time'}).`;
    } else {
      hintEl.className = 'clp-hint';
      hintEl.textContent = lang === 'es'
        ? 'Déjalo vacío para usar el monto del tramo seleccionado.'
        : 'Leave blank to use the selected donor tier amount.';
    }
  }

  const anchorEl = document.getElementById('checkoutAnchorSummary');
  if (anchorEl) {
    const isCustom = custom >= MIN_CUSTOM_CLP;
    const unlocksDiscount = Boolean(plan.hasStoreDiscount || currentAmt >= 12000);
    const freqLabel = isMonthly
      ? (lang === 'es' ? 'Escudo Mensual' : 'Monthly Shield')
      : (lang === 'es' ? 'Aporte Único' : 'One-Time Gift');
    const planLabel = isCustom
      ? `${pick(plan.name)} · ${lang === 'es' ? 'Personalizado' : 'Custom'}`
      : pick(plan.name);
    const amountSuffix = isMonthly ? (lang === 'es' ? '/mes' : '/mo') : (lang === 'es' ? ' único' : ' once');
    const perkLine = !isMonthly
      ? (lang === 'es' ? 'Comprobante único · Sin compromiso recurrente' : 'Single gift receipt · No recurring lock-in')
      : unlocksDiscount
        ? (lang === 'es'
            ? `Incluye 15% OFF Tienda + +${LOYALTY.rules.welcomeBonusPts} Puntos Galgo`
            : `Includes 15% Boutique OFF + +${LOYALTY.rules.welcomeBonusPts} Galgo Points`)
        : (lang === 'es'
            ? `Cuidado preventivo + +${LOYALTY.rules.welcomeBonusPts} Puntos Galgo`
            : `Preventive care + +${LOYALTY.rules.welcomeBonusPts} Galgo Points`);

    anchorEl.innerHTML = `
      <div class="flex-between flex-wrap gap-xs">
        <div>
          <span class="micro-label text-teal" style="display:block;">${freqLabel} · ${planLabel}</span>
          <small class="text-xs text-secondary">${perkLine}</small>
        </div>
        <strong class="tabular-nums text-teal" style="font-size:1.15rem;">${formatCLP(currentAmt)}${amountSuffix}</strong>
      </div>
    `;
  }

  const submitBtn = document.getElementById('checkoutSubmitBtn');
  if (submitBtn) {
    submitBtn.textContent = isMonthly
      ? `${lang === 'es' ? 'Registrar Donación' : 'Pledge'} ${pick(plan.name)} (${formatCLP(currentAmt)}/${lang === 'es' ? 'mes' : 'mo'})`
      : `${lang === 'es' ? 'Registrar Aporte Único' : 'Log One-Time Gift'} (${formatCLP(currentAmt)})`;
    submitBtn.classList.toggle('btn-primary', isMonthly);
    submitBtn.classList.toggle('btn-coral', !isMonthly);
  }

  updateWalletCardPreviewOnly();
}

function updateWalletCardPreviewOnly() {
  const s = store.get();
  const lang = getLang();
  const plan = getPlan(s.selectedPlanId);
  const isMonthly = s.billingMode === 'monthly';
  const currentAmt = getSelectedAmount(plan, s.billingMode, s.customAmountCLP);

  const card = document.getElementById('walletCard');
  if (card) card.classList.toggle('onetime-style', !isMonthly);

  const perkLabel = !isMonthly
    ? (lang === 'es' ? 'Comprobante Único' : 'One-Time Receipt')
    : ((plan.hasStoreDiscount || currentAmt >= 12000)
        ? (s.memberDiscountActive && s.activeMemberTier === plan.id
            ? (lang === 'es' ? '15% OFF ACTIVO ✓' : '15% OFF ACTIVE ✓')
            : (lang === 'es' ? '15% OFF en Tienda' : '15% Boutique OFF'))
        : (lang === 'es' ? 'Socio Preventivo' : 'Standard Donor'));

  const tierEl = document.getElementById('wcTier');
  const nameEl = document.getElementById('wcName');
  const dogEl = document.getElementById('wcDog');
  const idEl = document.getElementById('wcId');
  const amtEl = document.getElementById('wcAmount');
  const perkEl = document.getElementById('wcPerk');
  const supEl = document.getElementById('wcSupportLbl');

  if (tierEl) tierEl.textContent = isMonthly ? pick(plan.name) : (lang === 'es' ? 'Aporte Único' : 'One-Time Supporter');
  if (nameEl) nameEl.textContent = s.donorName.trim() || (lang === 'es' ? 'Socio Galgos' : 'Galgo Supporter');
  if (supEl) supEl.textContent = lang === 'es' ? 'Apoyando a:' : 'Supporting:';
  if (dogEl) dogEl.textContent = s.selectedDogName;
  if (idEl) {
    idEl.textContent = isMonthly
      ? `FGC-2026-${String(s.subscribers + (s.activeMemberTier ? 0 : 1)).padStart(4, '0')}`
      : `GIFT-2026-${String(s.oneTimeDonationsCount + 1).padStart(3, '0')}`;
  }
  if (amtEl) {
    amtEl.textContent = isMonthly
      ? `$${currentAmt.toLocaleString('es-CL')}/${lang === 'es' ? 'mes' : 'mo'}`
      : `$${currentAmt.toLocaleString('es-CL')} ${lang === 'es' ? 'único' : 'once'}`;
  }
  if (perkEl) perkEl.textContent = perkLabel;
}

export function renderSubscriptions() {
  const s = store.get();
  const lang = getLang();
  const plan = getPlan(s.selectedPlanId);
  const isMonthly = s.billingMode === 'monthly';

  const btnMonthly = document.getElementById('btnModeMonthly');
  const btnOnetime = document.getElementById('btnModeOnetime');
  syncTablistAria([btnMonthly, btnOnetime], btn => (btn.id === 'btnModeMonthly') === isMonthly);
  document.getElementById('retentionNudge')?.classList.toggle('show', !isMonthly);

  const grid = document.getElementById('plansGrid');
  if (grid) {
    grid.setAttribute('aria-labelledby', isMonthly ? 'btnModeMonthly' : 'btnModeOnetime');
    grid.innerHTML = COMMERCE.plans.map(p => {
      const price = getSelectedAmount(p, s.billingMode, 0);
      const isSelected = p.id === s.selectedPlanId;
      const pName = pick(p.name);
      return `
        <article class="glass-card interactive plan-card ${p.featured ? 'featured' : ''} ${isSelected ? 'selected-tier' : ''}">
          ${p.featured ? `<span class="plan-ribbon">${lang === 'es' ? 'Más Popular · 15% OFF' : 'Most Popular · 15% OFF'}</span>` : ''}
          <div>
            <span class="micro-label" style="color:${p.hasStoreDiscount ? 'var(--teal)' : 'var(--text-muted)'};">${pick(p.tagline)}</span>
            <h3 style="font-size:1.35rem; margin-top:4px;">${pName}</h3>
            <div class="plan-price">$${price.toLocaleString('es-CL')} <span>${isMonthly ? (lang === 'es' ? 'CLP / mes' : 'CLP / mo') : (lang === 'es' ? 'CLP único' : 'CLP once')}</span></div>
            <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:14px;">${pick(p.impactShort)}</p>
            <ul class="plan-perks">
              ${p.perks.map(pk => {
                const txt = pick(pk);
                const ok = isMonthly ? pk.included : (pk.included && !pk.en.includes('15% OFF') && !pk.en.includes('Monthly'));
                return `<li><span class="${ok ? 'perk-check' : 'perk-lock'}">${ok ? '✓' : '·'}</span><span class="${ok ? '' : 'text-muted'}">${txt}</span></li>`;
              }).join('')}
            </ul>
          </div>
          <button type="button" class="btn ${p.featured ? 'btn-primary' : 'btn-glass'}" style="width:100%;" data-choose-plan="${p.id}">
            ${isSelected ? (lang === 'es' ? 'Seleccionado — Configura Abajo ↓' : 'Selected — Configure Below ↓') : `${lang === 'es' ? 'Elegir' : 'Choose'} ${pName}`}
          </button>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-choose-plan]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.update(st => {
          st.selectedPlanId = btn.dataset.choosePlan;
          st.customAmountCLP = 0;
        });
        const customInput = document.getElementById('donorCustomAmountInput');
        if (customInput) customInput.value = '';
        document.getElementById('checkoutCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  const checkoutTitle = document.getElementById('checkoutTitle');
  const checkoutSub = document.getElementById('checkoutSub');
  const planSelect = document.getElementById('donorPlanSelect');
  const dogSelect = document.getElementById('donorDogSelect');
  const nameInput = document.getElementById('donorNameInput');
  const emailInput = document.getElementById('donorEmailInput');

  if (planSelect) {
    planSelect.innerHTML = COMMERCE.plans.map(p => {
      const amt = getSelectedAmount(p, s.billingMode, 0);
      const unit = isMonthly ? (lang === 'es' ? 'CLP/mes' : 'CLP/mo') : (lang === 'es' ? 'CLP único' : 'CLP once');
      return `<option value="${p.id}" ${p.id === s.selectedPlanId ? 'selected' : ''}>${pick(p.name)} ($${amt.toLocaleString('es-CL')} ${unit})</option>`;
    }).join('');
  }
  if (dogSelect && !dogSelect.options.length) {
    dogSelect.innerHTML = FOUNDATION.packDogs.map(d =>
      `<option value="${d.name}" ${d.name === s.selectedDogName ? 'selected' : ''}>${d.name}</option>`
    ).join('');
  } else if (dogSelect) {
    dogSelect.value = s.selectedDogName;
  }

  const customInput = ensureCustomAmountField();
  const customLabel = document.getElementById('customAmountLabel');
  if (customLabel) {
    customLabel.textContent = lang === 'es'
      ? 'Monto personalizado CLP (opcional)'
      : 'Custom CLP amount (optional)';
  }
  if (customInput) {
    customInput.placeholder = lang === 'es' ? 'Ej. 15.000' : 'e.g., 15.000';
    if (document.activeElement !== customInput) {
      const formatted = s.customAmountCLP ? formatChileanInt(s.customAmountCLP) : '';
      if (customInput.value !== formatted) customInput.value = formatted;
    }
  }

  if (nameInput && document.activeElement !== nameInput && nameInput.value !== s.donorName) nameInput.value = s.donorName;
  if (emailInput && document.activeElement !== emailInput && emailInput.value !== s.donorEmail) emailInput.value = s.donorEmail;

  if (checkoutTitle) {
    checkoutTitle.textContent = isMonthly
      ? (lang === 'es' ? 'Activa tu Donación Mensual' : 'Activate Monthly Donor Shield')
      : (lang === 'es' ? 'Completar Aporte Único' : 'Complete One-Time Gift');
  }
  if (checkoutSub) {
    checkoutSub.textContent = isMonthly
      ? (plan.hasStoreDiscount
          ? (lang === 'es'
              ? 'Registra tu compromiso solidario mensual, emite tu Tarjeta PNG y desbloquea 15% OFF de agradecimiento en la Tienda.'
              : 'Logs your live monthly donation pledge, issues your Donor Card PNG, and unlocks a thank-you 15% Boutique discount.')
          : (lang === 'es'
              ? 'Registra tu compromiso solidario mensual y emite tu Tarjeta PNG. Sube a Guardián ($12k) cuando quieras para 15% OFF.'
              : 'Logs your live monthly pledge and issues your Donor Card PNG. Upgrade to Guardian ($12k) anytime for 15% Boutique OFF.'))
      : (lang === 'es'
          ? 'Registra un aporte aislado sin sumar socios mensuales ni activar el 15% OFF en Tienda.'
          : 'Logs a single transfer commitment without joining the monthly donor base or activating the 15% boutique thank-you perk.');
  }

  const coffeeEl = document.getElementById('coffeeEquivGrid');
  if (coffeeEl) {
    const unitLbl = lang === 'es' ? 'CLP/mes' : 'CLP/mo';
    const items = [
      {
        planId: 'friend',
        cost: lang === 'es' ? '≈ 1 café / semana' : '≈ 1 coffee / week',
        title: `$5.000 ${unitLbl}`,
        desc: lang === 'es' ? '1 ciclo antiparasitario + registro de microchip.' : '1 antiparasitic cycle + microchip tracking.'
      },
      {
        planId: 'guardian',
        cost: lang === 'es' ? '≈ 2 cafés / semana' : '≈ 2 coffees / week',
        title: `$12.000 ${unitLbl}`,
        desc: lang === 'es' ? 'Alimento alto en proteína + 15% OFF Tienda.' : 'High-protein sighthound food + 15% Boutique OFF.'
      },
      {
        planId: 'protector',
        cost: lang === 'es' ? '≈ 1 salida / mes' : '≈ 1 dinner / month',
        title: `$25.000 ${unitLbl}`,
        desc: lang === 'es' ? 'Anestesia segura (propofol) y cirugías clínicas.' : 'Sighthound-safe anesthesia & clinical surgeries.'
      }
    ];
    coffeeEl.innerHTML = items.map(it => {
      const isAct = s.selectedPlanId === it.planId;
      return `
      <button type="button" class="coffee-card ${isAct ? 'active' : ''}" data-coffee-plan="${it.planId}" aria-pressed="${isAct}">
        <span class="micro-label" style="color:var(--coral-deep);">${it.cost}</span>
        <strong class="tabular-nums" style="display:block; color:var(--teal); font-size:1.05rem; margin:3px 0;">${it.title}</strong>
        <small style="color:var(--text-secondary); font-size:0.8rem;">${it.desc}</small>
      </button>
    `;
    }).join('');
    coffeeEl.querySelectorAll('[data-coffee-plan]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.update(st => {
          st.billingMode = 'monthly';
          st.selectedPlanId = btn.dataset.coffeePlan;
          st.customAmountCLP = 0;
        });
      });
    });
  }

  updateCustomAmountReadouts();

  const receipt = document.getElementById('onetimeReceiptBox');
  if (receipt) {
    if (s.lastOneTimeReceipt) {
      receipt.classList.add('show');
      document.getElementById('onetimeReceiptText').innerHTML = lang === 'es'
        ? `<strong>¡Gracias por registrar tu aporte único de ${formatCLP(s.lastOneTimeReceipt.amount)}!</strong>
           <div style="font-size:0.82rem; color:var(--text-secondary); margin-top:4px;">Los aportes únicos no suman previsibilidad mensual ni activan el 15% OFF en Tienda. Puedes pasar al tramo Guardián ($12.000/mes) cuando quieras.</div>`
        : `<strong>Thank you for logging your ${formatCLP(s.lastOneTimeReceipt.amount)} one-time gift!</strong>
           <div style="font-size:0.82rem; color:var(--text-secondary); margin-top:4px;">One-time transfers do not add recurring predictability or unlock 15% Boutique pricing. Switch to a $12.000 CLP/mo Guardian Shield anytime.</div>`;
    } else {
      receipt.classList.remove('show');
    }
  }
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function downloadWalletCardPNG() {
  const s = store.get();
  const lang = getLang();
  const plan = getPlan(s.selectedPlanId);
  const isMonthly = s.billingMode === 'monthly';
  const amt = getSelectedAmount(plan, s.billingMode, s.customAmountCLP);

  const c = document.createElement('canvas');
  c.width = 960; c.height = 560;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 960, 560);
  if (isMonthly) {
    g.addColorStop(0, '#072A2E'); g.addColorStop(0.56, '#0B4D50'); g.addColorStop(1, '#083338');
  } else {
    g.addColorStop(0, '#25363F'); g.addColorStop(0.58, '#3A525E'); g.addColorStop(1, '#2B3F49');
  }
  drawRoundedRect(ctx, 0, 0, 960, 560, 40);
  ctx.fillStyle = g;
  ctx.fill();

  const orb = ctx.createRadialGradient(840, 80, 10, 840, 80, 260);
  orb.addColorStop(0, 'rgba(196, 240, 82, 0.28)');
  orb.addColorStop(1, 'rgba(196, 240, 82, 0)');
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, 960, 560);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = "700 26px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText('FUNDACIÓN GALGOS CHILE', 56, 82);

  drawRoundedRect(ctx, 616, 46, 288, 48, 24);
  ctx.fillStyle = isMonthly ? '#C4F052' : 'rgba(255,255,255,0.22)';
  ctx.fill();
  ctx.fillStyle = isMonthly ? '#092129' : '#FFFFFF';
  ctx.font = "700 18px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  const badgeText = isMonthly ? pick(plan.name).toUpperCase() : (lang === 'es' ? 'APORTE ÚNICO' : 'ONE-TIME SUPPORTER');
  ctx.fillText(badgeText, 642, 77);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = "700 56px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(s.donorName.trim() || (lang === 'es' ? 'Socio Galgos' : 'Galgo Supporter'), 56, 232);

  ctx.fillStyle = '#DAFF75';
  ctx.font = "600 25px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText((lang === 'es' ? 'Apoyando a: ' : 'Supporting: ') + s.selectedDogName, 56, 288);

  ctx.fillStyle = 'rgba(255,255,255,0.24)';
  ctx.fillRect(56, 386, 848, 2);

  const hasDisc = plan.hasStoreDiscount || amt >= 12000;
  const perkText = !isMonthly
    ? (lang === 'es' ? 'APORTE ÚNICO' : 'SINGLE GIFT')
    : (hasDisc
        ? (lang === 'es' ? '15% OFF TIENDA' : '15% BOUTIQUE OFF')
        : (lang === 'es' ? 'NIVEL PREVENTIVO' : 'PREVENTIVE TIER'));

  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = "600 16px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText('ID', 56, 434);
  ctx.fillText(isMonthly ? (lang === 'es' ? 'ESCUDO MENSUAL' : 'MONTHLY SHIELD') : (lang === 'es' ? 'CONTRIBUCIÓN' : 'CONTRIBUTION'), 360, 434);
  ctx.fillText(lang === 'es' ? 'BENEFICIO' : 'DONOR PERK', 660, 434);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = "700 26px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(document.getElementById('wcId')?.textContent || 'FGC-2026', 56, 474);
  ctx.fillText(`$${amt.toLocaleString('es-CL')} ${isMonthly ? (lang === 'es' ? 'CLP/mes' : 'CLP/mo') : 'CLP'}`, 360, 474);
  ctx.fillStyle = (isMonthly && hasDisc) ? '#DAFF75' : '#FFFFFF';
  ctx.fillText(perkText, 660, 474);

  const link = document.createElement('a');
  link.download = `galgos_chile_${isMonthly ? plan.id : 'gift'}_card.png`;
  link.href = c.toDataURL('image/png');
  link.click();
  showToast(lang === 'es' ? '¡Tarjeta Digital PNG descargada!' : 'Digital Card PNG downloaded!');
}

export function initSubscriptions() {
  const btnMonthly = document.getElementById('btnModeMonthly');
  const btnOnetime = document.getElementById('btnModeOnetime');
  btnMonthly?.addEventListener('click', () => {
    store.update(st => { st.billingMode = 'monthly'; });
  });
  btnOnetime?.addEventListener('click', () => {
    store.update(st => { st.billingMode = 'onetime'; });
  });
  bindTablistKeyboard([btnMonthly, btnOnetime], (tab) => {
    store.update(st => { st.billingMode = tab.id === 'btnModeMonthly' ? 'monthly' : 'onetime'; });
  });
  document.getElementById('nudgeSwitchBtn')?.addEventListener('click', () => {
    store.update(st => { st.billingMode = 'monthly'; });
    showToast(getLang() === 'es' ? 'Cambiado a Escudo Mensual — 3× mayor estabilidad clínica.' : 'Switched to Monthly Shield — 3× higher rescue planning power!');
  });
  document.getElementById('upgradeFromReceiptBtn')?.addEventListener('click', () => {
    store.update(st => {
      st.billingMode = 'monthly';
      st.selectedPlanId = 'guardian';
      st.customAmountCLP = 0;
      st.lastOneTimeReceipt = null;
    });
    showToast(getLang() === 'es' ? 'Cambiado a Guardián Galgo ($12.000 CLP/mes).' : 'Switched to Galgo Guardian ($12.000 CLP/mo)!');
  });

  document.getElementById('donorNameInput')?.addEventListener('input', (e) => {
    store.updateSilent(st => { st.donorName = e.target.value; });
    updateWalletCardPreviewOnly();
  });
  document.getElementById('donorEmailInput')?.addEventListener('input', (e) => {
    store.updateSilent(st => { st.donorEmail = e.target.value; });
  });
  document.getElementById('donorPlanSelect')?.addEventListener('change', (e) => {
    store.update(st => {
      st.selectedPlanId = e.target.value;
      st.customAmountCLP = 0;
    });
  });
  document.getElementById('donorDogSelect')?.addEventListener('change', (e) => {
    store.update(st => { st.selectedDogName = e.target.value; });
  });

  document.getElementById('downloadWalletBtn')?.addEventListener('click', downloadWalletCardPNG);

  document.getElementById('membershipForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const s = store.get();
    const lang = getLang();
    const plan = getPlan(s.selectedPlanId);
    const customInput = document.getElementById('donorCustomAmountInput');
    const customParsed = customInput ? parseChileanInt(customInput.value) : (Number(s.customAmountCLP) || 0);
    const amountCLP = getSelectedAmount(plan, s.billingMode, customParsed);
    const isCustom = customParsed >= MIN_CUSTOM_CLP;
    const donorName = (s.donorName || '').trim() || (lang === 'es' ? 'Socio Galgos' : 'Galgo Supporter');
    const donorEmail = (s.donorEmail || '').trim();
    const memberCardId = document.getElementById('wcId')?.textContent || ('SUB-' + Date.now().toString().slice(-4));
    const unlocksDiscount = Boolean(plan.hasStoreDiscount || amountCLP >= 12000);

    if (s.billingMode === 'monthly') {
      store.update(st => {
        st.subscribers += 1;
        st.simSubscribers = st.subscribers;
        st.contractedMonthlyMRRDelta += amountCLP;
        st.activeMemberTier = plan.id;
        st.memberDiscountActive = unlocksDiscount;
        st.lastOneTimeReceipt = null;
        grantPoints(st, LOYALTY.rules.welcomeBonusPts, 'bonus', {
          en: `Monthly Shield Activated (${plan.name.en})`,
          es: `Escudo Mensual Activado (${plan.name.es})`
        }, 1);
      });

      const res = await submitToFormBridge('subscription_intent', {
        id: memberCardId,
        name: donorName,
        email: donorEmail,
        mode: 'monthly',
        planId: plan.id,
        planName: isCustom ? `${plan.name.es} · Personalizado` : plan.name.es,
        dog: s.selectedDogName,
        amount: amountCLP,
        customAmount: isCustom,
        date: new Date().toISOString().slice(0, 10)
      });

      const pName = pick(plan.name);
      const syncTag = res.delivered ? (lang === 'es' ? ' (registrado en planilla ✓)' : ' (synced ✓)') : '';
      const msg = unlocksDiscount
        ? (lang === 'es' ? `¡${pName} activado! +${formatCLP(amountCLP)}/mes y 15% OFF desbloqueado${syncTag}.` : `${pName} activated! +${formatCLP(amountCLP)}/mo & 15% OFF unlocked${syncTag}.`)
        : (lang === 'es' ? `¡${pName} activado! +${formatCLP(amountCLP)}/mes${syncTag}.` : `${pName} activated! +${formatCLP(amountCLP)}/mo${syncTag}.`);
      showToast(msg);
    } else {
      store.update(st => {
        st.oneTimeDonationsCount += 1;
        st.oneTimeTotalCLP += amountCLP;
        st.lastOneTimeReceipt = { amount: amountCLP, planName: pick(plan.name) };
      });

      const res = await submitToFormBridge('onetime_gift_intent', {
        id: memberCardId,
        name: donorName,
        email: donorEmail,
        mode: 'onetime',
        planId: plan.id,
        planName: isCustom ? `${plan.name.es} · Personalizado` : plan.name.es,
        dog: s.selectedDogName,
        amount: amountCLP,
        customAmount: isCustom,
        date: new Date().toISOString().slice(0, 10)
      });

      const syncTag = res.delivered ? (lang === 'es' ? ' (enviado ✓)' : ' (synced ✓)') : '';
      showToast(lang === 'es'
        ? `Aporte único de ${formatCLP(amountCLP)} registrado${syncTag}.`
        : `One-time gift of ${formatCLP(amountCLP)} logged${syncTag}!`);
    }
  });
}
