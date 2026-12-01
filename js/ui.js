import { state, INITIAL_BUDGET } from './state.js';
import { isPolicySelected } from './policies.js';
import {
  BOARD_ROWS,
  BOARD_COLS,
  BOARD_TOOLS,
  getDynamicQuotas,
  getSpecialSlotType
} from './board.js';
import { generateSimulationTimeline, getStoryQuoteForMeter } from './simulation.js';
import { calculateFinalScore, getHighlightedEthicIds } from './reflection.js';

const EFFECT_LABELS = {
  pedestrian: 'Pejalan Kaki',
  vendor: 'PKL',
  driver: 'Ojol/Angkot',
  traffic: 'Lalu Lintas'
};

const OBJECT_ILLUSTRATIONS = {
  pedestrian: `
    <svg class="placed-svg" viewBox="0 0 64 48" aria-hidden="true">
      <rect x="6" y="18" width="52" height="12" rx="3" fill="#065f46" stroke="#34d399" stroke-width="1.5"/>
      <rect x="11" y="10" width="6" height="24" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="11" y="17" width="6" height="5" fill="#0f172a"/>
      <rect x="29" y="10" width="6" height="24" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="29" y="17" width="6" height="5" fill="#0f172a"/>
      <rect x="47" y="10" width="6" height="24" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="47" y="17" width="6" height="5" fill="#0f172a"/>
    </svg>
  `,
  vendor: `
    <svg class="placed-svg" viewBox="0 0 64 48" aria-hidden="true">
      <rect x="10" y="22" width="44" height="20" rx="3" fill="#92400e" stroke="#fbbf24" stroke-width="1.5"/>
      <polygon points="6,22 14,8 50,8 58,22" fill="#ea580c"/>
      <polygon points="14,8 23,8 19,22 6,22" fill="#fef3c7"/>
      <polygon points="32,8 41,8 45,22 32,22" fill="#fef3c7"/>
      <rect x="16" y="27" width="12" height="8" rx="1.5" fill="#fde68a"/>
      <rect x="34" y="27" width="14" height="8" rx="1.5" fill="#fed7aa"/>
    </svg>
  `,
  driver: `
    <svg class="placed-svg" viewBox="0 0 64 48" aria-hidden="true">
      <rect x="6" y="6" width="52" height="36" rx="6" fill="#0f294a" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="12" y="10" width="40" height="9" rx="2" fill="#0284c7"/>
      <text x="32" y="16.5" text-anchor="middle" fill="#ffffff" font-size="6.5" font-weight="bold">HALTE OJOL</text>
      <rect x="16" y="25" width="12" height="12" rx="3" fill="#22c55e"/>
      <rect x="34" y="24" width="16" height="13" rx="3" fill="#facc15"/>
    </svg>
  `
};

function getSlotStatus(row, col, toolId) {
  const isGateZone = col >= 1 && col <= 4;
  const special = getSpecialSlotType(row, col);

  if (toolId === 'pedestrian') {
    if (row === 0) return { state: 'good', label: '✅ Trotoar Steril' };
    if (row === 1) return { state: 'warn', label: '⚠️ Di Bahu Jalan' };
    return { state: 'bad', label: '🚨 Halangi Aspal' };
  }

  if (toolId === 'vendor') {
    if (row === 0) return { state: 'bad', label: '⚠️ Trotoar Tertutup' };
    if (row === 2) return { state: 'bad', label: '🚨 Makan Badan Jalan' };
    if (special && special.type === 'vendor') {
      return { state: 'good', label: '✅ Zona Resmi Ramai' };
    }
    return isGateZone
      ? { state: 'good', label: '✅ Dekat Pembeli' }
      : { state: 'warn', label: '📉 Ujung Sepi' };
  }

  if (toolId === 'driver') {
    if (row === 0) return { state: 'bad', label: '⚠️ Naik Trotoar' };
    if (row === 2) return { state: 'bad', label: '🚨 Bikin Macet' };
    if (special && special.type === 'driver') {
      return { state: 'good', label: '✅ Titik Jemput Resmi' };
    }
    return isGateZone
      ? { state: 'good', label: '✅ Teluk Strategis' }
      : { state: 'warn', label: '📉 Terlalu Jauh' };
  }

  return null;
}

