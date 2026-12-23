// handoutAgent.js — generates Handouts / Guided Notes / Worksheets / Reading
// Packets / Homework as structured "school paper" documents, with subject-aware
// layouts: DBQ history sheets, formula-box problem sets, science-lab sheets
// with an observation table, and literature annotated-passage readings.
// AI when a Gemini key exists; rich deterministic offline templates otherwise.
// Re-runs the content filter as a second guard.

import { callGemini, parseGeminiJson, clampInt } from './geminiClient.js';
import { screenPrompt } from '../contentFilter.js';
import { SUBJECT_TAG, subjectKeyFromCourse, LAYOUT_FOR_SUBJECT } from '../courseModel.js';

const KIND_LABEL = {
  worksheet: 'WORKSHEET',
  'guided notes': 'GUIDED NOTES',
  'reading packet': 'READING PACKET',
  homework: 'HOMEWORK'
};

//
// --- subject banks (public-domain source material only) ---------------------
//

export const SOURCE_QUOTES = [
  {
    match: /revolution|declaration|founding|1776|jefferson/,
    quote: '"We hold these truths to be self-evident, that all men are created equal..."',
    source: 'The Declaration of Independence (1776)'
  },
  {
    match: /civil war|lincoln|gettysburg|union/,
    quote: '"Four score and seven years ago our fathers brought forth on this continent, a new nation..."',
    source: 'The Gettysburg Address (1863)'
  },
  {
    match: /constitution|civics|preamble|government/,
    quote: '"We the People of the United States, in Order to form a more perfect Union..."',
    source: 'The Preamble to the U.S. Constitution (1787)'
  },
  {
    match: /depression|roosevelt|new deal|fdr/,
    quote: '"The only thing we have to fear is fear itself."',
    source: 'F.D. Roosevelt, First Inaugural (1933)'
  },
  {
    match: /suffrage|seneca|voting rights/,
    quote: '"We hold these truths to be self-evident: that all men and women are created equal."',
    source: 'Declaration of Sentiments, Seneca Falls (1848)'
  }
];

// Neutral fallbacks: no fabricated quotes or fake reading passages. The teacher
// attaches the real source/excerpt for a topic that misses the keyword banks.
export const FALLBACK_QUOTE = {
  quote: 'No primary source attached. Paste the document excerpt for this topic.',
  source: ''
};

export const FORMULA_BOX = {
  math: [
    'PYTHAGOREAN THEOREM:  $a^2 + b^2 = c^2$',
    'QUADRATIC FORMULA:    $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$',
    'SLOPE:                $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$'
  ],
  chemistry: [
    'MOLARITY:             $M = \\dfrac{\\text{mol solute}}{\\text{L solution}}$',
    'DENSITY:              $\\rho = \\dfrac{m}{V}$',
    'AVOGADRO:             $1\\ \\text{mol} = 6.022 \\times 10^{23}\\ \\text{particles}$'
  ],
  physics: [
    'NEWTON Ⅱ LAW:         $F_{\\text{net}} = m a$',
    'KINEMATICS:           $v = v_0 + a t \\qquad d = v_0 t + \\tfrac{1}{2} a t^2$',
    'WORK & ENERGY:        $W = F d \\qquad KE = \\tfrac{1}{2} m v^2$'
  ]
};

export const PASSAGES = [
  {
    match: /hope|bird|poetry|dickinson/,
    passage: '"Hope" is the thing with feathers — / That perches in the soul — / And never stops — at all —',
    source: 'Emily Dickinson, 314'
  },
  {
    match: /raven|midnight|poe|gloom/,
    passage: 'Once upon a midnight dreary, while I pondered, weak and weary, / Over many a quaint and curious volume of forgotten lore —',
    source: 'Edgar Allan Poe, "The Raven"'
  },
  {
    match: /best of times|dickens|revolution|french/,
    passage: 'It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness...',
    source: 'Charles Dickens, A Tale of Two Cities'
  }
];

export const FALLBACK_PASSAGE = {
  passage: 'No reading passage attached. Paste the excerpt for this topic.',
  source: ''
};

const pickBank = (banks, topic, fallback) => {
  const lower = String(topic || '').toLowerCase();
  return banks.find((entry) => entry.match.test(lower)) || fallback;
};

