import { COMMERCE } from '../data/commerce.js';
import { CAMPAIGN } from '../data/campaign.js';
import { applyDemoMemberPreset } from '../data/loyalty.js';
import { store } from './store.js';
import { getLang, pick } from './i18n.js';
import { openOverlay, closeOverlay, formatCLP, formatCompactCLP, showToast, bindTablistKeyboard } from './ui.js';
import { renderExecutiveSimulator } from '../modules/simulator.js';
import { computePocEconomics, exportPocMarkdown } from '../modules/merchLab.js';

const DEFAULT_FAIR_SHARE_URL = 'https://solopez-pedro.github.io/fundacion-galgos/?lang=en';

export function computeMonthlyRevenue(s) {
  const baseActual = COMMERCE.benchmarks.baselineSubscribers * COMMERCE.benchmarks.avgTicketCLP + s.contractedMonthlyMRRDelta;
  const sliderDeltaSubs = s.simSubscribers - s.subscribers;
  return Math.max(0, baseActual + sliderDeltaSubs * COMMERCE.benchmarks.avgTicketCLP);
}

export function loadFullExecutiveDemo() {
  const collar = COMMERCE.products.find(p => p.id === 'p1');
  const tee = COMMERCE.products.find(p => p.id === 'p5');
  store.update(st => {
    applyDemoMemberPreset(st);
    st.simSubscribers = 210;
    if (collar && tee && st.cart.length === 0) {
      st.cart = [
        { id: collar.id, name: pick(collar.name), price: collar.price, unitsPerItem: 1, qty: 1 },
        { id: tee.id, name: pick(tee.name), price: tee.price, unitsPerItem: 1, qty: 1 }
      ];
    }
  });
  showToast(
    getLang() === 'es'
      ? 'Demo Completa cargada: Socio Guardián (640 pts), Bolsa lista y Simulador en 210 socios (100% Vet).'
      : 'Full Demo loaded: Guardian Member (640 pts), Rescue Bag ready & Simulator at 210 monthly donors (100% Vet).'
  );
}

function getEffectiveShareUrl(s) {
  if (s.publicShareUrl && s.publicShareUrl.trim()) return s.publicShareUrl.trim();
  if (typeof window !== 'undefined' && /^https?:/i.test(window.location.href)) {
    return window.location.origin + window.location.pathname + '?lang=en';
  }
  return DEFAULT_FAIR_SHARE_URL;
}