function getEmptySlotCue(row, col) {
  const special = getSpecialSlotType(row, col);
  if (special) return special.label;

  const isCenterGate = col === 2 || col === 3;
  const isGateBuffer = col === 1 || col === 4;

  if (row === 0) {
    return isCenterGate ? 'Arus Pejalan Padat' : 'Trotoar Paving';
  }
  if (row === 1) {
    if (isCenterGate) return 'Depan Gerbang (Ramai)';
    if (isGateBuffer) return 'Bahu Jalan Strategis';
    return 'Ujung Koridor (Sepi)';
  }
  return isCenterGate ? 'Zebra Cross / Lajur' : 'Aspal Lalu Lintas';
}

function buildStreetSceneElement(options = {}) {
  const { interactive = true, handlers = null, simStep = null } = options;
  const hasWidenedSidewalk = state.chosenPolicies.some((p) => p.id === 'lebar-trotoar');
  const quotas = getDynamicQuotas();

  const scrollWrapper = document.createElement('div');
  scrollWrapper.className = 'street-scene-scroll';

  const streetScene = document.createElement('div');
  streetScene.className = 'street-scene';

  const backdrop = document.createElement('div');
  backdrop.className = 'campus-backdrop';
  backdrop.innerHTML = `
    <div class="campus-wall-segment"><span>🌳 Pagar Kawasan</span><small>Sisi Barat</small></div>
    <div class="campus-wall-segment"><span>🏪 Ruko & Warung</span><small>Area Ramai</small></div>
    <div class="campus-gate-span">
      <span>🏛️ GERBANG UTAMA KAMPUS / PASAR</span>
      <small>⬇ Titik Keluar-Masuk Utama Mahasiswa & Warga ⬇</small>
    </div>
    <div class="campus-wall-segment"><span>🚏 Halte Kecil</span><small>Area Ramai</small></div>
    <div class="campus-wall-segment"><span>🌳 Pagar Kawasan</span><small>Sisi Timur</small></div>
  `;
  streetScene.appendChild(backdrop);

  const zoneClasses = [
    `zone-sidewalk${hasWidenedSidewalk ? ' sidewalk-widened' : ''}`,
    'zone-shoulder',
    'zone-road'
  ];

  BOARD_ROWS.forEach((rowMeta, rowIndex) => {
    const zoneSection = document.createElement('div');
    zoneSection.className = `street-zone ${zoneClasses[rowIndex]}`;

    const bannerTitle =
      rowIndex === 0 && hasWidenedSidewalk
        ? `${rowMeta.name} (Diperlebar)`
        : rowMeta.name;

    const banner = document.createElement('div');
    banner.className = 'street-zone-banner';
    banner.innerHTML = `
      <span>${bannerTitle}</span>
      <span>${rowMeta.hint}</span>
    `;
    zoneSection.appendChild(banner);

    if (!interactive && simStep !== null) {
      const strip = document.createElement('div');
      if (rowIndex === 0) {
        const unsafe = state.meters.pedestrian < 35;
        strip.className = `sim-crowd-strip${unsafe ? ' danger-strip' : ''}`;
        strip.innerHTML = unsafe
          ? '<span>⚠️ Trotoar terhalang — sebagian pejalan kaki terpaksa berjalan di badan jalan!</span><span>🚶 🚶</span>'
          : '<span>✅ Pejalan kaki melintas aman di jalur trotoar</span><span>🚶 🚶 🚶</span>';
      } else if (rowIndex === 1) {
        const evicted = quotas.vendor === 0;
        strip.className = `sim-crowd-strip${evicted ? ' danger-strip' : ''}`;
        strip.innerHTML = evicted
          ? '<span>🚫 Lapak PKL kosong akibat penertiban tanpa relokasi</span><span>💸 Omzet 0</span>'
          : '<span>Aktivitas transaksi mikro & tunggu penumpang di bahu jalan</span><span>🛍️ 🛵</span>';
      } else {
        const jammed = state.meters.traffic < 38;
        strip.className = `sim-crowd-strip${jammed ? ' danger-strip' : ''}`;
        strip.innerHTML = jammed
          ? '<span>🚨 Penyempitan lajur memicu antrean panjang kendaraan!</span><span>🚗🚕🚌🛵</span>'
          : '<span>Arus lalu lintas utama bergerak lancar</span><span>🚗 🚌 🛵</span>';
      }
      zoneSection.appendChild(strip);
    }

    const cellsRow = document.createElement('div');
    cellsRow.className = 'street-cells';

    for (let c = 0; c < BOARD_COLS; c++) {
      const cellValue = state.board[rowMeta.id][c];
      const isGateCorridor = c === 2 || c === 3;
      const special = getSpecialSlotType(rowMeta.id, c);
      const status = cellValue ? getSlotStatus(rowMeta.id, c, cellValue) : null;

      const slot = document.createElement('div');
      slot.className = [
        'street-slot',
        interactive ? '' : 'readonly',
        isGateCorridor ? 'gate-corridor' : '',
        special ? `special-${special.type}` : '',
        status ? `state-${status.state}` : ''
      ]
        .filter(Boolean)
        .join(' ');

      const topLabel = getEmptySlotCue(rowMeta.id, c);
      const topTagClass = special ? 'slot-hint-top special-tag' : 'slot-hint-top';

      if (cellValue) {
        const tool = BOARD_TOOLS[cellValue];
        slot.innerHTML = `
          <span class="${topTagClass}">${topLabel}</span>
          <div class="placed-visual">
            ${OBJECT_ILLUSTRATIONS[cellValue]}
            <span class="placed-name">${tool.label}</span>
          </div>
          <span class="slot-status-pill ${status.state}">${status.label}</span>
        `;
      } else {
        const emptyText = interactive
          ? '+ Pasang'
          : rowIndex === 2 && state.meters.pedestrian < 35 && isGateCorridor
            ? '🚶 Pejalan di Aspal'
            : 'Kosong';
        slot.innerHTML = `
          <span class="${topTagClass}">${topLabel}</span>
          <span class="slot-empty-cue">${emptyText}</span>
          <span style="font-size: 0.62rem; color: rgba(255,255,255,0.45);">Kolom ${c + 1}</span>
        `;
      }

      if (interactive && handlers) {
        slot.addEventListener('click', () => handlers.onCellClick(rowMeta.id, c));
        slot.addEventListener('dragover', (e) => e.preventDefault());
        slot.addEventListener('drop', (e) => {
          e.preventDefault();
          const draggedTool = e.dataTransfer.getData('text/plain');
          handlers.onCellDrop(rowMeta.id, c, draggedTool || null);
        });
      }

      cellsRow.appendChild(slot);
    }

    zoneSection.appendChild(cellsRow);

    if (rowIndex === 2) {
      const centerLine = document.createElement('div');
      centerLine.className = 'road-center-line';
      zoneSection.appendChild(centerLine);

      const isJammed = state.meters.traffic < 38;
      const trafficStrip = document.createElement('div');
      trafficStrip.className = 'road-traffic-strip';
      trafficStrip.innerHTML = `
        <span>⬅ Arah Pusat Kota</span>
        <span class="traffic-flow-anim${isJammed ? ' jammed' : ''}">
          ${isJammed ? '🚨 MACET: 🚗🚕🚌🛵🚗🚕' : '🚗 &nbsp;&nbsp;&nbsp; 🚌 &nbsp;&nbsp;&nbsp; 🛵 &nbsp;&nbsp;&nbsp; 🚕'}
        </span>
        <span>Arah Pinggiran Kota ➡</span>
      `;
      zoneSection.appendChild(trafficStrip);
    }

    streetScene.appendChild(zoneSection);

    if (rowIndex === 0) {
      const kerb = document.createElement('div');
      kerb.className = 'street-kerb';
      streetScene.appendChild(kerb);
    }
  });

  scrollWrapper.appendChild(streetScene);
  return scrollWrapper;
}

