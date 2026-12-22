import { findExtraType } from './subjectTypes.js';

// blueprint.js — the Assignment & Exam Spec Builder's pure telemetry engine.
// From the granular spec (question counters, point weights, time, paper and
// modifiers) it derives everything the CRT readout and the cross-app
// consequences need: totals, pages, print cost, grading load, expected class
// average, student panic level, stat deltas and which reactive email fires.
// Deterministic and testable — no rendering, no state.

export const SPEC_DEFAULTS = {
  quizKind: 'quiz',        // quiz | test | exam | custom (PAPER KIND selector)
  quizName: '',            // CUSTOM kind: the name YOU type — becomes the paper label
  extraCredit: false,      // EXTRA CREDIT toggle: bonus questions only exist when this is ON
  mc: 6,
  mcChoices: 4,
  tf: 4,
  fill: 5,
  frq: 2,
  essay: 0,
  bonus: 0,
  multiPart: 0,
  answerFormat: 'bubble', // bubble in | circle in (MC answer style)
  timeLimit: 45,
  doubleSided: false,
  partialCredit: true,
  guessingPenalty: false,
  hiddenFrq: false,
  // blank-paper & scratch customization
  scratchWork: false,
  scratchPages: 0,
  // strict exact-count extras: subject/core item types, {typeId: count}
  extraCounts: {},
  calculatorAllowed: false,
  // manual page count + blank/rubric dressing
  pageMode: 'auto',        // auto | custom (custom floors the page count)
  customPages: 1,          // 1..50 when pageMode === 'custom'
  blankHeader: true,       // blank pages keep the school header
  blankScratch: false,     // extra blank pages as intentional scratch paper
  rubric: false,
  rubricData: null,
  // TOTAL POINTS control (1–1000) + AUTO/CUSTOM distribution mode.
  totalPoints: 50,
  distribution: 'auto',
  points: { mc: 2, tf: 1, fill: 2, frq: 6, essay: 20, bonus: 2, multiPart: 6 }
};

// One table to rule the question types: caps, seconds-per-item, page weight,
// and how much teacher soul each graded item eats.
export const TYPE_META = {
  mc:    { label: 'MCQ (MULTIPLE CHOICE)',   min: 0, max: 100, minPts: 1, maxPts: 10, minutes: 0.75, pageWeight: 0.09, sanity: 0.15, roman: 'I' },
  tf:    { label: 'TRUE / FALSE',             min: 0, max: 50,  minPts: 1, maxPts: 5,  minutes: 0.5,  pageWeight: 0.06, sanity: 0.1,  roman: 'II' },
  fill:  { label: 'FILL-IN-THE-BLANK / TERMS', min: 0, max: 40, minPts: 1, maxPts: 10, minutes: 1,    pageWeight: 0.09, sanity: 0.5,  roman: 'III' },
  frq:   { label: 'FRQ (SHORT ANSWER)',       min: 0, max: 20,  minPts: 1, maxPts: 25, minutes: 3,    pageWeight: 0.24, sanity: 2.2,  roman: 'IV' },
  essay: { label: 'ESSAYS / DBQs',            min: 0, max: 5,   minPts: 5, maxPts: 60, minutes: 15,   pageWeight: 0.75, sanity: 7,    roman: 'V' },
  bonus: { label: 'BONUS / TRICK QUESTIONS', min: 0, max: 5,   minPts: 1, maxPts: 10, minutes: 1,    pageWeight: 0.08, sanity: 0.2,  roman: 'VI' },
  multiPart: { label: 'MULTI-PART / CHALLENGE', min: 0, max: 20, minPts: 1, maxPts: 25, minutes: 4, pageWeight: 0.35, sanity: 1.8, roman: 'VI' }
};

export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

/** Flatten the exact-count extras map into [{typeId, count}] in stable order. */
export function extrasList(spec) {
  return Object.entries(spec.extraCounts || {}).map(([typeId, count]) => ({ typeId, count }));
}