function downloadStateJson() {
  const blob = new Blob([store.exportSnapshot()], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `fundacion_galgos_state_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(
    getLang() === 'es'
      ? 'Estado exportado en .json (listo para importar en PC o tablet).'
      : 'State exported to .json (ready to import on PC or tablet).'
  );
}

export function renderPitchSheet() {
  const s = store.get();
  const lang = getLang();
  const body = document.getElementById('pitchModalBody');
  if (!body) return;

  const activeTab = s.pitchTab === 'defense' ? 'fair' : (s.pitchTab || 'thesis');
  const monthlyRev = computeMonthlyRevenue(s);
  const vetAllocated = Math.round(monthlyRev * 0.45);
  const vetCoverage = Math.min(100, Math.round((vetAllocated / COMMERCE.benchmarks.monthlyVetBaselineCLP) * 100));

  let tabHtml = '';

  if (activeTab === 'thesis') {
    const txLabel = lang === 'es' ? 'mov.' : 'entries';
    tabHtml = `
      <div class="pitch-kpi-grid" style="margin-top:0;">
        <div class="pitch-box">
          <strong>35% → 65%</strong>
          <span>${lang === 'es' ? 'Meta Retención Donantes (FEP 2025)' : 'Donor Retention Target (FEP 2025)'}</span>
        </div>
        <div class="pitch-box">
          <strong>30% Conv.</strong>
          <span>${lang === 'es' ? 'Asistentes → Socio Mensual' : 'Attendee → Monthly Donor'}</span>
        </div>
        <div class="pitch-box">
          <strong>${formatCLP(monthlyRev)}</strong>
          <span>${lang === 'es' ? `Base Mensual (${vetCoverage}% Vet)` : `Monthly Funding (${vetCoverage}% Vet)`}</span>
        </div>
      </div>

      <div class="grid-2" style="gap:14px; margin-bottom:14px;">
        <div class="member-subcard">
          <span class="micro-label" style="color:var(--coral-deep);">${lang === 'es' ? 'Diagnóstico del Problema' : 'Core Problem Diagnosis'}</span>
          <ul class="member-rules-list">
            <li><strong>500+</strong> ${lang === 'es' ? 'galgos abandonados al año tras carreras ilegales.' : 'greyhounds abandoned yearly after illegal racing.'}</li>
            <li><strong>+40%</strong> ${lang === 'es' ? 'ingresa con desnutrición severa o lesiones.' : 'arrive with severe malnutrition or track injuries.'}</li>
            <li><strong>${lang === 'es' ? '65% pérdida anual' : '65% annual churn'}</strong> ${lang === 'es' ? 'en donantes únicos (FEP 2025) → caja volátil.' : 'among one-time donors (FEP 2025) → volatile cash.'}</li>
          </ul>
        </div>
        <div class="member-subcard">
          <span class="micro-label" style="color:var(--teal);">${lang === 'es' ? 'Motor de Retención y Lealtad' : 'Donor Retention & Loyalty Engine'}</span>
          <ul class="member-rules-list">
            <li><strong>${lang === 'es' ? 'Escudo Mensual:' : 'Monthly Shield:'}</strong> ${lang === 'es' ? '$5k / $12k / $25k CLP en donaciones mensuales (valor de un café diario).' : '$5k / $12k / $25k CLP monthly donations (cost of a daily coffee).'}</li>
            <li><strong>${lang === 'es' ? 'Resguardos de Lealtad:' : 'Loyalty Guardrails:'}</strong> ${lang === 'es' ? '500 pts = $3k (mín. $20k, 1/pedido) o 1 Vacuna Solidaria.' : '500 pts = $3k ($20k min, 1/order) or 1 Solidarity Vaccine.'}</li>
            <li><strong>${lang === 'es' ? 'Merch Solidario PoC:' : 'Solidarity Merch PoC:'}</strong> ${lang === 'es' ? 'Escandallo por lote + fichas técnicas exportables.' : 'Batch unit economics + exportable tech-packs.'}</li>
          </ul>
        </div>
      </div>

      <div class="member-subcard">
        <div class="micro-label" style="color:var(--teal); margin-bottom:8px;">${lang === 'es' ? 'Telemetría Completa de Sesión en Vivo' : 'Live Session Telemetry'}</div>
        <div style="display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; font-size:0.8rem; color:var(--text-secondary);">
          <div>• <strong>${lang === 'es' ? 'Socios Mensuales:' : 'Monthly Donors:'}</strong> ${s.subscribers}</div>
          <div>• <strong>${lang === 'es' ? 'Aportes Únicos:' : 'One-Time Gifts:'}</strong> ${s.oneTimeDonationsCount} (${formatCompactCLP(s.oneTimeTotalCLP)})</div>
          <div>• <strong>${lang === 'es' ? 'Puntos Galgo:' : 'Galgo Points:'}</strong> ${s.loyalty.points} pts (${s.loyalty.ledger.length} ${txLabel})</div>
          <div>• <strong>${lang === 'es' ? 'Check-ins QR:' : 'QR Check-ins:'}</strong> ${s.loyalty.checkedInEventIds.length}</div>
          <div>• <strong>${lang === 'es' ? 'Proyectos PoC:' : 'PoC Projects:'}</strong> ${s.pocProjects.length}</div>
          <div>• <strong>${lang === 'es' ? 'Alertas / Adopciones:' : 'Alerts / Adoptions:'}</strong> ${s.submissions.alerts.length} / ${s.submissions.adoptions.length}</div>
        </div>
      </div>
    `;
  } else if (activeTab === 'simulator') {
    tabHtml = `<div id="pmExecutiveSimMount"></div>`;
  } else if (activeTab === 'smart') {
    const g = CAMPAIGN.smartGoals;
    const attPct = Math.min(100, Math.round((s.attendees / g.attendees) * 100));
    const merchPct = Math.min(100, Math.round((s.merchSold / g.merchUnits) * 100));
    const csrPct = Math.min(100, Math.round((s.csrSponsors / g.csrSponsors) * 100));
    const addedSubs = Math.max(0, s.subscribers - COMMERCE.benchmarks.baselineSubscribers);
    const liveConv = Math.min(45, 24 + addedSubs * 3);
    const convPct = Math.min(100, Math.round((liveConv / g.conversionPct) * 100));
    const totalCsrCLP = [...CAMPAIGN.baselineCsrAllies, ...s.submissions.csr].reduce((acc, x) => acc + x.amount, 0);

    const batchUnit = lang === 'es' ? 'u.' : 'units';
    const surgeriesWord = lang === 'es' ? 'cirugías' : 'surgeries';
    const pocRows = s.pocProjects.map(p => {
      const e = computePocEconomics(p);
      return `
        <tr>
          <td><strong>${p.sku}</strong><br><small style="color:var(--text-muted);">${pick(p.supportName)}</small></td>
          <td>${p.batchQty} ${batchUnit}</td>
          <td>${formatCLP(p.unitCostCLP)}</td>
          <td>${formatCLP(p.retailCLP)}</td>
          <td style="color:var(--success); font-weight:700;">${e.marginPct}%</td>
          <td><strong>${formatCLP(e.netProfit)}</strong><br><small style="color:var(--teal);">~${e.surgeriesFunded} ${surgeriesWord}</small></td>
          <td><button type="button" class="btn btn-glass btn-sm" style="min-height:44px; padding:6px 12px;" data-pm-poc-md="${p.id}">.md</button></td>
        </tr>
      `;
    }).join('');

    tabHtml = `
      <div class="grid-4" style="gap:10px; margin-bottom:16px;">
        <div class="smart-kpi-card">
          <span class="micro-label">${lang === 'es' ? 'Asistentes Verano' : 'Attendees'}</span>
          <strong>${s.attendees}/${g.attendees}</strong>
          <div class="prog-track"><div class="prog-fill" style="width:${attPct}%;"></div></div>
        </div>
        <div class="smart-kpi-card">
          <span class="micro-label">${lang === 'es' ? 'Merch Solidario' : 'Merch Units'}</span>
          <strong>${s.merchSold}/${g.merchUnits}</strong>
          <div class="prog-track"><div class="prog-fill" style="width:${merchPct}%;"></div></div>
        </div>
        <div class="smart-kpi-card">
          <span class="micro-label">${lang === 'es' ? 'Aliados RSE' : 'CSR Allies'}</span>
          <strong>${s.csrSponsors}/${g.csrSponsors}</strong>
          <div class="prog-track"><div class="prog-fill" style="width:${csrPct}%;"></div></div>
          <small style="color:var(--teal); font-size:0.72rem;">${formatCompactCLP(totalCsrCLP)} ${lang === 'es' ? 'comprometidos' : 'pledged'}</small>
        </div>
        <div class="smart-kpi-card">
          <span class="micro-label">${lang === 'es' ? 'Conversión' : 'Conversion'}</span>
          <strong>${liveConv}%/${g.conversionPct}%</strong>
          <div class="prog-track"><div class="prog-fill" style="width:${convPct}%;"></div></div>
        </div>
      </div>

      <div class="member-subcard">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span class="micro-label" style="color:var(--teal);">${lang === 'es' ? 'Unit Economics · Proyectos PoC Merch Lab' : 'Unit Economics · Merch Lab PoC Projects'} (${s.pocProjects.length})</span>
          <button type="button" class="btn btn-acid btn-sm" id="pmJumpLabBtn" style="min-height:44px;">${lang === 'es' ? 'Abrir Merch Lab 2.0 →' : 'Open Merch Lab 2.0 →'}</button>
        </div>
        <div style="overflow-x:auto;">
          <table class="poc-pitch-table">
            <thead>
              <tr>
                <th>${lang === 'es' ? 'SKU / Soporte' : 'SKU / Support'}</th>
                <th>${lang === 'es' ? 'Lote' : 'Batch'}</th>
                <th>${lang === 'es' ? 'Costo Unit.' : 'Unit Cost'}</th>
                <th>${lang === 'es' ? 'PVP' : 'Retail'}</th>
                <th>${lang === 'es' ? 'Margen' : 'Margin'}</th>
                <th>${lang === 'es' ? 'Utilidad Neta' : 'Net Profit'}</th>
                <th>${lang === 'es' ? 'Ficha' : 'Spec'}</th>
              </tr>
            </thead>
            <tbody>${pocRows}</tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    // Tab 4: Live Fair & QR (Zero scripts, zero countdown timers — pure interactive stand hub)
    const shareUrl = getEffectiveShareUrl(s);
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(shareUrl)}`;

    tabHtml = `
      <div class="grid-2" style="gap:16px; align-items:stretch; margin-bottom:14px;">
        <div class="member-subcard" style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:10px;">
          <span class="micro-label" style="color:var(--teal);">${lang === 'es' ? 'Escanea para Probar el Prototipo en Vivo' : 'Scan to Try the Live Prototype'}</span>
          <div class="qr-surface" style="padding:10px; border-radius:16px; border:1px solid var(--border-hairline-strong); box-shadow:var(--glass-shadow-soft);">
            <img id="pmQrImg" src="${qrSrc}" alt="${lang === 'es' ? 'Código QR al prototipo en vivo' : 'QR Code to live prototype'}" width="176" height="176" style="display:block; border-radius:8px;"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div style="display:none; width:176px; height:176px; align-items:center; justify-content:center; font-size:0.78rem; color:var(--text-muted); padding:8px;">
              ${lang === 'es' ? 'Modo Sin Conexión' : 'Offline Mode'}
            </div>
          </div>
          <small style="color:var(--text-muted); font-size:0.74rem; word-break:break-all; max-width:260px;">${shareUrl}</small>
        </div>

        <div class="member-subcard" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
          <div>
            <div class="micro-label" style="color:var(--teal); margin-bottom:8px;">${lang === 'es' ? 'Accesos Rápidos de Stand' : 'Live Stand Shortcuts'}</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-acid btn-sm" id="pmLoadFullDemoBtn" style="min-height:44px;">${lang === 'es' ? 'Cargar Demo (D)' : 'Load Full Demo (D)'}</button>
              <button type="button" class="btn btn-primary btn-sm" id="pmJumpMemberBtn" style="min-height:44px;">${lang === 'es' ? 'Panel de Socio →' : 'Member Panel →'}</button>
              <button type="button" class="btn btn-glass btn-sm" id="pmJumpCartBtn" style="min-height:44px;">${lang === 'es' ? 'Bolsa de Rescate →' : 'Rescue Bag →'}</button>
              <button type="button" class="btn btn-glass btn-sm" id="pmJumpLabFairBtn" style="min-height:44px;">${lang === 'es' ? 'Merch Lab →' : 'Merch Lab →'}</button>
              <button type="button" class="btn btn-glass btn-sm" id="pmCleanResetBtn" style="min-height:44px;">${lang === 'es' ? 'Reiniciar Demo' : 'Reset Demo'}</button>
            </div>
          </div>

          <div style="border-top:1px solid var(--border-hairline); padding-top:12px;">
            <label for="pmShareUrlInput" class="micro-label" style="display:block; color:var(--text-muted); margin-bottom:6px;">
              ${lang === 'es' ? 'URL Pública del QR' : 'Public QR Share URL'}
            </label>
            <input id="pmShareUrlInput" class="pm-share-input" type="url" value="${shareUrl}" placeholder="https://solopez-pedro.github.io/fundacion-galgos/"
                   style="width:100%; min-height:44px; padding:8px 12px; font-size:1rem; border-radius:10px; border:1px solid var(--border-hairline-strong); margin-bottom:8px;" />
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-glass btn-sm" id="pmSaveShareUrlBtn" style="min-height:44px;">${lang === 'es' ? 'Actualizar QR' : 'Update QR'}</button>
              <button type="button" class="btn btn-glass btn-sm" id="pmCopyShareUrlBtn" style="min-height:44px;">${lang === 'es' ? 'Copiar URL' : 'Copy URL'}</button>
            </div>
          </div>
        </div>
      </div>

      <details class="member-subcard" style="padding:12px 14px;">
        <summary style="cursor:pointer; font-size:0.82rem; font-weight:700; color:var(--text-secondary); min-height:44px; display:flex; align-items:center;">
          ${lang === 'es' ? 'Utilidades Técnicas · Transferencia de Estado (.json)' : 'Technical Utilities · State Transfer (.json)'}
        </summary>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
          <button type="button" class="btn btn-glass btn-sm" id="pmExportStateBtn" style="min-height:44px;">${lang === 'es' ? '↓ Exportar .json' : '↓ Export .json'}</button>
          <button type="button" class="btn btn-glass btn-sm" id="pmImportStateBtn" style="min-height:44px;">${lang === 'es' ? '↑ Importar .json' : '↑ Import .json'}</button>
          <input type="file" id="pmImportStateFile" accept="application/json,.json" style="display:none;" />
        </div>
      </details>
    `;
  }

  const tabsMeta = [
    { key: 'thesis', label: lang === 'es' ? '1. Tesis e Impacto' : '1. Thesis & Impact' },
    { key: 'simulator', label: lang === 'es' ? '2. Simulador 12m' : '2. Financial Simulator' },
    { key: 'smart', label: lang === 'es' ? '3. Verano & PoC Merch' : '3. SMART & PoC Merch' },
    { key: 'fair', label: lang === 'es' ? '4. Feria en Vivo y QR' : '4. Live Fair & QR' }
  ];

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; padding-right:44px;">
      <div>
        <span class="section-kicker">${lang === 'es' ? 'Deck de Impacto Ejecutivo · 2026' : 'Executive Impact Deck · 2026'}</span>
        <h2 style="font-size:1.55rem; margin:6px 0 4px;">${lang === 'es' ? 'Impacto y Sostenibilidad — Fundación Galgos Chile' : 'Impact & Sustainability — Fundación Galgos Chile'}</h2>
      </div>
      <span class="micro-label" style="margin-top:6px;">${lang === 'es' ? 'Atajos: P · 1–4 · Espacio · D · R · Esc' : 'Keys: P · 1–4 · Space · D · R · Esc'}</span>
    </div>

    <div class="pill-bar" role="tablist" aria-label="${lang === 'es' ? 'Secciones del Deck Ejecutivo' : 'Executive Deck Sections'}" style="margin:14px 0 18px;">
      ${tabsMeta.map(tb => {
        const sel = activeTab === tb.key;
        return `<button type="button" id="pmTab-${tb.key}" role="tab" aria-selected="${sel}" aria-controls="pmPanel" tabindex="${sel ? '0' : '-1'}" class="pill-btn ${sel ? 'active' : ''}" data-pm-tab="${tb.key}">${tb.label}</button>`;
      }).join('')}
    </div>

    <div id="pmPanel" role="tabpanel" aria-labelledby="pmTab-${activeTab}" tabindex="0">${tabHtml}</div>

    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:16px; padding-top:12px; border-top:1px solid var(--border-hairline);">
      <span class="micro-label">${lang === 'es' ? 'Fundación Galgos Chile · Prototipo Interactivo' : 'Fundación Galgos Chile · Interactive Prototype'}</span>
      <button type="button" class="btn btn-primary btn-sm" id="closePitchBtn" style="min-height:44px;">${lang === 'es' ? 'Volver a Vista Donante' : 'Return to Donor View'}</button>
    </div>
  `;

  if (activeTab === 'simulator') {
    renderExecutiveSimulator(document.getElementById('pmExecutiveSimMount'));
  }

  const pmTabBtns = Array.from(body.querySelectorAll('[data-pm-tab]'));
  pmTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      store.update(st => { st.pitchTab = btn.dataset.pmTab; });
    });
  });
  bindTablistKeyboard(pmTabBtns, (nextBtn) => {
    const nextKey = nextBtn.dataset.pmTab;
    store.update(st => { st.pitchTab = nextKey; });
    document.getElementById(`pmTab-${nextKey}`)?.focus();
  });

  body.querySelectorAll('[data-pm-poc-md]').forEach(btn => {
    btn.addEventListener('click', () => {
      const poc = store.get().pocProjects.find(x => x.id === btn.dataset.pmPocMd);
      if (poc) exportPocMarkdown(poc);
    });
  });

  const jumpToLab = () => {
    closeOverlay('pitchModal');
    store.update(st => { st.activeStudioTab = 'merchlab'; });
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };
  document.getElementById('pmJumpLabBtn')?.addEventListener('click', jumpToLab);
  document.getElementById('pmJumpLabFairBtn')?.addEventListener('click', jumpToLab);

  document.getElementById('pmLoadFullDemoBtn')?.addEventListener('click', loadFullExecutiveDemo);
  document.getElementById('pmJumpMemberBtn')?.addEventListener('click', () => {
    openOverlay('memberModal');
  });
  document.getElementById('pmJumpCartBtn')?.addEventListener('click', () => {
    openOverlay('bagDrawer');
  });
  document.getElementById('pmCleanResetBtn')?.addEventListener('click', () => {
    store.resetAll();
    showToast(lang === 'es' ? 'Estado limpio restaurado.' : 'Clean state restored.');
  });

  document.getElementById('pmExportStateBtn')?.addEventListener('click', downloadStateJson);
  document.getElementById('pmImportStateBtn')?.addEventListener('click', () => {
    document.getElementById('pmImportStateFile')?.click();
  });
  document.getElementById('pmImportStateFile')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        store.importSnapshot(String(reader.result || ''));
        showToast(lang === 'es' ? 'Estado .json importado correctamente.' : 'State .json imported successfully.');
      } catch {
        showToast(lang === 'es' ? 'Error: archivo .json inválido.' : 'Error: invalid .json state file.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('pmSaveShareUrlBtn')?.addEventListener('click', () => {
    const val = document.getElementById('pmShareUrlInput')?.value.trim() || '';
    store.update(st => { st.publicShareUrl = val; });
    showToast(lang === 'es' ? 'QR actualizado con la URL pública.' : 'QR updated with public URL.');
  });

  document.getElementById('pmCopyShareUrlBtn')?.addEventListener('click', () => {
    const val = document.getElementById('pmShareUrlInput')?.value.trim() || getEffectiveShareUrl(store.get());
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(val).then(() => {
        showToast(lang === 'es' ? 'URL copiada al portapapeles.' : 'URL copied to clipboard.');
      }).catch(() => showToast(val));
    } else {
      showToast(val);
    }
  });

  document.getElementById('closePitchBtn')?.addEventListener('click', () => {
    closeOverlay('pitchModal');
  });
}

