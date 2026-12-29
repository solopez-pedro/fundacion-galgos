import { FOUNDATION } from './data/foundation.js';
import { COMMERCE } from './data/commerce.js';
import { SVGS } from './assets/svgs.js';
import { store } from './core/store.js';
import { submitToFormBridge } from './core/formBridge.js';
import { initInputUX } from './core/inputUX.js';
import { applyStaticI18n, getLang, pick } from './core/i18n.js';
import { initGlobalUI, openOverlay, closeOverlay, showToast, withViewTransition, bindClickableRowKeyboard } from './core/ui.js';
import { initPitchMode, renderPitchSheet, loadFullExecutiveDemo } from './core/pitchMode.js';
import { initSubscriptions, renderSubscriptions } from './modules/subscriptions.js';
import { initSimulator, renderSimulator } from './modules/simulator.js';
import { initMapAndGuide, renderMapAndGuide } from './modules/mapAndGuide.js';
import { initPackAndStories, renderPackAndStories } from './modules/packAndStories.js';
import { initCartConcept, renderCartConcept } from './modules/cartConcept.js';
import { initBoutiqueAndStudios, renderBoutiqueAndStudios } from './modules/boutiqueStudios.js';
import { initMerchLab, renderMerchLab } from './modules/merchLab.js';
import { initCampaignHub, renderCampaignHub } from './modules/campaignHub.js';
import { initMediaStudio, renderMediaStudio } from './modules/mediaStudio.js';
import { initInstitutionalHub, renderInstitutionalHub } from './modules/institutionalHub.js';
import { initMemberPanel, renderMemberPanel } from './modules/memberPanel.js';

const GUARDIAN_VET_GOAL = 210;

function renderBrandLogo() {
  const slot = document.getElementById('brandLogoSlot');
  if (slot) slot.innerHTML = SVGS.logo;
}

function renderQuickShieldWidget() {
  const s = store.get();
  const lang = getLang();
  const plan = COMMERCE.plans.find(p => p.id === s.selectedPlanId) || COMMERCE.plans[1];
  const container = document.getElementById('quickShieldAmounts');
  const readout = document.getElementById('quickShieldReadout');

  if (container) {
    container.innerHTML = COMMERCE.plans.map(p => {
      const isSelected = p.id === plan.id;
      return `
      <button type="button" class="amt-btn ${isSelected ? 'active' : ''}" data-quick-plan="${p.id}" aria-pressed="${isSelected}">
        <strong class="tabular-nums">$${p.monthlyCLP.toLocaleString('es-CL')}</strong>
        <small>CLP / ${lang === 'es' ? 'mes' : 'mo'}</small>
      </button>
    `;
    }).join('');

    container.querySelectorAll('.amt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        store.update(st => {
          st.billingMode = 'monthly';
          st.selectedPlanId = btn.dataset.quickPlan;
          st.customAmountCLP = 0;
        });
      });
    });
  }

  if (readout) {
    readout.innerHTML = `
      <div class="flex-between gap-xs mb-xs">
        <strong class="text-teal">${pick(plan.name)}</strong>
        <span class="micro-label ${plan.hasStoreDiscount ? 'text-teal' : 'text-muted'}">
          ${plan.hasStoreDiscount
            ? (lang === 'es' ? 'Desbloquea 15% OFF Tienda' : 'Unlocks 15% Boutique OFF')
            : (lang === 'es' ? 'Nivel Preventivo Inicial' : 'Entry Preventive Tier')}
        </span>
      </div>
      <div>${pick(plan.impactShort)}</div>
    `;
  }
}