function vibeOpenNoteDirections(controls = {}) {
  const vibeLine = {
    clean: 'Neat handwriting counts. So does effort.',
    minimal: 'Do the bare minimum correctly. That is the whole trick.',
    chaotic: 'Answer any way that makes sense. Slightly weird is fine. Garbage is still garbage.',
    wall: 'COMPLETE SENTENCES. EVIDENCE FOR EVERY CLAIM. NO EXCEPTIONS. NO MERCY.'
  }[controls.vibe || 'clean'];
  const noteLine = {
    allowed: 'OPEN NOTE: your binder is your best friend today.',
    banned: 'CLOSED NOTE: anything visible on your desk besides this sheet goes in your bag.'
  }[controls.openNote || 'banned'];
  const dueLine = {
    quick: 'Due at the bell. Yes, this bell.',
    standard: 'Due next class meeting.',
    heavy: 'Due in two days. Pace yourself.',
    weekend: 'Due Monday. Your weekend was never guaranteed.'
  }[controls.workload || 'standard'];
  return `${vibeLine} ${noteLine} ${dueLine}`;
}

//
// --- per-layout offline section builders ------------------------------------
//

function dbqSections(topic, count, itemsPerSection, pointsEach) {
  const quote = pickBank(SOURCE_QUOTES, topic, FALLBACK_QUOTE);
  return {
    extras: { sourceQuote: quote.quote, quoteSource: quote.source, contextPrompt: `Use the timeline above and the unit notes to explain how ${String(topic || 'this era')} developed — one cause, one effect, one turn.` },
    sections: [
      {
        title: 'CONTEXT & TIMELINE',
        instructions: 'Place the document in its moment. Dates count.',
        pointsEach,
        items: [
          { prompt: 'Year and 3-word context: what was happening when this was written?', lines: 2 },
          { prompt: 'Who wrote/audience check: whose voice is this, and who was meant to hear it?', lines: 2 },
          { prompt: 'Write one event on a timeline before and one after the document.', lines: 2 }
        ].slice(0, Math.max(2, itemsPerSection))
      },
      {
        title: 'DOCUMENT-BASED QUESTIONS',
        instructions: 'Cite the document ("line 2") or unit evidence for every answer.',
        pointsEach: pointsEach + 1,
        items: [
          { prompt: 'What claim about the topic is the document making?', lines: 2 },
          { prompt: 'Quote the one line that proves the claim.', lines: 2 },
          { prompt: 'Who is missing from this document — whose perspective is absent?', lines: 2 }
        ].slice(0, Math.max(2, itemsPerSection))
      },
      {
        title: 'SHORT ESSAY',
        instructions: 'One paragraph. Claim, evidence, reasoning. That is the whole recipe.',
        pointsEach: pointsEach + 3,
        items: [
          { prompt: `Using the document AND class notes, argue: was ${String(topic || 'this development')} a turning point?`, lines: 6 }
        ]
      }
    ].slice(0, Math.max(2, count))
  };
}

function problemSections(kind, subjectKey, topic, count, itemsPerSection, pointsEach) {
  const topicText = String(topic || '').trim() || 'this topic';
  return {
    extras: { formulaBox: FORMULA_BOX[subjectKey] || FORMULA_BOX.math, workLabel: 'Show your work:' },
    sections: [
      {
        title: kind === 'homework' ? 'WARM-UP PROBLEMS' : 'REFERENCE & WARM-UP',
        instructions: 'Use the formulas above. Warm-ups may use your notes.',
        pointsEach,
        items: Array.from({ length: Math.max(2, itemsPerSection - 1) }, (_, i) => ({
          prompt: `Warm-up ${i + 1}: set up (do not solve) the equation or expression for ${topicText.split('—')[0].trim().toLowerCase()}.`,
          lines: 2
        }))
      },
      {
        title: 'PROBLEM SET',
        instructions: 'Show your work for every numbered problem. Answer-only = half credit.',
        pointsEach,
        items: Array.from({ length: Math.max(2, itemsPerSection + 1) }, (_, i) => ({
          prompt: `P${i + 1}: use the formula/reference box to solve. Circle your final answer.`,
          lines: 4
        })).slice(0, Math.max(3, itemsPerSection + 1))
      },
      {
        title: 'CHALLENGE PROBLEM',
        instructions: 'The one at the bottom that looks like a trap.',
        pointsEach: pointsEach * 2,
        items: [
          { prompt: 'Challenge: write your own word problem about the topic, solve it, and explain why a classmate might miss it.', lines: 5 }
        ]
      }
    ].slice(0, Math.max(2, count))
  };
}

