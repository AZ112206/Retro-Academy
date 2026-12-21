// categoryBuilders.js — per-category document builders for the STUDIO tools
// that don't use the shared exam spec: Handout/Doc layouts (guided notes,
// reading packet, lab sheet, DBQ, Cornell), Homework practice mixes, and
// visual-only Slides decks. Deterministic offline banks; topic-aware.

import { defaultTopicFor, SUBJECT_TAG } from '../courseModel.js';
import { FORMULA_BOX, SOURCE_QUOTES, FALLBACK_QUOTE, PASSAGES, FALLBACK_PASSAGE } from './handoutAgent.js';

const clampNumber = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));

const text = (topic, key) => String(topic || '').trim() || defaultTopicFor(key || 'general');

const bankPick = (banks, topic, fallback) => {
  const lower = String(topic || '').toLowerCase();
  return banks.find((entry) => entry.match.test(lower)) || fallback;
};

// ---------------------------------------------------------------------------
// Handout / Doc — per-archetype layouts with density, blanks, diagrams, font.
// ---------------------------------------------------------------------------

/**
 * @returns an object for the cream-paper preview: { kindLabel, title, subject,
 * subjectKey, layout, archetype, fontVibe, directions, sections, extras,
 * totalPoints, totalItems, answerKey, source }
 */
