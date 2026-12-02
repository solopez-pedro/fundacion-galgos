import { COMMERCE } from '../data/commerce.js';
import { CAMPAIGN } from '../data/campaign.js';
import { applyDemoMemberPreset } from '../data/loyalty.js';
import { store } from './store.js';
import { getLang, pick } from './i18n.js';
import { openOverlay, closeOverlay, onOverlayClose, formatCLP, formatCompactCLP, showToast } from './ui.js';
import { renderExecutiveSimulator } from '../modules/simulator.js';
import { computePocEconomics, exportPocMarkdown } from '../modules/merchLab.js';

let pitchSecondsLeft = 120;
let pitchTimerId = null;

export function computeMonthlyRevenue(s) {
  const baseActual = COMMERCE.benchmarks.baselineSubscribers * COMMERCE.benchmarks.avgTicketCLP + s.contractedMonthlyMRRDelta;
  const sliderDeltaSubs = s.simSubscribers - s.subscribers;
  return Math.max(0, baseActual + sliderDeltaSubs * COMMERCE.benchmarks.avgTicketCLP);
}

function formatMMSS(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateTimerDisplay() {
  const el = document.getElementById('pitchTimerDisplay');
  if (!el) return;
  el.textContent = formatMMSS(pitchSecondsLeft);
  el.style.color = pitchSecondsLeft <= 20 ? 'var(--danger)' : 'var(--teal)';
}

function stopPitchTimer() {
  if (pitchTimerId) {
    clearInterval(pitchTimerId);
    pitchTimerId = null;
  }
}

function togglePitchTimer() {
  if (pitchTimerId) {
    stopPitchTimer();
  } else {
    if (pitchSecondsLeft <= 0) pitchSecondsLeft = 120;
    pitchTimerId = setInterval(() => {
      pitchSecondsLeft = Math.max(0, pitchSecondsLeft - 1);
      updateTimerDisplay();
      if (pitchSecondsLeft === 0) stopPitchTimer();
    }, 1000);
  }
  const btn = document.getElementById('pitchTimerStartBtn');
  if (btn) btn.textContent = pitchTimerId ? 'Pause' : 'Start';
}

function resetPitchTimer() {
  stopPitchTimer();
  pitchSecondsLeft = 120;
  updateTimerDisplay();
  const btn = document.getElementById('pitchTimerStartBtn');
  if (btn) btn.textContent = 'Start';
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
      ? '⚡ Demo Completa cargada: Socio Guardián (640 pts), Carrito listo y Simulador en 210 socios (100% Vet).'
      : '⚡ Full Demo loaded: Guardian Member (640 pts), Demo Cart ready & Simulator at 210 guardians (100% Vet).'
  );
}