export function showToast(message) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

export function switchScreen(screenName) {
  state.screen = screenName;
  document.querySelectorAll('.screen').forEach((sec) => sec.classList.remove('active'));
  const target = document.getElementById(`screen-${screenName}`);
  if (target) target.classList.add('active');

  const hud = document.getElementById('app-header');
  if (screenName === 'intro') {
    hud.classList.add('hidden');
  } else {
    hud.classList.remove('hidden');
  }

  const phaseMap = {
    phase1: 'Fase 1 · Kebijakan',
    phase2: 'Fase 2 · Tata Denah',
    phase3: 'Fase 3 · Simulasi Harian',
    phase4: 'Fase 4 · Refleksi Etika'
  };
  document.getElementById('hud-phase-label').textContent = phaseMap[screenName] || '';
  updateHud();
}

export function updateHud() {
  document.getElementById('hud-budget-value').textContent = `${state.budget} / ${INITIAL_BUDGET} Poin`;

  for (const [key, value] of Object.entries(state.meters)) {
    const valEl = document.getElementById(`meter-${key}-val`);
    const barEl = document.getElementById(`meter-${key}-bar`);
    if (!valEl || !barEl) continue;

    valEl.textContent = value;
    barEl.style.width = `${value}%`;
    barEl.classList.remove('danger', 'warning', 'good');

    if (value < 20) {
      barEl.classList.add('danger');
    } else if (value < 45) {
      barEl.classList.add('warning');
    } else if (value >= 65) {
      barEl.classList.add('good');
    }
  }
}