export function buildHandoutDoc({
  topic = '', subjectKey = 'general', courseLabel = '', spec = {}, source = 'offline'
} = {}) {
  const s = {
    archetype: 'guided', wordDensity: 'standard', blankRatio: 30, diagramCount: 2, fontVibe: 'clean',
    ...spec
  };
  const key = subjectKey || 'general';
  const t = text(topic, key);
  const blanks = Number(s.blankRatio) || 0;
  const dense = s.wordDensity === 'dense';
  const skim = s.wordDensity === 'skim';
  const linesFor = (base) => {
    // blank ratio: more blanks = more empty lines; density stretches reading
    const stretch = dense ? 1.5 : skim ? 0.6 : 1;
    return Math.max(1, Math.round(base * stretch * (0.5 + (blanks / 100))));
  };
  const given = (promptText) => (
    // at 0% blank, prompts ship with the answer scaffold printed ("All Given")
    blanks === 0 ? `${promptText} — starter answer pre-printed: "see class notes."` : promptText
  );

  const quote = bankPick(SOURCE_QUOTES, t, FALLBACK_QUOTE);
  const passage = bankPick(PASSAGES, t, FALLBACK_PASSAGE);

  const arch = s.archetype;
  let sections;
  let extras = {};
  let layout = 'general';

  if (arch === 'lab' || key === 'biology') {
    layout = 'lab';
    extras = {
      observationTable: { columns: ['TRIAL', 'MEASUREMENT', 'UNITS', 'OBSERVATION'], rows: 4 },
      workLabel: 'Show your work:',
      formulaBox: FORMULA_BOX[key] || null
    };
    sections = [
      { title: 'HYPOTHESIS', instructions: 'If ___, then ___, because ___.', pointsEach: 3, items: [{ prompt: given(`Predict what will happen in the ${t} lab and why.`), lines: linesFor(3) }] },
      { title: 'MATERIALS & SAFETY', instructions: 'Check the supply list before you touch anything.', pointsEach: 2, items: [{ prompt: given('List 4 materials this lab requires.'), lines: linesFor(2) }, { prompt: given('One safety rule that applies here specifically.'), lines: linesFor(1) }] },
      { title: 'PROCEDURE', instructions: 'Numbered order. The order you actually did things.', pointsEach: 3, items: [{ prompt: given('Write the steps in your own words (3–5 steps).'), lines: linesFor(4) }] },
      { title: 'OBSERVATION TABLE', instructions: 'Record every trial. Units in every cell.', pointsEach: 4, items: [{ prompt: 'Complete the table during the lab.', lines: 0, isTable: true }, { prompt: given('What does the data actually show? One sentence.'), lines: linesFor(2) }] }
    ];
  } else if (arch === 'dbq' || key === 'social') {
    layout = 'dbq';
    extras = { sourceQuote: quote.quote, quoteSource: quote.source };
    sections = [
      { title: 'CONTEXT & TIMELINE', instructions: 'Place the document in its moment.', pointsEach: 3, items: [{ prompt: given(`Year and 3-word context: what was happening when this source was written?`), lines: linesFor(2) }, { prompt: given('One event before and one after, on the timeline above.'), lines: linesFor(2) }] },
      { title: 'DOCUMENT-BASED QUESTIONS', instructions: 'Cite the document ("line 2") for every answer.', pointsEach: 4, items: [{ prompt: given(`What claim does the document make about ${t}?`), lines: linesFor(2) }, { prompt: given('Quote the one line that proves the claim.'), lines: linesFor(2) }, { prompt: given('Whose perspective is missing from this document?'), lines: linesFor(2) }] },
      { title: 'SHORT ESSAY', instructions: 'Claim + evidence + reasoning. One paragraph minimum.', pointsEach: 8, items: [{ prompt: given(`Argue: was ${t} a turning point? Use the document AND class notes.`), lines: linesFor(6) }] }
    ];
  } else if (arch === 'cornell') {
    extras = { cornell: { cues: [`Key idea about ${t}`, 'Vocabulary', 'The confusing part', 'Test-watcher: what will be asked?'] } };
    sections = [
      { title: 'CORNELL NOTES — CUES & NOTES', instructions: 'Left column: cues. Right column: your notes. Bottom: summary.', pointsEach: 3, items: [
        { prompt: given('Take notes while the topic is presented; write 8–12 lines.'), lines: linesFor(10) },
        { prompt: given('Write the 2–3 sentence summary across the bottom.'), lines: linesFor(3) }
      ] }
    ];
  } else if (arch === 'packet') {
    extras = { annotatedPassage: passage.passage, passageSource: passage.source };
    sections = [
      { title: 'BEFORE YOU READ', instructions: 'Two minutes. No wrong answers.', pointsEach: 2, items: [{ prompt: given(`Predict what this reading about ${t} will cover.`), lines: linesFor(2) }] },
      { title: 'TEXT QUESTIONS', instructions: 'Evidence from the text, line numbers welcome.', pointsEach: 3, items: [{ prompt: given('Answer with a quote as evidence.'), lines: linesFor(2) }, { prompt: given('Summarize this section in one sentence.'), lines: linesFor(2) }, { prompt: given(`How does this connect to ${t}?`), lines: linesFor(2) }] },
      { title: 'AFTER YOU READ', instructions: 'Honest self-check.', pointsEach: 3, items: [{ prompt: given('Was your prediction right? Explain.'), lines: linesFor(2) }, { prompt: given('One-sentence summary of the whole reading.'), lines: linesFor(2) }] }
    ];
  } else {
    // guided / default
    sections = [
      { title: 'KEY TERMS', instructions: 'Define in your own words. Copy-paste is a crime scene.', pointsEach: 3, items: [{ prompt: given('Term 1 — definition in exactly one sentence.'), lines: linesFor(2) }, { prompt: given('Term 2 — definition + why it matters to this unit.'), lines: linesFor(2) }] },
      { title: 'GUIDED READING NOTES', instructions: 'Record while it is presented.', pointsEach: 3, items: [{ prompt: given('Main idea (2–3 lines):'), lines: linesFor(3) }, { prompt: given('One detail that supports the main idea:'), lines: linesFor(2) }, { prompt: given('The question this section answered:'), lines: linesFor(2) }] },
      { title: 'CHECK FOR UNDERSTANDING', instructions: 'Before you turn this in.', pointsEach: 4, items: [{ prompt: given(`Explain ${t} to an absent classmate in two sentences:`), lines: linesFor(3) }] }
    ];
  }

  if (extras.formulaBox === null) delete extras.formulaBox;

  const visuals = Math.max(0, Math.min(6, Number(s.diagramCount) || 0));
  if (visuals > 0) {
    extras.diagrams = Array.from({ length: visuals }, (_, i) => `FIGURE ${i + 1}: label the part marked ▣`);
  }

  const totalItems = sections.reduce((n, section) => n + section.items.length, 0);
  const totalPoints = sections.reduce((sum, section) => sum + section.items.length * section.pointsEach, 0);
  const densityLine = { skim: 'Skim it first — read the bolds.', standard: 'Read closely. Annotate as you go.', dense: 'Dense reading. Ruler recommended.' }[s.wordDensity];

  return {
    kindLabel: arch === 'cornell' ? 'CORNELL NOTES' : arch === 'packet' ? 'READING PACKET' : arch === 'lab' ? 'LAB SHEET' : arch === 'dbq' ? 'PRIMARY SOURCE DBQ' : 'GUIDED NOTES',
    catSpecDoc: true,
    title: `${arch === 'cornell' ? 'Cornell Notes' : 'Handout'}: ${t}`,
    subject: courseLabel || SUBJECT_TAG[key] || 'ACADEMIC COURSE',
    subjectKey: key,
    layout,
    archetype: arch,
    fontVibe: s.fontVibe || 'clean',
    directions: `${densityLine} ${blanks === 0 ? 'Most answers are pre-printed — this is a reading day.' : blanks >= 100 ? 'Almost everything is blank. Good luck, scholars.' : 'Fill the blanks as directed.'}`,
    sections,
    extras,
    totalPoints,
    totalItems,
    answerKey: [],
    source
  };
}

// ---------------------------------------------------------------------------
// Homework — practice mix, due window, grading mode, submission method.
// ---------------------------------------------------------------------------

