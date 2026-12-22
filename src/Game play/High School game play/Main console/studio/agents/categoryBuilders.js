// categoryBuilders.js — per-category document builders for the STUDIO tools
// that don't use the shared exam spec: Handout/Doc layouts (guided notes,
// reading packet, lab sheet, DBQ, Cornell), Homework practice mixes, and
// visual-only Slides decks. Deterministic offline banks; topic-aware.

import { SUBJECT_TAG } from '../courseModel.js';
import { distributeByWeight, allocatedPoints, varianceOf, clampTotalPoints } from '../pointDistribution.js';
import { normalizeRubric } from '../rubricModel.js';
import { HW_SPEC_DEFAULTS, HANDOUT_SPEC_DEFAULTS } from '../costMeter.js';
import { FORMULA_BOX } from './handoutAgent.js';

const clampNumber = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));

// AUTO (EVEN) rescale: given sections with fixed pointsEach, redistribute the
// TOTAL across every item (essay-flavored items weighted heavier).
function rescaleSectionsAuto(sections, total) {
  const target = clampTotalPoints(total, 10);
  const flat = [];
  sections.forEach((section) => section.items.forEach((item) => flat.push({ item, weight: (item.lines || 0) >= 6 || item.isEssay || item.isTable ? 2.5 : 1 })));
  const points = distributeByWeight(target, flat);
  flat.forEach((entry, i) => { entry.item.points = points[i]; });
  sections.forEach((section) => {
    const sum = section.items.reduce((n, item) => n + (item.points ?? 0), 0);
    section.pointsLabel = `VARIED · ${sum} PTS`;
  });
  return sections;
}

function finishCategoryDoc(base) {
  const spec = base.spec || {};
  let sections = base.sections;
  if (spec.distribution === 'auto') {
    sections = rescaleSectionsAuto(sections.map((s) => ({ ...s, items: s.items.map((i) => ({ ...i })) })), spec.totalPoints);
  }
  const itemPoints = sections.flatMap((s) => s.items.map((i) => Number(i.points) || i.pointsEach));
  const total = allocatedPoints(itemPoints);
  return {
    ...base,
    sections,
    distribution: spec.distribution || 'custom',
    totalPoints: total,
    maxItemPoints: Math.max(0, ...itemPoints),
    variance: varianceOf({ totalPoints: total, itemPoints }),
    pageMode: spec.pageMode === 'custom' ? 'custom' : 'auto',
    customPages: clampNumber(spec.customPages, 1, 50),
    blankHeader: spec.blankHeader !== false,
    blankScratch: Boolean(spec.blankScratch),
    rubric: Boolean(spec.rubric),
    rubricData: spec.rubric ? normalizeRubric(spec.rubricData || {}) : null
  };
}


const text = (topic) => String(topic || '').trim();

// ---------------------------------------------------------------------------
// Handout / Doc — granular key-terms / fill-blank / practice / prompt counters
// layered over the layout archetypes, plus density, blanks, diagrams, font.
// ---------------------------------------------------------------------------

const HANDOUT_PROMPTS = {
  practice: [
    () => `Check-in: apply the core concept to this scenario.`,
    () => `Practice: solve/respond, then check against the notes.`,
    () => `Check-in: which everyday example matches the concept? Defend it.`
  ],
  prompts: [
    () => `ANNOTATE: mark the passage — * imagery, ? question, ★ the thesis.`,
    () => `DISCUSS: defend one claim with evidence in 3 sentences.`,
    () => `PROMPT: what would change your mind about the claim?`,
    () => `ANNOTATE: box every repeated word in the text and guess why the author did it.`
  ]
};

