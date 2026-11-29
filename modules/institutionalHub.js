import { FOUNDATION } from '../data/foundation.js';
import { INSTITUTIONAL } from '../data/institutional.js';
import { SVGS } from '../assets/svgs.js';
import { store } from '../core/store.js';
import { submitToFormBridge } from '../core/formBridge.js';
import { getLang, pick } from '../core/i18n.js';
import { openOverlay, closeOverlay, showToast } from '../core/ui.js';

function openDocReader(docId) {
  const doc = INSTITUTIONAL.documents.find(d => d.id === docId);
  if (!doc) return;
  const lang = getLang();
  const body = document.getElementById('docReaderBody');
  if (!body) return;

  const title = pick(doc.title);
  const content = pick(doc.content);

  body.innerHTML = `
    <span class="badge-pill teal">${doc.cat.toUpperCase()} · Fundación Galgos Chile</span>
    <h2 style="font-size:1.5rem; margin:10px 0 12px;">${title}</h2>
    <pre class="doc-pre">${content}</pre>
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:16px;">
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
          <span class="micro-label" style="color:var(--teal);">${pick(o.eyebrow)}</span>
          <h3 style="font-size:1.5rem; margin:6px 0 8px;">${pick(o.title)}</h3>
          <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:16px;">${pick(o.body)}</p>
          <div class="origin-stats">
            ${o.highlights.map(h => `
              <div class="origin-stat">
                <strong>${h.stat}</strong>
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
        <span class="badge-pill teal">${item.year}</span>
        <h4 style="font-size:0.98rem; margin:8px 0 4px;">${pick(item.title)}</h4>
        <p style="font-size:0.82rem; color:var(--text-secondary);">${pick(item.desc)}</p>
      </div>
    `).join('');
  }

  // 1C. Sighthound-Safe Partner Vet Clinics
  const clinicsEl = document.getElementById('partnerClinicsGrid');
  if (clinicsEl) {
    clinicsEl.innerHTML = INSTITUTIONAL.vetClinics.map(cl => `
      <div class="clinic-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
          <span class="micro-label" style="color:var(--teal);">${cl.city}</span>
          <span class="badge-pill ${cl.badge === 'Urgent' ? 'coral' : 'aqua'}">${cl.badge}</span>
        </div>
        <strong style="font-size:0.96rem; display:block; margin-bottom:4px;">${cl.name}</strong>
        <small style="color:var(--text-secondary); font-size:0.8rem;">${pick(cl.specialty)}</small>
      </div>
    `).join('');
  }

  // 2. 4-Step Fiscalía RUC Stepper
  const rucEl = document.getElementById('rucStepperGrid');
  if (rucEl) {
    rucEl.innerHTML = INSTITUTIONAL.rucSteps.map(st => `
      <div class="ruc-step">
        <span class="ruc-num">${st.step}</span>
        <h4 style="font-size:0.98rem; margin:8px 0 4px;">${pick(st.title)}</h4>
        <p style="font-size:0.82rem; color:var(--text-secondary);">${pick(st.desc)}</p>
      </div>
    `).join('');
  }

  // 3. 6 Official Documents Filter & Cards
  document.querySelectorAll('[data-doc-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.docFilter === s.docFilter);
  });

  const docsGrid = document.getElementById('institutionalDocsGrid');
  if (docsGrid) {
    const list = s.docFilter === 'all'
      ? INSTITUTIONAL.documents
      : INSTITUTIONAL.documents.filter(d => d.cat === s.docFilter);

    docsGrid.innerHTML = list.map(d => `
      <article class="glass-card interactive doc-card" data-open-doc="${d.id}">
        <div>
          <span class="badge-pill ${d.cat === 'legal' ? 'coral' : d.cat === 'transparency' ? 'acid' : 'teal'}">${d.cat}</span>
          <h4 style="font-size:1.02rem; margin:10px 0 6px;">${pick(d.title)}</h4>
          <p style="font-size:0.82rem; color:var(--text-secondary);">${pick(d.summary)}</p>
        </div>
        <div style="font-size:0.8rem; font-weight:700; color:var(--teal); margin-top:12px;">
          ${lang === 'es' ? 'Leer y Descargar →' : 'Read & Download →'}
        </div>
      </article>
    `).join('');

    docsGrid.querySelectorAll('[data-open-doc]').forEach(card => {
      card.addEventListener('click', () => openDocReader(card.dataset.openDoc));
    });
  }

  // 4. Live Session Activity Log (RUC Alerts, Fosters & Adoptions)
  const logEl = document.getElementById('liveSessionLedger');
  if (logEl) {
    const entries = [
      ...s.submissions.alerts.map(a => ({
        badge: 'RUC Alert', tone: 'danger',
        title: `${a.loc}${a.ruc ? ' · RUC ' + a.ruc : ''}`,
        detail: a.details, meta: a.id
      })),
      ...s.submissions.fosters.map(f => ({
        badge: lang === 'es' ? 'Temporal $0' : '$0 Foster', tone: 'coral',
        title: f.name, detail: f.track, meta: f.date
      })),
      ...s.submissions.adoptions.map(ad => ({
        badge: lang === 'es' ? 'Adopción' : 'Adoption', tone: 'aqua',
        title: `${ad.name} → ${ad.dog}`, detail: `${ad.home} · Ley 21.020 ✓`, meta: ad.date
      }))
    ];

    if (!entries.length) {
      logEl.innerHTML = `
        <div style="font-size:0.84rem; color:var(--text-muted); padding:10px 4px;">
          ${lang === 'es'
            ? 'Aún no hay envíos en esta sesión. Prueba reportar una Alerta RUC, postular a Temporal $0 o Adopción para ver el registro aparecer aquí en vivo.'
            : 'No submissions yet this session. Try submitting a RUC Alert, $0 Foster, or Adoption application to inspect live transparent logging here.'}
        </div>
      `;
    } else {
      logEl.innerHTML = entries.map(en => `
        <div class="ledger-row">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span class="badge-pill ${en.tone}">${en.badge}</span>
            <strong style="font-size:0.88rem;">${en.title}</strong>
          </div>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">${en.detail} · <span class="micro-label">${en.meta}</span></div>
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
