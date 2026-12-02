export const PAL = {
  ink: '#1a1c2c',
  plum: '#5d275d',
  red: '#b13e53',
  coral: '#ef7d57',
  gold: '#ffcd75',
  lime: '#a7f070',
  green: '#38b764',
  teal: '#257179',
  navy: '#29366f',
  blue: '#3b5dc9',
  sky: '#41a6f6',
  aqua: '#73eff7',
  paper: '#f4f4f4',
  silver: '#94b0c2',
  slate: '#566c86',
  charcoal: '#333c57',
  skin: '#f4cca1',
  skinShade: '#d99a6c',
  brown: '#7a444a',
  darkBrown: '#4b2a34'
};

export function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawGrid(ctx, rows, paletteMap, ox = 0, oy = 0) {
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.' || !paletteMap[ch]) continue;
      ctx.fillStyle = paletteMap[ch];
      ctx.fillRect(ox + x, oy + y, 1, 1);
    }
  }
}

const HUD_ICONS = {
  calendar: [
    '................',
    '..KKKKKKKKKKKK..',
    '.KRRRRRRRRRRRRK.',
    '.KRRRRRRRRRRRRK.',
    '.KKKKKKKKKKKKKK.',
    '.KPPPPPPPPPPPPK.',
    '.KP..PP..PP..PK.',
    '.KP..PP..PP..PK.',
    '.KPPPPPPPPPPPPK.',
    '.KP..PP..PP..PK.',
    '.KP..PP..PP..PK.',
    '.KPPPPPPPPPPPPK.',
    '.KPPPPPPPPPPPPK.',
    '.KKKKKKKKKKKKKK.',
    '................',
    '................'
  ],
  kas: [
    '................',
    '....KKKKKKKK....',
    '..KKGGGGGGGGKK..',
    '.KGGPPPPGGGGGGK.',
    '.KGPGGGGGGGGGGK.',
    '.KGPGKGGGGGGKPK.',
    '.KGGKGGGGGGKGGK.',
    '.KGGGGGGGGGGGGK.',
    '..KKGGGGGGGGKK..',
    '..KKOOOOOOOOOK..',
    '.KGGGGGGGGGGGGK.',
    '.KGGGPPGGGGGGGK.',
    '.KGGGGGGGGGGGGK.',
    '..KKKKKKKKKKKK..',
    '................',
    '................'
  ],
  trust: [
    '................',
    '..KKKK....KKKK..',
    '.KRRRRK..KRRRRK.',
    'KRPPPPRKKRRRRRRK',
    'KRPPPRRRRRRRRRRK',
    'KRRRRRRRRRRRRRRK',
    'KRRRRRRRRRRRRRRK',
    '.KRRRRRRRRRRRRK.',
    '..KRRRRRRRRRRK..',
    '...KRRRRRRRRK...',
    '....KRRRRRRK....',
    '.....KRRRRK.....',
    '......KRRK......',
    '.......KK.......',
    '................',
    '................'
  ],
  environment: [
    '................',
    '.......KKKK.....',
    '.....KKLLLLKK...',
    '....KLLGGGGLLK..',
    '...KLGGGGGGGGLK.',
    '..KLLGGGPKGGGLK.',
    '..KGGGGPKGGGGGK.',
    '..KGGGPKGGGGGGK.',
    '...KGGPKGGGGKK..',
    '....KKPKGGGKK...',
    '.....KPKKKKK....',
    '.....KPK........',
    '....KPPK........',
    '....KKKK........',
    '................',
    '................'
  ],
  ethics: [
    '................',
    '.......KK.......',
    '......KGGK......',
    '..KKKKKKKKKKKK..',
    '.KGG...KK...GGK.',
    '.KG....KK....GK.',
    'KBBK...KK...KBBK',
    'KBBK...KK...KBBK',
    '.KK....KK....KK.',
    '.......KK.......',
    '.......KK.......',
    '.....KKKKKK.....',
    '....KGGGGGGK....',
    '...KKKKKKKKKK...',
    '................',
    '................'
  ],
  sound_on: [
    '................',
    '.......KK.......',
    '......KPK...KK..',
    '.....KPPK....KK.',
    '..KKKKPPK..K..K.',
    '.KPPPPPPK..KK.K.',
    '.KPPPPPPK...K.K.',
    '.KPPPPPPK...K.K.',
    '.KPPPPPPK..KK.K.',
    '..KKKKPPK..K..K.',
    '.....KPPK....KK.',
    '......KPK...KK..',
    '.......KK.......',
    '................',
    '................',
    '................'
  ],
  sound_off: [
    '................',
    '.......KK.......',
    '......KPK.......',
    '.....KPPK.K...K.',
    '..KKKKPPK..K.K..',
    '.KPPPPPPK...K...',
    '.KPPPPPPK..K.K..',
    '.KPPPPPPK.K...K.',
    '.KPPPPPPK.......',
    '..KKKKPPK.......',
    '.....KPPK.......',
    '......KPK.......',
    '.......KK.......',
    '................',
    '................',
    '................'
  ]
};

