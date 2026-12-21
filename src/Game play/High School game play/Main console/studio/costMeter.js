// costMeter.js — the live COST & WASTE METER for every STUDIO category.
// From each category's own spec it derives paper/copy cost, ink/toner
// surcharges (diagrams, dense text, full-color slide handouts), the budget
// remaining after push, and the five-step WASTE LEVEL. Pure and testable.

import { printCost as quizPrintCost } from './blueprint.js';

export const WASTE_LEVELS = ['THRIFTY', 'NORMAL', 'PRICEY', 'WASTEFUL', 'BURNING SCHOOL MONEY'];

export const HANDOUT_SPEC_DEFAULTS = {
  archetype: 'guided',    // guided | packet | lab | dbq | cornell
  wordDensity: 'standard', // skim | standard | dense
  blankRatio: 30,          // 0..100 % of prompts left blank
  diagramCount: 2,         // 0..6
  fontVibe: 'clean'        // clean | tiny | handwritten
};

export const HW_SPEC_DEFAULTS = {
  completionTime: 30,      // 5..150 min
  practiceMix: 'drills',   // drills | reflection | reading | signature
  dueDate: 'tomorrow',     // tomorrow | 2days | week | break
  gradingMode: 'spotcheck',// completion | spotcheck | full
  submission: 'paper'      // paper | digital
};

export const SLIDES_SPEC_DEFAULTS = {
  slideCount: 5,           // 1..40
  propStyle: 'minimal',    // minimal | bigword | chart | clipart | chaos
  textAllowed: 'caption',  // none | title | caption
  transitionChaos: 'clean',// clean | starwipe | neon
  printHandout: false      // full-color slide copies — massive ink burn
};

const STUDENTS_DEFAULT = 22;
const SHEET = 0.07;          // $ per printed page-copy (single-sided)
const TONER_PER_PAGE_COPY = 0.016; // $ per page-copy of black toner
const clampNumber = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));

function wasteFor(totalCost) {
  const thresholds = [3, 7, 12, 20];
  let index = 0;
  while (index < thresholds.length && totalCost >= thresholds[index]) index += 1;
  // 0..4 across a $0..$25 visual meter
  const pct = Math.max(4, Math.min(100, Math.round((totalCost / 25) * 100)));
  return { index, level: WASTE_LEVELS[index], pct };
}

function roundCents(value) {
  return Math.round(Number(value) * 100) / 100;
}

/**
 * Live telemetry + cost breakdown for one creator tool.
 * `quizTelemetry` (optional) — the blueprint engine's numbers for Quiz/Test,
 * so the shared spec stays the source of truth there.
 */