export function buildHandoutDoc({
  topic = '', subjectKey = 'general', courseLabel = '', spec = {}, source = 'offline'
} = {}) {
  const s = { ...HANDOUT_SPEC_DEFAULTS, ...spec };
  const keyTerms = clampNumber(s.keyTerms, 0, 60);
  const fillBlanks = clampNumber(s.fillBlanks, 0, 100);
  const practice = clampNumber(s.practice, 0, 40);
  const prompts = clampNumber(s.prompts, 0, 15);
  const diagrams = clampNumber(s.diagramCount, 0, 10);
  const blanks = Number(s.blankRatio) || 0;
  const key = subjectKey || 'general';
  const t = text(topic);
  const tp = t || 'this topic';
  const linesFor = (base) => {
    const stretch = s.wordDensity === 'dense' ? 1.5 : s.wordDensity === 'skim' ? 0.6 : 1;
    return Math.max(1, Math.round(base * stretch * (0.5 + blanks / 100)));
  };
  const given = (promptText) => (
    blanks === 0 ? `${promptText} — starter answer pre-printed: "see class notes."` : promptText
  );

  const arch = s.archetype;
  const sections = [];
  const extras = {};
  let layout = 'general';
  // BLANK SLATE: all content counters at 0 = no auto-inserted archetype items,
  // no quotes/passages/formulas/figures. The strict 1:1 count lock applies.
  const blankSlate = (keyTerms + fillBlanks + practice + prompts) === 0;

  // archetype signature content
  if (!blankSlate && (arch === 'lab' || key === 'biology')) {
    layout = 'lab';
    extras.observationTable = { columns: ['TRIAL', 'MEASUREMENT', 'UNITS', 'OBSERVATION'], rows: 4 };
    if (FORMULA_BOX[key]) extras.formulaBox = FORMULA_BOX[key];
    sections.push(
      { title: 'HYPOTHESIS', instructions: 'If ___, then ___, because ___.', pointsEach: 3, items: [{ prompt: given(`Predict what will happen in the ${tp} lab and why.`), lines: linesFor(3) }] },
      { title: 'MATERIALS & SAFETY', instructions: 'Check the supply list before you touch anything.', pointsEach: 2, items: [{ prompt: given('List 4 materials this lab requires.'), lines: linesFor(2) }] }
    );
  } else if (!blankSlate && (arch === 'dbq' || key === 'social')) {
    layout = 'dbq';
    sections.push(
      { title: 'CONTEXT & TIMELINE', instructions: 'Place the unit content in its moment.', pointsEach: 3, items: [{ prompt: given('Year and 3-word context: what was happening in this era?'), lines: linesFor(2) }] }
    );
  } else if (!blankSlate && arch === 'cornell') {
    extras.cornell = { cues: [`Key idea about ${tp}`, 'Vocabulary', 'The confusing part', 'Test-watcher: what will be asked?'] };
  } else if (!blankSlate && arch === 'packet') {
    // quote/passage boxes removed by design — packet questions stand alone
  }

  // granular counters — always rendered, on any archetype
  if (keyTerms > 0) {
    sections.push({
      title: `KEY TERMS / VOCAB (${keyTerms})`,
      instructions: 'Define in your own words. Copy-paste is a crime scene.',
      pointsEach: 3,
      items: Array.from({ length: keyTerms }, (_, i) => (
        { prompt: given(`TERM ${i + 1}: define, then use it in a sentence about ${tp}.`), lines: linesFor(1) }
      ))
    });
  }
  if (fillBlanks > 0) {
    sections.push({
      title: `FILL-IN-THE-BLANK NOTES (${fillBlanks})`,
      instructions: 'One word or term per blank. Spelling counts (mostly).',
      pointsEach: 2,
      items: Array.from({ length: fillBlanks }, (_, i) => (
        { prompt: given(`BLANK ${i + 1}: complete the guided note for ${tp} — step ${((i * 3) % 8) + 1}.`), lines: 1 }
      ))
    });
  }
  if (practice > 0) {
    sections.push({
      title: `CHECK-IN / PRACTICE QUESTIONS (${practice})`,
      instructions: 'Show the middle of your thinking.',
      pointsEach: 3,
      items: Array.from({ length: practice }, (_, i) => (
        { prompt: given(HANDOUT_PROMPTS.practice[i % HANDOUT_PROMPTS.practice.length](t)), lines: linesFor(2) }
      ))
    });
  }
  if (prompts > 0) {
    sections.push({
      title: `DISCUSSION / ANNOTATION PROMPTS (${prompts})`,
      instructions: 'For tomorrow: opinions armed with evidence.',
      pointsEach: 4,
      items: Array.from({ length: prompts }, (_, i) => (
        { prompt: given(HANDOUT_PROMPTS.prompts[i % HANDOUT_PROMPTS.prompts.length](t)), lines: linesFor(3), isEssay: true }
      ))
    });
  }

  // lab sheets always keep the observation grid; DBQ keeps the essay ask
  if (!blankSlate && layout === 'lab') {
    sections.push({
      title: 'PROCEDURE & OBSERVATION TABLE',
      instructions: 'Record every trial. Blank cells are a zero with extra shame.',
      pointsEach: 4,
      items: [
        { prompt: given('Write the steps of the procedure in your own words (3–5 steps).'), lines: linesFor(3) },
        { prompt: given('Complete the table during the lab.'), lines: 0, isTable: true },
        { prompt: given('One sentence that says what the data actually shows.'), lines: linesFor(2) }
      ]
    });
  }
  if (!blankSlate && layout === 'dbq') {
    sections.push({
      title: 'DOCUMENT-BASED QUESTIONS & SHORT ESSAY',
      instructions: 'Cite your class notes or the unit reading for every answer.',
      pointsEach: 5,
      items: [
        { prompt: given('State the claim and quote the supporting line from your notes.'), lines: linesFor(2) },
        { prompt: given(`Argue: was ${tp} a turning point? Use class notes AND unit evidence.`), lines: linesFor(6), isEssay: true }
      ]
    });
  }
  if (!blankSlate && arch === 'cornell') {
    sections.push({
      title: 'CORNELL NOTES — NOTES & SUMMARY',
      instructions: 'Right column: notes. Bottom: summary. Cues on the left.',
      pointsEach: 3,
      items: [
        { prompt: given('Take notes while the topic is presented; write 8–12 lines.'), lines: linesFor(8) },
        { prompt: given('Write the 2–3 sentence summary across the bottom.'), lines: linesFor(2) }
      ]
    });
  }
  if (!blankSlate && arch === 'packet') {
    sections.push({
      title: 'READING PACKET QUESTIONS',
      instructions: 'Evidence from the text, line numbers welcome.',
      pointsEach: 3,
      items: [
        { prompt: given('Answer with a quote as evidence.'), lines: linesFor(2) },
        { prompt: given(`How does this connect to ${tp}?`), lines: linesFor(2) }
      ]
    });
  }
  // EXTRA CREDIT: a separate toggle-gated section — only prints when ON
  const bonusItems = s.extraCredit ? clampNumber(s.bonus, 0, 20) : 0;
  if (bonusItems > 0) {
    sections.push({
      title: `EXTRA CREDIT (OPTIONAL) (${bonusItems})`,
      instructions: 'Not required. Nobody says no to glory, though.',
      pointsEach: 2,
      items: Array.from({ length: bonusItems }, (_, i) => (
        { prompt: i % 2 === 0 ? `BONUS CHALLENGE ${i + 1}: take ${tp} one step further than the assignment asks.` : `BONUS CHALLENGE ${i + 1}: connect ${tp} to something outside class your notes never mentioned.`, lines: linesFor(2) }
      ))
    });
  }

  // SCRATCH WORK: optional section + extra physically blank pages
  if (s.scratchWork) {
    sections.push({
      title: 'SCRATCH WORK',
      instructions: 'Everything else lived here. Show the chaos.',
      pointsEach: 0,
      items: [{ prompt: 'Scratch space — not for the graded pile. Let the pencil fly.', lines: 0, isScratch: true }]
    });
  }

  if (!blankSlate && diagrams > 0) {
    extras.diagrams = Array.from({ length: diagrams }, (_, i) => `FIGURE ${i + 1}: label the part marked ▣`);
  }

  const totalItems = sections.reduce((n, section) => n + section.items.length, 0);
  const totalPoints = sections.reduce((sum, section) => sum + section.items.length * section.pointsEach, 0);
  const densityLine = ({ skim: 'Skim it first — read the bolds.', standard: 'Read closely. Annotate as you go.', dense: 'Dense reading. Ruler recommended.' }[s.wordDensity]);

  return finishCategoryDoc({
    spec: s,
    catSpecDoc: true,
    kindLabel: arch === 'cornell' ? 'CORNELL NOTES' : arch === 'packet' ? 'READING PACKET' : arch === 'lab' ? 'LAB SHEET' : arch === 'dbq' ? 'PRIMARY SOURCE DBQ' : 'GUIDED NOTES',
    topic: t,
    title: t ? `${arch === 'cornell' ? 'Cornell Notes' : 'Handout'}: ${t}` : (arch === 'cornell' ? 'Cornell Notes' : 'Handout'),
    subject: courseLabel || SUBJECT_TAG[key] || 'GENERAL ACADEMIC',
    subjectKey: key,
    layout,
    archetype: arch,
    fontVibe: s.fontVibe || 'clean',
    directions: `${densityLine} ${blanks === 0 ? 'Most answers are pre-printed — this is a reading day.' : blanks >= 100 ? 'Almost everything is blank. Good luck, scholars.' : 'Fill the blanks as directed.'}`,
    scratchWork: Boolean(s.scratchWork),
    scratchPages: clampNumber(s.scratchPages, 0, 10),
    sections,
    extras,
    totalPoints,
    totalItems,
    answerKey: [],
    source
  });
}

