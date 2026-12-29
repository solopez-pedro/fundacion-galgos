import { COMMERCE } from '../data/commerce.js';
import { store } from '../core/store.js';
import { getLang, pick } from '../core/i18n.js';
import { formatCLP, formatCompactCLP, bindClickableRowKeyboard } from '../core/ui.js';
import { computeMonthlyRevenue } from '../core/pitchMode.js';

function buildDonutInto(slicesId, legendId, pctId, lblId, totalRev, selectedIdx) {
  const r = 64;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const slicesEl = document.getElementById(slicesId);
  const legendEl = document.getElementById(legendId);
  if (!slicesEl || !legendEl) return;

  slicesEl.innerHTML = '';
  legendEl.innerHTML = '';

  COMMERCE.allocation.forEach((item, idx) => {
    const dash = (item.pct / 100) * circ;
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '90'); circle.setAttribute('cy', '90'); circle.setAttribute('r', String(r));
    circle.setAttribute('fill', 'none');
    circle.setAttribute('stroke', item.color);
    circle.setAttribute('stroke-width', idx === selectedIdx ? '28' : '22');
    circle.setAttribute('stroke-dasharray', `${dash} ${circ - dash}`);
    circle.setAttribute('stroke-dashoffset', String(-offset));
    circle.setAttribute('transform', 'rotate(-90 90 90)');
    circle.style.cursor = 'pointer';
    circle.addEventListener('click', () => { store.update(st => { st.selectedDonutIdx = idx; }); });
    slicesEl.appendChild(circle);
    offset += dash;

    const isSelected = idx === selectedIdx;
    const row = document.createElement('div');
    row.className = 'legend-row' + (isSelected ? ' active' : '');
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');
    row.setAttribute('aria-pressed', String(isSelected));
    row.innerHTML = `
      <span class="flex-row gap-xs">
        <span class="dot" data-dot-tone="${item.id}"></span>
        <span>${pick(item.label)} (${item.pct}%)</span>
      </span>
      <strong class="tabular-nums" style="color:var(--text-primary);">${formatCLP(totalRev * item.pct / 100)}</strong>
    `;
    const selectSlice = () => { store.update(st => { st.selectedDonutIdx = idx; }); };
    row.addEventListener('click', selectSlice);
    bindClickableRowKeyboard(row, selectSlice);
    legendEl.appendChild(row);
  });

  const active = COMMERCE.allocation[selectedIdx] || COMMERCE.allocation[0];
  const pctEl = document.getElementById(pctId);
  const lblEl = document.getElementById(lblId);
  if (pctEl) pctEl.textContent = `${active.pct}%`;
  if (lblEl) lblEl.textContent = pick(active.label);
}

// Public Donor View: Clean Open-Book Transparency
export function renderSimulator() {
  const s = store.get();
  const fullBudget = COMMERCE.benchmarks.fullCoverageBudgetCLP;

  buildDonutInto('pubDonutSlices', 'pubDonutLegend', 'pubDonutPct', 'pubDonutLbl', fullBudget, s.selectedDonutIdx);

  const active = COMMERCE.allocation[s.selectedDonutIdx] || COMMERCE.allocation[0];
  const noteEl = document.getElementById('pubTransparencyHighlight');
  if (noteEl) {
    const details = {
      vet: {
        en: 'Covers surgeries, sighthound-safe propofol/isoflurane anesthesia, x-rays, bloodwork, and vaccines ($1.102.500 CLP/mo baseline).',
        es: 'Cubre cirugías, anestesia segura con propofol/isoflurano, radiografías, exámenes y vacunas ($1.102.500 CLP/mes base clínica).'
      },
      foster: {
        en: '100% of high-protein food, anti-slip Martingale collars, and winter coats for zero-cost foster families in Rancagua, Lampa, and nationwide.',
        es: '100% de alimento alto en proteína, collares Martingale y abrigos para familias temporales costo cero en Rancagua, Lampa y regiones.'
      },
      legal: {
        en: 'Supports Ley 21.020 Fiscalía RUC filings, rural rescue transfers, and educational workshops against illegal racing.',
        es: 'Sostiene denuncias RUC en Fiscalía bajo Ley 21.020, traslados de rescate rural y talleres comunitarios.'
      },
      digital: {
        en: 'Keeps recurring donation channels, quarterly open-book donor reports, and supporter benefits running transparently.',
        es: 'Mantiene canales de aporte seguro, reportes trimestrales a libro abierto y gestión de beneficios para socios.'
      }
    };
    noteEl.innerHTML = `
      <span class="micro-label" style="color:var(--teal);">${pick(active.label)} · ${active.pct}%</span>
      <p style="font-size:0.86rem; color:var(--text-secondary); margin-top:4px;">${pick(details[active.id] || details.vet)}</p>
    `;
  }
}

