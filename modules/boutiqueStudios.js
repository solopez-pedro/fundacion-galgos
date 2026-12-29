import { COMMERCE } from '../data/commerce.js';
import { computeOrderPoints } from '../data/loyalty.js';
import { addToCart } from './cartConcept.js';
import { SVGS } from '../assets/svgs.js';
import { store } from '../core/store.js';
import { getLang, pick } from '../core/i18n.js';
import { formatCLP, openOverlay, closeOverlay, showToast, syncTablistAria, bindTablistKeyboard, bindClickableRowKeyboard } from '../core/ui.js';

const LEGACY_HEX_MAP = {
  '#0C5A5C': '#0B585B',
  '#EE6C35': '#D9551E',
  '#EA662E': '#D9551E',
  '#C7F25A': '#C4F052',
  '#0EA5A4': '#0D9D9C'
};

function normalizeSwatchHex(hex) {
  if (!hex) return 'none';
  return LEGACY_HEX_MAP[String(hex).toUpperCase()] || hex;
}

const DOG_TONES = [
  { id: 'fawn', label: { en: 'Fawn', es: 'Leonado' }, body: '#CFA06E', legs: '#B48454' },
  { id: 'black', label: { en: 'Obsidian', es: 'Negro' }, body: '#242D35', legs: '#161C22' },
  { id: 'brindle', label: { en: 'Brindle', es: 'Atigrado' }, body: '#926341', legs: '#734B2F' },
  { id: 'cream', label: { en: 'Cream', es: 'Crema' }, body: '#E7E0D3', legs: '#CFC6B4' }
];

const COAT_SWATCHES = [
  { hex: '#0B585B', name: 'Petrol Teal' },
  { hex: '#D9551E', name: 'Warm Coral' },
  { hex: '#7A3B52', name: 'Plum Berry' },
  { hex: 'none', name: 'None' }
];

const COLLAR_SWATCHES = [
  { hex: '#D9551E', name: 'Warm Coral' },
  { hex: '#C4F052', name: 'Acid Lime' },
  { hex: '#0D9D9C', name: 'Bright Aqua' }
];

const SNOOD_SWATCHES = [
  { hex: '#C4F052', name: 'Acid Lime' },
  { hex: '#0B585B', name: 'Petrol Teal' },
  { hex: 'none', name: 'None' }
];

function openProductQuickView(productId) {
  const s = store.get();
  const lang = getLang();
  const p = COMMERCE.products.find(x => x.id === productId);
  if (!p) return;

  const showDisc = s.memberDiscountActive || s.previewMemberPrices;
  const displayPrice = showDisc ? Math.round(p.price * 0.85) : p.price;
  const body = document.getElementById('productModalBody');
  if (!body) return;

  body.innerHTML = `
    <span class="section-kicker">${pick(p.tag)} · ${lang === 'es' ? 'Guía de Tallas' : 'Sighthound Size Guide'}</span>
    <div style="display:flex; justify-content:center; padding:14px 0;">
      ${SVGS.productArt(p.id)}
    </div>
    <h2 style="font-size:1.55rem; margin-bottom:6px;">${pick(p.name)}</h2>
    <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:14px;">${pick(p.desc)}</p>
    <div class="member-subcard" style="margin-bottom:18px; font-size:0.86rem; color:var(--text-secondary);">
      <strong style="color:var(--teal); display:block; margin-bottom:4px;">${lang === 'es' ? 'Calce Especializado para Galgos' : 'Sighthound Fit & Sizing'}</strong>
      ${pick(p.sizeGuide)}
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div>
        ${showDisc ? `<span class="price-strike">${formatCLP(p.price)}</span>` : ''}
        <strong class="tabular-nums" style="font-size:1.3rem; color:var(--teal);">${formatCLP(displayPrice)}</strong>
        <span class="prod-pts-tag" style="margin-left:8px;">+${computeOrderPoints(displayPrice, s).earned} pts</span>
      </div>
      <button type="button" class="btn btn-primary" id="qvAddBtn">
        ${lang === 'es' ? '+ Agregar a la Bolsa' : '+ Add to Rescue Bag'}
      </button>
    </div>
  `;

  document.getElementById('qvAddBtn')?.addEventListener('click', () => {
    addToCart({
      id: p.id,
      name: pick(p.name),
      price: p.price,
      unitsPerItem: p.id === 'p8' ? 3 : 1
    });
    closeOverlay('productModal');
  });

  openOverlay('productModal');
}