export function buildHwDoc({
  topic = '', subjectKey = 'general', courseLabel = '', spec = {}, source = 'offline'
} = {}) {
  const s = {
    completionTime: 30, practiceMix: 'drills', dueDate: 'tomorrow', gradingMode: 'spotcheck', submission: 'paper',
    ...spec
  };
  const key = subjectKey || 'general';
  const t = text(topic, key);
  const dueLine = {
    tomorrow: 'DUE TOMORROW (overnight special).',
    '2days': 'Due in two class days.',
    week: 'Due at the end of the week.',
    break: 'Due the day we return from break. Evil? Yes. Effective? Also yes.'
  }[s.dueDate] || 'Due next class.';
  const modeLine = {
    completion: 'Graded on completion — every blank touched, right or wrong.',
    spotcheck: 'Graded on a random spot-check of ONE problem. Choose wisely.',
    full: 'Graded on FULL ACCURACY. Check your work twice.'
  }[s.gradingMode] || '';
  const digital = s.submission === 'digital';

  let sections;
  const extras = {};
  if (s.practiceMix === 'reflection') {
    sections = [
      { title: 'REFLECTION — SHORT RESPONSE', instructions: modeLine, pointsEach: 5, items: [
        { prompt: `What did you understand best about ${t}, and what still wobbles?`, lines: 4 },
        { prompt: 'Name one strategy you will use next class.', lines: 3 }
      ] }
    ];
  } else if (s.practiceMix === 'reading') {
    extras.annotatedPassage = bankPick(PASSAGES, t, FALLBACK_PASSAGE).passage;
    extras.passageSource = bankPick(PASSAGES, t, FALLBACK_PASSAGE).source;
    sections = [
      { title: 'READING CHAPTERS — AT HOME', instructions: modeLine, pointsEach: 4, items: [
        { prompt: `Read the assigned chapters on ${t}. Note two details you want to bring up in class.`, lines: 4 },
        { prompt: 'List any word you had to look up. Yes, that counts.', lines: 2 }
      ] }
    ];
  } else if (s.practiceMix === 'signature') {
    extras.signatureBox = true;
    sections = [
      { title: 'PRACTICE + PARENT VICTIM... SIGNATURE', instructions: `${modeLine} A guardian must sign below.`, pointsEach: 4, items: [
        { prompt: `Complete the 5 practice items on ${t}.`, lines: 2 },
        { prompt: 'Write one sentence explaining the hardest item to a guardian.', lines: 2 }
      ] }
    ];
  } else {
    sections = [
      { title: 'DRILL PROBLEMS', instructions: modeLine, pointsEach: 4, items: [
        { prompt: `D1–D${Math.max(2, Math.round(clampNumber(s.completionTime, 5, 180) / 20))}: solve the set of ${t} problems in the packet. Show your work.`, lines: 3 },
        { prompt: 'Circle the one that tripped you. We start class with it.', lines: 1 }
      ] }
    ];
  }

  const totalItems = sections.reduce((n, section) => n + section.items.length, 0);
  const totalPoints = sections.reduce((sum, section) => sum + section.items.length * section.pointsEach, 0);

  const layout = key === 'social' ? 'dbq' : (key === 'english' ? 'literature' : (['math', 'chemistry', 'physics'].includes(key) ? 'problems' : 'general'));
  if (layout === 'problems') extras.formulaBox = FORMULA_BOX[key];

  return {
    kindLabel: 'HOMEWORK',
    catSpecDoc: true,
    title: `HW: ${t}`,
    subject: courseLabel || SUBJECT_TAG[key] || 'ACADEMIC COURSE',
    subjectKey: key,
    layout,
    fontVibe: 'clean',
    dueDate: s.dueDate,
    submission: s.submission,
    gradingMode: s.gradingMode,
    estimateMinutes: clampNumber(s.completionTime, 5, 180),
    directions: `${dueLine} ${modeLine} ${digital ? 'Turn in on the DIGITAL PORTAL — nothing to print. (Copy-paste is detectable. Just so you know.)' : 'Paper handout — pick one up in the tray.'}`,
    sections,
    extras,
    totalPoints,
    totalItems,
    answerKey: [],
    source
  };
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
  const t = text(topic, key);

  const slides = Array.from({ length: count }, (_, i) => {
    const art = DECK_ART[s.propStyle] || DECK_ART.minimal;
    const slide = {
      number: i + 1,
      artText: art.join('\n'),
      propStyle: s.propStyle,
      transition: s.transitionChaos
    };
    if (s.textAllowed === 'title' || s.textAllowed === 'caption') {
      slide.title = i === 0 ? t.toUpperCase() : `${t.toUpperCase()} — SLIDE ${i + 1}`;
    }
    if (s.textAllowed === 'caption') {
      slide.caption = i === count - 1 ? `${DECK_CAPTION[s.propStyle] || DECK_CAPTION.minimal} (yes, that was the whole deck)` : (DECK_CAPTION[s.propStyle] || DECK_CAPTION.minimal);
    }
    return slide;
  });

  return {
    kindLabel: 'SLIDES',
    catSpecDoc: true,
    title: `${t.toUpperCase()} — VISUAL DECK`,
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
