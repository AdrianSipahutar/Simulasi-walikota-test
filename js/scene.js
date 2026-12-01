// Gambar jalan dan objek dalam SVG. viewBox 1000x650, grid 10 kolom x 5 baris (petak 100px).
export const CELL = 100, COLS = 10, ROWS = 5, TOP = 90, W = 1000, H = 650;
const NS = 'http://www.w3.org/2000/svg';

export function svg(tag, attrs = {}, parent) {
  const el = document.createElementNS(NS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(el);
  return el;
}

const has = (state, id) => state.chosenPolicies.includes(id);

export function drawStreet(root, state) {
  root.innerHTML = '';
  svg('rect', { x: 0, y: 0, width: W, height: H, fill: '#cfe3ee' }, root);

  // gedung dan gerbang kampus
  [[0, 60, 110, '#b9b2a4'], [110, 40, 90, '#a8a294'], [700, 55, 100, '#b9b2a4'], [800, 35, 90, '#a8a294'], [890, 60, 110, '#b9b2a4']]
    .forEach(([x, h, w, fill]) => svg('rect', { x, y: TOP - h, width: w, height: h, fill }, root));
  const gate = svg('g', {}, root);
  svg('rect', { x: 340, y: TOP - 70, width: 24, height: 70, fill: '#8c4b3a' }, gate);
  svg('rect', { x: 636, y: TOP - 70, width: 24, height: 70, fill: '#8c4b3a' }, gate);
  svg('rect', { x: 330, y: TOP - 86, width: 340, height: 24, fill: '#6e3a2c' }, gate);
  svg('text', { x: 500, y: TOP - 69, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 600, fill: '#faf9f5' }, gate).textContent = 'Gerbang kampus';

  // trotoar atas dan bawah
  for (const r of [0, 4]) {
    svg('rect', { x: 0, y: TOP + r * CELL, width: W, height: CELL, fill: '#d8d4ca' }, root);
    for (let x = 0; x <= W; x += 50) svg('line', { x1: x, y1: TOP + r * CELL, x2: x, y2: TOP + r * CELL + CELL, stroke: '#c4bfb3', 'stroke-width': 1 }, root);
  }
  // jalan
  svg('rect', { x: 0, y: TOP + CELL, width: W, height: CELL * 3, fill: '#50565d' }, root);
  svg('rect', { x: 0, y: TOP + CELL - 3, width: W, height: 3, fill: '#9a958a' }, root);
  svg('rect', { x: 0, y: TOP + CELL * 4, width: W, height: 3, fill: '#9a958a' }, root);
  for (const r of [2, 3]) svg('line', { x1: 0, y1: TOP + r * CELL, x2: W, y2: TOP + r * CELL, stroke: '#fff', 'stroke-width': 3, 'stroke-dasharray': '28 22', opacity: 0.6 }, root);

  // deretan toko di bawah
  ['#c9a66b', '#9fb8a0', '#c98f7a', '#a7a3c4', '#d1c07d'].forEach((fill, i) => {
    svg('rect', { x: i * 200, y: TOP + CELL * 5, width: 196, height: H - TOP - CELL * 5, fill }, root);
    svg('rect', { x: i * 200 + 20, y: TOP + CELL * 5 + 18, width: 70, height: 34, fill: '#faf9f5', opacity: 0.7 }, root);
  });

  // zona dari kebijakan
  if (has(state, 'zona-pkl')) zone(root, 600, TOP + CELL * 4, 300, '#2f7d6b', 'Zona PKL');
  if (has(state, 'bay-ojol')) zone(root, 100, TOP + CELL * 3, 300, '#2b6a9e', 'Bay ojol/angkot');
}

function zone(root, x, y, w, color, label) {
  svg('rect', { x, y, width: w, height: CELL, fill: color, opacity: 0.22 }, root);
  svg('rect', { x: x + 2, y: y + 2, width: w - 4, height: CELL - 4, fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-dasharray': '10 6' }, root);
  svg('text', { x: x + 8, y: y + 18, 'font-size': 13, 'font-weight': 600, fill: color }, root).textContent = label;
}

const ART = {
  lapak: `<rect x="10" y="46" width="62" height="32" rx="3" fill="#8a5a2b"/>
    <polygon points="4,42 78,42 70,12 12,12" fill="#f2c14e"/><polygon points="4,42 78,42 75,30 7,30" fill="#c9482c"/>
    <circle cx="24" cy="58" r="6" fill="#d94f3a"/><circle cx="41" cy="58" r="6" fill="#e8a33d"/><circle cx="58" cy="58" r="6" fill="#4f9a5a"/>
    <circle cx="86" cy="50" r="6" fill="#e0b48f"/><rect x="80" y="56" width="12" height="22" rx="3" fill="#355c7d"/>`,
  ojol: `<g class="bob"><circle cx="26" cy="76" r="11" fill="#22262a"/><circle cx="74" cy="76" r="11" fill="#22262a"/>
    <rect x="28" y="62" width="46" height="10" rx="4" fill="#2f7d6b"/>
    <rect x="30" y="44" width="18" height="16" rx="2" fill="#2f7d6b" stroke="#faf9f5" stroke-width="2"/>
    <rect x="50" y="40" width="14" height="24" rx="4" fill="#3a9a84"/><circle cx="57" cy="32" r="8" fill="#e0b48f"/>
    <path d="M49 32 a8 8 0 0 1 16 0 z" fill="#2f7d6b"/></g>`,
  jalurSide: `<rect x="0" y="22" width="100" height="56" fill="#7fb7a4" opacity="0.55"/>
    <path d="M20 50 H70 M60 40 L72 50 L60 60" stroke="#faf9f5" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  jalurRoad: [0, 1, 2, 3, 4].map((i) => `<rect x="${8 + i * 18}" y="8" width="10" height="84" fill="#fff" opacity="0.9"/>`).join('')
};

export function drawObjects(root, state, isBad) {
  for (const o of state.board) {
    const g = svg('g', { transform: `translate(${o.c * CELL},${TOP + o.r * CELL})` }, root);
    g.innerHTML = o.type === 'jalur' ? (o.r === 0 || o.r === ROWS - 1 ? ART.jalurSide : ART.jalurRoad) : ART[o.type];
    if (isBad && isBad(o)) {
      g.insertAdjacentHTML('beforeend',
        '<circle cx="86" cy="14" r="11" fill="#b8432f" stroke="#faf9f5" stroke-width="2"/>' +
        '<text x="86" y="19" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">!</text>');
    }
  }
}

// Petak transparan yang bisa diklik atau ditekan Enter/Spasi.
export function drawHits(root, onPick, labelOf) {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const hit = svg('rect', { x: c * CELL, y: TOP + r * CELL, width: CELL, height: CELL, class: 'cell-hit', tabindex: 0, role: 'button', 'aria-label': labelOf(r, c) }, root);
      hit.addEventListener('click', () => onPick(r, c));
      hit.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(r, c); } });
    }
  }
}
