import { state, recalculateMeters } from './state.js';

export function isPolicySelected(policyId) {
  return state.chosenPolicies.some((item) => item.id === policyId);
}

export function togglePolicy(policy) {
  const existingIndex = state.chosenPolicies.findIndex((item) => item.id === policy.id);

  if (existingIndex !== -1) {
    state.chosenPolicies.splice(existingIndex, 1);
    state.budget += policy.cost;
    recalculateMeters();
    return { ok: true, action: 'removed' };
  }

  if (state.budget < policy.cost) {
    return { ok: false, reason: 'Anggaran tidak mencukupi untuk kebijakan ini.' };
  }

  state.chosenPolicies.push(policy);
  state.budget -= policy.cost;
  recalculateMeters();
  return { ok: true, action: 'added' };
}

export function clearPolicies() {
  state.chosenPolicies = [];
  state.budget = 6;
  recalculateMeters();
}