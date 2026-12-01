import { state, recalculateMeters } from './state.js';

export const BOARD_ROWS = [
  { id: 0, name: 'Trotoar Pejalan Kaki', hint: 'Zona khusus pejalan kaki' },
  { id: 1, name: 'Bahu Jalan / Teluk', hint: 'Zona transisi, teluk jemput & zona binaan' },
  { id: 2, name: 'Badan Jalan Utama', hint: 'Lajur aspal kendaraan melintas' }
];

export const BOARD_COLS = 6;

export const BOARD_TOOLS = {
  pedestrian: {
    id: 'pedestrian',
    label: 'Pembatas Steril',
    icon: '🚧',
    desc: 'Bollard & marka trotoar'
  },
  vendor: {
    id: 'vendor',
    label: 'Lapak PKL',
    icon: '🛒',
    desc: 'Titik dagang mikro'
  },
  driver: {
    id: 'driver',
    label: 'Titik Ojol',
    icon: '🛵',
    desc: 'Titik tunggu jemput'
  }
};

export function getDynamicQuotas() {
  const hasPolicy = (id) => state.chosenPolicies.some((p) => p.id === id);
  const hasEviction = hasPolicy('tertib-tanpa-relokasi');
  const hasVendorZone = hasPolicy('zona-pkl');
  const hasNoStop = hasPolicy('larangan-berhenti');
  const hasBay = hasPolicy('bay-ojol');
  const hasGeo = hasPolicy('geofencing-app');

  return {
    pedestrian: 3,
    vendor: hasEviction && !hasVendorZone ? 0 : 2,
    driver: hasNoStop && !hasBay && !hasGeo ? 0 : 2
  };
}

export function getSpecialSlotType(row, col) {
  if (row !== 1) return null;
  const hasPolicy = (id) => state.chosenPolicies.some((p) => p.id === id);

  if (hasPolicy('zona-pkl') && (col === 1 || col === 2)) {
    return { type: 'vendor', label: '🏗️ Zona PKL Resmi' };
  }

  if (hasPolicy('bay-ojol') && (col === 3 || col === 4)) {
    return { type: 'driver', label: '🚏 Teluk Khusus Ojol' };
  }

  if (hasPolicy('geofencing-app') && !hasPolicy('bay-ojol') && (col === 4 || col === 5)) {
    return { type: 'driver', label: '📍 Pin Geofencing' };
  }

  return null;
}

export function selectTool(toolId) {
  const quotas = getDynamicQuotas();
  if (BOARD_TOOLS[toolId] && quotas[toolId] > 0) {
    state.selectedTool = toolId;
  }
}

export function countPlacedItems() {
  const counts = { pedestrian: 0, vendor: 0, driver: 0 };
  for (let r = 0; r < BOARD_ROWS.length; r++) {
    for (let c = 0; c < BOARD_COLS; c++) {
      const cell = state.board[r][c];
      if (cell && counts[cell] !== undefined) {
        counts[cell]++;
      }
    }
  }
  return counts;
}

export function syncBoardWithPolicies() {
  const quotas = getDynamicQuotas();
  const seen = { pedestrian: 0, vendor: 0, driver: 0 };

  for (let r = 0; r < BOARD_ROWS.length; r++) {
    for (let c = 0; c < BOARD_COLS; c++) {
      const item = state.board[r][c];
      if (!item) continue;
      if (seen[item] >= quotas[item]) {
        state.board[r][c] = null;
      } else {
        seen[item]++;
      }
    }
  }

  if (quotas[state.selectedTool] === 0) {
    state.selectedTool = 'pedestrian';
  }

  evaluateBoard();
}

export function placeToolAt(row, col, forcedTool = null) {
  const toolId = forcedTool || state.selectedTool;
  const quotas = getDynamicQuotas();
  const current = state.board[row][col];

  if (current === toolId) {
    state.board[row][col] = null;
    evaluateBoard();
    return { ok: true, action: 'removed' };
  }

  if (quotas[toolId] === 0) {
    return {
      ok: false,
      reason: `${BOARD_TOOLS[toolId].label} dilarang beroperasi oleh kebijakan Fase 1 Anda.`
    };
  }

  const counts = countPlacedItems();
  if (counts[toolId] >= quotas[toolId]) {
    return {
      ok: false,
      reason: `Kuota ${BOARD_TOOLS[toolId].label} sudah habis (${quotas[toolId]}/${quotas[toolId]}).`
    };
  }

  state.board[row][col] = toolId;
  evaluateBoard();
  return { ok: true, action: 'placed' };
}