export function renderPhase1(onTogglePolicy) {
  const grid = document.getElementById('policy-grid');
  grid.innerHTML = '';

  for (const policy of state.gameData.policies) {
    const selected = isPolicySelected(policy.id);
    const unaffordable = !selected && state.budget < policy.cost;

    const card = document.createElement('div');
    card.className = `policy-card${selected ? ' selected' : ''}${unaffordable ? ' unaffordable' : ''}`;

    const effectsHtml = Object.entries(policy.effect)
      .filter(([, val]) => val !== 0)
      .map(([key, val]) => {
        const sign = val > 0 ? `+${val}` : `${val}`;
        const cls = val > 0 ? 'pos' : 'neg';
        return `<span class="effect-pill ${cls}">${EFFECT_LABELS[key]} ${sign}</span>`;
      })
      .join('');

    card.innerHTML = `
      <div>
        <div class="policy-top">
          <h3>${policy.name}</h3>
          <span class="cost-badge">${policy.cost} Poin</span>
        </div>
        <p class="policy-desc" style="margin-top: 8px;">${policy.description}</p>
      </div>
      <div class="effect-tags">${effectsHtml}</div>
    `;

    card.addEventListener('click', () => onTogglePolicy(policy));
    grid.appendChild(card);
  }

  const summary = document.getElementById('selected-policy-summary');
  const nextBtn = document.getElementById('btn-to-phase2');

  if (state.chosenPolicies.length === 0) {
    summary.innerHTML = '<span class="muted">Pilih minimal 1 kebijakan untuk melanjutkan</span>';
    nextBtn.disabled = true;
  } else {
    summary.innerHTML = state.chosenPolicies
      .map((p) => `<span class="chip">${p.name} (${p.cost}p)</span>`)
      .join('');
    nextBtn.disabled = false;
  }

  updateHud();
}

export function renderPhase2(handlers) {
  const palette = document.getElementById('tool-palette');
  const counts = state.boardEvaluation.placedCount;
  const quotas = getDynamicQuotas();

  palette.innerHTML = Object.values(BOARD_TOOLS)
    .map((tool) => {
      const quota = quotas[tool.id];
      const used = counts[tool.id] || 0;
      const isBanned = quota === 0;
      const active = !isBanned && state.selectedTool === tool.id;
      const counterText = isBanned ? 'Dilarang (0/0)' : `${used}/${quota}`;
      const subText = isBanned ? 'Ditiadakan oleh kebijakan Fase 1' : tool.desc;

      return `
        <button type="button" class="tool-btn${active ? ' active' : ''}${isBanned ? ' banned' : ''}" data-tool="${tool.id}" draggable="${!isBanned}">
          <div class="tool-btn-head">
            <span>${tool.icon} ${tool.label}</span>
            <span>${counterText}</span>
          </div>
          <small>${subText}</small>
        </button>
      `;
    })
    .join('');

  palette.querySelectorAll('.tool-btn').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onSelectTool(btn.dataset.tool));
    btn.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', btn.dataset.tool);
      handlers.onSelectTool(btn.dataset.tool);
    });
  });

  const boardGrid = document.getElementById('board-grid');
  boardGrid.innerHTML = '';
  boardGrid.appendChild(buildStreetSceneElement({ interactive: true, handlers }));

  const feedbackList = document.getElementById('board-feedback-list');
  feedbackList.innerHTML = state.boardEvaluation.messages
    .map((m) => `<li class="feedback-item ${m.type}">${m.text}</li>`)
    .join('');

  const proceedBtn = document.getElementById('btn-to-phase3');
  proceedBtn.disabled = !state.boardEvaluation.isComplete;
  updateHud();
}