export function drawHudIcon(canvas, type) {
  if (!canvas || !HUD_ICONS[type]) return;
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, 16, 16);

  const map = {
    K: PAL.ink,
    P: PAL.paper,
    R: PAL.coral,
    G: PAL.gold,
    O: PAL.coral,
    L: PAL.lime,
    B: PAL.sky
  };
  if (type === 'environment') {
    map.G = PAL.green;
    map.P = PAL.gold;
  }
  if (type === 'trust') {
    map.R = PAL.red;
    map.P = PAL.coral;
  }
  drawGrid(ctx, HUD_ICONS[type], map);
}

export function drawPortrait(canvas, portraitType = 'advisor', mood = 'neutral') {
  if (!canvas) return;
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // Backdrop based on mood
  const bgMap = {
    happy: PAL.sky,
    neutral: PAL.teal,
    worried: PAL.gold,
    angry: PAL.red
  };
  px(ctx, 0, 0, 32, 32, bgMap[mood] || PAL.teal);
  // Subtle pixel checkerboard corners
  px(ctx, 0, 0, 32, 2, PAL.ink);
  px(ctx, 0, 30, 32, 2, PAL.ink);
  px(ctx, 0, 0, 2, 32, PAL.ink);
  px(ctx, 30, 0, 2, 32, PAL.ink);

  // Determine outfit, hair, hat
  const styles = {
    advisor: { suit: PAL.navy, tie: PAL.gold, hair: PAL.darkBrown, bun: true, glasses: true },
    vendor: { suit: PAL.coral, tie: PAL.gold, hair: PAL.plum, headscarf: PAL.gold },
    driver: { suit: PAL.green, tie: PAL.paper, hair: PAL.ink, helmet: PAL.green },
    investor: { suit: PAL.charcoal, tie: PAL.red, hair: PAL.slate, glasses: true },
    inspector: { suit: PAL.blue, tie: PAL.gold, hair: PAL.ink, cap: PAL.navy },
    worker: { suit: PAL.coral, tie: PAL.paper, hair: PAL.ink, helmet: PAL.gold },
    protester: { suit: PAL.red, tie: PAL.paper, hair: PAL.ink, headband: PAL.paper },
    doctor: { suit: PAL.paper, tie: PAL.teal, hair: PAL.darkBrown },
    elder: { suit: PAL.teal, tie: PAL.paper, hair: PAL.silver, cap: PAL.ink, glasses: true },
    student: { suit: PAL.blue, tie: PAL.lime, hair: PAL.darkBrown }
  };
  const st = styles[portraitType] || styles.advisor;

  // Shoulders & Suit
  px(ctx, 6, 22, 20, 8, PAL.ink);
  px(ctx, 7, 23, 18, 7, st.suit);
  px(ctx, 13, 23, 6, 7, PAL.paper);
  px(ctx, 15, 24, 2, 6, st.tie);

  // Neck
  px(ctx, 13, 19, 6, 4, PAL.skinShade);

  // Head outline + face
  px(ctx, 9, 7, 14, 14, PAL.ink);
  px(ctx, 10, 8, 12, 12, PAL.skin);
  px(ctx, 10, 18, 12, 2, PAL.skinShade);

  // Ears
  px(ctx, 8, 12, 2, 4, PAL.ink);
  px(ctx, 9, 13, 1, 2, PAL.skinShade);
  px(ctx, 22, 12, 2, 4, PAL.ink);
  px(ctx, 22, 13, 1, 2, PAL.skinShade);

  // Hair / Headwear
  if (st.headscarf) {
    px(ctx, 8, 5, 16, 6, PAL.ink);
    px(ctx, 9, 6, 14, 4, st.headscarf);
    px(ctx, 8, 10, 2, 11, st.headscarf);
    px(ctx, 22, 10, 2, 11, st.headscarf);
  } else if (st.helmet) {
    px(ctx, 8, 4, 16, 7, PAL.ink);
    px(ctx, 9, 5, 14, 5, st.helmet);
    px(ctx, 11, 6, 10, 1, PAL.paper);
  } else if (st.cap) {
    px(ctx, 9, 4, 14, 6, PAL.ink);
    px(ctx, 10, 5, 12, 4, st.cap);
    px(ctx, 9, 9, 16, 2, PAL.ink);
  } else {
    px(ctx, 9, 5, 14, 5, PAL.ink);
    px(ctx, 10, 6, 12, 4, st.hair);
    px(ctx, 10, 10, 2, 3, st.hair);
    px(ctx, 20, 10, 2, 3, st.hair);
    if (st.bun) {
      px(ctx, 13, 3, 6, 3, PAL.ink);
      px(ctx, 14, 4, 4, 2, st.hair);
    }
    if (st.headband) {
      px(ctx, 9, 8, 14, 2, st.headband);
    }
  }

  // Eyebrows & Eyes by mood
  if (mood === 'angry') {
    px(ctx, 11, 11, 3, 1, PAL.ink);
    px(ctx, 12, 12, 2, 1, PAL.ink);
    px(ctx, 18, 11, 3, 1, PAL.ink);
    px(ctx, 18, 12, 2, 1, PAL.ink);
  } else if (mood === 'worried') {
    px(ctx, 11, 12, 2, 1, PAL.ink);
    px(ctx, 13, 11, 1, 1, PAL.ink);
    px(ctx, 18, 11, 1, 1, PAL.ink);
    px(ctx, 19, 12, 2, 1, PAL.ink);
    // sweat drop
    px(ctx, 24, 10, 2, 3, PAL.aqua);
  } else {
    px(ctx, 11, 11, 3, 1, PAL.ink);
    px(ctx, 18, 11, 3, 1, PAL.ink);
  }

  // Eyes
  px(ctx, 12, 13, 2, 2, PAL.ink);
  px(ctx, 18, 13, 2, 2, PAL.ink);
  px(ctx, 12, 13, 1, 1, PAL.paper);
  px(ctx, 18, 13, 1, 1, PAL.paper);

  if (st.glasses) {
    px(ctx, 11, 12, 4, 1, PAL.slate);
    px(ctx, 17, 12, 4, 1, PAL.slate);
    px(ctx, 15, 13, 2, 1, PAL.slate);
  }

  // Cheeks
  if (mood === 'happy') {
    px(ctx, 11, 16, 2, 1, PAL.coral);
    px(ctx, 19, 16, 2, 1, PAL.coral);
  } else if (mood === 'angry') {
    px(ctx, 11, 15, 2, 2, PAL.red);
    px(ctx, 19, 15, 2, 2, PAL.red);
  }

  // Mouth
  if (mood === 'happy') {
    px(ctx, 13, 17, 1, 1, PAL.ink);
    px(ctx, 14, 18, 4, 1, PAL.ink);
    px(ctx, 18, 17, 1, 1, PAL.ink);
    px(ctx, 14, 17, 4, 1, PAL.paper);
  } else if (mood === 'angry') {
    px(ctx, 13, 17, 6, 2, PAL.ink);
    px(ctx, 14, 17, 4, 1, PAL.red);
  } else if (mood === 'worried') {
    px(ctx, 13, 18, 2, 1, PAL.ink);
    px(ctx, 15, 17, 2, 1, PAL.ink);
    px(ctx, 17, 18, 2, 1, PAL.ink);
  } else {
    px(ctx, 14, 17, 4, 1, PAL.ink);
  }
}

