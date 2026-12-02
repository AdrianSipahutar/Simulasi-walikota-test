import { state, hasPolicy } from './state.js';
import { PAL, px } from './scene.js';

export const CANVAS_W = 480;
export const CANVAS_H = 264;

export const DISTRICTS = [
  { id: 'kampus', name: 'Koridor Kampus & Trotoar', x: 10, y: 54, w: 148, h: 78 },
  { id: 'balaikota', name: 'Balai Kota & Alun-Alun', x: 166, y: 42, w: 148, h: 90 },
  { id: 'pasar', name: 'Sentra PKL & Pasar', x: 322, y: 54, w: 148, h: 78 },
  { id: 'jalan', name: 'Boulevard & Jalur Ojol', x: 10, y: 136, w: 460, h: 48 },
  { id: 'taman', name: 'Taman & Bantaran Sungai', x: 10, y: 188, w: 290, h: 68 },
  { id: 'industri', name: 'Zona Industri & IPAL', x: 308, y: 188, w: 162, h: 68 }
];

let boardRaf = null;
let vehicles = [];
let particles = [];
let initialized = false;
let clickHandlerAttached = false;

function initEntities() {
  if (initialized) return;
  initialized = true;
  vehicles = [
    { x: 20, lane: 0, dir: 1, type: 'angkot', color: PAL.sky },
    { x: 160, lane: 0, dir: 1, type: 'ojol', color: PAL.green },
    { x: 310, lane: 0, dir: 1, type: 'car', color: PAL.coral },
    { x: 80, lane: 1, dir: -1, type: 'car', color: PAL.gold },
    { x: 250, lane: 1, dir: -1, type: 'ojol', color: PAL.green },
    { x: 400, lane: 1, dir: -1, type: 'angkot', color: PAL.blue }
  ];
  particles = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 29) % CANVAS_W,
    y: (i * 17) % 180,
    vx: 0.25 + (i % 3) * 0.12,
    vy: -0.15
  }));
}

export function getDistrictStatusText(districtId) {
  switch (districtId) {
    case 'kampus': {
      const wide = hasPolicy('lebar-trotoar');
      const clinic = hasPolicy('klinik-warga');
      if (wide && clinic) return 'Trotoar lebar ber-bollard + Klinik Pekerja aktif. Pejalan kaki & lansia sangat aman!';
      if (wide) return 'Trotoar diperlebar dengan bollard pelindung. Arus mahasiswa aman dari motor.';
      if (state.trust < 35) return 'Trotoar sempit & rawan gesekan. Pejalan kaki sering turun ke aspal.';
      return 'Gerbang kampus padat di jam sibuk. Butuh perlindungan jalur pejalan kaki.';
    }
    case 'balaikota': {
      if (state.trust < 35) return 'PERINGATAN: Warga berunjuk rasa di alun-alun menuntut keadilan & dialog terbuka!';
      const parts = [];
      if (hasPolicy('portal-apbd')) parts.push('Papan Transparansi APBD aktif');
      if (hasPolicy('ipal-surya')) parts.push('Atap Panel Surya terpasang');
      return parts.length
        ? `Balai Kota berjalan akuntabel (${parts.join(', ')}).`
        : 'Pusat pemerintahan kota. Jaga kepercayaan warga agar alun-alun tetap kondusif.';
    }
    case 'pasar': {
      if (hasPolicy('zona-pkl')) return 'Sentra PKL Resmi beroperasi tertib dengan tenda seragam & pemasukan mikro (+Kas/bln).';
      if (hasPolicy('tertib-keras')) return 'Lapak PKL kosong akibat penertiban tanpa relokasi. Pedagang kehilangan nafkah!';
      return 'Area pasar rakyat & PKL. Penataan zona resmi dapat mencegah gesekan di trotoar.';
    }
    case 'jalan': {
      const bay = hasPolicy('bay-ojol');
      const geo = hasPolicy('geofencing-app');
      if (bay && geo) return 'Teluk Ojol & Geofencing bekerja sinergis! Arus kendaraan lancar tanpa antrean liar.';
      if (bay) return 'Teluk (Bay) Ojol tersedia di bahu jalan. Antrean penumpang jauh lebih teratur.';
      if (geo) return 'Pin Geofencing aplikasi mengarahkan titik jemput aman menjauhi mulut gerbang.';
      return 'Lalu lintas padat; ojol & angkot sering berhenti mendadak di lajur utama.';
    }
    case 'taman': {
      const park = hasPolicy('taman-kota');
      if (state.environment < 35) return 'KRISIS EKOLOGI: Air sungai keruh & udara berkabut asap! Segera hijaukan kota.';
      if (park) return 'Taman Kota & Jalur Sepeda rindang menjaga udara segar dan resapan air (+Lingkungan/bln).';
      return 'Bantaran sungai masih minim pepohonan dan rentan genangan saat hujan deras.';
    }
    case 'industri': {
      const fac = hasPolicy('zona-industri');
      const ipal = hasPolicy('ipal-surya');
      if (fac && ipal) return 'Zona Pabrik menyumbang pajak besar dengan filter IPAL aktif untuk menekan polusi.';
      if (fac) return 'Pabrik tekstil beroperasi penuh (+Kas/bln), namun asap cerobong menurunkan kualitas udara!';
      if (ipal) return 'Instalasi Pengolahan Limbah (IPAL) & energi surya aktif menjaga kebersihan kota.';
      return 'Lahan cadangan pinggiran distrik. Dapat dibuka sebagai zona industri atau energi bersih.';
    }
    default:
      return 'Klik salah satu distrik pada peta kota untuk meninjau kondisi lapangan.';
  }
}