export function clearBoard() {
  state.board = Array.from({ length: BOARD_ROWS.length }, () => Array(BOARD_COLS).fill(null));
  evaluateBoard();
}

export function evaluateBoard() {
  const delta = { pedestrian: 0, vendor: 0, driver: 0, traffic: 0 };
  const messages = [];
  const counts = countPlacedItems();
  const quotas = getDynamicQuotas();
  const hasPolicy = (id) => state.chosenPolicies.some((p) => p.id === id);

  let bollardOnSidewalk = 0;
  let bollardOnRoad = 0;
  let vendorOnSidewalk = 0;
  let vendorOnRoad = 0;
  let vendorInOfficialZone = 0;
  let vendorOnShoulderNearGate = 0;
  let vendorIsolated = 0;
  let driverOnSidewalk = 0;
  let driverOnRoad = 0;
  let driverInOfficialZone = 0;
  let driverOnShoulderNearGate = 0;
  let driverIsolated = 0;

  if (quotas.vendor === 0) {
    messages.push({
      type: 'bad',
      text: 'Kebijakan penertiban tanpa relokasi meniadakan kuota lapak PKL di seluruh koridor.'
    });
  }

  if (quotas.driver === 0) {
    messages.push({
      type: 'bad',
      text: 'Larangan berhenti total meniadakan titik tunggu resmi bagi pengemudi ojol dan angkot.'
    });
  }

  for (let r = 0; r < BOARD_ROWS.length; r++) {
    for (let c = 0; c < BOARD_COLS; c++) {
      const item = state.board[r][c];
      if (!item) continue;

      const isGateZone = c >= 1 && c <= 4;
      const special = getSpecialSlotType(r, c);

      if (item === 'pedestrian') {
        if (r === 0) {
          bollardOnSidewalk++;
        } else if (r === 2) {
          bollardOnRoad++;
          delta.pedestrian -= 8;
          delta.traffic -= 6;
          messages.push({
            type: 'bad',
            text: `Pembatas steril di badan jalan (kolom ${c + 1}) menghalangi lajur kendaraan.`
          });
        }
      }

      if (item === 'vendor') {
        if (r === 0) {
          vendorOnSidewalk++;
        } else if (r === 2) {
          vendorOnRoad++;
        } else if (r === 1) {
          if (special && special.type === 'vendor') {
            vendorInOfficialZone++;
          } else if (isGateZone) {
            vendorOnShoulderNearGate++;
          } else {
            vendorIsolated++;
          }
        }
      }

      if (item === 'driver') {
        if (r === 2) {
          driverOnRoad++;
        } else if (r === 1) {
          if (special && special.type === 'driver') {
            driverInOfficialZone++;
          } else if (isGateZone) {
            driverOnShoulderNearGate++;
          } else {
            driverIsolated++;
          }
        } else if (r === 0) {
          driverOnSidewalk++;
          delta.pedestrian -= 10;
          messages.push({
            type: 'bad',
            text: `Titik tunggu ojol di atas trotoar (kolom ${c + 1}) memicu konflik ruang dengan pejalan kaki.`
          });
        }
      }
    }
  }

  let hasConnectedBollard = false;
  for (let c = 0; c < BOARD_COLS - 1; c++) {
    if (state.board[0][c] === 'pedestrian' && state.board[0][c + 1] === 'pedestrian') {
      hasConnectedBollard = true;
      break;
    }
  }

  if (bollardOnSidewalk >= 2 && hasConnectedBollard) {
    const bonus = hasPolicy('lebar-trotoar') ? 16 : 12;
    delta.pedestrian += bonus;
    messages.push({
      type: 'good',
      text: `Pembatas steril trotoar tersambung rapi (+${bonus} keselamatan pejalan kaki).`
    });
  } else if (bollardOnSidewalk > 0) {
    delta.pedestrian += 4;
    messages.push({
      type: 'neutral',
      text: 'Pembatas steril terpasang terpisah; sambungkan berdampingan untuk perlindungan penuh.'
    });
  }

  if (vendorOnSidewalk > 0) {
    const penalty = vendorOnSidewalk * 10;
    delta.pedestrian -= penalty;
    delta.vendor += vendorOnSidewalk * 4;
    messages.push({
      type: 'bad',
      text: `${vendorOnSidewalk} lapak PKL memakan trotoar (-${penalty} keselamatan pejalan kaki).`
    });
  }

  if (vendorOnRoad > 0) {
    const penalty = vendorOnRoad * 12;
    delta.pedestrian -= penalty;
    delta.traffic -= penalty;
    messages.push({
      type: 'bad',
      text: `${vendorOnRoad} lapak PKL berada di badan jalan utama (-${penalty} lalu lintas & keselamatan).`
    });
  }

  if (vendorInOfficialZone > 0) {
    const gain = vendorInOfficialZone * 11;
    delta.vendor += gain;
    delta.pedestrian += vendorInOfficialZone * 3;
    messages.push({
      type: 'good',
      text: `${vendorInOfficialZone} lapak PKL menempati Zona Binaan Resmi (+${gain} penghasilan PKL).`
    });
  }

  if (vendorOnShoulderNearGate > 0) {
    const gain = vendorOnShoulderNearGate * 7;
    delta.vendor += gain;
    messages.push({
      type: 'good',
      text: `${vendorOnShoulderNearGate} lapak PKL tertata di bahu jalan dekat arus pembeli (+${gain} penghasilan PKL).`
    });
  }

  if (vendorIsolated > 0) {
    const loss = vendorIsolated * 7;
    delta.vendor -= loss;
    messages.push({
      type: 'bad',
      text: `${vendorIsolated} lapak PKL ditempatkan di ujung koridor yang sepi (-${loss} penghasilan PKL).`
    });
  }

  if (driverOnRoad > 0) {
    const loss = driverOnRoad * 11;
    delta.traffic -= loss;
    delta.pedestrian -= driverOnRoad * 4;
    messages.push({
      type: 'bad',
      text: `${driverOnRoad} titik ojol/angkot berhenti di badan jalan utama (-${loss} kelancaran lalu lintas).`
    });
  }

  if (driverInOfficialZone > 0) {
    const driverGain = driverInOfficialZone * 9;
    const trafficGain = driverInOfficialZone * 9;
    delta.driver += driverGain;
    delta.traffic += trafficGain;
    messages.push({
      type: 'good',
      text: `${driverInOfficialZone} titik jemput menempati zona resmi (+${driverGain} ojol/angkot, +${trafficGain} lalu lintas).`
    });
  }

  if (driverOnShoulderNearGate > 0) {
    const driverGain = driverOnShoulderNearGate * 7;
    const trafficGain = driverOnShoulderNearGate * 6;
    delta.driver += driverGain;
    delta.traffic += trafficGain;
    messages.push({
      type: 'good',
      text: `${driverOnShoulderNearGate} titik jemput di bahu jalan strategis (+${driverGain} ojol/angkot, +${trafficGain} lalu lintas).`
    });
  }

  if (driverIsolated > 0) {
    const loss = driverIsolated * 7;
    delta.driver -= loss;
    messages.push({
      type: 'bad',
      text: `${driverIsolated} titik jemput terlalu jauh dari gerbang utama (-${loss} penghasilan ojol/angkot).`
    });
  }

  const isComplete =
    counts.pedestrian === quotas.pedestrian &&
    counts.vendor === quotas.vendor &&
    counts.driver === quotas.driver;

  const hasZeroConflicts =
    bollardOnRoad === 0 &&
    vendorOnSidewalk === 0 &&
    vendorOnRoad === 0 &&
    vendorIsolated === 0 &&
    driverOnSidewalk === 0 &&
    driverOnRoad === 0 &&
    driverIsolated === 0;

  if (
    isComplete &&
    hasZeroConflicts &&
    bollardOnSidewalk === quotas.pedestrian &&
    hasConnectedBollard &&
    quotas.vendor > 0 &&
    quotas.driver > 0
  ) {
    delta.pedestrian += 5;
    delta.vendor += 5;
    delta.driver += 5;
    delta.traffic += 5;
    messages.push({
      type: 'good',
      text: 'Sinergi Koridor Terpadu: Seluruh zona tertata tanpa saling menyerobot (+5 ke semua indikator).'
    });
  }

  if (messages.length === 0) {
    messages.push({
      type: 'neutral',
      text: 'Pasang pembatas steril trotoar dan objek yang tersedia untuk melihat evaluasi tata ruang.'
    });
  }

  state.boardEvaluation = {
    delta,
    messages,
    placedCount: counts,
    quotas,
    isComplete
  };

  recalculateMeters();
}