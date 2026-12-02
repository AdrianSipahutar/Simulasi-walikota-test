import { state, clamp, hasPolicy, getMonthLabel } from './state.js';

export function getPolicyById(policyId) {
  return state.gameData.policies.find((p) => p.id === policyId) || null;
}

export function canSignPolicy(policy) {
  if (!policy || hasPolicy(policy.id)) {
    return { ok: false, reason: 'SK kebijakan ini sudah ditandatangani.' };
  }
  if (state.kas < policy.cost) {
    return { ok: false, reason: `Kas Kota tidak cukup (butuh ${policy.cost} Jt, tersisa ${state.kas} Jt).` };
  }
  return { ok: true };
}

export function getAdvisorMoodForPolicy(policy) {
  if ((policy.effects.trust || 0) <= -10 || (policy.effects.environment || 0) <= -12) {
    return 'worried';
  }
  if ((policy.effects.trust || 0) >= 8 || (policy.effects.environment || 0) >= 8) {
    return 'happy';
  }
  return 'neutral';
}

export function signPolicy(policyId) {
  const policy = getPolicyById(policyId);
  const check = canSignPolicy(policy);
  if (!check.ok) return check;

  state.signedPolicies.push(policy.id);

  state.kas = clamp(state.kas + (policy.effects.kas || 0), 0, 250);
  state.trust = clamp(state.trust + (policy.effects.trust || 0), 0, 100);
  state.environment = clamp(state.environment + (policy.effects.environment || 0), 0, 100);

  for (const dim of Object.keys(state.ethics)) {
    const delta = (policy.ethics && policy.ethics[dim]) || 0;
    state.ethics[dim] = clamp(state.ethics[dim] + delta, 0, 100);
  }

  state.advisor = {
    speaker: 'Bu Arini · Penasihat Kota',
    mood: getAdvisorMoodForPolicy(policy),
    text: `SK "${policy.title}" resmi berlaku! ${policy.advisorNote}`
  };

  state.history.push({
    month: state.month,
    monthLabel: getMonthLabel(state.month),
    type: 'policy',
    title: `SK: ${policy.title}`,
    choice: policy.category,
    effects: { ...policy.effects },
    ethics: { ...policy.ethics },
    note: policy.advisorNote
  });

  return { ok: true, policy };
}

export function getMonthlyPolicyRecurring() {
  let income = 0;
  let upkeep = 0;
  let envDrift = 0;
  let trustDrift = 0;

  for (const policyId of state.signedPolicies) {
    const p = getPolicyById(policyId);
    if (!p) continue;
    income += p.income || 0;
    upkeep += p.upkeep || 0;
  }

  if (hasPolicy('zona-industri')) {
    envDrift += hasPolicy('ipal-surya') ? -1 : -4;
  }
  if (hasPolicy('taman-kota')) envDrift += 3;
  if (hasPolicy('ipal-surya')) envDrift += 3;
  if (hasPolicy('portal-apbd')) trustDrift += 1;
  if (hasPolicy('tertib-keras') && !hasPolicy('zona-pkl')) trustDrift -= 2;

  return {
    income,
    upkeep,
    netKas: income - upkeep,
    envDrift,
    trustDrift
  };
}