const STUDIO_TAB_MAP = {
  tabStudioLab: 'merchlab',
  tabStudioDress: 'dress',
  tabStudioPocs: 'pocs'
};

export function renderBoutiqueAndStudios() {
  const s = store.get();
  const lang = getLang();

  // 1. Studio 3-Tab Switcher (Merch Designer 2.0 | Dress Your Galgo | Saved PoCs)
  const tab = s.activeStudioTab || 'merchlab';
  const studioTabs = [
    document.getElementById('tabStudioLab'),
    document.getElementById('tabStudioDress'),
    document.getElementById('tabStudioPocs')
  ];
  syncTablistAria(studioTabs, btn => STUDIO_TAB_MAP[btn.id] === tab);
  document.getElementById('panelStudioLab')?.classList.toggle('hidden', tab !== 'merchlab');
  document.getElementById('panelStudioDress')?.classList.toggle('hidden', tab !== 'dress');
  document.getElementById('panelStudioPocs')?.classList.toggle('hidden', tab !== 'pocs');

  // --- Studio B: Dress Your Galgo Fit Studio ---
  const ds = {
    ...s.dressStudio,
    coat: normalizeSwatchHex(s.dressStudio.coat),
    collar: normalizeSwatchHex(s.dressStudio.collar),
    snood: normalizeSwatchHex(s.dressStudio.snood)
  };
  const dressPreview = document.getElementById('dressSvgSlot');
  if (dressPreview) dressPreview.innerHTML = SVGS.dressStudioPreview(ds);

  const dressSummary = document.getElementById('dressComboSummary');
  if (dressSummary) {
    const parts = [
      `${lang === 'es' ? 'Abrigo' : 'Coat'}: ${ds.coatName}`,
      `Martingale: ${ds.collarName}`,
      `Snood: ${ds.snoodName}`
    ];
    dressSummary.textContent = parts.join(' · ');
  }

  const dressSwatchKey = (hex) => ({
    '#0B585B': 'teal',
    '#D9551E': 'coral',
    '#7A3B52': 'plum',
    '#C4F052': 'acid',
    '#0D9D9C': 'aqua',
    'NONE': 'none'
  }[String(hex || 'none').toUpperCase()] || 'none');

  const dogToneEl = document.getElementById('dressDogSwatches');
  if (dogToneEl) {
    dogToneEl.innerHTML = DOG_TONES.map(t => {
      const act = t.id === ds.dogTone;
      return `
      <button type="button" class="swatch-dot ${act ? 'active' : ''}" aria-pressed="${act}"
              data-swatch="${t.id}" title="${pick(t.label)}" aria-label="${pick(t.label)}" data-dog-tone="${t.id}"></button>
    `;
    }).join('');
    dogToneEl.querySelectorAll('[data-dog-tone]').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = DOG_TONES.find(t => t.id === btn.dataset.dogTone);
        if (!picked) return;
        store.update(st => {
          st.dressStudio.dogTone = picked.id;
          st.dressStudio.dogBody = picked.body;
          st.dressStudio.dogLegs = picked.legs;
        });
      });
    });
  }

  const bindSwatches = (elId, arr, currentHex, keyHex, keyName) => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = arr.map(c => {
      const act = c.hex === currentHex;
      return `
      <button type="button" class="swatch-dot ${act ? 'active' : ''} ${c.hex === 'none' ? 'swatch-none' : ''}" aria-pressed="${act}"
              data-swatch="${dressSwatchKey(c.hex)}" title="${c.name}" aria-label="${c.name}" data-sw-hex="${c.hex}">
        ${c.hex === 'none' ? '∅' : ''}
      </button>
    `;
    }).join('');
    el.querySelectorAll('[data-sw-hex]').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = arr.find(x => x.hex === btn.dataset.swHex);
        if (!picked) return;
        store.update(st => {
          st.dressStudio[keyHex] = picked.hex;
          st.dressStudio[keyName] = picked.name;
        });
      });
    });
  };
  bindSwatches('dressCoatSwatches', COAT_SWATCHES, ds.coat, 'coat', 'coatName');
  bindSwatches('dressCollarSwatches', COLLAR_SWATCHES, ds.collar, 'collar', 'collarName');
  bindSwatches('dressSnoodSwatches', SNOOD_SWATCHES, ds.snood, 'snood', 'snoodName');

  // Dynamic kit pricing based on selected pieces
  const kitPrice = (ds.coat !== 'none' ? 24900 : 0) + 14900 + (ds.snood !== 'none' ? 9900 : 0) - (ds.coat !== 'none' && ds.snood !== 'none' ? 10800 : 0);
  const addKitBtn = document.getElementById('addCustomKitBtn');
  if (addKitBtn) {
    const kitShow = (s.memberDiscountActive || s.previewMemberPrices) ? Math.round(kitPrice * 0.85) : kitPrice;
    addKitBtn.textContent = lang === 'es'
      ? `Agregar Kit Personalizado (${formatCLP(kitShow)})`
      : `Add Custom Sighthound Kit (${formatCLP(kitShow)})`;
  }

  // 3. Member Pricing Preview Switch + Notice
  const discToggle = document.getElementById('previewDiscountCheck');
  const discStatus = document.getElementById('shopDiscountNote');
  if (discToggle) {
    discToggle.checked = s.memberDiscountActive || s.previewMemberPrices;
    discToggle.disabled = s.memberDiscountActive;
  }
  if (discStatus) {
    if (s.memberDiscountActive) {
      discStatus.textContent = lang === 'es'
        ? '15% OFF Guardián ACTIVO en tu bolsa ✓'
        : '15% Guardian Member OFF ACTIVE at checkout ✓';
      discStatus.style.color = 'var(--success-deep)';
    } else if (s.previewMemberPrices) {
      discStatus.textContent = lang === 'es'
        ? 'Previsualizando precios socio — activa plan Guardián ($12k) para aplicar en bolsa'
        : 'Previewing member prices — activate Guardian ($12k+) to apply at checkout';
      discStatus.style.color = 'var(--coral-deep)';
    } else {
      discStatus.textContent = '';
    }
  }

  // 4. Vector Product Catalog (8 SKUs, Zero Emojis, Clean Status Chips)
  document.querySelectorAll('[data-shop-filter]').forEach(btn => {
    const active = btn.dataset.shopFilter === s.shopFilter;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const grid = document.getElementById('boutiqueProductsGrid');
  if (grid) {
    const list = s.shopFilter === 'all'
      ? COMMERCE.products
      : COMMERCE.products.filter(p => p.cat === s.shopFilter);
    const showDisc = s.memberDiscountActive || s.previewMemberPrices;

    grid.innerHTML = list.map(p => {
      const displayPrice = showDisc ? Math.round(p.price * 0.85) : p.price;
      const isBundleException = p.cat === 'bundle';
      return `
        <article class="glass-card interactive product-card">
          <div class="product-stage" role="button" tabindex="0" data-qv-id="${p.id}" aria-label="${pick(p.name)} — ${lang === 'es' ? 'Ver guía de tallas' : 'View size guide'}">
            ${isBundleException ? `<span class="status-chip product-badge">${pick(p.tag)}</span>` : ''}
            ${SVGS.productArt(p.id)}
            <span class="size-hint-pill">${lang === 'es' ? 'Guía de tallas' : 'Size Guide'}</span>
          </div>
          <div class="product-body">
            <div>
              ${!isBundleException ? `<span class="micro-label text-teal" style="display:block; margin-bottom:2px;">${pick(p.tag)}</span>` : ''}
              <h3 style="font-size:1.02rem; margin-bottom:4px;">${pick(p.name)}</h3>
              <p style="font-size:0.82rem; color:var(--text-secondary);">${pick(p.desc)}</p>
            </div>
            <div>
              <div style="margin:10px 0; display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
                <div>
                  ${showDisc ? `<span class="price-strike">${formatCLP(p.price)}</span>` : ''}
                  <strong class="tabular-nums" style="font-size:1.06rem; color:var(--teal);">${formatCLP(displayPrice)}</strong>
                </div>
                <span class="prod-pts-tag">+${computeOrderPoints(displayPrice, s).earned} pts</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-add-prod="${p.id}">
                ${lang === 'es' ? '+ Agregar a la Bolsa' : '+ Add to Bag'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-qv-id]').forEach(el => {
      const openQv = () => openProductQuickView(el.dataset.qvId);
      el.addEventListener('click', openQv);
      bindClickableRowKeyboard(el, openQv);
    });
    grid.querySelectorAll('[data-add-prod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = COMMERCE.products.find(x => x.id === btn.dataset.addProd);
        if (!p) return;
        addToCart({
          id: p.id,
          name: pick(p.name),
          price: p.price,
          unitsPerItem: p.id === 'p8' ? 3 : 1
        });
      });
    });
  }
}

export function initBoutiqueAndStudios() {
  const studioTabs = [
    document.getElementById('tabStudioLab'),
    document.getElementById('tabStudioDress'),
    document.getElementById('tabStudioPocs')
  ];
  studioTabs.forEach(btn => {
    btn?.addEventListener('click', () => {
      store.update(st => { st.activeStudioTab = STUDIO_TAB_MAP[btn.id]; });
    });
  });
  bindTablistKeyboard(studioTabs, (nextTab) => {
    store.update(st => { st.activeStudioTab = STUDIO_TAB_MAP[nextTab.id]; });
  });

  document.getElementById('addCustomKitBtn')?.addEventListener('click', () => {
    const lang = getLang();
    const ds = store.get().dressStudio;
    const coatHex = normalizeSwatchHex(ds.coat);
    const snoodHex = normalizeSwatchHex(ds.snood);
    const kitPrice = (coatHex !== 'none' ? 24900 : 0) + 14900 + (snoodHex !== 'none' ? 9900 : 0) - (coatHex !== 'none' && snoodHex !== 'none' ? 10800 : 0);
    const pieces = [
      coatHex !== 'none' ? `${lang === 'es' ? 'Abrigo' : 'Coat'}:${ds.coatName}` : null,
      `Collar:${ds.collarName}`,
      snoodHex !== 'none' ? `Snood:${ds.snoodName}` : null
    ].filter(Boolean);
    const id = `kit-${ds.coatName}-${ds.collarName}-${ds.snoodName}`.toLowerCase().replace(/\s+/g, '-');
    addToCart({
      id,
      name: `${lang === 'es' ? 'Kit Galgo Personalizado' : 'Custom Galgo Kit'} (${pieces.join(', ')})`,
      price: kitPrice,
      unitsPerItem: pieces.length
    });
  });

  document.querySelectorAll('[data-shop-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.update(st => { st.shopFilter = btn.dataset.shopFilter; });
    });
  });
  document.getElementById('previewDiscountCheck')?.addEventListener('change', (e) => {
    store.update(st => { st.previewMemberPrices = e.target.checked; });
  });
}
