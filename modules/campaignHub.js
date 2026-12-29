import { CAMPAIGN } from '../data/campaign.js';
import { LOYALTY, grantPoints } from '../data/loyalty.js';
import { COMMERCE } from '../data/commerce.js';
import { store } from '../core/store.js';
import { submitToFormBridge } from '../core/formBridge.js';
import { getLang, pick } from '../core/i18n.js';
import { openOverlay, closeOverlay, showToast, formatCLP } from '../core/ui.js';

function handleEventAction(eventId) {
  const ev = CAMPAIGN.events.find(e => e.id === eventId);
  if (!ev) return;
  const lang = getLang();

  if (ev.action === 'art') {
    openOverlay('artContestModal');
    return;
  }

  const s = store.get();
  const already = s.rsvpedEventIds.includes(eventId);
  if (already) {
    showToast(lang === 'es' ? `Ya confirmaste tu cupo para ${pick(ev.title)}.` : `You already RSVP’d for ${pick(ev.title)}!`);
    return;
  }

  store.update(st => {
    st.rsvpedEventIds.push(eventId);
    st.attendees += 1;
    grantPoints(st, LOYALTY.rules.eventRsvpPts, 'rsvp', {
      en: `Event RSVP · ${ev.title.en}`,
      es: `Inscripción · ${ev.title.es}`
    }, 1, ev.location.es);
  });
  showToast(
    lang === 'es'
      ? `¡Cupo confirmado para ${pick(ev.title)}! Ganaste +${LOYALTY.rules.eventRsvpPts} Puntos Galgo.`
      : `Spot reserved for ${pick(ev.title)}! Earned +${LOYALTY.rules.eventRsvpPts} Galgo Points.`
  );
}

export function renderCampaignHub() {
  const s = store.get();
  const lang = getLang();

  const roadmapEl = document.getElementById('summerRoadmapGrid');
  if (roadmapEl) {
    roadmapEl.innerHTML = CAMPAIGN.phases.map(ph => `
      <div class="roadmap-step">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <strong style="color:var(--teal); font-size:1.05rem;">${pick(ph.month)}</strong>
          <span class="micro-label">${pick(ph.weeks)}</span>
        </div>
        <p style="font-size:0.84rem; color:var(--text-secondary);">${pick(ph.focus)}</p>
      </div>
    `).join('');
  }

  document.querySelectorAll('[data-ev-filter]').forEach(btn => {
    const active = btn.dataset.evFilter === s.eventFilter;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const eventsGrid = document.getElementById('summerEventsGrid');
  if (eventsGrid) {
    const list = s.eventFilter === 'all'
      ? CAMPAIGN.events
      : CAMPAIGN.events.filter(e => e.cat === s.eventFilter);

    eventsGrid.innerHTML = list.map(ev => {
      const isRsvped = s.rsvpedEventIds.includes(ev.id);
      const isArt = ev.action === 'art';
      const isFlagshipException = ev.id === 'e1';
      const btnText = isArt
        ? (lang === 'es' ? 'Enviar Obra (#RunFreeArt) →' : 'Submit Artwork (#RunFreeArt) →')
        : (isRsvped
            ? (lang === 'es' ? 'Cupo Confirmado ✓' : 'Spot Reserved ✓')
            : (lang === 'es' ? 'Confirmar Asistencia (+1)' : 'Reserve Free Spot (+1)'));

      return `
        <article class="glass-card interactive event-card">
          <div>
            <div class="flex-between gap-xs mb-xs">
              ${isFlagshipException
                ? `<span class="status-chip">${pick(ev.date)}</span>`
                : `<span class="micro-label text-teal">${pick(ev.date)}</span>`}
            </div>
            <h3 style="font-size:1.12rem; margin-bottom:4px;">${pick(ev.title)}</h3>
            <div class="micro-label text-muted mb-xs">${pick(ev.location)}</div>
            <p class="text-sm text-secondary">${pick(ev.desc)}</p>
          </div>
          <button type="button" class="btn ${isRsvped ? 'btn-acid' : (isArt ? 'btn-coral' : 'btn-primary')} btn-sm w-full mt-sm" data-event-act="${ev.id}">
            ${btnText}
          </button>
        </article>
      `;
    }).join('');

    eventsGrid.querySelectorAll('[data-event-act]').forEach(btn => {
      btn.addEventListener('click', () => handleEventAction(btn.dataset.eventAct));
    });
  }

  const csrWall = document.getElementById('liveCsrAlliesGrid');
  if (csrWall) {
    const combined = [
      ...s.submissions.csr.map(x => ({ ...x, isNew: true })),
      ...CAMPAIGN.baselineCsrAllies.map(x => ({ ...x, isNew: false }))
    ];
    csrWall.innerHTML = combined.map(c => `
      <div class="ally-chip ${c.isNew ? 'is-new' : ''}">
        <div>
          <strong style="font-size:0.9rem; display:block;">${c.org} ${c.isNew ? '<span class="new-dot">NEW</span>' : ''}</strong>
          <small class="text-xs text-muted">${c.tier}</small>
        </div>
        <strong class="text-teal text-sm tabular-nums" style="white-space:nowrap;">${formatCLP(c.amount)}</strong>
      </div>
    `).join('');
  }

  const squadsEl = document.getElementById('volunteerSquadsGrid');
  if (squadsEl) {
    squadsEl.innerHTML = CAMPAIGN.volunteerSquads.map(sq => {
      const isUrgentFoster = sq.id === 'foster';
      return `
        <article class="glass-card interactive squad-card">
          <div>
            ${isUrgentFoster
              ? `<span class="status-chip">${pick(sq.badge)}</span>`
              : `<span class="micro-label text-teal">${pick(sq.badge)}</span>`}
            <h4 style="font-size:1.08rem; margin:8px 0 6px;">${pick(sq.title)}</h4>
            <p class="text-sm text-secondary">${pick(sq.desc)}</p>
          </div>
          <button type="button" class="btn btn-glass btn-sm w-full mt-sm" data-squad-track="${sq.trackValue}">
            ${lang === 'es' ? 'Postular a este Equipo →' : 'Apply to This Squad →'}
          </button>
        </article>
      `;
    }).join('');

    squadsEl.querySelectorAll('[data-squad-track]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sel = document.getElementById('fosterTrack');
        if (sel) sel.value = btn.dataset.squadTrack;
        openOverlay('fosterModal');
      });
    });
  }

  const csrSel = document.getElementById('csrTierSelect');
  if (csrSel && !csrSel.options.length) {
    csrSel.innerHTML = COMMERCE.csrTiers.map(t =>
      `<option value="${t.id}">${t.name} (${formatCLP(t.amountCLP)})</option>`
    ).join('');
  }
}