let titleRaf = null;

export function stopTitleScene() {
  if (titleRaf) {
    cancelAnimationFrame(titleRaf);
    titleRaf = null;
  }
}

export function startTitleScene(canvas) {
  stopTitleScene();
  if (!canvas) return;
  canvas.width = 320;
  canvas.height = 148;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const clouds = [
    { x: 20, y: 14, w: 34, speed: 0.16 },
    { x: 135, y: 24, w: 42, speed: 0.11 },
    { x: 245, y: 10, w: 30, speed: 0.2 }
  ];

  const walkers = [
    { x: 30, dir: 1, color: PAL.coral, speed: 0.45 },
    { x: 180, dir: -1, color: PAL.sky, speed: 0.35 },
    { x: 260, dir: -1, color: PAL.gold, speed: 0.5 }
  ];

  let tick = 0;

  function render() {
    tick++;
    // Stepped retro sky
    px(ctx, 0, 0, 320, 32, '#2d7cd1');
    px(ctx, 0, 32, 320, 28, PAL.sky);
    px(ctx, 0, 60, 320, 26, '#7bc8f8');
    px(ctx, 0, 86, 320, 18, '#fbe49b');

    // Pixel sun
    px(ctx, 264, 16, 18, 18, PAL.gold);
    px(ctx, 267, 19, 12, 12, '#fff3b0');

    // Clouds
    for (const c of clouds) {
      c.x += c.speed;
      if (c.x > 330) c.x = -50;
      const cx = Math.floor(c.x);
      px(ctx, cx, c.y + 4, c.w, 8, PAL.paper);
      px(ctx, cx + 6, c.y, c.w - 12, 12, PAL.paper);
      px(ctx, cx + 2, c.y + 10, c.w - 4, 2, PAL.silver);
    }

    // Distant city silhouette
    const sil = [
      [8, 66, 28, 38], [38, 58, 22, 46], [64, 72, 26, 32],
      [226, 68, 24, 36], [254, 56, 26, 48], [284, 66, 28, 38]
    ];
    for (const [bx, by, bw, bh] of sil) {
      px(ctx, bx, by, bw, bh, PAL.slate);
      px(ctx, bx + 4, by + 6, 4, 4, PAL.gold);
      px(ctx, bx + 12, by + 6, 4, 4, PAL.gold);
    }

    // Balai Kota (City Hall) in center
    // Main wings
    px(ctx, 88, 62, 144, 42, PAL.ink);
    px(ctx, 90, 64, 140, 38, PAL.paper);
    // Terracotta roofs
    px(ctx, 84, 54, 152, 10, PAL.ink);
    px(ctx, 86, 56, 148, 6, PAL.coral);
    // Center clock tower
    px(ctx, 142, 26, 36, 36, PAL.ink);
    px(ctx, 144, 28, 32, 34, PAL.paper);
    px(ctx, 138, 20, 44, 8, PAL.ink);
    px(ctx, 140, 22, 40, 4, PAL.red);
    // Flag pole & animated flag
    px(ctx, 159, 6, 2, 14, PAL.ink);
    const wave = Math.floor(tick / 12) % 2;
    px(ctx, 161, 7 + wave, 12, 4, PAL.red);
    px(ctx, 161, 11 + wave, 12, 4, PAL.paper);

    // Clock face
    px(ctx, 153, 34, 14, 14, PAL.ink);
    px(ctx, 154, 35, 12, 12, PAL.gold);
    px(ctx, 159, 37, 2, 5, PAL.ink);
    px(ctx, 160, 41, 4, 2, PAL.ink);

    // Pillars & entrance
    for (let i = 0; i < 4; i++) {
      px(ctx, 134 + i * 16, 66, 5, 34, PAL.silver);
    }
    px(ctx, 152, 78, 16, 24, PAL.ink);
    px(ctx, 154, 80, 12, 22, PAL.brown);

    // Windows (blinking warm glow)
    for (let wx of [98, 114, 194, 210]) {
      const lit = (tick + wx) % 180 < 140;
      px(ctx, wx, 72, 8, 10, PAL.ink);
      px(ctx, wx + 1, 73, 6, 8, lit ? PAL.gold : PAL.slate);
    }

    // Trees flanking City Hall
    for (let tx of [54, 248]) {
      px(ctx, tx + 6, 86, 6, 18, PAL.brown);
      px(ctx, tx, 66, 18, 22, PAL.ink);
      px(ctx, tx + 1, 67, 16, 20, PAL.green);
      px(ctx, tx + 3, 69, 8, 8, PAL.lime);
    }

    // Plaza sidewalk & street
    px(ctx, 0, 102, 320, 4, PAL.ink);
    px(ctx, 0, 106, 320, 16, PAL.silver);
    px(ctx, 0, 122, 320, 26, PAL.charcoal);
    for (let x = 8; x < 320; x += 28) {
      px(ctx, x, 134, 14, 2, PAL.gold);
    }

    // Citizens walking on plaza
    for (const w of walkers) {
      w.x += w.dir * w.speed;
      if (w.x > 310) w.dir = -1;
      if (w.x < 10) w.dir = 1;
      const step = Math.floor(tick / 8) % 2;
      const wx = Math.floor(w.x);
      px(ctx, wx, 107, 6, 4, PAL.skin);
      px(ctx, wx - 1, 111, 8, 6, w.color);
      px(ctx, wx + (step ? 0 : 1), 117, 2, 4, PAL.navy);
      px(ctx, wx + 4 - (step ? 0 : 1), 117, 2, 4, PAL.navy);
    }

    titleRaf = requestAnimationFrame(render);
  }

  titleRaf = requestAnimationFrame(render);
}

