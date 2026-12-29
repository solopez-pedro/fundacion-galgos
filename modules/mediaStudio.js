import { CAMPAIGN } from '../data/campaign.js';
import { SVGS } from '../assets/svgs.js';
import { store } from '../core/store.js';
import { getLang, pick } from '../core/i18n.js';
import { openOverlay, showToast } from '../core/ui.js';

const REELS = [
  { id: 'merlin', label: { en: 'Reel 1 · Merlín 2018', es: 'Reel 1 · Merlín 2018' } },
  { id: 'luna', label: { en: 'Reel 2 · Luna 60-Day', es: 'Reel 2 · Luna 60 Días' } },
  { id: 'feb1', label: { en: 'Reel 3 · Feb 1 Galgo-a-thon', es: 'Reel 3 · 1 Feb Galgo-a-thon' } }
];

const ASSET_KIT = [
  {
    id: 'shield',
    size: '1080×1350 PNG',
    title: { en: 'Monthly Shield Story Card', es: 'Tarjeta Escudo Mensual' },
    sub: { en: '$12.000 CLP/mo · Open-Book Vet', es: '$12.000 CLP/mes · Transparencia Vet' }
  },
  {
    id: 'feb1',
    size: '1080×1080 PNG',
    title: { en: 'Feb 1 World Galgo Day Post', es: 'Post 1 Feb Día Mundial Galgo' },
    sub: { en: 'Rancagua Summer Galgo-a-thon', es: 'Galgo-a-thon Verano Rancagua' }
  },
  {
    id: 'foster',
    size: '1080×1080 PNG',
    title: { en: 'Urgent $0 Foster Callout', es: 'Llamado Urgente Temporal $0' },
    sub: { en: 'Rancagua & Lampa Priority', es: 'Prioridad Rancagua y Lampa' }
  },
  {
    id: 'bingo',
    size: '1080×1350 PNG',
    title: { en: 'Summer Bingo Flyer', es: 'Afiche Bingo de Verano' },
    sub: { en: 'Jan 24 · Community Fundraiser', es: '24 Ene · Bingo Comunitario' }
  }
];

let animTime = 0;
let lastFrameTs = 0;
let isPlaying = true;
let isVisible = true;
let rafId = null;

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      line = words[i];
      currY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, currY);
}

function drawRunningGalgo(ctx, x, y, phase, color, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const stride = Math.sin(phase);
  const stride2 = Math.cos(phase);

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';

  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-42, 4);
  ctx.lineTo(-54 + stride * 18, 28);
  ctx.lineTo(-42 + stride * 26, 48);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-36, 6);
  ctx.lineTo(-44 - stride * 16, 26);
  ctx.lineTo(-32 - stride * 24, 48);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(32, 4);
  ctx.lineTo(44 - stride2 * 18, 28);
  ctx.lineTo(54 - stride2 * 24, 48);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(26, 6);
  ctx.lineTo(36 + stride2 * 16, 26);
  ctx.lineTo(42 + stride2 * 22, 48);
  ctx.stroke();

  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-46, -2);
  ctx.quadraticCurveTo(-70, -6 + stride * 8, -74, 14);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-48, 0);
  ctx.bezierCurveTo(-40, -22, 6, -22, 34, -12);
  ctx.bezierCurveTo(48, -12, 58, -32, 72, -36);
  ctx.lineTo(94, -31);
  ctx.lineTo(88, -22);
  ctx.lineTo(68, -20);
  ctx.bezierCurveTo(56, -8, 48, 12, 32, 16);
  ctx.bezierCurveTo(10, 18, -16, 4, -48, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#C4F052';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(49, -22);
  ctx.lineTo(61, -11);
  ctx.stroke();

  ctx.restore();
}