function openPitchDeck() {
  renderPitchSheet();
  openOverlay('pitchModal');
  requestAnimationFrame(() => {
    const activeTab = document.querySelector('#pitchModal [role="tab"][aria-selected="true"]');
    if (activeTab instanceof HTMLElement) activeTab.focus({ preventScroll: true });
  });
}

export function initPitchMode() {
  document.getElementById('pitchModeBtn')?.addEventListener('click', openPitchDeck);
  document.getElementById('footerPitchBtn')?.addEventListener('click', openPitchDeck);

  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey || e.altKey) return;

    const key = e.key.toLowerCase();
    const modal = document.getElementById('pitchModal');
    const isOpen = Boolean(modal?.classList.contains('open'));

    if (key === 'p') {
      if (isOpen) { closeOverlay('pitchModal'); }
      else { openPitchDeck(); }
      return;
    }

    if (!isOpen) return;

    const tabOrder = ['thesis', 'simulator', 'smart', 'fair'];
    const tabMap = { '1': 'thesis', '2': 'simulator', '3': 'smart', '4': 'fair' };
    if (tabMap[key]) {
      store.update(st => { st.pitchTab = tabMap[key]; });
      return;
    }

    const isPitchTab = e.target instanceof Element && e.target.matches('#pitchModal [role="tab"]');
    if (e.key === ' ' && (isPitchTab || (tag !== 'button' && tag !== 'a' && tag !== 'summary'))) {
      e.preventDefault();
      const cur = store.get().pitchTab === 'defense' ? 'fair' : (store.get().pitchTab || 'thesis');
      const nextIdx = (tabOrder.indexOf(cur) + 1) % tabOrder.length;
      store.update(st => { st.pitchTab = tabOrder[nextIdx]; });
      requestAnimationFrame(() => {
        const nextTab = document.querySelector('#pitchModal [role="tab"][aria-selected="true"]');
        if (nextTab instanceof HTMLElement) nextTab.focus({ preventScroll: true });
      });
      return;
    }

    if (key === 'd') {
      loadFullExecutiveDemo();
      return;
    }

    if (key === 'r') {
      store.resetAll();
      showToast(getLang() === 'es' ? 'Estado limpio restaurado (R).' : 'Clean state restored (R).');
    }
  });
}