// Executive Impact Deck (Tab 2): Interactive 50->500 Financial Simulator & 12-Month Curve
export function renderExecutiveSimulator(container) {
  if (!container) return;
  const s = store.get();
  const lang = getLang();
  const subs = s.simSubscribers;
  const monthlyRev = computeMonthlyRevenue(s);

  const vetAllocated = monthlyRev * 0.45;
  const vetPct = Math.min(100, Math.round((vetAllocated / COMMERCE.benchmarks.monthlyVetBaselineCLP) * 100));
  const dogsRehab = Math.round((monthlyRev / 12000) * 0.21);
  const status = vetPct >= 100
    ? (lang === 'es' ? 'Cero Recortes ✓' : 'Zero Program Cuts ✓')
    : vetPct >= 63
      ? (lang === 'es' ? 'Estabilizando' : 'Stabilizing')
      : (lang === 'es' ? 'Riesgo Alto' : 'High Risk');

  container.innerHTML = `
    <div class="sim-header-bar">
      <div>
        <span class="micro-label">${lang === 'es' ? 'Socios Mensuales Simulados' : 'Simulated Monthly Donors'}</span>
        <div style="display:flex; align-items:baseline; gap:10px; margin-top:2px;">
          <strong class="display-font" style="font-size:2rem; color:var(--teal);">${subs}</strong>
          <span style="font-size:0.84rem; color:var(--text-muted);">${lang === 'es' ? 'donantes mensuales activos' : 'active monthly donors'}</span>
        </div>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="btn btn-glass btn-sm" data-pm-preset="85" aria-pressed="${subs === 85}">${lang === 'es' ? 'Base (85)' : 'Baseline (85)'}</button>
        <button type="button" class="btn btn-glass btn-sm" data-pm-preset="128" aria-pressed="${subs === 128}">+50% (128)</button>
        <button type="button" class="btn btn-glass btn-sm" data-pm-preset="210" aria-pressed="${subs === 210}">100% Vet (210)</button>
        <button type="button" class="btn btn-acid btn-sm" data-pm-preset="380" aria-pressed="${subs === 380}">${lang === 'es' ? 'Meta 12m (380)' : '12m Goal (380)'}</button>
      </div>
    </div>

    <input type="range" id="pmSimSlider" class="sim-slider" min="50" max="500" value="${subs}" aria-label="${lang === 'es' ? 'Socios mensuales simulados' : 'Simulated monthly donors'}" />

    <div class="sim-kpis" style="margin-bottom:16px;">
      <div class="sim-kpi"><strong>${formatCLP(monthlyRev)}</strong><span>${lang === 'es' ? 'Base Mensual Predecible' : 'Predictable Monthly Funding'}</span></div>
      <div class="sim-kpi"><strong>${vetPct}%</strong><span>${formatCompactCLP(vetAllocated)} / $1.10M ${lang === 'es' ? 'base vet' : 'vet'}</span></div>
      <div class="sim-kpi"><strong>${dogsRehab} / ${lang === 'es' ? 'año' : 'yr'}</strong><span>${lang === 'es' ? 'Galgos Rehab.' : 'Galgos Funded'}</span></div>
      <div class="sim-kpi"><strong>${status}</strong><span>${lang === 'es' ? 'Estabilidad' : 'Stability'}</span></div>
    </div>

    <div class="grid-2" style="gap:16px;">
      <div style="background:var(--bg-soft); border:1px solid var(--glass-border); border-radius:var(--radius-md); padding:16px;">
        <span class="micro-label" style="color:var(--teal);">${lang === 'es' ? 'Asignación Mensual CLP' : 'Monthly CLP Allocation'}</span>
        <div class="donut-wrap" style="margin-top:10px;">
          <svg width="160" height="160" viewBox="0 0 180 180">
            <circle cx="90" cy="90" r="64" fill="none" stroke="rgba(9,33,41,0.08)" stroke-width="22"/>
            <g id="pmDonutSlices"></g>
            <text x="90" y="86" text-anchor="middle" fill="#092129" font-size="16" font-weight="700" id="pmDonutPct">45%</text>
            <text x="90" y="104" text-anchor="middle" fill="#0B585B" font-size="10" font-weight="600" id="pmDonutLbl">${lang === 'es' ? 'Vet y Rehab' : 'Vet &amp; Rehab'}</text>
          </svg>
          <div class="donut-legend" id="pmDonutLegend"></div>
        </div>
      </div>

      <div style="background:var(--bg-soft); border:1px solid var(--glass-border); border-radius:var(--radius-md); padding:16px;">
        <span class="micro-label" style="color:var(--coral-deep);">${lang === 'es' ? 'Proyección 12m · 65% Socios vs 35% Único' : '12-Mo Cash Flow · 65% Monthly vs 35% One-Time'}</span>
        <div class="chart-readout-bar" id="pmChartReadout" style="margin-top:8px;"></div>
        <svg viewBox="0 0 468 192" style="width:100%; height:auto;">
          <defs>
            <linearGradient id="pmSubGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0D9D9C" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#C4F052" stop-opacity="0.04"/>
            </linearGradient>
          </defs>
          <g id="pmYAxisLabels"></g>
          <path id="pmSubArea" fill="url(#pmSubGrad)"/>
          <path id="pmSubLine" fill="none" stroke="#0B585B" stroke-width="3.2" stroke-linecap="round"/>
          <path id="pmOneLine" fill="none" stroke="#D9551E" stroke-width="2.4" stroke-dasharray="6 5"/>
          <g id="pmAreaPoints"></g>
          <g fill="#56707B" font-size="10" font-weight="600" text-anchor="middle">
            <text x="56" y="184">M1</text><text x="127" y="184">M3</text><text x="199" y="184">M5</text>
            <text x="270" y="184">M7</text><text x="341" y="184">M9</text><text x="413" y="184">M11</text><text x="448" y="184">M12</text>
          </g>
        </svg>
      </div>
    </div>
  `;

  buildDonutInto('pmDonutSlices', 'pmDonutLegend', 'pmDonutPct', 'pmDonutLbl', monthlyRev, s.selectedDonutIdx);
  renderPitchAreaChart(monthlyRev, s.selectedChartMonth);

  document.getElementById('pmSimSlider')?.addEventListener('input', (e) => {
    store.update(st => { st.simSubscribers = Number(e.target.value); });
  });
  container.querySelectorAll('[data-pm-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.update(st => { st.simSubscribers = Number(btn.dataset.pmPreset); });
    });
  });
}