export function initCampaignHub() {
  document.querySelectorAll('[data-ev-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.update(st => { st.eventFilter = btn.dataset.evFilter; });
    });
  });

  document.getElementById('openCsrModalBtn')?.addEventListener('click', () => openOverlay('csrModal'));

  document.getElementById('csrForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const org = document.getElementById('csrOrgInput').value.trim();
    const tierId = document.getElementById('csrTierSelect').value;
    const email = document.getElementById('csrEmailInput').value.trim();
    const tier = COMMERCE.csrTiers.find(t => t.id === tierId) || COMMERCE.csrTiers[0];
    const lang = getLang();
    const entry = {
      id: 'CSR-' + Date.now().toString().slice(-4),
      org,
      tier: tier.name,
      amount: tier.amountCLP,
      email,
      date: new Date().toISOString().slice(0, 10)
    };

    store.update(st => {
      st.csrSponsors += 1;
      st.submissions.csr.unshift(entry);
    });
    e.target.reset();
    closeOverlay('csrModal');
    const res = await submitToFormBridge('csr_pledge', entry);
    showToast(
      lang === 'es'
        ? `¡Gracias ${org}! Auspicio ${tier.name} registrado (${store.get().csrSponsors}/5 aliados)${res.delivered ? ' (enviado ✓)' : ''}.`
        : `Thank you ${org}! ${tier.name} logged (${store.get().csrSponsors}/5 CSR allies)${res.delivered ? ' (synced ✓)' : ''}.`
    );
  });

  document.getElementById('artContestForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const artist = document.getElementById('artArtistInput').value.trim();
    const title = document.getElementById('artTitleInput').value.trim();
    const medium = document.getElementById('artCatSelect').value;
    const lang = getLang();
    const entry = {
      id: 'ART-' + Date.now().toString().slice(-4),
      artist,
      title,
      medium,
      date: new Date().toISOString().slice(0, 10)
    };

    store.update(st => {
      st.submissions.art.unshift({ artist, title, medium });
      st.attendees += 1;
      grantPoints(st, LOYALTY.rules.artSubmitPts, 'art', {
        en: `Art Contest Entry · "${title}"`,
        es: `Obra #RunFreeArt · "${title}"`
      }, 1, medium);
    });
    e.target.reset();
    closeOverlay('artContestModal');
    const res = await submitToFormBridge('art_contest_entry', entry);
    showToast(
      lang === 'es'
        ? `¡Obra "${title}" de ${artist} inscrita en #RunFreeArt2026${res.delivered ? ' (enviada ✓)' : ''}!`
        : `Artwork "${title}" by ${artist} entered in #RunFreeArt2026${res.delivered ? ' (synced ✓)' : ''}!`
    );
  });
}
