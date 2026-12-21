// subjectTypes.js — broad CORE item types (available to every class) plus
// SUBJECT-EXCLUSIVE item types for the Quiz/HW/Handout spec builders. Each
// type carries its generation template, minutes, page weight and AUTO weight
// so it rides the exact-count engine, pagination, cost meter and points math.

export const CORE_EXTRA_TYPES = [
  { id: 'vocabMatching', label: 'VOCAB LIST / MATCHING', minutes: 1.2, pageWeight: 0.12, weight: 1.5, ptsEach: 3 },
  { id: 'bellRinger', label: 'BELL RINGER / EXIT TICKET PROMPT', minutes: 2, pageWeight: 0.16, weight: 1.5, ptsEach: 4 }
];

export const SUBJECT_EXTRA_TYPES = {
  social: [
    { id: 'dbqSource', label: 'PRIMARY SOURCE DBQ', minutes: 6, pageWeight: 0.5, weight: 4, ptsEach: 10 },
    { id: 'mapTimeline', label: 'MAP / TIMELINE LABELING', minutes: 3, pageWeight: 0.3, weight: 2.5, ptsEach: 6 },
    { id: 'causeEffect', label: 'CAUSE-AND-EFFECT CHAIN', minutes: 4, pageWeight: 0.3, weight: 2.5, ptsEach: 6 },
    { id: 'reliability', label: 'SOURCE RELIABILITY CHECK', minutes: 3, pageWeight: 0.2, weight: 2, ptsEach: 5 }
  ],
  math: [
    { id: 'proof', label: 'SHOW-YOUR-WORK PROOF', minutes: 6, pageWeight: 0.45, weight: 4, ptsEach: 10 },
    { id: 'graphing', label: 'GRAPHING / COORDINATE GRID', minutes: 4, pageWeight: 0.35, weight: 3, ptsEach: 8 },
    { id: 'multiStep', label: 'MULTI-STEP EQUATION', minutes: 4, pageWeight: 0.3, weight: 3, ptsEach: 8 },
    { id: 'wordProblem', label: 'WORD PROBLEM', minutes: 4, pageWeight: 0.28, weight: 3, ptsEach: 8 },
    { id: 'errorAnalysis', label: 'ERROR ANALYSIS', minutes: 3, pageWeight: 0.2, weight: 2, ptsEach: 5 }
  ],
  science: [
    { id: 'labData', label: 'LAB DATA TABLE ANALYSIS', minutes: 5, pageWeight: 0.45, weight: 4, ptsEach: 10 },
    { id: 'hypothesis', label: 'HYPOTHESIS & VARIABLES', minutes: 3, pageWeight: 0.2, weight: 2.5, ptsEach: 6 },
    { id: 'diagramLabel', label: 'DIAGRAM LABELING', minutes: 3, pageWeight: 0.3, weight: 2.5, ptsEach: 6 },
    { id: 'conversion', label: 'UNIT CONVERSION / CALCULATIONS', minutes: 4, pageWeight: 0.25, weight: 3, ptsEach: 8 }
  ],
  english: [
    { id: 'annotation', label: 'PASSAGE ANNOTATION', minutes: 5, pageWeight: 0.4, weight: 3.5, ptsEach: 9 },
    { id: 'closeRead', label: 'CLOSE-READING QUOTE ANALYSIS', minutes: 4, pageWeight: 0.3, weight: 3, ptsEach: 8 },
    { id: 'thesis', label: 'THESIS STATEMENT CHECK', minutes: 3, pageWeight: 0.18, weight: 2.5, ptsEach: 6 },
    { id: 'grammarEdit', label: 'GRAMMAR / SENTENCE EDIT', minutes: 3, pageWeight: 0.2, weight: 2, ptsEach: 5 },
    { id: 'vocabContext', label: 'VOCABULARY IN CONTEXT', minutes: 2, pageWeight: 0.12, weight: 1.5, ptsEach: 3 }
  ],
  worldlang: [
    { id: 'translation', label: 'TRANSLATION (EN ↔ TARGET)', minutes: 3, pageWeight: 0.2, weight: 2.5, ptsEach: 6 },
    { id: 'conjugation', label: 'CONJUGATION TABLE', minutes: 4, pageWeight: 0.25, weight: 3, ptsEach: 8 },
    { id: 'dialogue', label: 'DIALOGUE COMPLETION', minutes: 3, pageWeight: 0.2, weight: 2.5, ptsEach: 6 },
    { id: 'listening', label: 'LISTENING COMPREHENSION PROMPT', minutes: 3, pageWeight: 0.18, weight: 2, ptsEach: 5 }
  ],
  general: [] // arts/electives fall back to the core set
};

