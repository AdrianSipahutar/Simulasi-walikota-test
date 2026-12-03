import {
  state,
  MAX_MONTHS,
  getMonthLabel,
  getEthicsReputation,
  hasPolicy
} from './state.js';
import { canSignPolicy, getMonthlyPolicyRecurring } from './policies.js';
import {
  DISTRICTS,
  getDistrictStatusText,
  startCityBoard,
  stopCityBoard
} from './board.js';
import {
  drawHudIcon,
  drawPortrait,
  startTitleScene,
  stopTitleScene,
  drawNewspaperIllustration
} from './scene.js';
import { buildReflectionReport } from './reflection.js';

let audioCtx = null;
let typewriterTimer = null;
let typewriterFullText = '';
let typewriterTargetEl = null;

function getAudioContext() {
  if (!state.soundEnabled) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'square', volume = 0.04, delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function playSfx(kind = 'click') {
  if (!state.soundEnabled) return;
  switch (kind) {
    case 'click':
      playTone(540, 0.05, 'square', 0.035, 0);
      playTone(720, 0.05, 'square', 0.03, 0.035);
      break;
    case 'blip':
      playTone(390, 0.02, 'square', 0.015, 0);
      break;
    case 'sign':
      playTone(440, 0.07, 'square', 0.04, 0);
      playTone(587, 0.07, 'square', 0.04, 0.06);
      playTone(880, 0.12, 'square', 0.045, 0.12);
      break;
    case 'good':
      playTone(523, 0.08, 'triangle', 0.05, 0);
      playTone(659, 0.08, 'triangle', 0.05, 0.07);
      playTone(784, 0.14, 'triangle', 0.05, 0.14);
      break;
    case 'bad':
      playTone(260, 0.12, 'sawtooth', 0.04, 0);
      playTone(195, 0.18, 'sawtooth', 0.045, 0.1);
      break;
    case 'fanfare':
      playTone(523, 0.1, 'square', 0.04, 0);
      playTone(659, 0.1, 'square', 0.04, 0.1);
      playTone(784, 0.1, 'square', 0.04, 0.2);
      playTone(1046, 0.25, 'square', 0.045, 0.3);
      break;
    default:
      break;
  }
}

export function finishTypewriter() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
  if (typewriterTargetEl) {
    typewriterTargetEl.textContent = typewriterFullText;
  }
}

export function typewrite(element, text) {
  finishTypewriter();
  if (!element) return;
  typewriterTargetEl = element;
  typewriterFullText = text || '';
  element.textContent = '';

  let idx = 0;
  typewriterTimer = setInterval(() => {
    idx++;
    element.textContent = typewriterFullText.slice(0, idx);
    if (idx % 4 === 1) {
      playSfx('blip');
    }
    if (idx >= typewriterFullText.length) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
  }, 16);
}