function drawFootageFrame() {
  const canvas = document.getElementById('footageCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const s = store.get();
  const lang = getLang();
  const idx = s.activeReelIdx;

  ctx.clearRect(0, 0, w, h);

  if (idx === 0) {
    const sky = ctx.createLinearGradient(0, 0, w, h);
    sky.addColorStop(0, '#072A2E');
    sky.addColorStop(0.6, '#0B585B');
    sky.addColorStop(1, '#D9551E');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sunX = 540 + Math.sin(animTime * 0.4) * 18;
    const orb = ctx.createRadialGradient(sunX, 92, 12, sunX, 92, 130);
    orb.addColorStop(0, 'rgba(218, 255, 117, 0.72)');
    orb.addColorStop(1, 'rgba(218, 255, 117, 0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(7, 42, 46, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 20) {
      const y = 215 + Math.sin((x + animTime * 45) * 0.012) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#072A2E';
    ctx.fillRect(0, 268, w, h - 268);

    ctx.strokeStyle = 'rgba(196, 240, 82, 0.35)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const lx = ((w - ((animTime * 240 + i * 130) % (w + 140))) + w) % (w + 140) - 70;
      const ly = 165 + i * 18;
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 58, ly); ctx.stroke();
    }

    const bob = Math.sin(animTime * 8) * 5;
    drawRunningGalgo(ctx, 290, 224 + bob, animTime * 8.5, '#FFFFFF', 1.15);

    ctx.fillStyle = '#C4F052';
    ctx.font = "700 13px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? 'DESDE QUILICURA 2018 · #PONGAMOSLAPATA' : 'FROM QUILICURA 2018 · #PONGAMOSLAPATA', 28, 42);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = "700 28px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? 'Merlín Encendió el Cambio' : 'Merlín Sparked the Movement', 28, 78);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = "500 14px 'Plus Jakarta Sans', sans-serif";
    drawWrappedText(ctx, lang === 'es' ? 'De un pronóstico de 3 meses en Quilicura a una red nacional de rescates' : 'From a 3-month prognosis in Quilicura to Chile’s national sighthound shield', 28, 104, w - 56, 20);

  } else if (idx === 1) {
    const progress = (Math.sin(animTime * 0.9 - Math.PI / 2) + 1) / 2;
    const splitX = 60 + progress * (w - 120);

    ctx.fillStyle = '#092129';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#F3F7F6';
    ctx.fillRect(splitX, 0, w - splitX, h);

    const warm = ctx.createRadialGradient(w - 90, 70, 10, w - 90, 70, 140);
    warm.addColorStop(0, 'rgba(196,240,82,0.45)');
    warm.addColorStop(1, 'rgba(196,240,82,0)');
    ctx.fillStyle = warm;
    ctx.fillRect(splitX, 0, w - splitX, h);

    ctx.strokeStyle = '#D9551E';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(splitX, 0); ctx.lineTo(splitX, h); ctx.stroke();

    drawRunningGalgo(ctx, w / 2, 222, animTime * 4, splitX < w / 2 ? '#0B585B' : '#94A8B0', 1.05);

    ctx.fillStyle = 'rgba(9, 33, 41, 0.88)';
    ctx.fillRect(24, 24, 330, 72);
    ctx.fillStyle = '#C4F052';
    ctx.font = "700 12px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? 'REHABILITACIÓN FINANCIADA POR SOCIOS' : 'DONOR-FUNDED REHABILITATION', 38, 48);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = "700 21px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    const dayNum = Math.max(1, Math.round(progress * 60));
    ctx.fillText(lang === 'es' ? `Luna · Día ${dayNum} de 60` : `Luna · Day ${dayNum} of 60`, 38, 78);

  } else {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#072A2E');
    bg.addColorStop(0.5, '#0B4D50');
    bg.addColorStop(1, '#127B7E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 14; i++) {
      const px = ((i * 61 + animTime * (22 + (i % 4) * 9)) % (w + 40)) - 20;
      const py = 50 + ((i * 47) % 240) + Math.sin(animTime * 2 + i) * 14;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(196,240,82,0.42)' : i % 3 === 1 ? 'rgba(217,85,30,0.36)' : 'rgba(255,255,255,0.16)';
      ctx.beginPath(); ctx.arc(px, py, 6 + (i % 4) * 4, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = '#C4F052';
    ctx.font = "700 14px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? '1 DE FEBRERO · DÍA MUNDIAL DEL GALGO · RANCAGUA' : 'FEBRUARY 1 · WORLD GALGO DAY · RANCAGUA', 32, 54);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = "700 38px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText('GALGO-A-THON 2026', 32, 106);

    const boxY = 140;
    const pills = [
      { k: lang === 'es' ? 'ASISTENTES' : 'ATTENDEES', v: `${s.attendees} / 200` },
      { k: lang === 'es' ? 'MERCH VERANO' : 'SUMMER MERCH', v: `${s.merchSold} / 300` },
      { k: lang === 'es' ? 'SOCIOS' : 'GUARDIANS', v: `${s.subscribers}` }
    ];
    pills.forEach((pl, i) => {
      const bx = 32 + i * 195;
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(bx, boxY, 180, 68);
      ctx.fillStyle = '#DAFF75';
      ctx.font = "700 11px 'Outfit', 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(pl.k, bx + 14, boxY + 24);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = "700 22px 'Outfit', 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(pl.v, bx + 14, boxY + 54);
    });

    drawRunningGalgo(ctx, (animTime * 110) % (w + 180) - 90, 272, animTime * 7.5, '#C4F052', 0.85);
  }

  const loopPct = (animTime % 10) / 10;
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(0, h - 5, w, 5);
  ctx.fillStyle = '#C4F052';
  ctx.fillRect(0, h - 5, w * loopPct, 5);
}

function tick(now) {
  if (!lastFrameTs) lastFrameTs = now;
  const dt = Math.min((now - lastFrameTs) / 1000, 0.05);
  lastFrameTs = now;

  if (isPlaying && isVisible) {
    animTime += dt * (store.get().reelSpeed || 1);
    drawFootageFrame();
  }
  rafId = requestAnimationFrame(tick);
}

function downloadAssetPNG(assetId) {
  const lang = getLang();
  const c = document.createElement('canvas');
  const isTall = assetId === 'shield' || assetId === 'bingo';
  c.width = 1080;
  c.height = isTall ? 1350 : 1080;
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height;

  const g = ctx.createLinearGradient(0, 0, w, h);
  if (assetId === 'shield') {
    g.addColorStop(0, '#072A2E'); g.addColorStop(0.6, '#0B4D50'); g.addColorStop(1, '#127B7E');
  } else if (assetId === 'feb1') {
    g.addColorStop(0, '#D9551E'); g.addColorStop(0.55, '#0B585B'); g.addColorStop(1, '#072A2E');
  } else if (assetId === 'foster') {
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#F3F7F6');
  } else {
    g.addColorStop(0, '#092129'); g.addColorStop(1, '#0B4D50');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const orb = ctx.createRadialGradient(w * 0.85, h * 0.14, 20, w * 0.85, h * 0.14, 380);
  orb.addColorStop(0, 'rgba(196,240,82,0.34)');
  orb.addColorStop(1, 'rgba(196,240,82,0)');
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, w, h);

  const isLight = assetId === 'foster';
  const mainInk = isLight ? '#092129' : '#FFFFFF';
  const accentInk = isLight ? '#D9551E' : '#C4F052';

  ctx.fillStyle = accentInk;
  ctx.font = "700 32px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText('FUNDACIÓN GALGOS CHILE · GALGOS.CL', 80, 120);

  ctx.fillStyle = mainInk;
  if (assetId === 'shield') {
    ctx.font = "700 84px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? 'ESCUDO' : 'MONTHLY', 80, 320);
    ctx.fillText(lang === 'es' ? 'MENSUAL' : 'RESCUE SHIELD', 80, 420);
    ctx.fillStyle = '#C4F052';
    ctx.font = "700 62px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText('$12.000 CLP / ' + (lang === 'es' ? 'MES' : 'MO'), 80, 560);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = "500 36px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? 'Financia cirugías, vacunas y 15% OFF Tienda' : 'Funds surgeries, vaccines & 15% Boutique OFF', 80, 650);
  } else if (assetId === 'feb1') {
    ctx.font = "700 44px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = '#DAFF75';
    ctx.fillText(lang === 'es' ? 'DÍA MUNDIAL DEL GALGO' : 'WORLD GALGO DAY', 80, 270);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = "700 120px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText('FEB 01', 80, 420);
    ctx.font = "700 52px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText('GALGO-A-THON RANCAGUA', 80, 530);
  } else if (assetId === 'foster') {
    ctx.font = "700 78px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? 'HOGAR TEMPORAL' : 'FOSTER A GALGO', 80, 320);
    ctx.fillStyle = '#D9551E';
    ctx.fillText(lang === 'es' ? 'COSTO CERO ($0)' : 'AT $0 COST', 80, 420);
    ctx.fillStyle = '#0B585B';
    ctx.font = "600 40px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText('Rancagua (O’Higgins) · Lampa (RM)', 80, 540);
    ctx.fillStyle = '#314C57';
    ctx.font = "500 34px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? 'Cubrimos el 100% de alimento, vet y Martingale' : 'We cover 100% of food, vet & Martingale gear', 80, 620);
  } else {
    ctx.font = "700 40px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = '#C4F052';
    ctx.fillText(lang === 'es' ? '24 DE ENERO · RANCAGUA' : 'JANUARY 24 · RANCAGUA', 80, 260);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = "700 92px 'Outfit', 'Plus Jakarta Sans', sans-serif";
    ctx.fillText('BINGO POR', 80, 390);
    ctx.fillText('LOS GALGOS', 80, 495);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = "500 36px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(lang === 'es' ? 'Premios locales · 100% a cirugías veterinarias' : 'Local prizes · 100% funds vet surgeries', 80, 610);
  }

  drawRunningGalgo(ctx, w * 0.5, h - 250, 0.4, isLight ? '#0B585B' : '#C4F052', 3.0);

  ctx.fillStyle = isLight ? '#0B585B' : '#C4F052';
  ctx.fillRect(80, h - 120, 460, 64);
  ctx.fillStyle = isLight ? '#FFFFFF' : '#092129';
  ctx.font = "700 28px 'Outfit', 'Plus Jakarta Sans', sans-serif";
  ctx.fillText('#PONGAMOSLAPATA · GALGOS.CL', 110, h - 78);

  const link = document.createElement('a');
  link.download = `galgos_chile_${assetId}_${lang}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
  showToast(lang === 'es' ? `Gráfica PNG (${assetId}) descargada.` : `Campaign PNG (${assetId}) downloaded!`);
}

export function renderMediaStudio() {
  const s = store.get();
  const lang = getLang();

  const pillsEl = document.getElementById('reelPills');
  if (pillsEl) {
    pillsEl.innerHTML = REELS.map((r, i) => {
      const active = i === s.activeReelIdx;
      return `
      <button type="button" class="pill-btn ${active ? 'active' : ''}" data-reel-idx="${i}" aria-pressed="${active}">
        ${pick(r.label)}
      </button>
    `;
    }).join('');
    pillsEl.querySelectorAll('[data-reel-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.update(st => { st.activeReelIdx = Number(btn.dataset.reelIdx); });
        drawFootageFrame();
      });
    });
  }

  const playBtn = document.getElementById('reelPlayPauseBtn');
  if (playBtn) {
    playBtn.textContent = isPlaying
      ? (lang === 'es' ? 'Pausar' : 'Pause')
      : (lang === 'es' ? 'Reproducir' : 'Play');
    playBtn.setAttribute('aria-pressed', String(isPlaying));
  }
  const speedBtn = document.getElementById('reelSpeedBtn');
  if (speedBtn) {
    speedBtn.textContent = `${s.reelSpeed}×`;
    speedBtn.setAttribute('aria-pressed', String(s.reelSpeed > 1));
  }

  const assetsGrid = document.getElementById('assetKitGrid');
  if (assetsGrid) {
    assetsGrid.innerHTML = ASSET_KIT.map(a => `
      <div class="asset-card">
        ${SVGS.assetPreview(a.id)}
        <div class="mt-xs">
          <strong class="text-sm" style="display:block;">${pick(a.title)}</strong>
          <small class="text-xs text-muted">${pick(a.sub)} · ${a.size}</small>
        </div>
        <button type="button" class="btn btn-glass btn-sm w-full mt-xs" data-dl-asset="${a.id}">
          ${lang === 'es' ? 'Descargar PNG ↓' : 'Download PNG ↓'}
        </button>
      </div>
    `).join('');

    assetsGrid.querySelectorAll('[data-dl-asset]').forEach(btn => {
      btn.addEventListener('click', () => downloadAssetPNG(btn.dataset.dlAsset));
    });
  }

  const pollEl = document.getElementById('communityPollList');
  if (pollEl) {
    const total = CAMPAIGN.pollOptions.reduce((sum, o) => sum + o.baseVotes + (s.pollVoteId === o.id ? 1 : 0), 0);
    pollEl.innerHTML = CAMPAIGN.pollOptions.map(o => {
      const votes = o.baseVotes + (s.pollVoteId === o.id ? 1 : 0);
      const pct = Math.round((votes / total) * 100);
      const voted = s.pollVoteId === o.id;
      return `
        <button type="button" class="poll-option ${voted ? 'voted' : ''}" data-poll-id="${o.id}" aria-pressed="${voted}">
          <div class="poll-bar-bg" style="width:${s.pollVoteId ? pct : 0}%;"></div>
          <span class="poll-text">${pick(o.label)} ${voted ? '✓' : ''}</span>
          <strong class="poll-pct tabular-nums">${s.pollVoteId ? `${pct}%` : (lang === 'es' ? 'Votar' : 'Vote')}</strong>
        </button>
      `;
    }).join('');

    pollEl.querySelectorAll('[data-poll-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.update(st => { st.pollVoteId = btn.dataset.pollId; });
        showToast(lang === 'es' ? '¡Voto registrado en la encuesta comunitaria!' : 'Vote counted in community poll!');
      });
    });
  }

  const artEl = document.getElementById('artGalleryGrid');
  if (artEl) {
    const userArts = s.submissions.art.map((a, idx) => ({
      id: `user-art-${idx}`,
      artist: a.artist,
      title: a.title,
      medium: a.medium,
      likes: 1,
      isNew: true
    }));
    const allArt = [...userArts, ...CAMPAIGN.baselineArtworks];
    artEl.innerHTML = allArt.map(a => {
      const liked = s.likedArtIds.includes(a.id);
      const count = a.likes + (liked ? 1 : 0);
      return `
        <div class="art-entry-card ${a.isNew ? 'is-new' : ''}">
          <div>
            <span class="micro-label text-teal">${a.medium}</span>
            <h4 style="font-size:0.96rem; margin:4px 0 2px;">${a.title}</h4>
            <small class="text-muted">${a.artist}</small>
          </div>
          <button type="button" class="like-pill ${liked ? 'liked' : ''}" data-like-art="${a.id}" aria-pressed="${liked}">
            ♥ ${count}
          </button>
        </div>
      `;
    }).join('');

    artEl.querySelectorAll('[data-like-art]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.likeArt;
        store.update(st => {
          const pos = st.likedArtIds.indexOf(id);
          if (pos >= 0) st.likedArtIds.splice(pos, 1);
          else st.likedArtIds.push(id);
        });
      });
    });
  }

  const wallEl = document.getElementById('donorWallList');
  if (wallEl) {
    const combinedNotes = [
      ...s.wallNotes.map(n => ({ ...n, isNew: true })),
      ...CAMPAIGN.baselineWallNotes.map(n => ({ ...n, isNew: false }))
    ].slice(0, 6);

    wallEl.innerHTML = combinedNotes.map(n => `
      <div class="wall-note ${n.isNew ? 'is-new' : ''}">
        <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
          <strong style="font-size:0.84rem; color:var(--teal);">${n.author} · ${n.city}</strong>
          <span class="micro-label">${n.time}</span>
        </div>
        <p style="font-size:0.84rem; color:var(--text-secondary);">${pick(n.msg)}</p>
      </div>
    `).join('');
  }

  drawFootageFrame();
}

export function initMediaStudio() {
  document.getElementById('reelPlayPauseBtn')?.addEventListener('click', () => {
    isPlaying = !isPlaying;
    renderMediaStudio();
  });

  document.getElementById('reelSpeedBtn')?.addEventListener('click', () => {
    store.update(st => { st.reelSpeed = st.reelSpeed === 1 ? 1.5 : 1; });
  });

  document.getElementById('reelExportBtn')?.addEventListener('click', () => {
    const canvas = document.getElementById('footageCanvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `galgos_reel_frame_${store.get().activeReelIdx + 1}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast(getLang() === 'es' ? 'Cuadro del Reel guardado en PNG.' : 'Reel frame saved as PNG!');
  });

  const canvas = document.getElementById('footageCanvas');
  if (canvas && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
    }, { threshold: 0.05 });
    io.observe(canvas);
  }

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    isPlaying = false;
  }

  document.getElementById('openArtFromGalleryBtn')?.addEventListener('click', () => openOverlay('artContestModal'));

  document.getElementById('donorWallForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = document.getElementById('wallAuthorInput').value.trim();
    const msg = document.getElementById('wallMsgInput').value.trim();
    if (!author || !msg) return;
    store.update(st => {
      st.wallNotes.unshift({
        author,
        city: 'Chile',
        msg,
        time: getLang() === 'es' ? 'Ahora' : 'Just now'
      });
    });
    e.target.reset();
    showToast(getLang() === 'es' ? '¡Mensaje publicado en el Muro Comunitario!' : 'Note posted to the Community Wall!');
  });

  if (!rafId) rafId = requestAnimationFrame(tick);
}