export function estimateCategory({ toolKey, spec = {}, budget = 500, students = STUDENTS_DEFAULT, quizTelemetry = null }) {
  const copies = Math.max(1, students);

  if (toolKey === 'quiz' && quizTelemetry) {
    const pages = quizTelemetry.pages;
    const paperCost = roundCents(quizPrintCost(spec, { students }));
    const tonerCost = roundCents(pages * copies * TONER_PER_PAGE_COPY);
    const totalCost = roundCents(paperCost + tonerCost);
    const waste = wasteFor(totalCost);
    const budgetAfter = roundCents(Math.max(0, budget - totalCost));
    return {
      ...quizTelemetry,
      paperCost,
      tonerCost,
      totalCost,
      budgetAfter,
      waste,
      overBudget: budget - totalCost < 0,
      copyChargeNote: null
    };
  }

  if (toolKey === 'handout') {
    const s = {
      archetype: HANDOUT_SPEC_DEFAULTS.archetype,
      ...spec
    };
    const densityPages = { skim: 0.3, standard: 0.8, dense: 2.2 }[s.wordDensity] ?? 0.8;
    const archPages = { guided: 0.6, packet: 1.6, lab: 1.3, dbq: 1.2, cornell: 1 }[s.archetype] ?? 1;
    const pages = Math.max(1, Math.ceil(1 + densityPages + archPages + (s.diagramCount || 0) * 0.35));
    const paperCost = roundCents(pages * copies * SHEET);
    const tonerCost = roundCents(
      (s.diagramCount || 0) * copies * 0.028
      + (s.wordDensity === 'dense' ? copies * 0.022 : 0)
      + (s.fontVibe === 'handwritten' ? copies * 0.012 : 0)
    );
    const totalCost = roundCents(paperCost + tonerCost);
    const avg = 84
      + ({ skim: 3, standard: 0, dense: -5 }[s.wordDensity] ?? 0)
      + (s.diagramCount > 0 ? 2 : 0)
      - clampNumber(s.blankRatio, 0, 100) * 0.05
      + ({ cornell: 1, lab: 2, dbq: 0 }[s.archetype] ?? 0)
      + (s.fontVibe === 'tiny' ? -4 : 0);
    const morale = ({ clean: 0, tiny: -4, handwritten: 2 }[s.fontVibe] ?? 0)
      + ({ skim: 2, standard: 0, dense: -4 }[s.wordDensity] ?? 0);
    const items = { guided: 9, packet: 12, lab: 10, dbq: 9, cornell: 12 }[s.archetype] ?? 10;
    const sanityCost = Math.max(1, Math.round(items / 6 + (s.wordDensity === 'dense' ? 3 : 0)));
    const energyCost = Math.max(0, Math.round(sanityCost / 2 + pages / 3));
    return {
      items,
      totalPts: items * 3,
      pages,
      paperCost,
      tonerCost,
      totalCost,
      budgetAfter: roundCents(Math.max(0, budget - totalCost)),
      waste: wasteFor(totalCost),
      overBudget: budget - totalCost < 0,
      expectedAvg: Math.max(30, Math.min(105, Math.round(avg))),
      panic: Math.abs(clampNumber(s.blankRatio, 0, 100)) >= 80 && s.wordDensity === 'dense' ? 'MOD' : 'LOW',
      moraleDelta: Math.round(morale),
      sanityCost,
      energyCost,
      gradingLoad: sanityCost,
      adminDelta: paperCost > 18 ? -1 : 2,
      deptDelta: (s.wordDensity === 'dense' && s.fontVibe === 'tiny') ? -2 : 1,
      timeNeeded: 20,
      timePressure: 'ok',
      copyChargeNote: null
    };
  }

  if (toolKey === 'hw') {
    const s = {
      completionTime: 30, dueDate: 'tomorrow', gradingMode: 'spotcheck', submission: 'paper', practiceMix: 'drills',
      ...spec
    };
    const digital = s.submission === 'digital';
    const pages = digital ? 0 : Math.max(1, Math.ceil(1 + clampNumber(s.completionTime, 5, 180) / 60));
    const itemCap = ({ drills: 10, reflection: 3, reading: 6, signature: 5 }[s.practiceMix] ?? 6);
    const items = itemCap + (s.practiceMix === 'signature' ? 1 : 0);
    const paperCost = digital ? 0 : roundCents(pages * copies * SHEET);
    const tonerCost = digital ? 0 : roundCents(pages * copies * TONER_PER_PAGE_COPY + (s.practiceMix === 'signature' ? copies * 0.014 : 0));
    const totalCost = roundCents(paperCost + tonerCost);
    const avg = ({ completion: 92, spotcheck: 84, full: 76 }[s.gradingMode] ?? 84)
      + (s.practiceMix === 'drills' ? 0 : s.practiceMix === 'reflection' ? 4 : s.practiceMix === 'reading' ? -2 : 2)
      - (s.completionTime >= 120 ? 5 : 0);
    const morale = -(clampNumber(s.completionTime, 5, 180) / 25)
      + (digital ? 1 : 0)
      + (s.dueDate === 'break' ? -6 : s.dueDate === 'tomorrow' ? -2 : 1);
    const panic = s.dueDate === 'break' ? 'HIGH' : s.completionTime >= 120 ? 'MOD' : (s.gradingMode === 'full' && s.completionTime >= 60 ? 'MOD' : 'LOW');
    const sanity = s.gradingMode === 'full' ? clampNumber(s.completionTime, 5, 180) / 40 + items / 2 : 1 + items / 8;
    return {
      items,
      totalPts: items * ({ completion: 5, spotcheck: 6, full: 10 }[s.gradingMode] ?? 6),
      pages,
      paperCost,
      tonerCost,
      totalCost,
      budgetAfter: roundCents(Math.max(0, budget - totalCost)),
      waste: wasteFor(totalCost),
      overBudget: budget - totalCost < 0,
      expectedAvg: Math.max(35, Math.min(105, Math.round(avg))),
      panic,
      moraleDelta: Math.round(morale),
      sanityCost: Math.max(1, Math.round(sanity)),
      energyCost: Math.max(0, Math.round(sanity / 2)),
      gradingLoad: Math.max(1, Math.round(sanity)),
      adminDelta: s.gradingMode === 'full' ? 2 : 1,
      deptDelta: digital ? 1 : 2,
      timeNeeded: clampNumber(s.completionTime, 5, 180),
      timePressure: 'ok',
      copyChargeNote: digital ? 'DIGITAL SUBMISSION — $0 COPY COST, RAISED COPY-PASTE RISK' : null
    };
  }

  // slides — the projector is free; the print-handout toggle is not
  const s = {
    slideCount: 5, propStyle: 'minimal', textAllowed: 'caption', transitionChaos: 'clean', printHandout: false,
    ...spec
  };
  const count = clampNumber(s.slideCount, 1, 40);
  const paperCost = s.printHandout ? roundCents(count * copies * 0.09) : 0;
  const tonerCost = s.printHandout ? roundCents(count * copies * 0.105) : roundCents(0.05);
  const totalCost = roundCents(paperCost + tonerCost);
  return {
    items: count,
    totalPts: null,
    pages: s.printHandout ? Math.ceil(count / 3) : 0,
    paperCost,
    tonerCost,
    totalCost,
    budgetAfter: roundCents(Math.max(0, budget - totalCost)),
    waste: wasteFor(totalCost),
    overBudget: budget - totalCost < 0,
    expectedAvg: null,
    panic: 'LOW',
    moraleDelta: ({ clean: 2, starwipe: 3, neon: 4 }[s.transitionChaos] ?? 2)
      + ({ minimal: 0, bigword: 2, chart: 1, clipart: -1, chaos: 3 }[s.propStyle] ?? 0),
    sanityCost: 1,
    energyCost: 0,
    gradingLoad: 0,
    adminDelta: s.propStyle === 'chaos' ? -1 : 0,
    deptDelta: s.printHandout ? -2 : 1,
    timeNeeded: count * 1.5,
    timePressure: 'ok',
    copyChargeNote: s.printHandout ? 'FULL-COLOR SLIDE HANDOUTS — MASSIVE TONER BURN' : null
  };
}

/**
 * Which staff email should fire for this category on push/save?
 * Waste + busted budget outrank the quiz-blueprint triggers.
 */
export function wasteEmailTrigger(telemetry) {
  if (telemetry.overBudget) return 'budget';
  if (telemetry.waste.index >= 3) return 'copier';
  return null;
}