export function renderPhase3(onSelectStep) {
  const timeline = generateSimulationTimeline(state);
  const current = timeline[state.simStep] || timeline[0];

  const tabs = document.getElementById('sim-time-tabs');
  tabs.innerHTML = timeline
    .map(
      (item, idx) => `
      <button type="button" class="time-tab${idx === state.simStep ? ' active' : ''}" data-step="${idx}">
        <strong>${item.tabLabel}</strong>
        <span>${item.timeRange}</span>
      </button>
    `
    )
    .join('');

  tabs.querySelectorAll('.time-tab').forEach((btn) => {
    btn.addEventListener('click', () => onSelectStep(Number(btn.dataset.step)));
  });

  document.getElementById('sim-stage-title').textContent = current.title;
  document.getElementById('sim-stage-badge').textContent = current.badge;
  document.getElementById('sim-stage-desc').textContent = current.description;

  const track = document.getElementById('sim-visual-track');
  track.innerHTML = '';
  track.appendChild(buildStreetSceneElement({ interactive: false, simStep: state.simStep }));

  const eventsList = document.getElementById('sim-events-list');
  eventsList.innerHTML = current.events
    .map((ev) => `<li class="${ev.alert ? 'alert' : ''}">${ev.text}</li>`)
    .join('');

  const storiesGrid = document.getElementById('sim-stories-grid');
  storiesGrid.innerHTML = state.gameData.stories
    .map((story) => {
      const reaction = getStoryQuoteForMeter(story, state.meters);
      return `
        <article class="story-card">
          <div>
            <div class="story-role">
              <span class="story-avatar">${story.avatar}</span>
              <div>
                <h4>${story.name}</h4>
                <span>${story.role} · <strong>${reaction.tone}</strong></span>
              </div>
            </div>
            <p class="story-quote" style="margin-top: 12px;">"${reaction.text}"</p>
          </div>
          <p class="story-source">${story.source}</p>
        </article>
      `;
    })
    .join('');

  const nextBtn = document.getElementById('btn-next-sim-step');
  const finishBtn = document.getElementById('btn-to-phase4');

  if (state.simStep < timeline.length - 1) {
    nextBtn.classList.remove('hidden');
    finishBtn.classList.add('hidden');
  } else {
    nextBtn.classList.add('hidden');
    finishBtn.classList.remove('hidden');
  }

  updateHud();
}

export function renderPhase4() {
  const result = calculateFinalScore(state.meters);

  document.getElementById('final-score-value').textContent = result.finalScore;
  document.getElementById('final-score-grade').textContent = result.grade;
  document.getElementById('final-score-title').textContent = result.title;
  document.getElementById('final-score-note').textContent = result.note;

  const finalMeters = document.getElementById('final-meters-grid');
  finalMeters.innerHTML = Object.entries(state.meters)
    .map(([key, val]) => {
      const status = val < 20 ? 'Krisis (< 20)' : val >= 60 ? 'Terjaga Baik' : 'Moderat';
      return `
        <div class="final-meter-box">
          <span class="muted">${EFFECT_LABELS[key]}</span>
          <strong>${val} / 100</strong>
          <small>${status}</small>
        </div>
      `;
    })
    .join('');

  const highlighted = getHighlightedEthicIds(state);
  const ethicsGrid = document.getElementById('reflection-ethics-grid');
  ethicsGrid.innerHTML = state.gameData.ethics.lenses
    .map((lens) => {
      const isActive = highlighted.has(lens.id);
      return `
        <div class="ethic-card${isActive ? ' highlighted' : ''}">
          <h4>${lens.title}${isActive ? ' ★' : ''}</h4>
          <p>${lens.summary}</p>
        </div>
      `;
    })
    .join('');

  const lawsList = document.getElementById('reflection-laws-list');
  lawsList.innerHTML = state.gameData.ethics.laws
    .map(
      (law) => `
      <div class="law-item">
        <strong>${law.title}</strong>
        <p>${law.detail}</p>
      </div>
    `
    )
    .join('');

  const solutionsGrid = document.getElementById('reflection-solutions-grid');
  solutionsGrid.innerHTML = state.gameData.ethics.solutions
    .map(
      (sol) => `
      <div class="solution-card">
        <h4>${sol.category}</h4>
        <p>${sol.detail}</p>
      </div>
    `
    )
    .join('');

  updateHud();
}