function renderFourPillars() {
  const grid = document.getElementById('pillarsGrid');
  if (!grid) return;
  grid.innerHTML = FOUNDATION.pillars.map(p => `
    <article class="glass-card interactive pillar-card" role="button" tabindex="0" data-action="${p.action}" aria-label="${pick(p.title)} — ${pick(p.cta)}">
      <div>
        <div class="flex-between mb-sm">
          <span class="pillar-icon ${p.tone === 'acid' ? '' : p.tone}" aria-hidden="true">${SVGS.icons[p.id]}</span>
          <span class="micro-label">${pick(p.badge)}</span>
        </div>
        <h3>${pick(p.title)}</h3>
        <p class="mt-xs">${pick(p.summary)}</p>
      </div>
      <div class="flex-between text-sm text-teal" style="font-weight:700;">
        <span>${pick(p.cta)}</span>
        <span class="row-chevron" aria-hidden="true">›</span>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.pillar-card').forEach(card => {
    const activatePillar = () => {
      const [type, target] = card.dataset.action.split(':');
      if (type === 'scroll') document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      else if (type === 'modal') openOverlay(target + 'Modal');
    };
    card.addEventListener('click', activatePillar);
    bindClickableRowKeyboard(card, activatePillar);
  });
}

function syncLangAttributes() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-set-lang]').forEach(btn => {
    const active = btn.dataset.setLang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function renderShellMetrics() {
  const s = store.get();
  const lang = getLang();

  const totalQty = String(s.cart.reduce((sum, i) => sum + i.qty, 0));
  const bagCount = document.getElementById('bagCount');
  if (bagCount) bagCount.textContent = totalQty;
  const dockBagCount = document.getElementById('dockBagCount');
  if (dockBagCount) dockBagCount.textContent = totalQty;

  const subCount = document.getElementById('heroSubCount');
  if (subCount) subCount.textContent = String(s.subscribers);

  // Live 210-Guardian Vet Baseline micro-telemetry meter
  const goalPct = Math.min(100, Math.round((s.subscribers / GUARDIAN_VET_GOAL) * 100));
  const goalLabel = document.getElementById('guardianGoalLabel');
  if (goalLabel) goalLabel.textContent = `${s.subscribers} / ${GUARDIAN_VET_GOAL} (${goalPct}%)`;
  const goalBar = document.getElementById('guardianGoalBar');
  if (goalBar) goalBar.style.width = `${goalPct}%`;
  const goalTrack = document.getElementById('guardianGoalTrack');
  if (goalTrack) {
    goalTrack.setAttribute('aria-valuenow', String(s.subscribers));
    goalTrack.setAttribute('aria-valuemax', String(GUARDIAN_VET_GOAL));
  }

  const alertBadge = document.getElementById('alertCountBadge');
  if (alertBadge) {
    alertBadge.textContent = lang === 'es'
      ? 'Rescate, Rehabilitación y Adopción · Ley 21.020 · Desde 2018 en Todo Chile'
      : 'Rescue, Rehabilitation & Adoption · Ley 21.020 · Nationwide Since 2018';
  }
}

function initShellInteractions() {
  document.querySelectorAll('[data-set-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.setLang;
      if (store.get().lang !== next) {
        withViewTransition(() => {
          store.update(st => { st.lang = next; });
        });
        showToast(next === 'es' ? 'Idioma cambiado a Español (Chile)' : 'Language switched to English');
      }
    });
  });

  document.getElementById('quickShieldCta')?.addEventListener('click', () => {
    store.update(st => { st.billingMode = 'monthly'; });
    document.getElementById('checkoutCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('heroAlertBtn')?.addEventListener('click', () => openOverlay('dangerAlertModal'));
  document.getElementById('openBagBtn')?.addEventListener('click', () => openOverlay('bagDrawer'));
  document.getElementById('dockAlertBtn')?.addEventListener('click', () => openOverlay('dangerAlertModal'));
  document.getElementById('dockBagBtn')?.addEventListener('click', () => openOverlay('bagDrawer'));
  document.getElementById('dockTopBtn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('closeBagBtn')?.addEventListener('click', () => closeOverlay('bagDrawer'));

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeOverlay(btn.dataset.closeModal));
  });

  document.getElementById('dangerAlertForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const loc = document.getElementById('alertLocation').value.trim();
    const details = document.getElementById('alertDetails').value.trim();
    const ruc = document.getElementById('alertRuc').value.trim();
    const entry = {
      id: 'ALT-' + Date.now().toString().slice(-4),
      loc, details, ruc,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    store.update(st => { st.submissions.alerts.unshift(entry); });
    e.target.reset();
    closeOverlay('dangerAlertModal');
    const res = await submitToFormBridge('danger_alert_ley21020', entry);
    showToast(
      getLang() === 'es'
        ? `Alerta confidencial registrada en ${loc}${res.delivered ? ' (enviada al servidor ✓)' : ''}.`
        : `Confidential alert logged for ${loc}${res.delivered ? ' (synced ✓)' : ''}.`
    );
  });

  document.getElementById('fosterForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('fosterName').value.trim();
    const trackSel = document.getElementById('fosterTrack');
    const track = trackSel.options?.[trackSel.selectedIndex]?.textContent?.trim() || trackSel.value;
    const entry = { name, track, date: new Date().toISOString().slice(0, 10) };
    store.update(st => { st.submissions.fosters.unshift(entry); });
    e.target.reset();
    closeOverlay('fosterModal');
    const res = await submitToFormBridge('foster_application', entry);
    showToast(
      getLang() === 'es'
        ? `¡Postulación guardada para ${name}${res.delivered ? ' (enviada ✓)' : ''}!`
        : `Application saved for ${name}${res.delivered ? ' (synced ✓)' : ''}!`
    );
  });

  document.getElementById('resetDemoBtn')?.addEventListener('click', () => {
    store.resetAll();
    showToast(getLang() === 'es' ? 'Todos los contadores demo, bolsa y votos reiniciados.' : 'All demo counters, Rescue Bag & votes reset.');
  });
}

function applyLaunchQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const langParam = (params.get('lang') || '').toLowerCase();
  if (langParam === 'en' || langParam === 'es') {
    store.update(st => { st.lang = langParam; });
  }

  const demoParam = (params.get('demo') || '').toLowerCase();
  if (demoParam === '1' || demoParam === 'true' || demoParam === 'guardian') {
    loadFullExecutiveDemo();
  }

  const pitchParam = (params.get('pitch') || '').toLowerCase();
  if (pitchParam && pitchParam !== '0' && pitchParam !== 'false') {
    const normalizedTab = pitchParam === 'defense' ? 'fair' : pitchParam;
    const validTabs = ['thesis', 'simulator', 'smart', 'fair'];
    if (validTabs.includes(normalizedTab)) {
      store.update(st => { st.pitchTab = normalizedTab; });
    }
    renderPitchSheet();
    openOverlay('pitchModal');
  }
}

function hydrate() {
  applyStaticI18n();
  syncLangAttributes();
  renderQuickShieldWidget();
  renderFourPillars();
  renderSubscriptions();
  renderSimulator();
  renderMapAndGuide();
  renderPackAndStories();
  renderBoutiqueAndStudios();
  renderMerchLab();
  renderCartConcept();
  renderCampaignHub();
  renderMediaStudio();
  renderInstitutionalHub();
  renderMemberPanel();
  renderShellMetrics();
  if (document.getElementById('pitchModal')?.classList.contains('open')) {
    renderPitchSheet();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  renderBrandLogo();
  initGlobalUI();
  initInputUX();
  initPitchMode();
  initShellInteractions();
  initSubscriptions();
  initSimulator();
  initMapAndGuide();
  initPackAndStories();
  initCartConcept();
  initBoutiqueAndStudios();
  initMerchLab();
  initCampaignHub();
  initMediaStudio();
  initInstitutionalHub();
  initMemberPanel();
  store.subscribe(hydrate);
  hydrate();
  applyLaunchQueryParams();
});
