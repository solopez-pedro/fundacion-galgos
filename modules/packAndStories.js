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
    const active = btn.dataset.packFilter === s.packFilter;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const packGrid = document.getElementById('packCardsGrid');
  if (packGrid) {
    const indexed = FOUNDATION.packDogs.map((d, idx) => ({ ...d, idx }));
    const list = s.packFilter === 'all' ? indexed : indexed.filter(d => d.category === s.packFilter);

    packGrid.innerHTML = list.map(d => {
      const isSelected = s.selectedDogName === d.name;
      const isUrgentException = d.category === 'rehab' || d.category === 'foster';
      return `
        <article class="glass-card interactive dog-card">
          <div class="dog-visual">
            ${isUrgentException ? `<span class="status-chip dog-status-badge">${pick(d.status)}</span>` : ''}
            ${SVGS.packDogPortrait(d.id)}
          </div>
          <div class="dog-content">
            <div>
              ${!isUrgentException ? `<span class="micro-label text-teal" style="display:block; margin-bottom:2px;">${pick(d.status)}</span>` : ''}
              <h3 style="font-size:1.12rem;">${d.name}</h3>
              <div class="micro-label text-teal" style="margin:4px 0 8px;">${pick(d.age)}</div>
              <p class="text-sm text-secondary">${pick(d.story)}</p>
            </div>
            <div>
              <div class="flex-between text-xs tabular-nums" style="font-weight:700;">
                <span class="text-muted">${lang === 'es' ? 'Meta Vet' : 'Vet Goal'}: ${formatCLP(d.goal)}</span>
                <span class="text-teal">${d.pct}%</span>
              </div>
              <div class="prog-track"><div class="prog-fill" style="width:${d.pct}%;"></div></div>
              <div class="flex-row gap-xs mt-xs">
                <button type="button" class="btn ${isSelected ? 'btn-acid' : 'btn-primary'} btn-sm flex-1" data-sponsor-idx="${d.idx}">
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
        <p class="text-xs text-secondary">${pick(st.desc)}</p>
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
          <div class="flex-between gap-xs mb-xs">
            <span class="micro-label text-teal">${pick(t.tag)}</span>
            <span class="micro-label tabular-nums">${t.year}</span>
          </div>
          <h4 style="font-size:1.08rem; color:var(--text-primary); margin-bottom:6px;">${t.dog}</h4>
          <p class="story-quote">"${pick(t.note)}"</p>
        </div>
        <div class="micro-label text-teal divider-top">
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