function getEffectiveShareUrl(s) {
  if (s.publicShareUrl && s.publicShareUrl.trim()) return s.publicShareUrl.trim();
  if (typeof window !== 'undefined' && /^https?:/i.test(window.location.href)) {
    return window.location.origin + window.location.pathname;
  }
  return 'https://galgos.cl/';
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

  const activeTab = s.pitchTab || 'thesis';
  const monthlyRev = computeMonthlyRevenue(s);
  const vetAllocated = Math.round(monthlyRev * 0.45);
  const vetCoverage = Math.min(100, Math.round((vetAllocated / COMMERCE.benchmarks.monthlyVetBaselineCLP) * 100));

  let tabHtml = '';

  if (activeTab === 'thesis') {
    tabHtml = `
      <div class="pitch-kpi-grid" style="margin-top:0;">
        <div class="pitch-box">
          <strong>35% → 65%</strong>
          <span>${lang === 'es' ? 'Meta Retención (FEP 2025)' : 'Retention Target (FEP 2025)'}</span>
        </div>
        <div class="pitch-box">
          <strong>30% Conv.</strong>
          <span>${lang === 'es' ? 'Asistentes → Mensual' : 'Attendee → Monthly'}</span>
        </div>
        <div class="pitch-box">
          <strong>${formatCLP(monthlyRev)}</strong>
          <span>MRR (${vetCoverage}% Vet)</span>
        </div>
      </div>

      <div class="grid-2" style="gap:14px; margin-bottom:14px;">
        <div class="member-subcard">
          <span class="micro-label" style="color:var(--coral-deep);">${lang === 'es' ? 'Diagnóstico del Problema' : 'Core Problem Diagnosis'}</span>
          <ul class="member-rules-list">
            <li><strong>500+</strong> ${lang === 'es' ? 'galgos abandonados al año tras carreras ilegales.' : 'greyhounds abandoned yearly after illegal racing.'}</li>
            <li><strong>+40%</strong> ${lang === 'es' ? 'ingresa con desnutrición severa o lesiones.' : 'arrive with severe malnutrition or track injuries.'}</li>
            <li><strong>65% pérdida anual</strong> ${lang === 'es' ? 'de donantes únicos (FEP 2025) → caja volátil.' : 'annual one-time donor churn (FEP 2025) → volatile cash.'}</li>
          </ul>
        </div>
        <div class="member-subcard">
          <span class="micro-label" style="color:var(--teal);">${lang === 'es' ? 'Motor de Retención + Lealtad v4.0-atelier' : 'Retention + Loyalty Engine v4.0-atelier'}</span>
          <ul class="member-rules-list">
            <li><strong>Escudo Mensual:</strong> $5k / $12k / $25k CLP (valor de un café diario).</li>
            <li><strong>Loyalty Guardrails:</strong> ${lang === 'es' ? '500 pts = $3k (mín. $20k, 1/pedido) o 1 Vacuna Solidaria.' : '500 pts = $3k ($20k min, 1/order) or 1 Solidarity Vaccine.'}</li>
            <li><strong>Merch PoC Lab:</strong> ${lang === 'es' ? 'Escandallo por lote + tech-packs exportables.' : 'Batch unit economics + exportable tech-packs.'}</li>
          </ul>
        </div>
      </div>

      <div class="member-subcard">
        <div class="micro-label" style="color:var(--teal); margin-bottom:8px;">${lang === 'es' ? 'Telemetría Completa de Sesión en Vivo' : 'Live Session Telemetry'}</div>
        <div style="display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; font-size:0.8rem; color:var(--text-secondary);">
          <div>• <strong>Guardians:</strong> ${s.subscribers}</div>
          <div>• <strong>One-Time:</strong> ${s.oneTimeDonationsCount} (${formatCompactCLP(s.oneTimeTotalCLP)})</div>
          <div>• <strong>Points:</strong> ${s.loyalty.points} pts (${s.loyalty.ledger.length} mov.)</div>
          <div>• <strong>QR Check-ins:</strong> ${s.loyalty.checkedInEventIds.length}</div>
          <div>• <strong>PoC Projects:</strong> ${s.pocProjects.length}</div>
          <div>• <strong>Alerts / Adopts:</strong> ${s.submissions.alerts.length} / ${s.submissions.adoptions.length}</div>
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

    const pocRows = s.pocProjects.map(p => {
      const e = computePocEconomics(p);
      return `
        <tr>
          <td><strong>${p.sku}</strong><br><small style="color:var(--text-muted);">${pick(p.supportName)}</small></td>
          <td>${p.batchQty} u.</td>
          <td>${formatCLP(p.unitCostCLP)}</td>
          <td>${formatCLP(p.retailCLP)}</td>
          <td style="color:var(--success); font-weight:700;">${e.marginPct}%</td>
          <td><strong>${formatCLP(e.netProfit)}</strong><br><small style="color:var(--teal);">~${e.surgeriesFunded} cirugías</small></td>
          <td><button type="button" class="btn btn-glass btn-sm" style="min-height:30px; padding:4px 10px;" data-pm-poc-md="${p.id}">.md</button></td>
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
          <small style="color:var(--teal); font-size:0.72rem;">${formatCompactCLP(totalCsrCLP)} pledged</small>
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
          <button type="button" class="btn btn-acid btn-sm" id="pmJumpLabBtn" style="min-height:32px;">${lang === 'es' ? 'Abrir Merch Lab 2.0 →' : 'Open Merch Lab 2.0 →'}</button>
        </div>
        <div style="overflow-x:auto;">
          <table class="poc-pitch-table">
            <thead>
              <tr>
                <th>SKU / Support</th><th>Batch</th><th>Unit Cost</th><th>PVP</th><th>Margin</th><th>Net Profit</th><th>Spec</th>
              </tr>
            </thead>
            <tbody>${pocRows}</tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    // Defense Room Tab + Phase 14 State Transfer & Live QR
    const shareUrl = getEffectiveShareUrl(s);
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=148x148&margin=6&data=${encodeURIComponent(shareUrl)}`;

    tabHtml = `
      <div class="pitch-timer-bar">
        <div>
          <span class="micro-label">${lang === 'es' ? 'Cronómetro Pitch Oral (< 2 Min · ENG1205-5) · Space / R' : 'Oral Pitch Countdown (< 2 Min · ENG1205-5) · Space / R'}</span>
          <strong id="pitchTimerDisplay" class="display-font" style="font-size:1.9rem; display:block; color:var(--teal);">${formatMMSS(pitchSecondsLeft)}</strong>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-primary btn-sm" id="pitchTimerStartBtn">${pitchTimerId ? 'Pause' : 'Start'}</button>
          <button type="button" class="btn btn-glass btn-sm" id="pitchTimerResetBtn">↺ 02:00</button>
        </div>
      </div>

      <div class="member-subcard" style="margin-bottom:14px;">
        <div class="micro-label" style="color:var(--teal); margin-bottom:8px;">${lang === 'es' ? 'Defensa Q&A · Respuestas Condicionales (ENG1205-5)' : 'Roundtable Q&A · Conditional Defense Cues'}</div>
        <div style="font-size:0.82rem; color:var(--text-secondary); display:grid; gap:8px;">
          <div><strong>1. What if donors hesitate to subscribe?</strong> → <em>If</em> they attend Bingo or buy a Run Free tee first, community trust lowers friction—starting at $5.000 CLP/mo (a daily coffee) with zero lock-in.</div>
          <div><strong>2. How do you prove veterinary sustainability?</strong> → <em>At 210 monthly guardians</em>, 45% of MRR covers 100% of the $1.102.500 CLP/mo clinical baseline—ending emergency program cuts.</div>
          <div><strong>3. Why involve municipal &amp; CSR partners?</strong> → <em>If</em> 5 local businesses co-sponsor Summer Bingo and Feb 1 Galgo-a-thon, event overhead drops near zero so 100% of proceeds fund rescues.</div>
          <div><strong>4. Do Loyalty Points erode foundation margins?</strong> → <em>No</em>—points use strict guardrails (500 pts = $3k coupon on $20k+ orders, 1/order, capped at ~6–12% effective cashback) on 57–70% margin merch, while offering 500-pt solidarity vaccine redemptions with zero cash leakage.</div>
        </div>
      </div>

      <div class="grid-2" style="gap:14px;">
        <div class="member-subcard">
          <div class="micro-label" style="color:var(--coral-deep); margin-bottom:8px;">${lang === 'es' ? 'Controles Demo & Transferencia (.json)' : 'Demo Controls & State Transfer (.json)'}</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <button type="button" class="btn btn-acid btn-sm" id="pmLoadFullDemoBtn">${lang === 'es' ? '⚡ Demo Completa (D)' : '⚡ Full Demo (D)'}</button>
            <button type="button" class="btn btn-primary btn-sm" id="pmJumpMemberBtn">${lang === 'es' ? 'Member Panel →' : 'Member Panel →'}</button>
            <button type="button" class="btn btn-glass btn-sm" id="pmJumpCartBtn">${lang === 'es' ? 'Concept Cart →' : 'Concept Cart →'}</button>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-glass btn-sm" id="pmExportStateBtn">${lang === 'es' ? '↓ Exportar .json' : '↓ Export .json'}</button>
            <button type="button" class="btn btn-glass btn-sm" id="pmImportStateBtn">${lang === 'es' ? '↑ Importar .json' : '↑ Import .json'}</button>
            <button type="button" class="btn btn-glass btn-sm" id="pmCleanResetBtn">${lang === 'es' ? '↺ Reset' : '↺ Reset'}</button>
            <input type="file" id="pmImportStateFile" accept="application/json,.json" style="display:none;" />
          </div>
        </div>

        <div class="member-subcard" style="display:flex; gap:12px; align-items:center; justify-content:space-between;">
          <div style="flex:1; min-width:0;">
            <div class="micro-label" style="color:var(--teal); margin-bottom:6px;">${lang === 'es' ? 'QR Audiencia (Deploy Público)' : 'Live Audience QR (Public Deploy)'}</div>
            <input id="pmShareUrlInput" type="url" value="${shareUrl}" placeholder="https://tu-sitio.netlify.app"
              style="width:100%; padding:7px 10px; font-size:0.76rem; border-radius:10px; border:1px solid var(--glass-border-strong); background:#FFFFFF; margin-bottom:8px;" />
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-glass btn-sm" id="pmSaveShareUrlBtn" style="min-height:30px; font-size:0.74rem;">${lang === 'es' ? 'Actualizar QR' : 'Update QR'}</button>
              <button type="button" class="btn btn-glass btn-sm" id="pmCopyShareUrlBtn" style="min-height:30px; font-size:0.74rem;">${lang === 'es' ? 'Copiar URL' : 'Copy URL'}</button>
            </div>
          </div>
          <div style="flex-shrink:0; background:#FFFFFF; padding:6px; border-radius:12px; border:1px solid var(--glass-border); text-align:center;">
            <img id="pmQrImg" src="${qrSrc}" alt="QR Code" width="104" height="104" style="display:block; border-radius:6px;"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div style="display:none; width:104px; height:104px; align-items:center; justify-content:center; font-size:0.7rem; color:var(--text-muted); padding:6px;">
              Offline Mode
            </div>
          </div>
        </div>
      </div>
    `;
  }

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; padding-right:34px;">
      <div>
        <span class="badge-pill coral">${lang === 'es' ? 'Pitch Mode 2.0 · Deck Ejecutivo (v4.0-atelier)' : 'Pitch Mode 2.0 · Executive Deck (v4.0-atelier)'}</span>
        <h2 style="font-size:1.55rem; margin:8px 0 4px;">${lang === 'es' ? 'Presentación Estratégica — Fundación Galgos Chile' : 'Executive Strategy Deck — Fundación Galgos Chile'}</h2>
      </div>
      <span class="micro-label" style="margin-top:6px;">Keys: P · 1–4 · Space · D · Esc</span>
    </div>

    <div class="pill-bar" style="margin:14px 0 18px;">
      <button type="button" class="pill-btn ${activeTab === 'thesis' ? 'active' : ''}" data-pm-tab="thesis">${lang === 'es' ? '1. Tesis e Impacto' : '1. Thesis & Impact'}</button>
      <button type="button" class="pill-btn ${activeTab === 'simulator' ? 'active' : ''}" data-pm-tab="simulator">${lang === 'es' ? '2. Simulador 12m' : '2. Financial Simulator'}</button>
      <button type="button" class="pill-btn ${activeTab === 'smart' ? 'active' : ''}" data-pm-tab="smart">${lang === 'es' ? '3. Verano & PoC Merch' : '3. SMART & PoC Merch'}</button>
      <button type="button" class="pill-btn ${activeTab === 'defense' ? 'active' : ''}" data-pm-tab="defense">${lang === 'es' ? '4. Sala de Defensa' : '4. Defense Room'}</button>
    </div>

    <div>${tabHtml}</div>

    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:16px; padding-top:12px; border-top:1px solid var(--glass-border);">
      <span class="micro-label">ENG1205-5 · Universidad de O'Higgins</span>
      <button type="button" class="btn btn-primary btn-sm" id="closePitchBtn">${lang === 'es' ? 'Volver a Vista Donante' : 'Return to Donor View'}</button>
    </div>
  `;

  if (activeTab === 'simulator') {
    renderExecutiveSimulator(document.getElementById('pmExecutiveSimMount'));
  }

  body.querySelectorAll('[data-pm-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.update(st => { st.pitchTab = btn.dataset.pmTab; });
    });
  });

  body.querySelectorAll('[data-pm-poc-md]').forEach(btn => {
    btn.addEventListener('click', () => {
      const poc = store.get().pocProjects.find(x => x.id === btn.dataset.pmPocMd);
      if (poc) exportPocMarkdown(poc);
    });
  });

  document.getElementById('pmJumpLabBtn')?.addEventListener('click', () => {
    stopPitchTimer();
    closeOverlay('pitchModal');
    store.update(st => { st.activeStudioTab = 'merchlab'; });
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('pmLoadFullDemoBtn')?.addEventListener('click', loadFullExecutiveDemo);
  document.getElementById('pmJumpMemberBtn')?.addEventListener('click', () => {
    stopPitchTimer();
    closeOverlay('pitchModal');
    openOverlay('memberModal');
  });
  document.getElementById('pmJumpCartBtn')?.addEventListener('click', () => {
    stopPitchTimer();
    closeOverlay('pitchModal');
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
        showToast(lang === 'es' ? '✓ Estado .json importado correctamente.' : '✓ State .json imported successfully.');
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

  document.getElementById('pitchTimerStartBtn')?.addEventListener('click', togglePitchTimer);
  document.getElementById('pitchTimerResetBtn')?.addEventListener('click', resetPitchTimer);

  document.getElementById('closePitchBtn')?.addEventListener('click', () => {
    stopPitchTimer();
    closeOverlay('pitchModal');
  });
}

export function initPitchMode() {
  onOverlayClose((id) => { if (id === 'pitchModal') stopPitchTimer(); });
  document.getElementById('pitchModeBtn')?.addEventListener('click', () => {
    renderPitchSheet();
    openOverlay('pitchModal');
  });
  document.getElementById('footerPitchBtn')?.addEventListener('click', () => {
    renderPitchSheet();
    openOverlay('pitchModal');
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey || e.altKey) return;

    const key = e.key.toLowerCase();
    const modal = document.getElementById('pitchModal');
    const isOpen = Boolean(modal?.classList.contains('open'));

    if (key === 'p') {
      if (isOpen) { stopPitchTimer(); closeOverlay('pitchModal'); }
      else { renderPitchSheet(); openOverlay('pitchModal'); }
      return;
    }

    if (!isOpen) return;

    const tabMap = { '1': 'thesis', '2': 'simulator', '3': 'smart', '4': 'defense' };
    if (tabMap[key]) {
      store.update(st => { st.pitchTab = tabMap[key]; });
      return;
    }

    if (e.code === 'Space') {
      e.preventDefault();
      if (store.get().pitchTab !== 'defense') {
        store.update(st => { st.pitchTab = 'defense'; });
      }
      togglePitchTimer();
      return;
    }

    if (key === 'r') {
      resetPitchTimer();
      return;
    }

    if (key === 'd') {
      loadFullExecutiveDemo();
    }
  });
}