export function showToast(message, tone = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `pixel-toast toast-${tone}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

export function initHudIcons() {
  drawHudIcon(document.getElementById('icon-calendar'), 'calendar');
  drawHudIcon(document.getElementById('icon-kas'), 'kas');
  drawHudIcon(document.getElementById('icon-trust'), 'trust');
  drawHudIcon(document.getElementById('icon-environment'), 'environment');
  drawHudIcon(document.getElementById('icon-ethics'), 'ethics');
<<<<<<< HEAD
  drawHudIcon(document.getElementById('mini-icon-kas'), 'kas');
  drawHudIcon(document.getElementById('mini-icon-trust'), 'trust');
  drawHudIcon(document.getElementById('mini-icon-env'), 'environment');
  drawHudIcon(document.getElementById('mini-icon-ethics'), 'ethics');
=======
>>>>>>> 99ed66f33a54b778a27c79569e9ed9dbda0e14f4
  drawHudIcon(
    document.getElementById('icon-sound'),
    state.soundEnabled ? 'sound_on' : 'sound_off'
  );
}

function setBarState(barEl, value) {
  if (!barEl) return;
  const pct = Math.max(0, Math.min(100, value));
  barEl.style.width = `${pct}%`;
  barEl.classList.remove('bar-good', 'bar-warn', 'bar-bad');
  if (pct < 30) {
    barEl.classList.add('bar-bad');
  } else if (pct < 55) {
    barEl.classList.add('bar-warn');
  } else {
    barEl.classList.add('bar-good');
  }
}

<<<<<<< HEAD
function setMiniState(wrapEl, pct) {
  if (!wrapEl) return;
  wrapEl.classList.remove('mini-good', 'mini-warn', 'mini-bad');
  if (pct < 30) {
    wrapEl.classList.add('mini-bad');
  } else if (pct < 55) {
    wrapEl.classList.add('mini-warn');
  } else {
    wrapEl.classList.add('mini-good');
  }
}

=======
>>>>>>> 99ed66f33a54b778a27c79569e9ed9dbda0e14f4
export function renderHud() {
  const monthEl = document.getElementById('hud-month');
  const kasEl = document.getElementById('hud-kas');
  const trustEl = document.getElementById('hud-trust');
  const envEl = document.getElementById('hud-env');
  const ethicsEl = document.getElementById('hud-ethics');
  const netEl = document.getElementById('hud-net-flow');
<<<<<<< HEAD
  const netMobileEl = document.getElementById('hud-net-flow-mobile');
=======
>>>>>>> 99ed66f33a54b778a27c79569e9ed9dbda0e14f4

  if (monthEl) monthEl.textContent = `BLN ${state.month}/${MAX_MONTHS} · ${getMonthLabel()}`;
  if (kasEl) kasEl.textContent = `${state.kas} Jt`;
  if (trustEl) trustEl.textContent = `${state.trust}%`;
  if (envEl) envEl.textContent = `${state.environment}%`;

  const rep = getEthicsReputation();
  if (ethicsEl) ethicsEl.textContent = `${rep}`;

<<<<<<< HEAD
  const miniKas = document.getElementById('mini-kas');
  const miniTrust = document.getElementById('mini-trust');
  const miniEnv = document.getElementById('mini-env');
  const miniEthics = document.getElementById('mini-ethics');
  if (miniKas) miniKas.textContent = `${state.kas}Jt`;
  if (miniTrust) miniTrust.textContent = `${state.trust}%`;
  if (miniEnv) miniEnv.textContent = `${state.environment}%`;
  if (miniEthics) miniEthics.textContent = `${rep}`;

  const kasPct = Math.min(100, (state.kas / 150) * 100);
  setMiniState(document.getElementById('mini-wrap-kas'), kasPct);
  setMiniState(document.getElementById('mini-wrap-trust'), state.trust);
  setMiniState(document.getElementById('mini-wrap-env'), state.environment);
  setMiniState(document.getElementById('mini-wrap-ethics'), rep);

  if (netEl || netMobileEl) {
    const rec = getMonthlyPolicyRecurring();
    const totalNet = 10 + rec.netKas;
    const flowText = `Arus/Bln: ${totalNet >= 0 ? '+' : ''}${totalNet} Jt`;
    if (netEl) netEl.textContent = flowText;
    if (netMobileEl) netMobileEl.textContent = flowText;
  }

  setBarState(document.getElementById('bar-kas'), kasPct);
=======
  if (netEl) {
    const rec = getMonthlyPolicyRecurring();
    const totalNet = 10 + rec.netKas;
    netEl.textContent = `Arus/Bln: ${totalNet >= 0 ? '+' : ''}${totalNet} Jt`;
  }

  setBarState(document.getElementById('bar-kas'), Math.min(100, (state.kas / 150) * 100));
>>>>>>> 99ed66f33a54b778a27c79569e9ed9dbda0e14f4
  setBarState(document.getElementById('bar-trust'), state.trust);
  setBarState(document.getElementById('bar-env'), state.environment);
  setBarState(document.getElementById('bar-ethics'), rep);

  // Update Ethics mini-bars inside popover
  const pop = document.getElementById('ethics-popover-body');
  if (pop && state.gameData.ethics) {
    pop.innerHTML = state.gameData.ethics.dimensions
      .map((dim) => {
        const val = state.ethics[dim.id] ?? 50;
        return `
          <div class="ethic-mini-row">
            <div class="ethic-mini-head">
              <span>${dim.name}</span>
              <strong>${val}</strong>
            </div>
            <div class="pixel-bar-track sm">
              <div class="pixel-bar-fill" style="width:${val}%; background:${dim.color};"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  drawHudIcon(
    document.getElementById('icon-sound'),
    state.soundEnabled ? 'sound_on' : 'sound_off'
  );
}