/** Total extra items (exact: no defaults, no clamps). */
export function countExtras(spec) {
  return extrasList(spec).reduce((sum, entry) => sum + entry.count, 0);
}

// Ordered parts a spec actually puts on the paper. A zero-count question type
// never appears here — this is the single source of truth for SECTION ORDER.
function activePartsOfNormalized(s) {
  const entries = [
    ['mc', s.mc, true], ['tf', s.tf, true], ['fill', s.fill, true],
    ...extrasList(s).map((entry) => [entry.typeId, entry.count, true]),
    ['multiPart', s.multiPart, true], ['frq', s.frq, true], ['essay', s.essay, true],
    ['bonus', s.bonus, true],
    ['hidden', s.hiddenFrq ? 1 : 0, true],
    ['scratch', s.scratchWork ? 1 : 0, false]
  ];
  return entries
    .filter(([, count]) => count > 0)
    .map(([id, count, isQuestion]) => ({ id, count, isQuestion }));
}

/** Active parts in default paper order: [{ id, count, isQuestion }]. */
export function activeSections(spec) {
  return activePartsOfNormalized(normalizeSpec(spec));
}

const clampNumber = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));

// A spec is safe for math even when freshly hand-built from presets.
export function normalizeSpec(raw = {}) {
  const spec = { ...SPEC_DEFAULTS, ...raw };
  spec.points = { ...SPEC_DEFAULTS.points, ...(raw.points || {}) };
  Object.keys(TYPE_META).forEach((type) => {
    const meta = TYPE_META[type];
    spec[type] = clampNumber(spec[type], meta.min, meta.max);
    spec.points[type] = clampNumber(spec.points[type], meta.minPts, meta.maxPts);
  });
  spec.mcChoices = [2, 4, 5, 6].includes(Number(spec.mcChoices)) ? Number(spec.mcChoices) : 4;
  spec.timeLimit = clampNumber(spec.timeLimit, 5, 180);
  spec.totalPoints = clampNumber(spec.totalPoints, 1, 1000);
  spec.distribution = spec.distribution === 'custom' ? 'custom' : 'auto';
  spec.answerFormat = spec.answerFormat === 'circle' ? 'circle' : 'bubble';
  spec.quizKind = ['quiz', 'test', 'exam', 'custom'].includes(spec.quizKind) ? spec.quizKind : 'quiz';
  spec.quizName = String(spec.quizName ?? '').trim().slice(0, 28).toUpperCase();
  spec.extraCredit = Boolean(spec.extraCredit);
  if (!spec.extraCredit) spec.bonus = 0; // EXTRA CREDIT OFF = no bonus items anywhere
  spec.scratchWork = Boolean(spec.scratchWork);
  spec.scratchPages = clampNumber(spec.scratchPages, 0, 10);
  spec.pageMode = spec.pageMode === 'custom' ? 'custom' : 'auto';
  spec.customPages = clampNumber(spec.customPages, 0, 50);
  spec.blankHeader = Boolean(spec.blankHeader);
  spec.blankScratch = Boolean(spec.blankScratch);
  spec.rubric = Boolean(spec.rubric);
  spec.calculatorAllowed = Boolean(spec.calculatorAllowed);
  const extrasIn = spec.extraCounts && typeof spec.extraCounts === 'object' ? spec.extraCounts : {};
  const extrasOut = {};
  Object.entries(extrasIn).forEach(([typeId, count]) => {
    const n = Math.round(Number(count) || 0);
    if (n > 0) extrasOut[typeId] = Math.min(200, n); // exact counts win, no clamping up
  });
  spec.extraCounts = extrasOut;
  spec.doubleSided = Boolean(spec.doubleSided);
  spec.partialCredit = Boolean(spec.partialCredit);
  spec.guessingPenalty = Boolean(spec.guessingPenalty);
  spec.hiddenFrq = Boolean(spec.hiddenFrq);
  spec.frq = clampNumber(spec.frq, 0, TYPE_META.frq.max); // EXACT COUNT LOCK: hidden FRQ adds its own item, never mutates frq
  // SECTION ORDER: keep only parts that actually exist on this paper (count > 0).
  // Zeroing a question counter drops its key here too, so the drag list and the
  // stored spec always match the questions included.
  const activeIds = new Set(activePartsOfNormalized(spec).map((part) => part.id));
  spec.sectionOrder = Array.isArray(spec.sectionOrder)
    ? [...new Set(spec.sectionOrder.map(String).filter((key) => activeIds.has(key)))]
    : null;
  if (Array.isArray(spec.sectionOrder) && !spec.sectionOrder.length) spec.sectionOrder = null;
  return spec;
}

