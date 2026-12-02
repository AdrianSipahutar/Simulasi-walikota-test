import {
  state,
  clamp,
  MAX_MONTHS,
  BASE_MONTHLY_TAX,
  getMonthLabel
} from './state.js';
import { getMonthlyPolicyRecurring } from './policies.js';

export function checkGameOverCondition() {
  if (state.kas <= 0) {
    state.gameOver = 'bankrupt';
    return state.gameOver;
  }
  if (state.trust <= 0) {
    state.gameOver = 'impeached';
    return state.gameOver;
  }
  if (state.environment <= 0) {
    state.gameOver = 'ecocrisis';
    return state.gameOver;
  }
  return null;
}

function matchesTrigger(story) {
  if (!story.trigger) return false;
  if (story.trigger.maxKas !== undefined && state.kas <= story.trigger.maxKas) return true;
  if (story.trigger.maxTrust !== undefined && state.trust <= story.trigger.maxTrust) return true;
  if (story.trigger.maxEnv !== undefined && state.environment <= story.trigger.maxEnv) return true;
  return false;
}

export function pickStoryForCurrentMonth() {
  const stories = state.gameData.stories || [];
  const unused = stories.filter((s) => !state.usedStoryIds.includes(s.id));

  // 1. Triggered crisis story takes top priority when an indicator drops dangerously low
  const crisis = unused.find((s) => s.trigger && matchesTrigger(s));
  if (crisis) {
    state.currentStory = crisis;
    state.usedStoryIds.push(crisis.id);
    return crisis;
  }

  // 2. Final accountability event on month 12
  if (state.month === MAX_MONTHS) {
    const finale = unused.find((s) => s.id === 's-evaluasi-akhir');
    if (finale) {
      state.currentStory = finale;
      state.usedStoryIds.push(finale.id);
      return finale;
    }
  }

  // 3. Regular seasonal/thematic story fitting current month window
  const regularPool = unused.filter((s) => {
    if (s.trigger) return false;
    const minM = s.minMonth || 1;
    const maxM = s.maxMonth || MAX_MONTHS;
    return state.month >= minM && state.month <= maxM;
  });

  let picked = null;
  if (regularPool.length > 0) {
    const idx = Math.floor(Math.random() * regularPool.length);
    picked = regularPool[idx];
  } else {
    const fallbackUnused = unused.filter((s) => !s.trigger);
    picked = fallbackUnused[0] || stories[state.month % stories.length] || null;
  }

  if (picked) {
    state.currentStory = picked;
    if (!state.usedStoryIds.includes(picked.id)) {
      state.usedStoryIds.push(picked.id);
    }
  }

  return picked;
}

export function resolveStoryChoice(choiceIndex) {
  const story = state.currentStory;
  if (!story || !story.choices || !story.choices[choiceIndex]) {
    return { ok: false, reason: 'Laporan bulan ini tidak ditemukan.' };
  }

  const choice = story.choices[choiceIndex];
  const cost = choice.cost || 0;
  if (cost > 0 && state.kas < cost) {
    return {
      ok: false,
      reason: `Kas Kota tidak cukup untuk opsi ini (butuh ${cost} Jt, tersisa ${state.kas} Jt).`
    };
  }

  const monthResolved = state.month;
  const recurring = getMonthlyPolicyRecurring();

  const kasDelta = (choice.effects.kas || 0) + BASE_MONTHLY_TAX + recurring.netKas;
  const trustDelta = (choice.effects.trust || 0) + recurring.trustDrift;
  const envDelta = (choice.effects.environment || 0) + recurring.envDrift;

  state.kas = clamp(state.kas + kasDelta, 0, 250);
  state.trust = clamp(state.trust + trustDelta, 0, 100);
  state.environment = clamp(state.environment + envDelta, 0, 100);

  for (const dim of Object.keys(state.ethics)) {
    const delta = (choice.ethics && choice.ethics[dim]) || 0;
    state.ethics[dim] = clamp(state.ethics[dim] + delta, 0, 100);
  }

  state.history.push({
    month: monthResolved,
    monthLabel: getMonthLabel(monthResolved),
    type: 'story',
    title: story.title,
    choice: choice.label,
    effects: {
      kas: kasDelta,
      trust: trustDelta,
      environment: envDelta
    },
    ethics: { ...choice.ethics },
    note: choice.outcomeText
  });

  state.lastTurnSummary = {
    month: monthResolved,
    storyTitle: story.title,
    outcomeText: choice.outcomeText,
    kasDelta,
    trustDelta,
    envDelta
  };

  let mood = choice.advisorMood || 'neutral';
  let reply = choice.advisorReply || choice.outcomeText;

  // Add urgent warning if any meter is critical
  if (state.kas > 0 && state.kas <= 20) {
    mood = 'worried';
    reply += ' ⚠️ PERINGATAN: Kas Kota menipis kritis!';
  } else if (state.trust > 0 && state.trust <= 25) {
    mood = 'angry';
    reply += ' ⚠️ PERINGATAN: Warga mulai berunjuk rasa di depan Balai Kota!';
  } else if (state.environment > 0 && state.environment <= 25) {
    mood = 'worried';
    reply += ' ⚠️ PERINGATAN: Polusi udara mencapai ambang bahaya!';
  }

  state.advisor = {
    speaker: 'Bu Arini · Penasihat Kota',
    mood,
    text: reply
  };

  const endReason = checkGameOverCondition();
  if (endReason) {
    state.screen = 'reflection';
    return { ok: true, ended: true, reason: endReason, summary: state.lastTurnSummary };
  }

  if (state.month >= MAX_MONTHS) {
    state.gameOver = 'victory';
    state.screen = 'reflection';
    return { ok: true, ended: true, reason: 'victory', summary: state.lastTurnSummary };
  }

  state.month += 1;
  pickStoryForCurrentMonth();
  return { ok: true, ended: false, summary: state.lastTurnSummary };
}