export function switchScreen(screenName) {
  state.screen = screenName;
  document.querySelectorAll('.screen').forEach((sec) => sec.classList.remove('active'));
  const target = document.getElementById(`screen-${screenName}`);
  if (target) target.classList.add('active');

  const hud = document.getElementById('game-hud');
<<<<<<< HEAD
  const hudToggleBtn = document.getElementById('btn-hud-toggle');
  if (hud) {
    hud.classList.toggle('hidden', screenName === 'title');
    hud.classList.remove('hud-open');
  }
  if (hudToggleBtn) {
    hudToggleBtn.setAttribute('aria-expanded', 'false');
    hudToggleBtn.textContent = 'STATUS ▾';
=======
  if (hud) {
    hud.classList.toggle('hidden', screenName === 'title');
>>>>>>> 99ed66f33a54b778a27c79569e9ed9dbda0e14f4
  }

  if (screenName === 'title') {
    stopCityBoard();
    startTitleScene(document.getElementById('title-canvas'));
  } else if (screenName === 'game') {
    stopTitleScene();
    initHudIcons();
    renderHud();
    startCityBoard(document.getElementById('city-board-canvas'), (district) => {
      playSfx('click');
      renderDistrictInspector(district);
    });
  } else {
    stopTitleScene();
    stopCityBoard();
  }
}

export function renderDistrictInspector(district = null) {
  const titleEl = document.getElementById('inspector-title');
  const descEl = document.getElementById('inspector-desc');
  if (!titleEl || !descEl) return;

  const target =
    district ||
    DISTRICTS.find((d) => d.id === state.selectedDistrict) ||
    DISTRICTS[1];

  titleEl.textContent = `DISTRIK: ${target.name.toUpperCase()}`;
  descEl.textContent = getDistrictStatusText(target.id);
}

export function renderAdvisor(animate = true) {
  const canvas = document.getElementById('advisor-portrait');
  const speakerEl = document.getElementById('advisor-speaker');
  const textEl = document.getElementById('advisor-text');

  drawPortrait(canvas, 'advisor', state.advisor.mood || 'neutral');
  if (speakerEl) speakerEl.textContent = state.advisor.speaker;
  if (textEl) {
    if (animate) {
      typewrite(textEl, state.advisor.text);
    } else {
      finishTypewriter();
      textEl.textContent = state.advisor.text;
    }
  }
}

function formatDeltaBadge(label, val) {
  if (!val) return '';
  const sign = val > 0 ? `+${val}` : `${val}`;
  const cls = val > 0 ? 'tag-pos' : 'tag-neg';
  return `<span class="pixel-tag ${cls}">${label} ${sign}</span>`;
}

export function renderDeskTabs(handlers) {
  document.querySelectorAll('.desk-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
  });

  const panelSurat = document.getElementById('panel-surat');
  const panelKebijakan = document.getElementById('panel-kebijakan');
  const panelRiwayat = document.getElementById('panel-riwayat');

  panelSurat.classList.toggle('hidden', state.activeTab !== 'surat');
  panelKebijakan.classList.toggle('hidden', state.activeTab !== 'kebijakan');
  panelRiwayat.classList.toggle('hidden', state.activeTab !== 'riwayat');

  if (state.activeTab === 'surat') {
    renderStoryPanel(handlers.onChooseStory);
  } else if (state.activeTab === 'kebijakan') {
    renderPolicyPanel(handlers.onSignPolicy);
  } else {
    renderHistoryPanel();
  }
}