/** Total graded items (the hidden back-page FRQ counts too). */
export function countItems(spec) {
  const s = normalizeSpec(spec);
  return s.mc + s.tf + s.fill + s.frq + s.essay + s.bonus + s.multiPart + (s.hiddenFrq ? 1 : 0) + countExtras(s);
}

/** Live TOTAL PTS — every type's count x point weight, hidden FRQ included. */
export const EXTRA_DEFAULT_POINTS = 5;
export function totalPoints(spec) {
  const s = normalizeSpec(spec);
  if (s.distribution === 'auto') return s.totalPoints; // the engine realizes TOTAL exactly
  const hidden = s.hiddenFrq ? s.points.frq : 0;
  const extras = extrasList(s).reduce((sum, entry) => {
    const meta = findExtraTypeSafe(entry.typeId);
    return sum + entry.count * (meta?.ptsEach ?? EXTRA_DEFAULT_POINTS);
  }, 0);
  return s.mc * s.points.mc + s.tf * s.points.tf + s.fill * s.points.fill
    + s.frq * s.points.frq + s.essay * s.points.essay + s.bonus * s.points.bonus
    + s.multiPart * s.points.multiPart + hidden + extras;
}

export function minutesNeeded(spec) {
  const s = normalizeSpec(spec);
  const hidden = s.hiddenFrq ? TYPE_META.frq.minutes : 0;
  const extras = extrasList(s).reduce((sum, entry) => {
    const meta = findExtraTypeSafe(entry.typeId);
    return sum + entry.count * (meta ? meta.minutes : 2);
  }, 0);
  return Math.ceil(
    5 + s.mc * TYPE_META.mc.minutes + s.tf * TYPE_META.tf.minutes + s.fill * TYPE_META.fill.minutes
    + s.frq * TYPE_META.frq.minutes + s.essay * TYPE_META.essay.minutes + s.bonus * TYPE_META.bonus.minutes
    + s.multiPart * TYPE_META.multiPart.minutes + hidden + extras
  );
}

/** Physical-paper breakdown: content vs blank padding pages.
 *  Scratch paper is real paper — SCRATCH WORK is a full page and every
 *  EXTRA BLANK PAGE is a full page; the CUSTOM floor rides on top. */
export function estimatePageBreakdown(spec) {
  const s = normalizeSpec(spec);
  const contentBase = Math.max(1, Math.ceil(estimatePages({ ...s, hiddenFrq: false, scratchPages: 0, rubric: false, pageMode: 'auto', customPages: 0, scratchWork: false })));
  const contentPages = contentBase + (s.hiddenFrq ? 1 : 0) + (s.scratchWork ? 1 : 0);
  const rubricPages = s.rubric ? 1 : 0;
  const pages = estimatePages(s);
  const blankPageCount = Math.max(0, pages - contentPages - rubricPages);
  return { contentPages, blankPageCount, rubricPages, pages };
}

/** Pages of physical paper the sheet becomes. One page rule on every tool:
 *  - content takes the pages it needs (ceil of the printed weight);
 *  - SCRATCH WORK section = exactly +1 full page (it prints on its own);
 *  - every EXTRA BLANK PAGE (scratchPages) = exactly +1 page;
 *  - the HIDDEN BACK-PAGE FRQ always stars on its own page = +1;
 *  - the rubric = +1 page;
 *  - CUSTOM page mode applies its floor after all of that. */
