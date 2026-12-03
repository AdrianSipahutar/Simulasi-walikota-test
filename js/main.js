import { state, resetState } from './state.js';
import { loadGameData } from './data.js';
import { signPolicy } from './policies.js';
import {
  pickStoryForCurrentMonth,
  resolveStoryChoice,
  checkGameOverCondition
} from './simulation.js';
import {
  switchScreen,
  renderHud,
  renderAdvisor,
  renderDeskTabs,
  renderDistrictInspector,
  renderReflection,
  finishTypewriter,
  showToast,
  playSfx
} from './ui.js';

function getDeskHandlers() {
  return {
    onChooseStory: handleChooseStory,
    onSignPolicy: handleSignPolicy
  };
}

function startNewTerm() {
  playSfx('sign');
  resetState();
  pickStoryForCurrentMonth();
  switchScreen('game');
  renderDistrictInspector();
  renderAdvisor(true);
  renderDeskTabs(getDeskHandlers());
}

function handleSignPolicy(policyId) {
  const res = signPolicy(policyId);
  if (!res.ok) {
    playSfx('bad');
    showToast(res.reason, 'bad');
    return;
  }

  playSfx('sign');
  showToast(`SK "${res.policy.title}" resmi ditandatangani!`, 'good');
  renderHud();
  renderDistrictInspector();
  renderAdvisor(true);

  const endReason = checkGameOverCondition();
  if (endReason) {
    state.gameOver = endReason;
    playSfx('bad');
    switchScreen('reflection');
    renderReflection(startNewTerm);
    return;
  }

  renderDeskTabs(getDeskHandlers());
}

function handleChooseStory(choiceIndex) {
  const res = resolveStoryChoice(choiceIndex);
  if (!res.ok) {
    playSfx('bad');
    showToast(res.reason, 'bad');
    return;
  }

  if (res.ended) {
    playSfx(res.reason === 'victory' ? 'fanfare' : 'bad');
    switchScreen('reflection');
    renderReflection(startNewTerm);
    return;
  }

  const goodTurn = res.summary.trustDelta >= 0 && res.summary.envDelta >= 0;
  playSfx(goodTurn ? 'good' : 'click');
  renderHud();
  renderDistrictInspector();
  renderAdvisor(true);
  renderDeskTabs(getDeskHandlers());
}

async function init() {
  state.gameData = await loadGameData();

  switchScreen('title');

  document.getElementById('btn-start-game').addEventListener('click', startNewTerm);

  document.querySelectorAll('.desk-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('click');
      state.activeTab = btn.dataset.tab;
      renderDeskTabs(getDeskHandlers());
    });
  });

  document.getElementById('advisor-box').addEventListener('click', () => {
    finishTypewriter();
  });

  document.getElementById('btn-toggle-sound').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    if (state.soundEnabled) playSfx('click');
    renderHud();
  });

<<<<<<< HEAD
  const hud = document.getElementById('game-hud');
  const hudToggleBtn = document.getElementById('btn-hud-toggle');
  if (hud && hudToggleBtn) {
    const setHudOpen = (open) => {
      hud.classList.toggle('hud-open', open);
      hudToggleBtn.setAttribute('aria-expanded', String(open));
      hudToggleBtn.textContent = open ? 'TUTUP ▲' : 'STATUS ▾';
    };

    hudToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playSfx('click');
      setHudOpen(!hud.classList.contains('hud-open'));
    });

    document.addEventListener('click', (e) => {
      if (hud.classList.contains('hud-open') && !hud.contains(e.target)) {
        setHudOpen(false);
      }
    });
  }

=======
>>>>>>> 99ed66f33a54b778a27c79569e9ed9dbda0e14f4
  const ethicsBtn = document.getElementById('btn-ethics-detail');
  const ethicsPop = document.getElementById('ethics-popover');
  if (ethicsBtn && ethicsPop) {
    ethicsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playSfx('click');
      ethicsPop.classList.toggle('hidden');
    });
    document.addEventListener('click', (e) => {
      if (!ethicsPop.contains(e.target) && e.target !== ethicsBtn) {
        ethicsPop.classList.add('hidden');
      }
    });
  }
}

init();
