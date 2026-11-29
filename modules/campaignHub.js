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
  const g = CAMPAIGN.smartGoals;

  // 1. 3-Month Summer Calendar Strip (SMART KPIs live in Pitch Mode 2.0)
  const roadmapEl = document.getElementById('summerRoadmapGrid');
  if (roadmapEl) {
    roadmapEl.innerHTML = CAMPAIGN.phases.map((ph, i) => `
      <div class="roadmap-step">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <strong style="color:var(--teal); font-size:1.05rem;">${pick(ph.month)}</strong>
          <span class="micro-label">${pick(ph.weeks)}</span>
        </div>
        <p style="font-size:0.84rem; color:var(--text-secondary);">${pick(ph.focus)}</p>
      </div>
    `).join('');
  }

  // 3. 6-Event Calendar with Category Filters
  document.querySelectorAll('[data-ev-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.evFilter === s.eventFilter);
  });

  const eventsGrid = document.getElementById('summerEventsGrid');
  if (eventsGrid) {
    const list = s.eventFilter === 'all'
      ? CAMPAIGN.events
      : CAMPAIGN.events.filter(e => e.cat === s.eventFilter);

    eventsGrid.innerHTML = list.map(ev => {
      const isRsvped = s.rsvpedEventIds.includes(ev.id);
      const isArt = ev.action === 'art';
      const btnText = isArt
        ? (lang === 'es' ? 'Enviar Obra (#RunFreeArt) →' : 'Submit Artwork (#RunFreeArt) →')
        : (isRsvped
            ? (lang === 'es' ? 'Cupo Confirmado ✓' : 'Spot Reserved ✓')
            : (lang === 'es' ? 'Confirmar Asistencia (+1)' : 'Reserve Free Spot (+1)'));

      return `
        <article class="glass-card interactive event-card">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
              <span class="badge-pill ${ev.badgeTone}">${pick(ev.date)}</span>
            </div>
            <h3 style="font-size:1.12rem; margin-bottom:4px;">${pick(ev.title)}</h3>
            <div class="micro-label" style="color:var(--teal); margin-bottom:8px;">${pick(ev.location)}</div>
            <p style="font-size:0.84rem; color:var(--text-secondary);">${pick(ev.desc)}</p>
          </div>
          <button type="button" class="btn ${isRsvped ? 'btn-acid' : (isArt ? 'btn-coral' : 'btn-primary')} btn-sm" style="width:100%; margin-top:14px;" data-event-act="${ev.id}">
            ${btnText}
          </button>
        </article>
      `;
    }).join('');

    eventsGrid.querySelectorAll('[data-event-act]').forEach(btn => {
      btn.addEventListener('click', () => handleEventAction(btn.dataset.eventAct));
    });
  }

  // 4. Live Confirmed CSR Allies Strip (Baseline + Session Pledges)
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
          <small style="color:var(--text-muted); font-size:0.75rem;">${c.tier}</small>
        </div>
        <strong style="color:var(--teal); font-size:0.84rem; white-space:nowrap;">${formatCLP(c.amount)}</strong>
      </div>
    `).join('');
  }

  // 5. Volunteer Squads (Zero-Cost Foster, Content Squad & Field)
  const squadsEl = document.getElementById('volunteerSquadsGrid');
  if (squadsEl) {
    squadsEl.innerHTML = CAMPAIGN.volunteerSquads.map(sq => `
      <article class="glass-card interactive squad-card">
        <div>
          <span class="badge-pill ${sq.tone}">${pick(sq.badge)}</span>
          <h4 style="font-size:1.08rem; margin:10px 0 6px;">${pick(sq.title)}</h4>
          <p style="font-size:0.84rem; color:var(--text-secondary);">${pick(sq.desc)}</p>
        </div>
        <button type="button" class="btn btn-glass btn-sm" style="width:100%; margin-top:14px;" data-squad-track="${sq.trackValue}">
          ${lang === 'es' ? 'Postular a este Equipo →' : 'Apply to This Squad →'}
        </button>
      </article>
    `).join('');

    squadsEl.querySelectorAll('[data-squad-track]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sel = document.getElementById('fosterTrack');
        if (sel) sel.value = btn.dataset.squadTrack;
        openOverlay('fosterModal');
      });
    });
  }

  // Populate CSR Tier dropdown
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

  document.getElementById('artContestForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const artist = document.getElementById('artArtistInput').value.trim();
    const title = document.getElementById('artTitleInput').value.trim();
    const medium = document.getElementById('artCatSelect').value;
    const lang = getLang();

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
    showToast(
      lang === 'es'
        ? `¡Obra "${title}" de ${artist} inscrita en #RunFreeArt2026!`
        : `Artwork "${title}" by ${artist} entered in #RunFreeArt2026!`
    );
  });
}