function labSections(topic, count, pointsEach) {
  const topicText = String(topic || '').trim();
  return {
    extras: {
      observationTable: {
        columns: ['TRIAL', 'MEASUREMENT', 'UNITS', 'OBSERVATION'],
        rows: 4
      }
    },
    sections: [
      {
        title: 'HYPOTHESIS',
        instructions: 'One sentence, this exact shape: If ___, then ___, because ___.',
        pointsEach,
        items: [{ prompt: `Predict what will happen in the ${topicText || 'unit'} lab and why.`, lines: 3 }]
      },
      {
        title: 'MATERIALS',
        instructions: 'Check the supply list. anything unchecked stays unchecked.',
        pointsEach,
        items: [
          { prompt: 'List 4 materials/equipment this lab requires.', lines: 2 },
          { prompt: 'Name 1 safety rule that applies to this lab specifically.', lines: 1 }
        ]
      },
      {
        title: 'PROCEDURE',
        instructions: 'Numbered order matters. So does the order you actually did them in.',
        pointsEach,
        items: [
          { prompt: 'Write the steps of the procedure in your own words (3–5 steps).', lines: 5 },
          { prompt: 'Label your variable: independent, dependent, controlled (one each).', lines: 2 }
        ]
      },
      {
        title: 'OBSERVATION TABLE',
        instructions: 'Record every trial. Blank cells are a zero with extra shame.',
        pointsEach: pointsEach + 2,
        items: [
          { prompt: 'Complete the table during the lab. Show units in every measurement.', lines: 0, isTable: true },
          { prompt: 'One sentence that says what the data actually shows.', lines: 2 }
        ]
      }
    ].slice(0, Math.max(3, count))
  };
}

function literatureSections(topic, count, itemsPerSection, pointsEach) {
  const passage = pickBank(PASSAGES, topic, FALLBACK_PASSAGE);
  return {
    extras: { annotatedPassage: passage.passage, passageSource: passage.source, essayLines: 6 },
    sections: [
      {
        title: 'ANNOTATED READING',
        instructions: 'Mark the passage: * for imagery, ? for a question, ★ for the thesis.',
        pointsEach,
        items: [
          { prompt: 'Annotate the passage above: underline imagery, star the turn, box any repeated word.', lines: 4 }
        ]
      },
      {
        title: 'THEME & EVIDENCE',
        instructions: 'Every claim needs a line number. Every line number needs a claim.',
        pointsEach,
        items: [
          { prompt: `State a theme of the passage in your own words (about ${String(topic || 'the text') || 'the text'}).`, lines: 3 },
          { prompt: 'Quote one phrase as evidence and explain the choice of words.', lines: 3 },
          { prompt: 'Where does the tone change, and what does that signal?', lines: 3 }
        ].slice(0, Math.max(2, itemsPerSection + 1))
      },
      {
        title: 'SHORT RESPONSE',
        instructions: 'Ruled lines: 6 minimum. Real paragraphs, not one breathless sentence.',
        pointsEach: pointsEach + 2,
        items: [
          { prompt: 'Compose a short response defending (or attacking) a theme using at least two pieces of evidence.', lines: 6 }
        ]
      }
    ].slice(0, Math.max(2, count))
  };
}

function generalSections(kind, count, itemsPerSection, pointsEach) {
  return {
    extras: {},
    sections: [
      {
        title: 'KEY TERMS',
        instructions: 'Define in your own words. Copy-paste is a crime scene.',
        pointsEach,
        items: [
          { prompt: 'Term 1 — definition in exactly one sentence.', lines: 2 },
          { prompt: 'Term 2 — definition + why it belongs to this unit.', lines: 2 },
          { prompt: 'Draw the symbol/sketch you will remember tomorrow.', lines: 2 }
        ].slice(0, Math.max(2, itemsPerSection))
      },
      {
        title: 'SHORT ANSWER',
        instructions: 'Answer the question. Then defend the answer.',
        pointsEach: pointsEach + 1,
        items: [
          { prompt: 'Summarize the main idea of this unit so far in 2–3 sentences.', lines: 3 },
          { prompt: 'What is still confusing? Be specific — "nothing" is not specific.', lines: 2 }
        ]
      }
    ].slice(0, Math.max(2, count))
  };
}