export function renderStoryPanel(onChooseStory) {
  const container = document.getElementById('panel-surat');
  const story = state.currentStory;
  if (!container || !story) return;

  const bannerHtml = state.lastTurnSummary
    ? `<div class="turn-result-banner">
        <strong>LAPORAN BULAN ${state.lastTurnSummary.month}:</strong> ${state.lastTurnSummary.outcomeText}
      </div>`
    : '';

  const choicesHtml = story.choices
    .map((ch, idx) => {
      const cost = ch.cost || 0;
      const disabled = cost > 0 && state.kas < cost;
      const badges = [
        cost > 0 ? `<span class="pixel-tag tag-cost">Biaya ${cost} Jt</span>` : '',
        formatDeltaBadge('Kas', ch.effects.kas && cost === 0 ? ch.effects.kas : ch.effects.kas > 0 ? ch.effects.kas : 0),
        formatDeltaBadge('Warga', ch.effects.trust),
        formatDeltaBadge('Alam', ch.effects.environment)
      ]
        .filter(Boolean)
        .join('');

      return `
        <button type="button" class="pixel-btn choice-btn" data-choice="${idx}" ${disabled ? 'disabled' : ''}>
          <span class="choice-num">[${idx + 1}]</span>
          <span class="choice-body">
            <span class="choice-label">${ch.label}</span>
            <span class="choice-tags">${badges || '<span class="pixel-tag">Tanpa Biaya</span>'}</span>
          </span>
        </button>
      `;
    })
    .join('');

  container.innerHTML = `
    ${bannerHtml}
    <article class="letter-card">
      <div class="letter-header">
        <canvas id="story-sender-portrait" class="pixel-portrait-sm" width="32" height="32"></canvas>
        <div class="letter-meta">
          <div class="letter-top-row">
            <span class="stamp-badge">${story.category}</span>
            <span class="letter-month">SURAT #${state.month} · ${getMonthLabel()}</span>
          </div>
          <h3>${story.title}</h3>
          <p class="letter-sender">Dari: <strong>${story.sender}</strong> (${story.senderRole})</p>
        </div>
      </div>
      <p class="letter-body">"${story.prompt}"</p>
      <div class="choices-stack">
        <div class="choices-heading">PILIH KEPUTUSAN WALI KOTA (MENUTUP BULAN ${state.month}):</div>
        ${choicesHtml}
      </div>
    </article>
  `;

  drawPortrait(
    document.getElementById('story-sender-portrait'),
    story.portraitType || 'vendor',
    'neutral'
  );

  container.querySelectorAll('.choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => onChooseStory(Number(btn.dataset.choice)));
  });
}

