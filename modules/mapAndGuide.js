import { FOUNDATION } from '../data/foundation.js';
import { SVGS } from '../assets/svgs.js';
import { store } from '../core/store.js';
import { getLang, pick } from '../core/i18n.js';
import { openOverlay, showToast, bindClickableRowKeyboard } from '../core/ui.js';

let _mgLastLang = null;

function mountBilingualSvgs() {
  const mapSlot = document.getElementById('chileMapSvgSlot');
  if (mapSlot) {
    mapSlot.innerHTML = SVGS.chileMap;
    mapSlot.querySelectorAll('[data-region-poly]').forEach(poly => {
      poly.addEventListener('click', () => {
        store.update(st => { st.selectedRegionId = poly.dataset.regionPoly; });
      });
    });
    mapSlot.querySelectorAll('[data-region-node]').forEach(node => {
      node.addEventListener('click', () => {
        store.update(st => { st.selectedRegionId = node.dataset.regionNode; });
      });
    });
  }

  const beforeSlot = document.getElementById('baBeforeLayer');
  const afterSlot = document.getElementById('baAfterLayer');
  if (beforeSlot) beforeSlot.innerHTML = SVGS.beforeScene;
  if (afterSlot) afterSlot.innerHTML = SVGS.afterScene;
}

export function renderMapAndGuide() {
  const s = store.get();
  const lang = getLang();

  if (_mgLastLang !== lang) {
    mountBilingualSvgs();
    _mgLastLang = lang;
  }

  const region = FOUNDATION.regions.find(r => r.id === s.selectedRegionId) || FOUNDATION.regions[2];
  const pillsEl = document.getElementById('regionPills');
  if (pillsEl) {
    pillsEl.innerHTML = FOUNDATION.regions.map(r => {
      const active = r.id === region.id;
      return `
      <button type="button" class="pill-btn ${active ? 'active' : ''}" data-region-pill="${r.id}" aria-pressed="${active}">
        ${r.short}
      </button>
    `;
    }).join('');

    pillsEl.querySelectorAll('[data-region-pill]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.update(st => { st.selectedRegionId = btn.dataset.regionPill; });
      });
    });
  }

  const badgeEl = document.getElementById('regionBadge');
  if (badgeEl) {
    badgeEl.textContent = pick(region.badge);
    badgeEl.className = region.urgent ? 'status-chip' : 'section-kicker';
  }
  document.getElementById('regionTitle').textContent = pick(region.name);
  document.getElementById('regionDesc').textContent = pick(region.desc);
  document.getElementById('regionRescues').textContent = region.rescues;
  document.getElementById('regionFosters').textContent = String(region.fosters);
  document.getElementById('regionVets').textContent = String(region.vets);
  document.getElementById('regionRuc').textContent = String(region.ruc);

  document.querySelectorAll('[data-region-poly]').forEach(poly => {
    poly.classList.toggle('active', poly.dataset.regionPoly === region.id);
  });
  document.querySelectorAll('[data-region-node]').forEach(g => {
    const active = g.dataset.regionNode === region.id;
    g.classList.toggle('active', active);
    const dot = g.querySelector('.hub-dot');
    if (dot) dot.setAttribute('r', active ? '9' : '6.5');
  });

  const hIdx = s.selectedHotspotIdx;
  const h = FOUNDATION.anatomyHotspots[hIdx] || FOUNDATION.anatomyHotspots[0];
  document.querySelectorAll('[data-hotspot]').forEach(node => {
    const active = Number(node.dataset.hotspot) === hIdx;
    node.classList.toggle('active', active);
    node.setAttribute('aria-pressed', String(active));
  });

  const infoEl = document.getElementById('anatomyReadout');
  if (infoEl) {
    infoEl.innerHTML = `
      <span class="micro-label" style="color:var(--teal);">${lang === 'es' ? 'Punto Clínico' : 'Care Point'} ${h.num} / 5</span>
      <h4 style="font-size:1.06rem; margin:4px 0 6px; color:var(--text-primary);">${pick(h.title)}</h4>
      <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:12px;">${pick(h.body)}</p>
      <a href="${h.ctaHref}" class="btn btn-glass btn-sm">${pick(h.ctaLabel)}</a>
    `;
  }

  applyBeforeAfterPosition(s.baSliderPct);
}

function applyBeforeAfterPosition(pct) {
  const after = document.getElementById('baAfterLayer');
  const div = document.getElementById('baDividerLine');
  const knob = document.getElementById('baKnobHandle');
  const range = document.getElementById('baRangeInput');
  if (after) after.style.clipPath = `inset(0 0 0 ${pct}%)`;
  if (div) div.style.left = `${pct}%`;
  if (knob) knob.style.left = `${pct}%`;
  if (range && Number(range.value) !== pct) range.value = String(pct);
}

export function initMapAndGuide() {
  mountBilingualSvgs();
  _mgLastLang = getLang();

  const anatomySlot = document.getElementById('anatomySvgSlot');
  if (anatomySlot) {
    anatomySlot.innerHTML = SVGS.anatomy;
    anatomySlot.querySelectorAll('[data-hotspot]').forEach(node => {
      const selectHotspot = () => {
        store.update(st => { st.selectedHotspotIdx = Number(node.dataset.hotspot); });
      };
      node.addEventListener('click', selectHotspot);
      bindClickableRowKeyboard(node, selectHotspot);
    });
  }

  const range = document.getElementById('baRangeInput');
  if (range) {
    range.addEventListener('input', (e) => applyBeforeAfterPosition(Number(e.target.value)));
    range.addEventListener('change', (e) => store.updateSilent(st => { st.baSliderPct = Number(e.target.value); }));
  }

  document.getElementById('regionFosterBtn')?.addEventListener('click', () => openOverlay('fosterModal'));
  document.getElementById('regionAlertBtn')?.addEventListener('click', () => {
    const s = store.get();
    const reg = FOUNDATION.regions.find(r => r.id === s.selectedRegionId);
    const locInp = document.getElementById('alertLocation');
    if (locInp && reg) locInp.value = reg.short;
    openOverlay('dangerAlertModal');
    showToast(getLang() === 'es' ? `Alerta pre-llenada para ${reg?.short || 'Chile'}` : `Alert location pre-filled for ${reg?.short || 'Chile'}`);
  });
}
