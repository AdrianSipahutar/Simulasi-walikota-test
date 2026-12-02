export const MAX_MONTHS = 12;
export const BASE_MONTHLY_TAX = 10;

export const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export const INITIAL_STATS = {
  kas: 100,
  trust: 60,
  environment: 65
};

export const INITIAL_ETHICS = {
  utilitarian: 50,
  justice: 50,
  transparency: 50,
  sustainability: 50
};

export const state = {
  screen: 'title',
  activeTab: 'surat',
  month: 1,
  year: 2026,
  kas: INITIAL_STATS.kas,
  trust: INITIAL_STATS.trust,
  environment: INITIAL_STATS.environment,
  ethics: { ...INITIAL_ETHICS },
  signedPolicies: [],
  usedStoryIds: [],
  currentStory: null,
  selectedDistrict: null,
  lastTurnSummary: null,
  advisor: {
    speaker: 'Bu Arini · Penasihat Kota',
    mood: 'neutral',
    text: 'Selamat bertugas, Wali Kota! Silakan tinjau Surat Laporan bulan ini dan tanda tangani SK kebijakan di Meja Kerja.'
  },
  history: [],
  gameOver: null,
  soundEnabled: true,
  gameData: {
    policies: [],
    stories: [],
    ethics: null
  }
};

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function getMonthLabel(monthIndex = state.month) {
  const name = MONTH_NAMES[(monthIndex - 1) % MONTH_NAMES.length] || 'Januari';
  return `${name} ${state.year}`;
}

export function getEthicsReputation() {
  const vals = Object.values(state.ethics);
  if (!vals.length) return 50;
  return Math.round(vals.reduce((sum, v) => sum + v, 0) / vals.length);
}

export function hasPolicy(policyId) {
  return state.signedPolicies.includes(policyId);
}

export function resetState() {
  state.screen = 'game';
  state.activeTab = 'surat';
  state.month = 1;
  state.kas = INITIAL_STATS.kas;
  state.trust = INITIAL_STATS.trust;
  state.environment = INITIAL_STATS.environment;
  state.ethics = { ...INITIAL_ETHICS };
  state.signedPolicies = [];
  state.usedStoryIds = [];
  state.currentStory = null;
  state.selectedDistrict = null;
  state.lastTurnSummary = null;
  state.advisor = {
    speaker: 'Bu Arini · Penasihat Kota',
    mood: 'happy',
    text: 'Selamat pagi, Wali Kota! Bulan pertama dimulai. Perhatikan keseimbangan Kas, Warga, Lingkungan, dan Etika dalam setiap keputusan.'
  };
  state.history = [];
  state.gameOver = null;
}