function drawTree(ctx, x, y, wilted = false) {
  px(ctx, x + 5, y + 10, 4, 8, PAL.brown);
  px(ctx, x, y, 14, 12, PAL.ink);
  px(ctx, x + 1, y + 1, 12, 10, wilted ? PAL.slate : PAL.green);
  if (!wilted) {
    px(ctx, x + 3, y + 2, 5, 4, PAL.lime);
  }
}

function drawSmileyCitizen(ctx, x, y, shirtColor, step = 0, protest = false) {
  px(ctx, x, y, 4, 3, PAL.skin);
  px(ctx, x - 1, y + 3, 6, 4, shirtColor);
  px(ctx, x + (step ? 0 : 1), y + 7, 2, 3, PAL.navy);
  px(ctx, x + 3 - (step ? 0 : 1), y + 7, 2, 3, PAL.navy);
  if (protest) {
    px(ctx, x + 5, y - 6, 1, 10, PAL.brown);
    px(ctx, x + 2, y - 10, 8, 5, PAL.paper);
    px(ctx, x + 3, y - 8, 6, 1, PAL.red);
  }
}

export function stopCityBoard() {
  if (boardRaf) {
    cancelAnimationFrame(boardRaf);
    boardRaf = null;
  }
}

export function startCityBoard(canvas, onInspectDistrict) {
  stopCityBoard();
  if (!canvas) return;
  initEntities();

  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  if (!clickHandlerAttached) {
    clickHandlerAttached = true;
    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = CANVAS_W / rect.width;
      const scaleY = CANVAS_H / rect.height;
      const mx = (e.clientX - rect.left) * scaleX;
      const my = (e.clientY - rect.top) * scaleY;

      const hit = DISTRICTS.find(
        (d) => mx >= d.x && mx <= d.x + d.w && my >= d.y && my <= d.y + d.h
      );
      if (hit) {
        state.selectedDistrict = hit.id;
        if (onInspectDistrict) onInspectDistrict(hit);
      }
    });
  }

  let tick = 0;

  function drawFrame() {
    tick++;
    const envLow = state.environment < 35;
    const trustLow = state.trust < 35;
    const kasLow = state.kas < 25;
    const hasSidewalk = hasPolicy('lebar-trotoar');
    const hasPkl = hasPolicy('zona-pkl');
    const hasCrackdown = hasPolicy('tertib-keras') && !hasPkl;
    const hasBay = hasPolicy('bay-ojol');
    const hasGeo = hasPolicy('geofencing-app');
    const hasPark = hasPolicy('taman-kota');
    const hasFactory = hasPolicy('zona-industri');
    const hasIpal = hasPolicy('ipal-surya');
    const hasAudit = hasPolicy('portal-apbd');
    const hasClinic = hasPolicy('klinik-warga');

    // 1. Sky Horizon (top 48px)
    const skyTop = envLow ? '#75685d' : kasLow ? '#3e5377' : '#2d7cd1';
    const skyBot = envLow ? '#a69279' : kasLow ? '#6882a6' : PAL.sky;
    px(ctx, 0, 0, CANVAS_W, 24, skyTop);
    px(ctx, 0, 24, CANVAS_W, 26, skyBot);

    // Sun & drifting clouds
    px(ctx, 434, 8, 14, 14, envLow ? PAL.coral : PAL.gold);
    const cloudOffset = Math.floor(tick * 0.15) % (CANVAS_W + 60);
    for (let cxBase of [40, 210, 360]) {
      const cx = (cxBase + cloudOffset) % (CANVAS_W + 40) - 30;
      px(ctx, cx, 10, 28, 7, envLow ? PAL.silver : PAL.paper);
      px(ctx, cx + 5, 6, 18, 4, envLow ? PAL.silver : PAL.paper);
    }

    // 2. Ground base (grassland / paving)
    px(ctx, 0, 50, CANVAS_W, CANVAS_H - 50, envLow ? '#6d7a4f' : PAL.green);
    // Subtle checkerboard grass pixels
    for (let gx = 0; gx < CANVAS_W; gx += 16) {
      for (let gy = 52; gy < 130; gy += 16) {
        if ((gx + gy) % 32 === 0) {
          px(ctx, gx, gy, 4, 2, envLow ? '#5c6642' : '#2e9e54');
        }
      }
    }

    // 3. KAMPUS & TROTOAR (Left block)
    px(ctx, 14, 56, 138, 52, PAL.ink);
    px(ctx, 16, 58, 134, 48, PAL.paper);
    px(ctx, 12, 50, 142, 10, PAL.ink);
    px(ctx, 14, 52, 138, 6, PAL.blue);
    // Campus gate sign
    px(ctx, 56, 62, 54, 12, PAL.navy);
    px(ctx, 58, 64, 50, 8, PAL.gold);
    // Windows
    for (let wx of [24, 38, 118, 132]) {
      px(ctx, wx, 68, 8, 10, PAL.sky);
    }
    px(ctx, 74, 84, 18, 22, PAL.darkBrown);

    // Clinic next to campus if signed
    if (hasClinic) {
      px(ctx, 110, 78, 36, 28, PAL.ink);
      px(ctx, 112, 80, 32, 24, PAL.paper);
      px(ctx, 124, 83, 8, 2, PAL.red);
      px(ctx, 127, 80, 2, 8, PAL.red);
      px(ctx, 124, 94, 8, 10, PAL.teal);
    }

    // Sidewalk strip above road
    const swY = hasSidewalk ? 114 : 122;
    const swH = hasSidewalk ? 22 : 14;
    px(ctx, 0, swY, CANVAS_W, swH, hasSidewalk ? '#d5dce3' : PAL.silver);
    px(ctx, 0, swY, CANVAS_W, 2, PAL.ink);
    if (hasSidewalk) {
      // Bollards
      for (let bx = 18; bx < 160; bx += 22) {
        px(ctx, bx, swY + swH - 7, 4, 6, PAL.ink);
        px(ctx, bx + 1, swY + swH - 6, 2, 4, PAL.gold);
      }
    }

    // 4. BALAI KOTA (Center block)
    px(ctx, 174, 44, 132, 66, PAL.ink);
    px(ctx, 176, 46, 128, 62, PAL.paper);
    px(ctx, 170, 38, 140, 9, PAL.ink);
    px(ctx, 172, 40, 136, 5, PAL.coral);
    // Clock tower
    px(ctx, 224, 18, 32, 24, PAL.ink);
    px(ctx, 226, 20, 28, 20, PAL.paper);
    px(ctx, 220, 13, 40, 6, PAL.red);
    px(ctx, 234, 24, 12, 12, PAL.gold);
    px(ctx, 239, 26, 2, 5, PAL.ink);
    // Solar panels on Balai Kota roof if IPAL & Solar signed
    if (hasIpal) {
      for (let sx of [180, 198, 264, 282]) {
        px(ctx, sx, 40, 14, 5, PAL.navy);
        px(ctx, sx + 1, 41, 12, 3, PAL.aqua);
      }
    }
    // Columns & Door
    for (let cx of [208, 222, 256, 270]) {
      px(ctx, cx, 52, 4, 54, PAL.silver);
    }
    px(ctx, 232, 80, 16, 28, PAL.brown);

    // Transparency APBD LED board in plaza
    if (hasAudit) {
      px(ctx, 178, 84, 24, 18, PAL.ink);
      px(ctx, 180, 86, 20, 12, PAL.navy);
      const blink = Math.floor(tick / 20) % 2;
      px(ctx, 182, 88, 16, 2, blink ? PAL.lime : PAL.gold);
      px(ctx, 182, 92, 12, 2, PAL.aqua);
      px(ctx, 188, 102, 4, 8, PAL.charcoal);
    }

    // 5. SENTRA PKL & PASAR RAKYAT (Right block)
    px(ctx, 330, 56, 136, 52, PAL.ink);
    px(ctx, 332, 58, 132, 48, '#e8cfa4');
    px(ctx, 326, 48, 144, 10, PAL.ink);
    px(ctx, 328, 50, 140, 6, PAL.teal);
    px(ctx, 366, 62, 64, 10, PAL.coral);
    px(ctx, 368, 64, 60, 6, PAL.paper);

    if (hasPkl) {
      // Colorful striped PKL tents in clean shoulder stalls
      for (let tx of [332, 378, 424]) {
        px(ctx, tx, 84, 34, 24, PAL.ink);
        px(ctx, tx + 1, 85, 32, 8, PAL.coral);
        px(ctx, tx + 5, 85, 6, 8, PAL.gold);
        px(ctx, tx + 17, 85, 6, 8, PAL.gold);
        px(ctx, tx + 3, 94, 28, 13, PAL.brown);
        px(ctx, tx + 12, 78, 8, 6, PAL.skin);
      }
    } else if (hasCrackdown) {
      // Police tape / barred stalls
      px(ctx, 336, 94, 120, 4, PAL.gold);
      px(ctx, 346, 94, 10, 4, PAL.ink);
      px(ctx, 376, 94, 10, 4, PAL.ink);
      px(ctx, 406, 94, 10, 4, PAL.ink);
      px(ctx, 436, 94, 10, 4, PAL.ink);
    } else {
      // Informal carts
      for (let tx of [342, 404]) {
        px(ctx, tx, 90, 22, 16, PAL.brown);
        px(ctx, tx + 2, 84, 18, 6, PAL.gold);
      }
    }

    // 6. BOULEVARD / JALAN RAYA (y: 136..184)
    px(ctx, 0, 136, CANVAS_W, 48, PAL.charcoal);
    px(ctx, 0, 136, CANVAS_W, 2, PAL.ink);
    px(ctx, 0, 182, CANVAS_W, 2, PAL.ink);
    // Dashed center line
    for (let lx = 8; lx < CANVAS_W; lx += 28) {
      px(ctx, lx, 159, 16, 2, PAL.gold);
    }
    // Zebra crossing in front of Campus Gate
    for (let zy = 140; zy < 180; zy += 7) {
      px(ctx, 76, zy, 18, 4, PAL.paper);
    }

    // Ojol Bay & Geofencing zone markings
    if (hasBay) {
      px(ctx, 178, 132, 92, 12, PAL.navy);
      px(ctx, 180, 134, 88, 8, PAL.sky);
      px(ctx, 184, 120, 16, 12, PAL.ink);
      px(ctx, 185, 121, 14, 10, PAL.green);
    }
    if (hasGeo) {
      // Digital beacon pole
      px(ctx, 294, 114, 4, 22, PAL.ink);
      const pulse = Math.floor(tick / 15) % 2;
      px(ctx, 290, 106, 12, 10, pulse ? PAL.aqua : PAL.sky);
    }

    // Moving pixel vehicles
    const isJammed = !hasBay && !hasGeo && state.trust < 50;
    for (const v of vehicles) {
      const speed = isJammed ? 0.25 : 0.9;
      v.x += v.dir * speed;
      if (v.x > CANVAS_W + 20) v.x = -24;
      if (v.x < -24) v.x = CANVAS_W + 20;

      const vx = Math.floor(v.x);
      const vy = v.lane === 0 ? 142 : 165;

      if (v.type === 'ojol') {
        px(ctx, vx, vy + 2, 14, 8, PAL.ink);
        px(ctx, vx + 1, vy + 3, 12, 6, v.color);
        px(ctx, vx + 4, vy, 6, 4, PAL.gold);
      } else {
        px(ctx, vx, vy, 22, 12, PAL.ink);
        px(ctx, vx + 1, vy + 1, 20, 10, v.color);
        px(ctx, vx + 4, vy + 2, 12, 4, PAL.aqua);
        px(ctx, vx + 3, vy + 11, 4, 2, PAL.silver);
        px(ctx, vx + 15, vy + 11, 4, 2, PAL.silver);
      }

      if (isJammed && Math.floor(tick / 20) % 2 === 0 && v.type === 'angkot') {
        px(ctx, vx + 8, vy - 9, 6, 7, PAL.red);
        px(ctx, vx + 10, vy - 8, 2, 3, PAL.paper);
        px(ctx, vx + 10, vy - 4, 2, 1, PAL.paper);
      }
    }

    // Pedestrians on sidewalk / plaza
    const step = Math.floor(tick / 10) % 2;
    if (trustLow) {
      // Protesting crowd in front of Balai Kota!
      for (let i = 0; i < 6; i++) {
        const pxX = 186 + i * 18 + (step ? 1 : -1);
        drawSmileyCitizen(ctx, pxX, 108, PAL.red, step, true);
      }
    } else {
      drawSmileyCitizen(ctx, 32 + ((tick >> 2) % 90), swY + 2, PAL.coral, step, false);
      drawSmileyCitizen(ctx, 130 - ((tick >> 2) % 80), swY + 2, PAL.blue, step, false);
      drawSmileyCitizen(ctx, 210 + ((tick >> 3) % 60), 108, PAL.gold, step, false);
    }

    // 7. TAMAN & SUNGAI (Bottom Left, y: 188..264)
    px(ctx, 0, 188, 304, 76, envLow ? '#5d6641' : '#2f9e52');
    // River strip
    const riverColor = envLow ? '#536b43' : PAL.blue;
    const waveColor = envLow ? '#758250' : PAL.aqua;
    px(ctx, 0, 226, 304, 38, PAL.ink);
    px(ctx, 0, 228, 304, 34, riverColor);
    for (let rx = (tick % 32) - 16; rx < 300; rx += 32) {
      px(ctx, rx, 238, 12, 2, waveColor);
      px(ctx, rx + 10, 250, 10, 2, waveColor);
    }

    if (hasPark) {
      // Bike lane & fountain & lush trees
      px(ctx, 0, 192, 304, 10, PAL.coral);
      px(ctx, 132, 204, 28, 16, PAL.ink);
      px(ctx, 134, 206, 24, 12, PAL.silver);
      const spout = Math.floor(tick / 10) % 3;
      px(ctx, 144, 198 - spout, 4, 10 + spout, PAL.aqua);
      for (let tx of [20, 68, 190, 242]) {
        drawTree(ctx, tx, 202, envLow);
      }
    } else {
      drawTree(ctx, 36, 204, envLow);
      drawTree(ctx, 224, 204, envLow);
    }

    // 8. ZONA INDUSTRI & IPAL (Bottom Right, y: 188..264)
    px(ctx, 304, 188, 176, 76, PAL.slate);
    px(ctx, 304, 188, 2, 76, PAL.ink);
    if (hasFactory) {
      // Brick factory with smokestacks
      px(ctx, 326, 208, 76, 46, PAL.ink);
      px(ctx, 328, 210, 72, 42, PAL.brown);
      px(ctx, 328, 204, 24, 8, PAL.charcoal);
      px(ctx, 352, 204, 24, 8, PAL.charcoal);
      px(ctx, 338, 190, 10, 18, PAL.charcoal);
      px(ctx, 366, 190, 10, 18, PAL.charcoal);
      // Animated smoke puffs
      const puffY = 176 - (Math.floor(tick / 6) % 14);
      const smokeCol = hasIpal ? PAL.paper : PAL.charcoal;
      px(ctx, 338, puffY, 12, 8, smokeCol);
      px(ctx, 366, puffY - 4, 12, 8, smokeCol);
    } else {
      // Grassy reserve plot
      px(ctx, 314, 196, 152, 58, envLow ? '#6d7a4f' : PAL.green);
      drawTree(ctx, 334, 212, envLow);
    }

    if (hasIpal) {
      // Water treatment tank & solar array
      px(ctx, 414, 206, 48, 44, PAL.ink);
      px(ctx, 416, 208, 44, 40, PAL.teal);
      px(ctx, 422, 214, 32, 16, PAL.aqua);
      px(ctx, 422, 234, 32, 8, PAL.navy);
    }

    // 9. Smog overlay when environment < 35
    if (envLow) {
      ctx.fillStyle = 'rgba(110, 92, 68, 0.24)';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      for (const p of particles) {
        p.x = (p.x + p.vx) % CANVAS_W;
        p.y = (p.y + p.vy + CANVAS_H) % CANVAS_H;
        px(ctx, p.x, p.y, 4, 3, PAL.slate);
      }
    }

    // 10. Highlight selected district
    if (state.selectedDistrict) {
      const sel = DISTRICTS.find((d) => d.id === state.selectedDistrict);
      if (sel && Math.floor(tick / 18) % 2 === 0) {
        ctx.strokeStyle = PAL.gold;
        ctx.lineWidth = 2;
        ctx.strokeRect(sel.x + 1, sel.y + 1, sel.w - 2, sel.h - 2);
      }
    }

    boardRaf = requestAnimationFrame(drawFrame);
  }

  boardRaf = requestAnimationFrame(drawFrame);
}