export function drawNewspaperIllustration(canvas, stateSnapshot) {
  if (!canvas) return;
  canvas.width = 240;
  canvas.height = 104;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const isSmog = stateSnapshot.environment < 35 || stateSnapshot.gameOver === 'ecocrisis';
  const isProtest = stateSnapshot.trust < 35 || stateSnapshot.gameOver === 'impeached';
  const isBankrupt = stateSnapshot.kas <= 0 || stateSnapshot.gameOver === 'bankrupt';

  // Sky
  px(ctx, 0, 0, 240, 68, isSmog ? '#8d7b68' : isBankrupt ? PAL.slate : PAL.sky);
  px(ctx, 0, 68, 240, 36, PAL.charcoal);
  px(ctx, 0, 62, 240, 8, PAL.silver);

  // City Hall center
  px(ctx, 80, 28, 80, 36, PAL.ink);
  px(ctx, 82, 30, 76, 34, isBankrupt ? PAL.silver : PAL.paper);
  px(ctx, 76, 22, 88, 8, PAL.ink);
  px(ctx, 78, 24, 84, 4, isBankrupt ? PAL.slate : PAL.coral);
  px(ctx, 112, 10, 16, 14, PAL.ink);
  px(ctx, 114, 12, 12, 12, PAL.gold);

  if (isSmog) {
    // Factory & dark smoke clouds
    px(ctx, 16, 28, 36, 34, PAL.ink);
    px(ctx, 18, 30, 32, 32, PAL.brown);
    px(ctx, 22, 14, 8, 16, PAL.charcoal);
    px(ctx, 24, 4, 18, 10, PAL.slate);
    px(ctx, 36, 8, 14, 8, PAL.charcoal);
  } else {
    // Green trees
    for (let tx of [22, 48, 176, 202]) {
      px(ctx, tx + 5, 48, 4, 14, PAL.brown);
      px(ctx, tx, 32, 14, 18, PAL.green);
      px(ctx, tx + 3, 34, 6, 6, PAL.lime);
    }
  }

  if (isProtest) {
    // Protesters with picket signs
    for (let pxX of [46, 68, 92, 134, 158, 182]) {
      px(ctx, pxX, 54, 6, 4, PAL.skin);
      px(ctx, pxX - 1, 58, 8, 8, PAL.red);
      px(ctx, pxX + 6, 42, 2, 18, PAL.brown);
      px(ctx, pxX + 2, 36, 12, 8, PAL.paper);
      px(ctx, pxX + 4, 39, 8, 2, PAL.red);
    }
  } else if (isBankrupt) {
    // Closed banner across doors
    px(ctx, 104, 46, 32, 10, PAL.red);
    px(ctx, 108, 49, 24, 4, PAL.gold);
  } else {
    // Happy citizens & celebratory banners
    for (let cx of [64, 96, 142, 170]) {
      px(ctx, cx, 55, 5, 4, PAL.skin);
      px(ctx, cx - 1, 59, 7, 7, PAL.gold);
    }
    px(ctx, 18, 12, 10, 4, PAL.ink);
    px(ctx, 210, 16, 10, 4, PAL.ink);
  }
}