// courseModel subject keys that are sciences (physics/chemistry map here too)
export const SUBJECT_FAMILY = {
  social: 'social', math: 'math', science: 'science', biology: 'science',
  chemistry: 'science', physics: 'science', english: 'english', worldlang: 'worldlang', general: 'general'
};

export function extraTypesFor(subjectKey) {
  const family = SUBJECT_FAMILY[subjectKey] || 'general';
  return SUBJECT_EXTRA_TYPES[family] || [];
}

export function findExtraType(typeId) {
  for (const list of Object.values(SUBJECT_EXTRA_TYPES)) {
    const found = list.find((entry) => entry.id === typeId);
    if (found) return found;
  }
  return CORE_EXTRA_TYPES.find((entry) => entry.id === typeId) || null;
}

// ---------------------------------------------------------------------------
// item templates (topic-aware, deterministic)
// ---------------------------------------------------------------------------

const TEMPLATES = {
  // NEUTRAL scaffolding: every item starts blank — the teacher types over it,
  // or AI EDIT / AI MODIFY ALL drafts subject-appropriate content.
  vocabMatching: (topic, i) => `MATCH ${i + 1}: write the term → definition pair here.`,
  bellRinger: (topic, i) => `BELL RINGER ${i + 1}: write the 90-second warm-up prompt here.`,
  dbqSource: (topic, i) => `DBQ ${i + 1}: write your evidence-based prompt here.`,
  mapTimeline: (topic, i) => `TIMELINE ${i + 1}: write the events/dates to sequence here.`,
  causeEffect: (topic, i) => `CHAIN ${i + 1}: write the cause → effect → consequence prompt here.`,
  reliability: (topic, i) => `RELIABILITY ${i + 1}: write the source-rating task here.`,
  proof: (topic, i) => `PROOF ${i + 1}: write the problem here (all steps required).`,
  graphing: (topic, i) => `GRAPH ${i + 1}: write the plotting task here (axes labeled).`,
  multiStep: (topic, i) => `EQUATION ${i + 1}: write the equation / variable to solve here.`,
  wordProblem: (topic, i) => `WORD PROBLEM ${i + 1}: write the story problem here (units required).`,
  errorAnalysis: (topic, i) => `ERROR ANALYSIS ${i + 1}: paste the work to analyze here.`,
  labData: (topic, i) => `DATA ${i + 1}: write the table-analysis task here.`,
  hypothesis: (topic, i) => `VARIABLES ${i + 1}: write the variables-identification prompt here.`,
  diagramLabel: (topic, i) => `DIAGRAM ${i + 1}: attach your figure — students label parts A–D.`,
  conversion: (topic, i) => `CONVERSION ${i + 1}: write the units-conversion task here.`,
  annotation: (topic, i) => `ANNOTATE ${i + 1}: write the passage / task to annotate here.`,
  closeRead: (topic, i) => `CLOSE READ ${i + 1}: write the quote-analysis prompt here.`,
  thesis: (topic, i) => `THESIS ${i + 1}: write the rating / rewrite prompt here.`,
  grammarEdit: (topic, i) => `EDIT ${i + 1}: write the sentence to correct here.`,
  vocabContext: (topic, i) => `VOCAB ${i + 1}: write the context word + sentence here.`,
  translation: (topic, i) => `TRANSLATE ${i + 1}: write the sentence to translate here.`,
  conjugation: (topic, i) => `CONJUGATE ${i + 1}: write the verb + tense table task here.`,
  dialogue: (topic, i) => `DIALOGUE ${i + 1}: write the exchange to complete here.`,
  listening: (topic, i) => `LISTENING ${i + 1}: write the audio prompt here.`
};

export function extraTemplate(typeId, topic, i) {
  const fn = TEMPLATES[typeId];
  return fn ? fn(String(topic || 'the unit'), i) : `ITEM ${i + 1}: write your item here.`;
}
