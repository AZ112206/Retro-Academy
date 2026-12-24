// costMeter.js — the live COST & WASTE METER for every STUDIO category.
// From each category's own spec it derives paper/copy cost, ink/toner
// surcharges (diagrams, dense text, full-color slide handouts), the budget
// remaining after push, and the five-step WASTE LEVEL. Pure and testable.

import { printCost as quizPrintCost } from './blueprint.js';

export const WASTE_LEVELS = ['THRIFTY', 'NORMAL', 'PRICEY', 'WASTEFUL', 'BURNING SCHOOL MONEY'];

export const HANDOUT_SPEC_DEFAULTS = {
  archetype: 'guided',     // guided | packet | lab | dbq | cornell
  extraCredit: false,      // EXTRA CREDIT toggle: the bonus prompts section only when ON
  bonus: 0,                // 0..20 extra-credit items (gated by extraCredit)
  // granular content counters
  keyTerms: 3,             // 0..60 vocab slots
  fillBlanks: 2,           // 0..100 fill-in-the-blank notes
  practice: 2,             // 0..40 check-in / practice questions
  prompts: 1,              // 0..15 discussion / annotation prompts
  diagramCount: 2,         // 0..10 (drives ink/toner)
  // authentic handout modifiers
  wordDensity: 'standard', // skim | standard | dense
  blankRatio: 30,          // 0..100 % of prompts left blank
  fontVibe: 'clean',       // clean | tiny | handwritten
  scratchWork: false,      // scratch-work section on the paper
  scratchPages: 0,         // 0..10 extra physically blank pages
  pageMode: 'auto',        // auto | custom (custom floors the page count)
  customPages: 1,          // 1..50 when pageMode === 'custom'
  blankHeader: true,       // blank pages keep the school header
  blankScratch: false,     // extra blank pages as intentional scratch paper
  rubric: false,           // append a customizable rubric page
  rubricData: null,        // snapshot from rubricModel
  // TOTAL POINTS (0 = ungraded reference; 1–1000 graded) + distribution
  ungraded: false,
  totalPoints: 10,
  distribution: 'custom'
};

export const HANDOUT_LIMITS = {
  keyTerms: [0, 60], fillBlanks: [0, 100], practice: [0, 40], prompts: [0, 15], diagramCount: [0, 10]
};

export const HW_SPEC_DEFAULTS = {
  workKind: 'hw',          // hw | worksheet | takehome | custom (ASSIGNMENT KIND)
  workName: '',            // CUSTOM kind: your own name for the paper
  extraCredit: false,      // EXTRA CREDIT toggle: bonus items only exist when this is ON
  // granular content counters
  drills: 8,               // 0..200 drill/practice problems
  readingPages: 0,         // 0..150 assigned reading pages
  reflections: 1,          // 0..30 short answer / reflection prompts
  multiPart: 0,            // 0..20 multi-part / challenge problems
  bonus: 0,                // 0..10 bonus / extra credit items
  // authentic HW modifiers
  dueDate: 'tomorrow',     // tomorrow | 2days | week | break
  latePenalty: 'ten',      // none | ten (-10%/day) | twentyfive (-25%/day) | instant (instant zero)
  gradingMode: 'spotcheck',// completion | spotcheck | full
  submission: 'paper',     // paper | digital
  parentSignature: false,  // Off | On
  scratchWork: false,      // scratch-work section on the paper
  scratchPages: 0,         // 0..10 extra physically blank pages
  pageMode: 'auto',        // auto | custom (custom floors the page count)
  customPages: 1,          // 1..50 when pageMode === 'custom'
  blankHeader: true,       // blank pages keep the school header
  blankScratch: false,     // extra blank pages as intentional scratch paper
  rubric: false,           // append a customizable rubric page
  rubricData: null,        // snapshot from rubricModel
  // TOTAL POINTS + distribution (1–1000)
  totalPoints: 20,
  distribution: 'auto'
};