// ---------------------------------------------------------------------------
// Homework — granular drill/reading/reflection/multi-part/bonus counters,
// due window, late penalty, grading mode, submission, parent signature.
// ---------------------------------------------------------------------------

const HW_BANK = {
  // NEUTRAL scaffolding: every HW item starts blank — teacher types over it,
  // or AI EDIT drafts the specifics from the subject/topic.
  drills: [
    (n) => `DRILL ${n}: write the practice problem here (show work).`,
    (n) => `DRILL ${n}: write the word problem here (units required).`,
    (n) => `DRILL ${n}: write the quick-check question here.`,
    (n) => `DRILL ${n}: write the skill-repetition task here.`
  ],
  reading: [
    (a, b) => `Read pages ${a}–${b}. Annotate one idea per page.`,
    (a, b) => `Read pages ${a}–${b}. Star anything test-worthy.`,
    (a, b) => `Reading pages ${a}–${b}: write the ONE sentence that best survives a fire.`
  ],
  reflections: [
    () => `Write a reflection prompt here (what clicked, what wobbled).`,
    () => `Write a "teach it back" prompt here (3–4 sentences).`,
    () => `Write a real-world application prompt here.`,
    () => `Write a self-assessment prompt here (1–10, defended).`
  ],
  multiPart: [
    (n) => `MULTI-PART ${n}: write the (a)–(c) problem here.`,
    (n) => `CHALLENGE ${n}: write the trap problem here. Plan first.`,
    (n) => `MULTI-PART ${n}: write the unit-connection prompt here (evidence required).`
  ],
  bonus: [
    () => `BONUS: write your optional bonus item here.`,
    () => `TRICK BONUS: write your trick question here.`
  ]
};

