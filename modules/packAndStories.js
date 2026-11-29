import { FOUNDATION } from '../data/foundation.js';
import { SVGS } from '../assets/svgs.js';
import { store } from '../core/store.js';
import { getLang, pick } from '../core/i18n.js';
import { formatCLP, openOverlay, showToast } from '../core/ui.js';

export function sponsorDogByIdx(idx) {
  const dog = FOUNDATION.packDogs[idx];
  if (!dog) return;
  store.update(st => {
    st.selectedDogName = dog.name;
    st.billingMode = 'monthly';
  });
  document.getElementById('checkoutCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  showToast(getLang() === 'es' ? `${dog.name} seleccionado en tu Tarjeta Digital.` : `${dog.name} selected for your Digital Wallet Card!`);
}

export function renderPackAndStories() {
  const s = store.get();
  const lang = getLang();

  document.querySelectorAll('[data-pack-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.packFilter === s.packFilter);
  });

  const packGrid = document.getElementById('packCardsGrid');
  if (packGrid) {
    const indexed = FOUNDATION.packDogs.map((d, idx) => ({ ...d, idx }));
    const list = s.packFilter === 'all' ? indexed : indexed.filter(d => d.category === s.packFilter);

    packGrid.innerHTML = list.map(d => {
      const isSelected = s.selectedDogName === d.name;
      return `
        <article class="glass-card interactive dog-card">
          <div class="dog-visual">
            <span class="badge-pill ${d.badgeTone} dog-status-badge">${pick(d.status)}</span>
            ${SVGS.packDogPortrait(d.id)}
          </div>
          <div class="dog-content">
            <div>
              <h3 style="font-size:1.12rem;">${d.name}</h3>
              <div class="micro-label" style="color:var(--teal); margin:4px 0 8px;">${pick(d.age)}</div>
              <p style="font-size:0.84rem; color:var(--text-secondary);">${pick(d.story)}</p>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700;">
                <span style="color:var(--text-muted);">${lang === 'es' ? 'Meta Vet' : 'Vet Goal'}: ${formatCLP(d.goal)}</span>
                <span style="color:var(--teal);">${d.pct}%</span>
              </div>
              <div class="prog-track"><div class="prog-fill" style="width:${d.pct}%;"></div></div>
              <div style="display:flex; gap:6px; margin-top:8px;">
                <button type="button" class="btn ${isSelected ? 'btn-acid' : 'btn-primary'} btn-sm" style="flex:1;" data-sponsor-idx="${d.idx}">
                  ${isSelected ? (lang === 'es' ? 'En Tarjeta ✓' : 'On Card ✓') : `${lang === 'es' ? 'Apadrinar' : 'Sponsor'}`}
                </button>
                ${d.category === 'adoption' ? `<button type="button" class="btn btn-glass btn-sm" data-adopt-dog="${d.name}">${lang === 'es' ? 'Adoptar' : 'Adopt'}</button>` : ''}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    packGrid.querySelectorAll('[data-sponsor-idx]').forEach(btn => {
      btn.addEventListener('click', () => sponsorDogByIdx(Number(btn.dataset.sponsorIdx)));
    });
    packGrid.querySelectorAll('[data-adopt-dog]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sel = document.getElementById('adoptDogSelect');
        if (sel) sel.value = btn.dataset.adoptDog;
        openOverlay('adoptionModal');
      });
    });
  }


  // 4-Step Visual Adoption Journey
  const journeyEl = document.getElementById('adoptionJourneyGrid');
  if (journeyEl) {
    journeyEl.innerHTML = FOUNDATION.adoptionJourney.map(st => `
      <div class="journey-step">
        <span class="ruc-num">${st.step}</span>
        <h4 style="font-size:0.98rem; margin:8px 0 4px;">${pick(st.title)}</h4>
        <p style="font-size:0.82rem; color:var(--text-secondary);">${pick(st.desc)}</p>
      </div>
    `).join('');
  }

  const storiesGrid = document.getElementById('storiesGrid');
  const pageLabel = document.getElementById('storiesPageLabel');
  if (storiesGrid) {
    const all = FOUNDATION.testimonials;
    const perPage = 3;
    const totalPages = Math.ceil(all.length / perPage);
    const page = ((s.storyOffset % totalPages) + totalPages) % totalPages;
    const visible = all.slice(page * perPage, page * perPage + perPage);

    if (pageLabel) {
      pageLabel.textContent = lang === 'es'
        ? `Mostrando ${page * perPage + 1}–${page * perPage + visible.length} de ${all.length} adopciones`
        : `Showing ${page * perPage + 1}–${page * perPage + visible.length} of ${all.length} verified adoptions`;
    }

    storiesGrid.innerHTML = visible.map(t => `
      <article class="story-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
            <span class="badge-pill teal">${pick(t.tag)}</span>
            <span class="micro-label">${t.year}</span>
          </div>
          <h4 style="font-size:1.08rem; color:var(--text-primary); margin-bottom:6px;">${t.dog}</h4>
          <p class="story-quote">"${pick(t.note)}"</p>
        </div>
        <div class="micro-label" style="color:var(--teal); padding-top:8px; border-top:1px solid var(--glass-border);">
          ${lang === 'es' ? 'Adoptado por' : 'Adopted by'} ${t.adopter} · galgos.cl
        </div>
      </article>
    `).join('');
  }
}

export function initPackAndStories() {
  document.getElementById('openAdoptFromJourneyBtn')?.addEventListener('click', () => openOverlay('adoptionModal'));
  document.querySelectorAll('[data-pack-filter]').forEach(btn => {
    btn.addEventListener('click', () => store.update(st => { st.packFilter = btn.dataset.packFilter; }));
  });
  document.getElementById('storiesPrevBtn')?.addEventListener('click', () => store.update(st => { st.storyOffset -= 1; }));
  document.getElementById('storiesNextBtn')?.addEventListener('click', () => store.update(st => { st.storyOffset += 1; }));
}