export function estimatePages(spec) {
  const s = normalizeSpec(spec);
  const contentWeight = 0.6 /* header + name strip */
    + s.mc * TYPE_META.mc.pageWeight * (s.mcChoices >= 5 ? 1.2 : 1)
    + s.tf * TYPE_META.tf.pageWeight
    + s.fill * TYPE_META.fill.pageWeight
    + s.frq * TYPE_META.frq.pageWeight
    + s.essay * TYPE_META.essay.pageWeight
    + s.bonus * TYPE_META.bonus.pageWeight
    + s.multiPart * TYPE_META.multiPart.pageWeight
    + extrasList(s).reduce((sum, entry) => {
      const meta = findExtraTypeSafe(entry.typeId);
      return sum + entry.count * (meta ? meta.pageWeight : 0.15);
    }, 0);
  let final = Math.max(1, Math.ceil(contentWeight));
  if (s.scratchWork) final += 1;                       // the scratch page is a page
  final += clampNumber(s.scratchPages, 0, 10);         // extra blank pages are pages
  if (s.hiddenFrq) final += 1;                         // the back page is its own page
  if (s.rubric) final += 1;                            // the rubric is its own page
  if (s.pageMode === 'custom') final = Math.max(final, clampNumber(s.customPages, 1, 50));
  return final;
}

/** PRINT COST ($) — pages x copies x sheet price from the department budget. */
export function printCost(spec, { students = 22, doubleSided = null } = {}) {
  const s = normalizeSpec(spec);
  const sides = doubleSided === null ? s.doubleSided : doubleSided;
  const sheet = sides ? 0.045 : 0.07; // double-sided prints two pages per sheet
  const cost = estimatePages(s) * students * sheet * (sides ? 0.75 : 1);
  return Math.round(cost * 100) / 100;
}

/** GRADING LOAD — sanity units the stack of papers will eat. */
export function gradingLoad(spec) {
  const s = normalizeSpec(spec);
  const hidden = s.hiddenFrq ? TYPE_META.frq.sanity : 0;
  const extras = extrasList(s).reduce((sum, entry) => sum + entry.count * 0.6, 0);
  const raw = s.mc * TYPE_META.mc.sanity + s.tf * TYPE_META.tf.sanity + s.fill * TYPE_META.fill.sanity
    + s.frq * TYPE_META.frq.sanity + s.essay * TYPE_META.essay.sanity + s.bonus * TYPE_META.bonus.sanity
    + s.multiPart * TYPE_META.multiPart.sanity + hidden + extras;
  return Math.round(raw);
}

/** How much time pressure the spec puts on the class (and the clock). */
export function timePressure(spec) {
  const s = normalizeSpec(spec);
  const needed = minutesNeeded(s);
  const ratio = s.timeLimit / Math.max(needed, 1);
  if (ratio < 0.75) return { level: 'red', ratio, needed };   // not nearly enough time
  if (ratio < 1.1) return { level: 'amber', ratio, needed };  // tight but fair-ish
  if (ratio > 3) return { level: 'ok', ratio, needed, note: 'very lenient' };
  return { level: 'ok', ratio, needed };
}

export function expectedAvg(spec, base = null) {
  const s = normalizeSpec(spec);
  const start = base === null ? 78 : base;
  let avg = start;
  // composition of the paper moves the class average on its own
  const items = Math.max(1, countItems(s));
  const essayShare = (s.essay + (s.hiddenFrq ? 1 : 0)) / items;
  const frqShare = s.frq / items;
  const mpShare = s.multiPart / items;
  const tfShare = s.tf / items;
  const bonusShare = s.bonus / items;
  avg -= Math.round(essayShare * 22);       // real writing is where averages die
  avg -= Math.round(frqShare * 12) + Math.round(mpShare * 8);
  avg += Math.round(tfShare * 6);           // true/false is a gift
  avg += Math.round(bonusShare * 8);
  if (s.partialCredit) avg += 2;
  if (s.guessingPenalty) avg -= 3;
  if (s.points.mc >= 4 && s.mc >= 30) avg -= 2; // mega-MCQ with fat point values
  if (items <= 3 && totalPoints(s) >= 50) avg += 18; // few questions, huge stakes
  return Math.max(20, Math.min(108, Math.round(avg)));
}

