import { FOUNDATION } from '../data/foundation.js';
import { INSTITUTIONAL } from '../data/institutional.js';
import { SVGS } from '../assets/svgs.js';
import { store } from '../core/store.js';
import { submitToFormBridge } from '../core/formBridge.js';
import { getLang, pick } from '../core/i18n.js';
import { openOverlay, closeOverlay, showToast, bindClickableRowKeyboard } from '../core/ui.js';

const CLINIC_REGION_IDS = ['valpo', 'rm', 'ohiggins', 'maule'];

function localizeDocCat(cat, lang) {
  const map = {
    care: { en: 'Care', es: 'Cuidado' },
    legal: { en: 'Legal', es: 'Legal' },
    transparency: { en: 'Transparency', es: 'Transparencia' }
  };
  return map[cat]?.[lang] || cat;
}

function localizeClinicBadge(badge, lang) {
  const map = {
    '24/7': { en: '24/7', es: '24/7' },
    Partner: { en: 'Partner', es: 'Aliado' },
    Hub: { en: 'Hub', es: 'Hub' },
    Urgent: { en: 'Urgent', es: 'Urgencia' }
  };
  return map[badge]?.[lang] || badge;
}

function openDocReader(docId) {
  const doc = INSTITUTIONAL.documents.find(d => d.id === docId);
  if (!doc) return;
  const lang = getLang();
  const body = document.getElementById('docReaderBody');
  if (!body) return;

  const title = pick(doc.title);
  const content = pick(doc.content);
  const catLabel = localizeDocCat(doc.cat, lang);
  const headerTag = doc.cat === 'legal'
    ? `<span class="status-chip">${catLabel} · Ley 21.020</span>`
    : `<span class="section-kicker">${catLabel} · Fundación Galgos Chile</span>`;

  body.innerHTML = `
    ${headerTag}
    <h2 style="font-size:1.5rem; margin:8px 0 12px;">${title}</h2>
    <pre class="doc-pre">${content}</pre>
    <div class="flex-between flex-wrap gap-sm mt-md">
      <span class="micro-label">galgos.cl · Ley 21.020</span>
      <button type="button" class="btn btn-primary btn-sm" id="dlDocTxtBtn">
        ${lang === 'es' ? 'Descargar Documento (.txt) ↓' : 'Download Document (.txt) ↓'}
      </button>
    </div>
  `;

  document.getElementById('dlDocTxtBtn')?.addEventListener('click', () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fundacion_galgos_${doc.id}_${lang}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(lang === 'es' ? 'Documento descargado.' : 'Document downloaded!');
  });

  openOverlay('docReaderModal');
}