export const HW_LIMITS = {
  drills: [0, 200], readingPages: [0, 150], reflections: [0, 30], multiPart: [0, 20], bonus: [0, 10]
};

export const LATE_PENALTY_PCTS = { none: 0, ten: 10, twentyfive: 25, instant: 100 };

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

/**
 * BLANK PAPER = PURE WASTE. Every blank sheet printed and passed out earns
 * nothing and gets recycled by the custodian — its copy cost registers as
 * wasted paper and climbs the waste ladder. Intentional scratch-paper mode
 * (blankScratch ON) is the only escape hatch.
 */
function blankPaperWaste(blankPages, { copies, blankScratch = false } = {}) {
  if (blankScratch || blankPages <= 0) return 0;
  return roundCents(clampNumber(blankPages, 0, 200) * copies * SHEET);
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
    // BLANK QUIZ PAPER: zero items prints the sheet anyway + one extra page
    // that is blank; the blank sheets register as pure paper waste.
    const blankSlateRun = (quizTelemetry.items ?? quizTelemetry.totalItems ?? 1) === 0;
    const extraBlankPages = blankSlateRun ? 1 : 0;
    const pages = (quizTelemetry.pages || 1) + extraBlankPages;
    const blankPageCount = (quizTelemetry.blankPageCount || 0) + extraBlankPages;
    const paperWaste = blankPaperWaste(blankPageCount, { copies, blankScratch: Boolean(spec.blankScratch) });
    const extraPageCost = roundCents(extraBlankPages * copies * SHEET * (spec.doubleSided ? 0.75 : 1));
    const paperCost = roundCents(quizPrintCost(spec, { students }) + extraPageCost);
    const tonerCost = roundCents(pages * copies * TONER_PER_PAGE_COPY);
    const totalCost = roundCents(paperCost + tonerCost);
    const waste = wasteFor(totalCost + paperWaste);
    const budgetAfter = roundCents(Math.max(0, budget - totalCost));
    const sheetMult = spec.doubleSided ? 0.5 : 1;
    return {
      ...quizTelemetry,
      pages,
      totalSheets: Math.round(pages * copies * sheetMult),
      rubric: Boolean(spec.rubric) || Boolean(quizTelemetry.rubricPages),
      paperCost,
      tonerCost,
      paperWaste,
      blankPaperRun: blankSlateRun,
      blankPageCount,
      totalCost,
      budgetAfter,
      waste,
      overBudget: budget - totalCost < 0,
      copyChargeNote: null
    };
  }

  if (toolKey === 'handout') {
    const s = { ...HANDOUT_SPEC_DEFAULTS, ...spec };
    const keyTerms = clampNumber(s.keyTerms, 0, 60);
    const fillBlanks = clampNumber(s.fillBlanks, 0, 100);
    const practice = clampNumber(s.practice, 0, 40);
    const prompts = clampNumber(s.prompts, 0, 15);
    const diagrams = clampNumber(s.diagramCount, 0, 10);
    // EXTRA CREDIT is a separate toggle — its items only exist when it is ON
    const bonus = s.extraCredit ? clampNumber(s.bonus, 0, 20) : 0;
    const items = keyTerms + fillBlanks + practice + prompts + bonus;

    const densityPages = { skim: 0.3, standard: 0.8, dense: 2.2 }[s.wordDensity] ?? 0.8;
    const archPages = { guided: 0.6, packet: 1.6, lab: 1.3, dbq: 1.2, cornell: 1 }[s.archetype] ?? 1;
    const scratchPages = clampNumber(s.scratchPages, 0, 10);
    const contentPages = Math.max(1, Math.ceil(
      1 + densityPages + archPages + diagrams * 0.35
      + keyTerms * 0.015 + fillBlanks * 0.028 + practice * 0.06 + prompts * 0.3
      + bonus * 0.12
      + (s.scratchWork ? 1 : 0) + (s.rubric ? 1 : 0)
    ));
    let pages = contentPages + scratchPages;
    // A literal blank paper (0 items) still runs the copier AND adds one extra
    // page — and that added page is blank.
    const blankSlateRun = items === 0;
    if (blankSlateRun) pages += 1;
    if (s.pageMode === 'custom') {
      const floor = clampNumber(s.customPages, 1, 50);
      if (floor > pages) { pages = floor; }
    }
    const blankPageCount = Math.max(0, pages - contentPages);
    const paperWaste = blankPaperWaste(blankPageCount, { copies, blankScratch: Boolean(s.blankScratch) });
    const ungraded = Boolean(s.ungraded);
    const totalPts = ungraded ? null : clampNumber(s.totalPoints, 1, 1000);
    const paperCost = roundCents(pages * copies * SHEET);
    const tonerCost = roundCents(
      diagrams * copies * 0.028
      + (s.wordDensity === 'dense' ? copies * 0.022 : 0)
      + (s.fontVibe === 'handwritten' ? copies * 0.012 : 0)
    );
    const totalCost = roundCents(paperCost + tonerCost);
    const avg = 84
      + (s.rubric ? 2 : 0)
      + ({ skim: 3, standard: 0, dense: -5 }[s.wordDensity] ?? 0)
      + (diagrams > 0 ? 2 : 0)
      - clampNumber(s.blankRatio, 0, 100) * 0.05
      - Math.round(fillBlanks / 16)
      - Math.round(prompts / 3)
      + ({ cornell: 1, lab: 2, dbq: 0 }[s.archetype] ?? 0)
      + (s.fontVibe === 'tiny' ? -4 : 0);
    const morale = ({ clean: 0, tiny: -4, handwritten: 2 }[s.fontVibe] ?? 0)
      + ({ skim: 2, standard: 0, dense: -4 }[s.wordDensity] ?? 0)
      - Math.round(prompts / 5);
    const sanityCost = Math.max(1, Math.round(1 + fillBlanks / 40 + practice / 12 + prompts / 4 + (s.wordDensity === 'dense' ? 3 : 0)));
    const energyCost = Math.max(0, Math.round(sanityCost / 2 + pages / 3));
    const panic = (pages >= 8 || (diagrams >= 6 && s.fontVibe === 'tiny')) ? 'MOD' : 'LOW';
    return {
      items,
      totalPts,
      ungraded,
      pageMode: s.pageMode || 'auto',
      customPages: s.customPages ?? 1,
      blankPageCount,
      blankPaperRun: blankSlateRun,
      rubricPages: s.rubric ? 1 : 0,
      totalSheets: Math.round(pages * copies),
      scratchWork: Boolean(s.scratchWork),
      scratchPages,
      pages,
      rubric: Boolean(s.rubric),
      paperCost,
      tonerCost,
      paperWaste,
      totalCost,
      budgetAfter: roundCents(Math.max(0, budget - totalCost)),
      waste: wasteFor(totalCost + paperWaste),
      overBudget: budget - totalCost < 0,
      expectedAvg: ungraded ? null : Math.max(30, Math.min(105, Math.round(avg))),
      panic,
      moraleDelta: Math.round(morale),
      sanityCost,
      energyCost,
      gradingLoad: sanityCost,
      adminDelta: (paperCost > 18 ? -1 : 2) - (blankPageCount >= 3 || items === 0 ? 2 : 0) - (items === 0 && !s.blankScratch ? 2 : 0),
      deptDelta: ((s.wordDensity === 'dense' && s.fontVibe === 'tiny') ? -2 : 1) - (items === 0 ? 1 : 0) + (s.rubric ? 1 : 0),
      timeNeeded: 20,
      timePressure: 'ok',
      copyChargeNote: null
    };
  }

  if (toolKey === 'hw') {
    const s = { ...HW_SPEC_DEFAULTS, ...spec };
    const drills = clampNumber(s.drills, 0, 200);
    const readingPages = clampNumber(s.readingPages, 0, 150);
    const reflections = clampNumber(s.reflections, 0, 30);
    const multiPart = clampNumber(s.multiPart, 0, 20);
    // EXTRA CREDIT is a separate toggle — its items only exist when it is ON
    const bonus = s.extraCredit ? clampNumber(s.bonus, 0, 10) : 0;
    const readingBlocks = Math.ceil(readingPages / 10);
    const items = drills + readingBlocks + reflections + multiPart + bonus;
    const totalPts = clampNumber(s.totalPoints, 1, 1000);

    const digital = s.submission === 'digital';
    const scratchPages = clampNumber(s.scratchPages, 0, 10);
    const contentPages = Math.ceil(
      0.8 + drills * 0.085 + readingBlocks * 0.12 + reflections * 0.28 + multiPart * 0.45 + bonus * 0.12
      + (s.scratchWork ? 1 : 0) + (s.rubric ? 1 : 0)
    );
    let pages = digital ? 0 : Math.max(1, contentPages) + scratchPages;
    // A literal blank paper run (0 items, paper submission) adds one more page —
    // and the added page is blank.
    const blankSlateRun = !digital && items === 0;
    if (blankSlateRun) pages += 1;
    if (!digital && s.pageMode === 'custom') {
      const floor = clampNumber(s.customPages, 1, 50);
      if (floor > pages) { pages = floor; } // extra requested pages are physically real
    }
    const blankPageCount = digital ? 0 : Math.max(0, pages - contentPages);
    const paperWaste = blankPaperWaste(blankPageCount, { copies, blankScratch: Boolean(s.blankScratch) });
    const paperCost = digital ? 0 : roundCents(pages * copies * SHEET);
    const tonerCost = digital ? 0 : roundCents(
      pages * copies * TONER_PER_PAGE_COPY
      + (s.parentSignature ? copies * 0.014 : 0)
    );
    const totalCost = roundCents(paperCost + tonerCost);

    const workload = drills / 8 + readingPages / 45 + reflections / 6 + multiPart / 3 + bonus / 2; // 5m-ish units
    const avg = ({ completion: 92, spotcheck: 84, full: 76 }[s.gradingMode] ?? 84)
      + (s.bonus > 0 ? 2 : 0)
      - Math.round(readingPages / 30)
      - Math.round(multiPart / 4);
    const morale = -Math.round(workload * 0.6)
      + (digital ? 1 : 0)
      + (s.dueDate === 'break' ? -6 : s.dueDate === 'tomorrow' ? -2 : 1)
      - ({ none: 0, ten: -1, twentyfive: -3, instant: -5 }[s.latePenalty] ?? -1);
    const panicScore = (workload >= 18 ? 2 : workload >= 8 ? 1 : 0)
      + (s.dueDate === 'break' ? 2 : 0)
      + (s.dueDate === 'tomorrow' && workload >= 5 ? 1 : 0)
      + ({ instant: 1, twentyfive: 1 }[s.latePenalty] ?? 0)
      - (s.blankScratch ? 1 : 0);
    const panic = panicScore >= 4 ? 'CRITICAL' : panicScore >= 3 ? 'HIGH' : panicScore >= 1 ? 'MOD' : 'LOW';
    const sanity = ({ completion: 0.6, spotcheck: 1, full: 2 }[s.gradingMode] ?? 1)
      * (1 + drills / 30 + multiPart / 2 + reflections / 8);
    return {
      items,
      totalPts,
      pages,
      paperCost,
      tonerCost,
      paperWaste,
      blankPaperRun: blankSlateRun,
      totalCost,
      budgetAfter: roundCents(Math.max(0, budget - totalCost)),
      waste: wasteFor(totalCost + paperWaste),
      overBudget: budget - totalCost < 0,
      expectedAvg: Math.max(30, Math.min(105, Math.round(avg + (s.blankScratch ? 2 : 0) + (s.rubric ? 2 : 0)))),
      panic,
      moraleDelta: Math.round(morale + (s.rubric ? 1 : 0)),
      sanityCost: Math.max(1, Math.round(sanity)),
      energyCost: Math.max(0, Math.round(sanity / 2)),
      gradingLoad: Math.max(1, Math.round(sanity)),
      adminDelta: (s.gradingMode === 'full' ? 2 : 1) - (blankPageCount >= 3 || items === 0 ? 2 : 0) - (items === 0 && !s.blankScratch ? 2 : 0),
      deptDelta: digital ? 1 : 2,
      timeNeeded: Math.round(workload * 5),
      timePressure: 'ok',
      pageMode: s.pageMode || 'auto',
      customPages: s.customPages ?? 1,
      blankPageCount,
      rubricPages: s.rubric ? 1 : 0,
      totalSheets: Math.round(pages * copies * (s.doubleSided ? 0.5 : 1)),
      latePenalty: s.latePenalty,
      scratchWork: Boolean(s.scratchWork),
      scratchPages,
      parentSignature: Boolean(s.parentSignature),
      rubric: Boolean(s.rubric),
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
 * VOCAB LISTS — live paper & waste telemetry from the paginated page stack.
 * Same metric shape as every other Studio tool: pages, copies, paper/toner,
 * total cost, budget after, waste ladder + overBudget flag. The teacher key
 * is one extra full copy of the packet; SCRAP PAPER is already counted in
 * `pages` by the vocab paginator (it is reported here for the readout).
 */
export function estimateVocabPrint({
  pages = 1,
  students = STUDENTS_DEFAULT,
  teacherKey = false,
  scrapPaper = false,
  extraBlankPages = 0,
  doubleSided = false,
  items = 0,
  budget = 500
} = {}) {
  const safePages = Math.max(1, Math.ceil(Number(pages) || 1));
  const extraBlank = Math.max(0, Math.min(10, Math.round(Number(extraBlankPages) || 0)));
  const scrapPages = scrapPaper ? 1 + extraBlank : 0;
  const rosterCopies = Math.max(1, Math.round(Number(students) || STUDENTS_DEFAULT));
  const teacherKeyCopy = teacherKey ? 1 : 0;
  const copies = rosterCopies + teacherKeyCopy;
  const sides = Boolean(doubleSided) ? 2 : 1;
  const sheetsPerCopy = Math.ceil(safePages / sides);
  const totalSheets = sheetsPerCopy * copies;
  const pageCopies = safePages * copies;
  const paperCost = roundCents(totalSheets * SHEET);
  const tonerCost = roundCents(pageCopies * TONER_PER_PAGE_COPY);
  const totalCost = roundCents(paperCost + tonerCost);
  const notes = [];
  if (teacherKeyCopy) notes.push('TEACHER KEY = +1 FULL COPY');
  if (doubleSided) notes.push(`2-SIDED = ${sheetsPerCopy} SHEET${sheetsPerCopy === 1 ? '' : 'S'} PER COPY`);
  return {
    toolKey: 'vocab',
    items: Math.max(0, Number(items) || 0),
    pages: safePages,
    copies,
    rosterCopies,
    teacherKeyCopy,
    doubleSided: Boolean(doubleSided),
    sides,
    sheetsPerCopy,
    scrapPaper: Boolean(scrapPaper),
    scrapPages,
    extraBlankPages: scrapPaper ? extraBlank : 0,
    totalSheets,
    paperCost,
    tonerCost,
    totalCost,
    budgetAfter: roundCents(Math.max(0, budget - totalCost)),
    waste: wasteFor(totalCost),
    overBudget: budget - totalCost < 0,
    paperWaste: 0,
    blankPageCount: 0,
    copyChargeNote: notes.length ? notes.join(' · ') : null
  };
}

/**
 * Which staff email should fire for this category on push/save?
 * Waste + busted budget outrank the quiz-blueprint triggers.
 */
export function wasteEmailTrigger(telemetry) {
  if (telemetry.overBudget) return 'budget';
  if ((telemetry.items ?? 1) === 0 && !telemetry.blankScratch) return 'copier';
  if (telemetry.blankPageCount >= 3 || (telemetry.totalSheets || 0) >= 200) return 'copier';
  if (telemetry.waste.index >= 3) return 'copier';
  return null;
}