export function panicLevel(telemetry) {
  const { expectedAvg, timeNeeded, timeLimit, totalItems, guessingPenalty, pages } = telemetry;
  let score = 0;
  if (expectedAvg < 50) score += 3;
  else if (expectedAvg < 62) score += 2;
  else if (expectedAvg < 72) score += 1;
  if (timeLimit < timeNeeded * 0.75) score += 2;
  if (guessingPenalty) score += 1;
  if (totalItems >= 45) score += 1;
  if (pages >= 7) score += 1;
  if (score >= 5) return 'CRITICAL';
  if (score >= 3) return 'HIGH';
  if (score >= 1) return 'MOD';
  return 'LOW';
}

/**
 * The full CRT telemetry readout, plus every cross-app consequence number.
 * `controls` are the v2 tone controls (difficulty/vibe/openNote) that still
 * shape tone; `base` lets a caller inject a pre-computed average.
 */
export function blueprintTelemetry(spec, controls = {}, { students = 22 } = {}) {
  const s = normalizeSpec(spec);

  // Reuse the v2 tone model where it still applies.
  const tone = (controls.difficulty === 'easy' ? 9 : controls.difficulty === 'brutal' ? -14 : controls.difficulty === 'honors' ? -6 : 0)
    + (controls.vibe === 'wall' ? -5 : controls.vibe === 'minimal' ? 3 : 0)
    + (controls.openNote === 'allowed' ? 6 : 0);

  const avg = expectedAvg(s, 78 + tone);
  const breakdown = estimatePageBreakdown(s);
  const pages = breakdown.pages;
  const cost = printCost(s, { students });
  const load = gradingLoad(s);
  const pressure = timePressure(s);
  const panic = panicLevel({
    expectedAvg: avg,
    timeNeeded: pressure.needed,
    timeLimit: s.timeLimit,
    totalItems: countItems(s),
    guessingPenalty: s.guessingPenalty,
    pages
  });

  const balanced = avg >= 62 && avg <= 92 && panic !== 'HIGH' && panic !== 'CRITICAL';
  const adminDelta = panic === 'CRITICAL' ? -3 : balanced ? 2 : -1;
  const inflated = avg >= 96 || (countItems(s) <= 3 && totalPoints(s) >= 50);
  const deptDelta = inflated ? -2 : panic === 'CRITICAL' ? -2 : 1;

  const sanityCost = Math.max(0, Math.round(load + (panic === 'CRITICAL' ? 6 : panic === 'HIGH' ? 3 : 0)));
  const energyCost = Math.max(0, Math.round(load / 2 + pages / 3));

  return {
    totalItems: countItems(s),
    totalPts: totalPoints(s),
    blankPageCount: breakdown.blankPageCount,
    rubricPages: breakdown.rubricPages,
    contentPages: breakdown.contentPages,
    pages,
    printCost: cost,
    gradingLoad: load,
    expectedAvg: avg,
    panic,
    timeNeeded: pressure.needed,
    timePressure: pressure.level,
    adminDelta,
    deptDelta,
    sanityCost,
    energyCost
  };
}

/** Which reactive staff email should fire when this gets pushed? */
export function emailTrigger(telemetry, spec) {
  const s = normalizeSpec(spec);
  if (telemetry.panic === 'HIGH' || telemetry.panic === 'CRITICAL') return 'panic';
  if (printCost(s) > 9 || (s.doubleSided && printCost(s) > 6)) return 'copier';
  if (telemetry.expectedAvg >= 96 || (countItems(s) <= 3 && totalPoints(s) >= 50)) return 'inflation';
  return null;
}

function findExtraTypeSafe(typeId) { try { return findExtraType(typeId); } catch { return null; } }