export function buildHwDoc({
  topic = '', subjectKey = 'general', courseLabel = '', spec = {}, source = 'offline'
} = {}) {
  const s = { ...HW_SPEC_DEFAULTS, ...spec };
  const drills = clampNumber(s.drills, 0, 200);
  const readingPages = clampNumber(s.readingPages, 0, 150);
  const reflections = clampNumber(s.reflections, 0, 30);
  const multiPart = clampNumber(s.multiPart, 0, 20);
  // EXTRA CREDIT is a separate toggle — no bonus items when it is OFF
  const bonus = s.extraCredit ? clampNumber(s.bonus, 0, 10) : 0;
  const key = subjectKey || 'general';
  const t = text(topic);
  const dueLine = {
    tomorrow: 'DUE TOMORROW (overnight special).',
    '2days': 'Due in two class days.',
    week: 'Due at the end of the week.',
    break: 'Due the day we return from break. Pure evil? Yes. Effective? Also yes.'
  }[s.dueDate] || 'Due next class.';
  const lateLine = {
    none: 'No late penalty. The generosity is load-bearing, do not test it.',
    ten: 'Late penalty: -10% per day late.',
    twentyfive: 'Late penalty: -25% per day late. The math gets tragic fast.',
    instant: 'LATE = INSTANT ZERO. The clock is not a suggestion.'
  }[s.latePenalty] || '';
  const modeLine = {
    completion: 'Graded on completion — every blank touched, right or wrong.',
    spotcheck: 'Graded on a random spot-check of ONE problem. Choose wisely.',
    full: 'Graded on FULL ACCURACY. Check your work twice.'
  }[s.gradingMode] || '';
  const digital = s.submission === 'digital';

  const sections = [];
  if (drills > 0) {
    sections.push({
      title: `DRILL / PRACTICE PROBLEMS (${drills})`,
      instructions: modeLine,
      pointsEach: 2,
      items: Array.from({ length: drills }, (_, i) => (
        { prompt: HW_BANK.drills[i % HW_BANK.drills.length](i + 1, t), lines: 2 }
      ))
    });
  }
  if (readingPages > 0) {
    const blocks = Math.ceil(readingPages / 10);
    sections.push({
      title: `ASSIGNED READING (${readingPages} PAGES)`,
      instructions: 'Annotate as you go — stars beat skimming.',
      pointsEach: 2,
      items: Array.from({ length: blocks }, (_, i) => {
        const a = i * 10 + 1;
        const b = Math.min(readingPages, a + 9);
        return { prompt: HW_BANK.reading[i % HW_BANK.reading.length](a, b, t), lines: 1, isReading: true };
      })
    });
  }
  if (reflections > 0) {
    sections.push({
      title: `SHORT ANSWER / REFLECTION (${reflections})`,
      instructions: 'Full sentences. Thinking counts double.',
      pointsEach: 5,
      items: Array.from({ length: reflections }, (_, i) => (
        { prompt: HW_BANK.reflections[i % HW_BANK.reflections.length](t), lines: 3 }
      ))
    });
  }
  if (multiPart > 0) {
    sections.push({
      title: `MULTI-PART / CHALLENGE PROBLEMS (${multiPart})`,
      instructions: 'Plan before you compute. Diagrams beat panic.',
      pointsEach: 8,
      items: Array.from({ length: multiPart }, (_, i) => (
        { prompt: HW_BANK.multiPart[i % HW_BANK.multiPart.length](i + 1, t), lines: 5, isEssay: true }
      ))
    });
  }
  if (bonus > 0) {
    sections.push({
      title: `EXTRA CREDIT (OPTIONAL) (${bonus})`,
      instructions: 'Not required. Nobody says no to glory, though.',
      pointsEach: 3,
      items: Array.from({ length: bonus }, (_, i) => (
        { prompt: HW_BANK.bonus[i % HW_BANK.bonus.length](t), lines: 2 }
      ))
    });
  }
  // Zero questions = a genuinely blank paper. No mercy items. Nothing.
  if (s.scratchWork) {
    sections.push({
      title: 'SCRATCH WORK',
      instructions: 'Everything else lived here. Show the chaos.',
      pointsEach: 0,
      items: [{ prompt: 'Scratch space — not for the graded pile. Let the pencil fly.', lines: 0, isScratch: true }]
    });
  }

  const extras = {};
  const layout = key === 'social' ? 'dbq' : (key === 'english' ? 'literature' : (['math', 'chemistry', 'physics'].includes(key) ? 'problems' : 'general'));
  if (layout === 'problems') extras.formulaBox = FORMULA_BOX[key];
  if (s.parentSignature) extras.signatureBox = true;

  // ASSIGNMENT KIND selector renames the paper (HOMEWORK / WORKSHEET /
  // TAKE-HOME TEST / custom → YOUR OWN NAME, else plain "HW").
  const HW_KIND_META = {
    hw: { label: 'HOMEWORK', prefix: 'HW' },
    worksheet: { label: 'WORKSHEET', prefix: 'Worksheet' },
    takehome: { label: 'TAKE-HOME TEST', prefix: 'Take-Home Test' },
    custom: { label: 'HOMEWORK', prefix: 'HW' }
  };
  const customName = String(s.workName || '').trim().toUpperCase();
  const kindMeta = (
    s.workKind === 'custom' && customName
      ? { label: customName, prefix: customName }
      : (HW_KIND_META[s.workKind] || HW_KIND_META.hw)
  );

  const totalItems = sections.reduce((sum, section) => sum + section.items.length, 0);
  const totalPoints = sections.reduce((sum, section) => sum + section.items.length * section.pointsEach, 0);
  return finishCategoryDoc({
    spec: s,
    catSpecDoc: true,
    workKind: s.workKind || 'hw',
    kindLabel: kindMeta.label,
    topic: t,
    title: t ? `${kindMeta.prefix}: ${t}` : kindMeta.prefix,
    subject: courseLabel || SUBJECT_TAG[key] || 'GENERAL ACADEMIC',
    subjectKey: key,
    layout,
    fontVibe: 'clean',
    dueDate: s.dueDate,
    submission: s.submission,
    gradingMode: s.gradingMode,
    latePenalty: s.latePenalty,
    parentSignature: Boolean(s.parentSignature),
    estimateMinutes: Math.round((drills / 8 + readingPages / 45 + reflections / 6 + multiPart / 3 + bonus / 2) * 5),
    scratchWork: Boolean(s.scratchWork),
    scratchPages: clampNumber(s.scratchPages, 0, 10),
    directions: `${dueLine} ${lateLine} ${modeLine} ${digital ? 'Turn in on the DIGITAL PORTAL — nothing to print. (Copy-paste is detectable. Just so you know.)' : 'Paper handout — pick one up in the tray.'}`,
    sections,
    extras,
    totalPoints,
    totalItems,
    answerKey: [],
    source
  });
}