export function renderInstitutionalHub() {
  const s = store.get();
  const lang = getLang();

  // 1. Merlín Origin Card
  const originEl = document.getElementById('merlinOriginCard');
  if (originEl) {
    const o = INSTITUTIONAL.origin;
    originEl.innerHTML = `
      <div class="origin-layout">
        <div style="display:flex; justify-content:center;">${SVGS.merlinEmblem}</div>
        <div>
          <span class="micro-label text-teal">${pick(o.eyebrow)}</span>
          <h3 style="font-size:1.5rem; margin:6px 0 8px;">${pick(o.title)}</h3>
          <p class="text-sm text-secondary mb-md">${pick(o.body)}</p>
          <div class="origin-stats">
            ${o.highlights.map(h => `
              <div class="origin-stat">
                <strong class="tabular-nums">${h.stat}</strong>
                <span>${pick(h.label)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 1B. 2018–2026 Heritage Timeline
  const tlEl = document.getElementById('heritageTimelineGrid');
  if (tlEl) {
    tlEl.innerHTML = INSTITUTIONAL.timeline.map(item => `
      <div class="timeline-card">
        <span class="micro-label text-teal tabular-nums">${item.year}</span>
        <h4 style="font-size:0.98rem; margin:6px 0 4px;">${pick(item.title)}</h4>
        <p class="text-xs text-secondary">${pick(item.desc)}</p>
      </div>
    `).join('');
  }

  // 1C. Sighthound-Safe Partner Vet Clinics (Clickable Full Rows)
  const clinicsEl = document.getElementById('partnerClinicsGrid');
  if (clinicsEl) {
    clinicsEl.innerHTML = INSTITUTIONAL.vetClinics.map((cl, idx) => {
      const regionId = CLINIC_REGION_IDS[idx] || 'ohiggins';
      const isSelected = s.selectedRegionId === regionId;
      const isUrgent = cl.badge === 'Urgent';
      const badgeText = localizeClinicBadge(cl.badge, lang);
      return `
        <div class="clinic-card clickable-row ${isSelected ? 'active' : ''}" role="button" tabindex="0"
             data-clinic-region="${regionId}" data-clinic-idx="${idx}"
             aria-label="${cl.name} — ${cl.city}">
          <div class="flex-1" style="min-width:0;">
            <div class="flex-between gap-xs mb-xs">
              <span class="micro-label text-teal">${cl.city}</span>
              ${isUrgent
                ? `<span class="status-chip">${badgeText}</span>`
                : `<span class="micro-label">${badgeText}</span>`}
            </div>
            <strong style="font-size:0.96rem; display:block; margin-bottom:3px;">${cl.name}</strong>
            <small class="text-xs text-secondary">${pick(cl.specialty)}</small>
          </div>
          <span class="row-chevron" aria-hidden="true">›</span>
        </div>
      `;
    }).join('');

    clinicsEl.querySelectorAll('[data-clinic-region]').forEach(row => {
      const activateClinic = () => {
        const regionId = row.dataset.clinicRegion;
        const cl = INSTITUTIONAL.vetClinics[Number(row.dataset.clinicIdx)];
        store.update(st => { st.selectedRegionId = regionId; });
        document.getElementById('map')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (cl) {
          showToast(`${cl.name} (${cl.city}) · ${pick(cl.specialty)}`);
        }
      };
      row.addEventListener('click', activateClinic);
      bindClickableRowKeyboard(row, activateClinic);
    });
  }

  // 2. 4-Step Fiscalía RUC Stepper
  const rucEl = document.getElementById('rucStepperGrid');
  if (rucEl) {
    rucEl.innerHTML = INSTITUTIONAL.rucSteps.map(st => `
      <div class="ruc-step">
        <span class="ruc-num">${st.step}</span>
        <h4 style="font-size:0.98rem; margin:8px 0 4px;">${pick(st.title)}</h4>
        <p class="text-xs text-secondary">${pick(st.desc)}</p>
      </div>
    `).join('');
  }

  // 3. 6 Official Documents Filter & Full Clickable Rows
  document.querySelectorAll('[data-doc-filter]').forEach(btn => {
    const active = btn.dataset.docFilter === s.docFilter;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const docsGrid = document.getElementById('institutionalDocsGrid');
  if (docsGrid) {
    const list = s.docFilter === 'all'
      ? INSTITUTIONAL.documents
      : INSTITUTIONAL.documents.filter(d => d.cat === s.docFilter);

    docsGrid.innerHTML = list.map(d => {
      const isLegalException = d.cat === 'legal';
      const catLabel = localizeDocCat(d.cat, lang);
      return `
        <article class="glass-card interactive doc-card clickable-row" role="button" tabindex="0"
                 data-open-doc="${d.id}" aria-label="${pick(d.title)}">
          <div class="flex-1" style="min-width:0;">
            ${isLegalException
              ? `<span class="status-chip">Ley 21.020 · ${catLabel}</span>`
              : `<span class="micro-label text-teal">${catLabel}</span>`}
            <h4 style="font-size:1.02rem; margin:8px 0 6px;">${pick(d.title)}</h4>
            <p class="text-xs text-secondary">${pick(d.summary)}</p>
          </div>
          <span class="row-chevron" aria-hidden="true">›</span>
        </article>
      `;
    }).join('');

    docsGrid.querySelectorAll('[data-open-doc]').forEach(card => {
      const openDoc = () => openDocReader(card.dataset.openDoc);
      card.addEventListener('click', openDoc);
      bindClickableRowKeyboard(card, openDoc);
    });
  }

  // 4. Live Session Activity Log (RUC Alerts, Fosters & Adoptions)
  const logEl = document.getElementById('liveSessionLedger');
  if (logEl) {
    const entries = [
      ...s.submissions.alerts.map(a => ({
        badge: lang === 'es' ? 'Alerta RUC' : 'RUC Alert', isException: true, tone: 'danger',
        title: `${a.loc}${a.ruc ? ' · RUC ' + a.ruc : ''}`,
        detail: a.details, meta: a.id
      })),
      ...s.submissions.fosters.map(f => ({
        badge: lang === 'es' ? 'Temporal $0' : '$0 Foster', isException: false, tone: 'coral',
        title: f.name, detail: f.track, meta: f.date
      })),
      ...s.submissions.adoptions.map(ad => ({
        badge: lang === 'es' ? 'Adopción' : 'Adoption', isException: false, tone: 'aqua',
        title: `${ad.name} → ${ad.dog}`, detail: `${ad.home} · Ley 21.020 ✓`, meta: ad.date
      }))
    ];

    if (!entries.length) {
      logEl.innerHTML = `
        <div class="text-sm text-muted" style="padding:10px 4px;">
          ${lang === 'es'
            ? 'Aún no hay envíos en esta sesión. Prueba reportar una Alerta RUC, postular a Temporal $0 o Adopción para ver el registro aparecer aquí en vivo.'
            : 'No submissions yet this session. Try submitting a RUC Alert, $0 Foster, or Adoption application to inspect live transparent logging here.'}
        </div>
      `;
    } else {
      logEl.innerHTML = entries.map(en => `
        <div class="ledger-row">
          <div class="flex-row flex-wrap gap-xs">
            ${en.isException
              ? `<span class="status-chip">${en.badge}</span>`
              : `<span class="micro-label text-teal">${en.badge}</span>`}
            <strong class="text-sm">${en.title}</strong>
          </div>
          <div class="text-xs text-secondary mt-xs">${en.detail} · <span class="micro-label">${en.meta}</span></div>
        </div>
      `).join('');
    }
  }

  // 5. Official Bilingual FAQ Accordion (galgos.cl)
  const faqEl = document.getElementById('faqAccordion');
  if (faqEl) {
    faqEl.innerHTML = INSTITUTIONAL.faqs.map((item, idx) => {
      const open = s.openFaqIdx === idx;
      return `
        <div class="faq-item ${open ? 'open' : ''}">
          <button type="button" class="faq-q" data-faq-idx="${idx}" aria-expanded="${open}">
            <span>${pick(item.q)}</span>
            <span class="faq-chevron">${open ? '−' : '+'}</span>
          </button>
          <div class="faq-a">${pick(item.a)}</div>
        </div>
      `;
    }).join('');

    faqEl.querySelectorAll('[data-faq-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.faqIdx);
        store.update(st => { st.openFaqIdx = st.openFaqIdx === idx ? -1 : idx; });
      });
    });
  }

  // Populate Adoption Modal dog selector
  const adoptSel = document.getElementById('adoptDogSelect');
  if (adoptSel && !adoptSel.options.length) {
    adoptSel.innerHTML = FOUNDATION.packDogs.map(d => `<option value="${d.name}">${d.name}</option>`).join('');
  }
}

export function initInstitutionalHub() {
  document.querySelectorAll('[data-doc-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.update(st => { st.docFilter = btn.dataset.docFilter; });
    });
  });

  document.getElementById('rucOpenAlertBtn')?.addEventListener('click', () => {
    openOverlay('dangerAlertModal');
  });

  document.getElementById('adoptionForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('adoptNameInput').value.trim();
    const dog = document.getElementById('adoptDogSelect').value;
    const home = document.getElementById('adoptHomeSelect').value;
    const email = document.getElementById('adoptEmailInput').value.trim();
    const entry = {
      id: 'ADP-' + Date.now().toString().slice(-4),
      name,
      dog,
      home,
      email,
      date: new Date().toISOString().slice(0, 10)
    };
    store.update(st => {
      st.submissions.adoptions.unshift(entry);
    });
    e.target.reset();
    closeOverlay('adoptionModal');
    const res = await submitToFormBridge('adoption_application', entry);
    showToast(
      getLang() === 'es'
        ? `¡Postulación de adopción recibida por ${dog}${res.delivered ? ' (enviada ✓)' : ''}! Te contactaremos pronto.`
        : `Adoption application received for ${dog}${res.delivered ? ' (synced ✓)' : ''}! Our team will contact you soon.`
    );
  });
}