export function renderPolicyPanel(onSignPolicy) {
  const container = document.getElementById('panel-kebijakan');
  if (!container) return;

  const cardsHtml = state.gameData.policies
    .map((p) => {
      const signed = hasPolicy(p.id);
      const check = canSignPolicy(p);
      const effects = [
        formatDeltaBadge('Kas', p.effects.kas),
        formatDeltaBadge('Warga', p.effects.trust),
        formatDeltaBadge('Alam', p.effects.environment),
        p.income ? `<span class="pixel-tag tag-pos">+${p.income} Jt/bln</span>` : '',
        p.upkeep ? `<span class="pixel-tag tag-cost">-${p.upkeep} Jt/bln</span>` : ''
      ]
        .filter(Boolean)
        .join('');

      return `
        <article class="policy-doc ${signed ? 'is-signed' : ''}">
          <div class="policy-doc-head">
            <span class="stamp-badge">${p.category}</span>
            <span class="cost-pill">${p.cost} Jt</span>
          </div>
          <h4>${p.title}</h4>
          <p>${p.description}</p>
          <div class="policy-effects">${effects}</div>
          <div class="policy-doc-foot">
            ${
              signed
                ? '<span class="signed-stamp">✔ SK BERLAKU</span>'
                : `<button type="button" class="pixel-btn btn-primary btn-sign" data-policy="${p.id}" ${
                    !check.ok ? 'disabled' : ''
                  }>TANDA TANGANI SK</button>`
            }
          </div>
        </article>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="policy-intro-bar">
      <span>Ditandatangani kapan saja selama menjabat. SK mengubah peta kota secara permanen!</span>
      <strong>${state.signedPolicies.length}/${state.gameData.policies.length} SK Aktif</strong>
    </div>
    <div class="policies-list">${cardsHtml}</div>
  `;

  container.querySelectorAll('.btn-sign').forEach((btn) => {
    btn.addEventListener('click', () => onSignPolicy(btn.dataset.policy));
  });
}

export function renderHistoryPanel() {
  const container = document.getElementById('panel-riwayat');
  if (!container) return;

  if (state.history.length === 0) {
    container.innerHTML = `
      <div class="empty-history">
        Belum ada catatan keputusan. Tinjau Surat Laporan atau tanda tangani SK Kebijakan untuk memulai arsip jabatan Anda.
      </div>
    `;
    return;
  }

  const itemsHtml = [...state.history]
    .reverse()
    .map(
      (item) => `
      <li class="history-item">
        <div class="history-head">
          <span class="stamp-badge">${item.monthLabel}</span>
          <strong>${item.title}</strong>
        </div>
        <div class="history-choice">Keputusan: ${item.choice}</div>
        <p class="history-note">${item.note}</p>
      </li>
    `
    )
    .join('');

  container.innerHTML = `<ul class="history-list">${itemsHtml}</ul>`;
}

export function renderReflection(onRestart) {
  const report = buildReflectionReport();
  const container = document.getElementById('reflection-newspaper');
  if (!container) return;

  const dimsHtml = report.dimensions
    .map(
      (d) => `
      <div class="news-ethic-box">
        <div class="news-ethic-head">
          <strong>${d.name}</strong>
          <span>${d.score}/100</span>
        </div>
        <div class="pixel-bar-track">
          <div class="pixel-bar-fill" style="width:${d.score}%; background:${d.color};"></div>
        </div>
        <p>${d.description}</p>
      </div>
    `
    )
    .join('');

  const moralHtml = report.moralConsequences
    .map((m) => `<li class="moral-item moral-${m.type}">${m.text}</li>`)
    .join('');

  const lawsHtml = report.laws
    .map(
      (l) => `
      <div class="law-box">
        <span class="stamp-badge">${l.code}</span>
        <strong>${l.title}</strong>
        <p>${l.detail}</p>
      </div>
    `
    )
    .join('');

  const logHtml = report.history
    .slice(0, 12)
    .map(
      (h) => `
      <li><strong>[${h.monthLabel}]</strong> ${h.title} — <em>${h.choice}</em></li>
    `
    )
    .join('');

  container.innerHTML = `
    <div class="newspaper-masthead">
      <div class="masthead-top">
        <span>${report.stamp}</span>
        <span>BULAN TERAKHIR: ${getMonthLabel()}</span>
        <span>SKOR ETIKA: ${report.reputation}/100</span>
      </div>
      <h2>WARTA BALAI KOTA</h2>
      <p class="masthead-sub">EDISI KHUSUS EVALUASI ETIKA & TATA KELOLA KEPEMIMPINAN</p>
    </div>

    <div class="newspaper-hero tone-${report.verdictTone}">
      <div class="news-photo-wrap">
        <canvas id="news-photo-canvas" class="news-photo-canvas" width="240" height="104"></canvas>
        <span class="photo-caption">Foto Dokumentasi Balai Kota · ${getMonthLabel()}</span>
      </div>
      <div class="news-headline-col">
        <span class="archetype-badge">${report.archetypeTitle}</span>
        <h3>${report.headline}</h3>
        <p>${report.leadSummary}</p>
      </div>
    </div>

    <div class="news-stats-strip">
      <div class="news-stat"><span>MASA JABATAN</span><strong>${state.month} / ${MAX_MONTHS} BLN</strong></div>
      <div class="news-stat"><span>KAS KOTA</span><strong>${state.kas} Jt</strong></div>
      <div class="news-stat"><span>KEPUASAN WARGA</span><strong>${state.trust}%</strong></div>
      <div class="news-stat"><span>LINGKUNGAN</span><strong>${state.environment}%</strong></div>
      <div class="news-stat"><span>REPUTASI ETIKA</span><strong>${report.reputation}/100</strong></div>
    </div>

    <section class="news-section">
      <h4>1. PROFIL 4 DIMENSI ETIKA KEPEMIMPINAN</h4>
      <div class="news-ethics-grid">${dimsHtml}</div>
    </section>

    <section class="news-section">
      <h4>2. BEDAH KONSEKUENSI MORAL KEBIJAKAN</h4>
      <ul class="moral-list">${moralHtml}</ul>
    </section>

    <section class="news-section">
      <h4>3. RUJUKAN HUKUM & ETIKA PROFESI PUBLIK</h4>
      <div class="news-laws-grid">${lawsHtml}</div>
    </section>

    <section class="news-section">
      <h4>4. ARSIP KEPUTUSAN TERAKHIR</h4>
      <ul class="news-archive-list">${logHtml || '<li>Tidak ada keputusan tercatat.</li>'}</ul>
    </section>

    <div class="news-actions">
      <button type="button" id="btn-restart-term" class="pixel-btn btn-primary btn-lg">MENJABAT LAGI (PERIODE BARU)</button>
    </div>
  `;

  drawNewspaperIllustration(document.getElementById('news-photo-canvas'), state);
  document.getElementById('btn-restart-term').addEventListener('click', onRestart);
}