// ---------------------------------------------------------------------------
// Slides — visual-only deck: count, prop style, text rules, chaos.
// ---------------------------------------------------------------------------

const DECK_ART = {
  minimal: [
    '        .',
    '       ,o',
    '  (tiny dot)',
    '  think about it'
  ],
  bigword: [
    '  ██▓▒░  ░▒▓██',
    ' [ THE WORD ]',
    '  ██▓▒░  ░▒▓██'
  ],
  chart: [
    '  ^           ▄',
    '  |     ▄     █   (?)',
    '  | ▄   █ ▄▄  █ ▄█',
    '  +---------------->',
    '   axis?  unclear'
  ],
  clipart: [
    '  ┌──┐  ☁   ┌─┐',
    '  │▣ │ ~~~ │★│',
    '  └──┘      ╰╯',
    '  (clip-art collage)'
  ],
  chaos: [
    '   \\(^o^)/',
    '   /|   |\\',
    '    |   |',
    '   ~~~~~~',
    ' (pure meme energy)'
  ]
};

const DECK_CAPTION = {
  minimal: 'Behold: a dot. Consider it.',
  bigword: 'One word. It means everything today.',
  chart: 'This chart is questionable and that is the point.',
  clipart: 'Every clip-art at once. Comprehension sold separately.',
  chaos: 'The deck has achieved chaos. Ride the wave.'
};