//
// --- offline builder ---------------------------------------------------------
//

function titleCaseTopic(topic) {
  const text = String(topic || '').trim();
  if (!text) return '';
  return text.replace(/\s+/g, ' ');
}

export function deriveSubject(topic) {
  const lower = String(topic || '').toLowerCase();
  if (/(wars?|wwi|ww2|wwii|world war|revolution|president|history|ancient|civil|colonial|government|civics)/.test(lower)) return 'U.S. HISTORY';
  if (/(cell|gene|biolog|anatom|photosynth|body|health|organism|dna|lab)/.test(lower)) return 'BIOLOGY';
  if (/(math|algebra|geometry|equation|fraction|calc|number|ratio|solving|graph)/.test(lower)) return 'MATHEMATICS';
  if (/(chemis|atom|element|mole|periodic)/.test(lower)) return 'CHEMISTRY';
  if (/(physics|force|motion|energy|newton)/.test(lower)) return 'PHYSICS';
  if (/(novel|book|poetry|poem|essay|literature|shakespeare|reading|author)/.test(lower)) return 'ENGLISH LITERATURE';
  return 'GENERAL ACADEMIC';
}

// Which layout does this handout get: DBQ / problems / lab / literature / plain?
export function layoutFor(topic, subjectKey) {
  const key = subjectKey || subjectKeyFromCourse(deriveSubject(topic));
  return LAYOUT_FOR_SUBJECT[key] || 'general';
}

/**
 * Offline document builder. Subject-aware: history → DBQ sheets, math/chem/
 * physics → formula-box problem sets, biology → lab sheets with an observation
 * table, english → annotated passage reading, anything else → KEY TERMS.
 */
export function buildOfflineHandout({
  topic,
  kind = 'homework',
  count = 3,
  itemsPerSection = 3,
  pointsEach = 2,
  subject = '',
  subjectKey = null,
  courseLabel = '',
  controls = {}
} = {}) {
  const key = subjectKey && LAYOUT_FOR_SUBJECT[subjectKey] ? subjectKey : subjectKeyFromCourse(courseLabel) || 'general';
  const kindOut = KIND_LABEL[kind] ? kind : 'worksheet';
  const layout = LAYOUT_FOR_SUBJECT[key] || 'general';

  let built;
  if (layout === 'dbq') built = dbqSections(topic, count, itemsPerSection, pointsEach);
  else if (layout === 'problems') built = problemSections(kind, key, topic, count, itemsPerSection, pointsEach);
  else if (layout === 'lab') built = labSections(topic, count, pointsEach);
  else if (layout === 'literature') built = literatureSections(topic, count, itemsPerSection, pointsEach);
  else built = generalSections(kind, count, itemsPerSection, pointsEach);

  const sections = built.sections;
  const totalPoints = sections.reduce((sum, section) => sum + section.items.length * section.pointsEach, 0);

  return {
    kindLabel: KIND_LABEL[kindOut],
    title: titleCaseTopic(topic) ? `${KIND_LABEL[kindOut]}: ${titleCaseTopic(topic)}` : KIND_LABEL[kindOut],
    subject: courseLabel || SUBJECT_TAG[key] || 'GENERAL ACADEMIC',
    subjectArea: subject || deriveSubject(topic),
    subjectKey: key,
    layout,
    directions: vibeOpenNoteDirections(controls),
    sections,
    extras: built.extras,
    totalPoints,
    answerKey: sections.flatMap((section) => (
      section.items.map(() => `${section.title} — key points vary; grade for claim + evidence + reasoning.`)
    )),
    source: 'offline'
  };
}

//
// --- AI path ----------------------------------------------------------------
//

