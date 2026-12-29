'use strict';
/* Hygiene-risk prediction mirroring the Day 4 model logic.
   Day 4 trained/evaluated a model on facility data; this small rule-based
   function reproduces its feature logic in JavaScript so the web app can
   score a facility instantly without a Python service.
   Inputs: cleanliness/odor/waste scores 0-10 (higher = better), open
   complaints, daily footfall, hours since last cleaning.
   Output: { score: 0-100, label: 'Low'|'Medium'|'High', reasons: [...] } */
function predictHygieneRisk(input) {
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, Number(n) || 0));
  const cleanliness = clamp(input.cleanliness, 0, 10);
  const odor = clamp(input.odor, 0, 10);
  const waste = clamp(input.waste, 0, 10);
  const complaints = clamp(input.complaints, 0, 20);
  const footfall = clamp(input.footfall, 0, 500);
  const hours = clamp(input.hoursSinceCleaning, 0, 72);
  const score = Math.round(
    (10 - cleanliness) * 4 + (10 - odor) * 2.5 + (10 - waste) * 2.5 +
    Math.min(complaints, 10) * 1.5 + (footfall / 500) * 5 + (hours / 72) * 5);
  const label = score >= 55 ? 'High' : score >= 30 ? 'Medium' : 'Low';
  const reasons = [];
  if (cleanliness < 6) reasons.push('low cleanliness score');
  if (odor < 6) reasons.push('odour problem');
  if (waste < 6) reasons.push('waste not cleared');
  if (complaints >= 3) reasons.push('several open complaints');
  if (hours >= 24) reasons.push('not cleaned for over a day');
  return { score, label, reasons };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { predictHygieneRisk };
}
if (typeof window !== 'undefined') {
  window.predictHygieneRisk = predictHygieneRisk;
}