export function buildSlidesDoc({
  topic = '', subjectKey = 'general', courseLabel = '', spec = {}, source = 'offline'
} = {}) {
  const s = {
    slideCount: 5, propStyle: 'minimal', textAllowed: 'caption', transitionChaos: 'clean', printHandout: false,
    ...spec
  };
  const count = Math.max(1, Math.min(40, Number(s.slideCount) || 1));
  const key = subjectKey || 'general';
  const t = text(topic);

  const slides = Array.from({ length: count }, (_, i) => {
    const art = DECK_ART[s.propStyle] || DECK_ART.minimal;
    const slide = {
      number: i + 1,
      artText: art.join('\n'),
      propStyle: s.propStyle,
      transition: s.transitionChaos
    };
    if (s.textAllowed === 'title' || s.textAllowed === 'caption') {
      slide.title = i === 0 ? (t ? t.toUpperCase() : 'SLIDE 1') : `${t ? `${t.toUpperCase()} — ` : ''}SLIDE ${i + 1}`;
    }
    if (s.textAllowed === 'caption') {
      slide.caption = i === count - 1 ? `${DECK_CAPTION[s.propStyle] || DECK_CAPTION.minimal} (yes, that was the whole deck)` : (DECK_CAPTION[s.propStyle] || DECK_CAPTION.minimal);
    }
    return slide;
  });

  return {
    kindLabel: 'SLIDES',
    catSpecDoc: true,
    title: t ? `${t.toUpperCase()} — VISUAL DECK` : 'VISUAL DECK',
    subject: courseLabel || SUBJECT_TAG[key] || 'UNIT SLIDES',
    subjectKey: key,
    slideCount: count,
    slides,
    textAllowed: s.textAllowed,
    transitionChaos: s.transitionChaos,
    printHandout: Boolean(s.printHandout),
    propStyle: s.propStyle,
    totalPoints: null,
    source
  };
}