export async function generateHandout({
  topic = '',
  kind = 'worksheet',
  preset = {},
  subject = '',
  subjectKey = null,
  courseLabel = '',
  controls = {}
} = {}) {
  // Second guard: agents never generate even if a caller forgot to pre-check.
  const check = screenPrompt(topic);
  if (!check.allowed) {
    return { blocked: true, rule: check.rule, reason: check.reason };
  }

  const key = subjectKey && LAYOUT_FOR_SUBJECT[subjectKey] ? subjectKey : subjectKeyFromCourse(courseLabel) || 'general';
  const safeKind = KIND_LABEL[kind] ? kind : 'worksheet';
  const layout = LAYOUT_FOR_SUBJECT[key] || 'general';
  const count = clampInt(preset.count, 1, 4, 3);
  const itemsPerSection = clampInt(preset.itemsPerSection, 2, 6, 3);
  const pointsEach = clampInt(preset.pointsEach ?? preset.suggestPoints ?? 2, 1, 10, 2);
  const safeTopic = String(topic || '').trim();

  const prompt = `
    You are generating a printable ${KIND_LABEL[safeKind]} for a retro high school teacher-simulator game.
    Course: ${courseLabel || 'a high school course'} (${SUBJECT_TAG[key]}).
    Topic: "${safeTopic.slice(0, 120)}". Difficulty: ${controls.difficulty || 'grade level'}.
    Layout requirement: ${layout} (history → primary-source quote + DBQ; math/chem/physics → formula box +
    show-your-work; biology → hypothesis/materials/procedure/observation table; english → annotated passage +
    theme/evidence; general → key terms + short answer).
    Structure: exactly ${count} sections, ${itemsPerSection} numbered items each. Classroom-safe, mildly dry teacher voice.
    Respond ONLY with raw JSON, no markdown:
    {"title":"... (max 60 chars)","directions":"1-2 sentences",
     "extras":{"sourceQuote":"","quoteSource":"","formulaBox":["",""],"annotatedPassage":"","passageSource":""},
     "sections":[{"title":"...","instructions":"one short line","items":[{"prompt":"...","lines":2}]}],
     "answerKey":["short suggested answer per item"]}
  `;

  const raw = await callGemini(prompt);
  const parsed = raw ? parseGeminiJson(raw) : null;

  const offlineFallback = buildOfflineHandout({ topic: safeTopic, kind: safeKind, count, itemsPerSection, pointsEach, subject, subjectKey: key, courseLabel, controls });

  if (parsed && Array.isArray(parsed.sections) && parsed.sections.length) {
    const sections = parsed.sections.slice(0, count).map((section) => ({
      title: String(section?.title || 'Practice').slice(0, 40),
      instructions: String(section?.instructions || 'Complete every item.').slice(0, 120),
      pointsEach,
      items: (Array.isArray(section?.items) ? section.items : [])
        .slice(0, itemsPerSection)
        .map((item) => ({
          prompt: String(item?.prompt || 'Respond below.').slice(0, 200),
          lines: clampInt(item?.lines, 0, 8, 2)
        }))
    })).filter((section) => section.items.length);

    if (sections.length) {
      const aiExtras = parsed.extras || {};
      const extras = { ...offlineFallback.extras };
      if (aiExtras.sourceQuote) extras.sourceQuote = String(aiExtras.sourceQuote).slice(0, 300);
      if (aiExtras.quoteSource) extras.quoteSource = String(aiExtras.quoteSource).slice(0, 120);
      if (Array.isArray(aiExtras.formulaBox) && aiExtras.formulaBox.length) extras.formulaBox = aiExtras.formulaBox.map((line) => String(line).slice(0, 60)).slice(0, 5);
      if (aiExtras.annotatedPassage) extras.annotatedPassage = String(aiExtras.annotatedPassage).slice(0, 500);
      if (aiExtras.passageSource) extras.passageSource = String(aiExtras.passageSource).slice(0, 120);

      const totalPoints = sections.reduce((sum, section) => sum + section.items.length * section.pointsEach, 0);
      return {
        blocked: false,
        doc: {
          kindLabel: KIND_LABEL[safeKind],
          title: String(parsed.title || offlineFallback.title).slice(0, 70),
          subject: courseLabel || offlineFallback.subject,
          subjectArea: subject || offlineFallback.subjectArea,
          subjectKey: key,
          layout,
          directions: String(parsed.directions || vibeOpenNoteDirections(controls)).slice(0, 240),
          sections,
          extras,
          totalPoints,
          answerKey: (Array.isArray(parsed.answerKey) ? parsed.answerKey : []).map((line) => String(line).slice(0, 200)),
          source: 'ai'
        }
      };
    }
  }

  return { blocked: false, doc: offlineFallback };
}