function renderPitchAreaChart(monthlyRev, activeMonthIdx) {
  const pointsLayer = document.getElementById('pmAreaPoints');
  const readoutBar = document.getElementById('pmChartReadout');
  if (!pointsLayer) return;

  const lang = getLang();
  const oneWaves = [0.68, 0.44, 0.34, 0.56, 0.38, 0.30, 0.48, 0.32, 0.40, 0.28, 0.62, 0.36];
  const subSeries = [];
  const oneSeries = [];

  for (let m = 0; m < 12; m++) {
    subSeries.push(Math.round(monthlyRev * (0.72 + 0.52 * (m / 11))));
    oneSeries.push(Math.round(Math.max(480000, monthlyRev * 0.58 * oneWaves[m] + 220000)));
  }

  const maxVal = Math.max(2500000, ...subSeries, ...oneSeries) * 1.12;
  const topY = 18, botY = 166, leftX = 56, rightX = 448;
  const stepX = (rightX - leftX) / 11;

  const yAxisEl = document.getElementById('pmYAxisLabels');
  if (yAxisEl) {
    yAxisEl.innerHTML = [0, 0.33, 0.66, 1].map(t => {
      const val = maxVal * t;
      const y = botY - t * (botY - topY);
      return `
        <line x1="${leftX}" y1="${y.toFixed(1)}" x2="${rightX}" y2="${y.toFixed(1)}" stroke="rgba(9,33,41,0.09)" stroke-width="1"/>
        <text x="${leftX - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#56707B" font-size="10" font-weight="600">${formatCompactCLP(val)}</text>
      `;
    }).join('');
  }

  const mapY = (v) => botY - (v / maxVal) * (botY - topY);
  const subPts = subSeries.map((v, i) => `${(leftX + i * stepX).toFixed(1)},${mapY(v).toFixed(1)}`);
  const onePts = oneSeries.map((v, i) => `${(leftX + i * stepX).toFixed(1)},${mapY(v).toFixed(1)}`);

  const subLine = 'M ' + subPts.join(' L ');
  document.getElementById('pmSubLine')?.setAttribute('d', subLine);
  document.getElementById('pmSubArea')?.setAttribute('d', `${subLine} L ${rightX},${botY} L ${leftX},${botY} Z`);
  document.getElementById('pmOneLine')?.setAttribute('d', 'M ' + onePts.join(' L '));

  const mIdx = Math.max(0, Math.min(11, activeMonthIdx ?? 11));
  if (readoutBar) {
    const gap = subSeries[mIdx] - oneSeries[mIdx];
    const monthlyLbl = lang === 'es' ? '65% Socios:' : '65% Monthly:';
    const oneLbl = lang === 'es' ? '35% Único:' : '35% One-Time:';
    readoutBar.innerHTML = `
      <span><strong>M${mIdx + 1}</strong></span>
      <span>${monthlyLbl} <strong style="color:var(--teal);">${formatCompactCLP(subSeries[mIdx])}</strong></span>
      <span>${oneLbl} <strong style="color:var(--coral-deep);">${formatCompactCLP(oneSeries[mIdx])}</strong></span>
      <span>+${formatCompactCLP(gap)}</span>
    `;
  }

  pointsLayer.innerHTML = '';
  for (let i = 0; i < 12; i++) {
    const cx = leftX + i * stepX;
    const cySub = mapY(subSeries[i]);
    const isAct = i === mIdx;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.style.cursor = 'pointer';
    const hit = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    hit.setAttribute('x', String(cx - stepX / 2)); hit.setAttribute('y', String(topY));
    hit.setAttribute('width', String(stepX)); hit.setAttribute('height', String(botY - topY));
    hit.setAttribute('fill', 'transparent');
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', cx.toFixed(1)); dot.setAttribute('cy', cySub.toFixed(1));
    dot.setAttribute('r', isAct ? '5.5' : '3.2');
    dot.setAttribute('fill', isAct ? '#0B585B' : '#0D9D9C');
    dot.setAttribute('stroke', '#FFFFFF'); dot.setAttribute('stroke-width', '2');
    const pickM = () => { if (store.get().selectedChartMonth !== i) store.update(st => { st.selectedChartMonth = i; }); };
    g.addEventListener('click', pickM);
    g.appendChild(hit); g.appendChild(dot);
    pointsLayer.appendChild(g);
  }
}

export function initSimulator() {
  // Public donut clicks are bound dynamically in buildDonutInto()
}
