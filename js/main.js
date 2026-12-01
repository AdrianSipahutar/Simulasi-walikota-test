import { state, resetState } from './state.js';
import { loadGameData } from './data.js';
import { togglePolicy, clearPolicies } from './policies.js';
import {
  selectTool,
  placeToolAt,
  clearBoard,
  syncBoardWithPolicies,
  getDynamicQuotas,
  BOARD_TOOLS
} from './board.js';
import {
  switchScreen,
  renderPhase1,
  renderPhase2,
  renderPhase3,
  renderPhase4,
  showToast
} from './ui.js';

function handleTogglePolicy(policy) {
  const result = togglePolicy(policy);
  if (!result.ok) {
    showToast(result.reason);
    return;
  }
  renderPhase1(handleTogglePolicy);
}

function handleBoardRender() {
  renderPhase2({
    onSelectTool: (toolId) => {
      const quotas = getDynamicQuotas();
      if (quotas[toolId] === 0) {
        showToast(`${BOARD_TOOLS[toolId].label} ditiadakan oleh kebijakan Fase 1 Anda.`);
        return;
      }
      selectTool(toolId);
      handleBoardRender();
    },
    onCellClick: (row, col) => {
      const res = placeToolAt(row, col);
      if (!res.ok) showToast(res.reason);
      handleBoardRender();
    },
    onCellDrop: (row, col, draggedTool) => {
      const res = placeToolAt(row, col, draggedTool);
      if (!res.ok) showToast(res.reason);
      handleBoardRender();
    }
  });
}

function handleSimStepChange(stepIndex) {
  state.simStep = stepIndex;
  renderPhase3(handleSimStepChange);
}

async function init() {
  try {
    state.gameData = await loadGameData();
  } catch (err) {
    showToast(err.message);
    return;
  }

  document.getElementById('btn-start-game').addEventListener('click', () => {
    resetState();
    switchScreen('phase1');
    renderPhase1(handleTogglePolicy);
  });

  document.getElementById('btn-reset-policies').addEventListener('click', () => {
    clearPolicies();
    renderPhase1(handleTogglePolicy);
    showToast('Pilihan kebijakan direset.');
  });

  document.getElementById('btn-to-phase2').addEventListener('click', () => {
    if (state.chosenPolicies.length === 0) {
      showToast('Pilih minimal 1 kebijakan sebelum menata denah.');
      return;
    }
    syncBoardWithPolicies();
    switchScreen('phase2');
    handleBoardRender();
  });

  document.getElementById('btn-back-phase1').addEventListener('click', () => {
    switchScreen('phase1');
    renderPhase1(handleTogglePolicy);
  });

  document.getElementById('btn-clear-board').addEventListener('click', () => {
    clearBoard();
    handleBoardRender();
    showToast('Denah jalan dikosongkan.');
  });

  document.getElementById('btn-to-phase3').addEventListener('click', () => {
    if (!state.boardEvaluation.isComplete) {
      showToast('Tempatkan seluruh kuota objek pada denah terlebih dahulu.');
      return;
    }
    state.simStep = 0;
    switchScreen('phase3');
    renderPhase3(handleSimStepChange);
  });

  document.getElementById('btn-next-sim-step').addEventListener('click', () => {
    if (state.simStep < 2) {
      state.simStep++;
      renderPhase3(handleSimStepChange);
    }
  });

  document.getElementById('btn-to-phase4').addEventListener('click', () => {
    switchScreen('phase4');
    renderPhase4();
  });

  document.getElementById('btn-restart-game').addEventListener('click', () => {
    resetState();
    switchScreen('phase1');
    renderPhase1(handleTogglePolicy);
  });
}

init();