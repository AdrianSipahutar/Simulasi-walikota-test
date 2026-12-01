export const INITIAL_BUDGET = 6;
export const IMPACT_MULTIPLIER = 8;

export const INITIAL_METERS = {
  pedestrian: 50,
  vendor: 50,
  driver: 50,
  traffic: 50
};

export const state = {
  screen: 'intro',
  budget: INITIAL_BUDGET,
  meters: { ...INITIAL_METERS },
  chosenPolicies: [],
  selectedTool: 'pedestrian',
  board: Array.from({ length: 3 }, () => Array(6).fill(null)),
  boardEvaluation: {
    delta: { pedestrian: 0, vendor: 0, driver: 0, traffic: 0 },
    messages: [],
    placedCount: { pedestrian: 0, vendor: 0, driver: 0 },
    isComplete: false
  },
  simStep: 0,
  gameData: {
    policies: [],
    stories: [],
    ethics: null
  }
};

export function resetState() {
  state.screen = 'phase1';
  state.budget = INITIAL_BUDGET;
  state.meters = { ...INITIAL_METERS };
  state.chosenPolicies = [];
  state.selectedTool = 'pedestrian';
  state.board = Array.from({ length: 3 }, () => Array(6).fill(null));
  state.boardEvaluation = {
    delta: { pedestrian: 0, vendor: 0, driver: 0, traffic: 0 },
    messages: [],
    placedCount: { pedestrian: 0, vendor: 0, driver: 0 },
    isComplete: false
  };
  state.simStep = 0;
}

export function recalculateMeters() {
  const next = { ...INITIAL_METERS };

  for (const policy of state.chosenPolicies) {
    for (const key of Object.keys(next)) {
      next[key] += (policy.effect[key] || 0) * IMPACT_MULTIPLIER;
    }
  }

  for (const key of Object.keys(next)) {
    next[key] += state.boardEvaluation.delta[key] || 0;
    next[key] = Math.max(0, Math.min(100, Math.round(next[key])));
  }

  state.meters = next;
}