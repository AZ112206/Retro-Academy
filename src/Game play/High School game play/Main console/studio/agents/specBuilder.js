// specBuilder.js — composes the actual paper (cream document) from the
// granular Assignment & Exam spec: MC / T-F / fill-in / FRQ / essay / bonus
// parts with live question numbering (PART I ... PART VI, BONUS), point
// weights per type, the hidden back-page FRQ, and subject-aware extras
// (formula boxes, primary sources, annotated passages). AI supplies better
// item wording when a key exists; deterministic banks fill everything else.

import { normalizeSpec, ROMAN, TYPE_META } from '../blueprint.js';
import { autoDistribution, allocatedPoints, varianceOf } from '../pointDistribution.js';
import { countItems } from '../blueprint.js';
import { normalizeRubric } from '../rubricModel.js';
import { extrasList, EXTRA_DEFAULT_POINTS } from '../blueprint.js';
import { extraTemplate, findExtraType } from '../subjectTypes.js';
import { SUBJECT_TAG, subjectKeyFromCourse } from '../courseModel.js';
import { FORMULA_BOX } from './handoutAgent.js';
import { callGemini, parseGeminiJson } from './geminiClient.js';
import { screenPrompt } from '../contentFilter.js';

import { getAIMode } from '../../../../../services/localLLM.js';

// Shown in the Studio chat panel instead of silent placeholder filler when
// the player runs AI: LOCAL but Ollama is unreachable / returns garbage.
export const OLLAMA_ERROR_TEXT = 'Could not reach Ollama at http://localhost:11434 — make sure the local AI model is running, then click Retry.';

const KIND_LABEL = { handout: 'WORKSHEET', quiz: 'QUIZ', hw: 'HOMEWORK' };

// Parts can stack past VI (hidden FRQ + scratch on a 7-section paper) —
// the drag list never prints "PART undefined".
const ROMAN_PARTS = [...ROMAN, 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

const topicText = (topic) => String(topic || '').trim();

// ---------------------------------------------------------------------------
// NEUTRAL placeable stems: every generated question is a blank the teacher
// overwrites (or fills with AI EDIT / AI MODIFY ALL). No topic is injected
// into any prompt — the AI assistant handles subject-appropriate drafting.
// ---------------------------------------------------------------------------

const PLACEHOLDER_BANK = {
  mc: ['Write your multiple-choice question stem here (answer choices below).'],
  tf: ['Write your true/false statement here.'],
  fill: ['Write the fill-in-the-blank sentence here (________ marks the blank).'],
  frq: ['Write your short-answer prompt here.'],
  multiPart: ['Write your multi-part problem here — parts (a), (b), (c).'],
  essay: ['Write your essay / DBQ prompt here (full paragraphs required).'],
  bonus: ['Write an optional bonus / trick question here.']
};



function bankItem(type) {
  const stems = PLACEHOLDER_BANK[type] || PLACEHOLDER_BANK.frq;
  const text = stems[0];
  if (type === 'tf') return { type: 'tf', prompt: `True or False: ${text}`, lines: 0 };
  return { type, prompt: text, lines: { fill: 1, frq: 4, essay: 12, bonus: 2 }[type] ?? 0 };
}

const NEUTRAL_CHOICE_OPTIONS = [
  'Write your choice here',
  'Write answer choice (B) here',
  'Write answer choice (C) here',
  'Write answer choice (D) here'
];

function bankOptions(choices) {
  return Array.from({ length: choices }, (_, ci) => (
    NEUTRAL_CHOICE_OPTIONS[ci % NEUTRAL_CHOICE_OPTIONS.length]
  ));
}

function numberedText(list, index) {
  const item = list?.[index];
  if (!item) return null;
  return typeof item === 'string' ? { prompt: item } : item;
}

/** Compose the parts + items from spec (+ any AI-supplied text caches). */
export function buildSpecDoc({
  topic = '',
  kind = 'quiz',
  subjectKey = 'general',
  courseLabel = '',
  controls = {},
  spec = {},
  caches = {},
  source = 'offline'
} = {}) {
  const s = normalizeSpec(spec);
  const text = topicText(topic, subjectKey);
  const key = subjectKey || subjectKeyFromCourse(courseLabel) || 'general';

  const extras = {};
  if (key === 'math' || key === 'chemistry' || key === 'physics') extras.formulaBox = FORMULA_BOX[key];

  let number = 0;
  const partStore = {};
  // Every typed part lands in partStore[typeKey]; the assembly loop below
  // then lays them out in the requested (or default) SECTION ORDER.
  const part = (typeKey, title, pointsList, items) => {
    if (!items.length) return;
    const perList = items.map((item, i) => item.points ?? pointsList[i] ?? 1);
    items.forEach((item, i) => { item.points = perList[i]; });
    const even = perList.every((value) => value === perList[0]);
    partStore[typeKey] = [...(partStore[typeKey] || []), {
      typeKey,
      label: String(title || typeKey).toUpperCase(),
      instructions: partInstructions(typeKey, s),
      items,
      pointsEach: perList[0],
      pointsLabel: even ? `${perList[0]} PT EACH` : `VARIED · ${allocatedPoints(perList)} PTS`
    }];
  };

  // AUTO (EVEN): weighted per-question distribution of the TOTAL POINTS cap;
  // CUSTOM: the per-type point-weight steppers. Rounding is exact.
  const auto = s.distribution === 'auto'
    ? autoDistribution({
      counts: { mc: s.mc, tf: s.tf, fill: s.fill, frq: s.frq + (s.hiddenFrq ? 1 : 0), essay: s.essay, bonus: s.bonus, multiPart: s.multiPart },
      total: s.totalPoints,
      weighted: true,
      extras: extrasList(s)
    })
    : null;
  const pointsFor = (type, i) => (s.distribution === 'auto' ? (auto.byType[type] || [])[i] ?? 1 : s.points[type]);
  const hiddenAutoPoints = s.distribution === 'auto' ? (auto.byType.frq || [])[s.frq] ?? Math.max(1, Math.round(s.totalPoints / Math.max(1, countItems(s)))) : s.points.frq;

  const pointsListFor = (type, count) => (s.distribution === 'auto' ? (auto.byType[type] || []) : Array.from({ length: count }, () => s.points[type]));
  const extraPointsFor = (typeId, count) => (s.distribution === 'auto' ? (auto.byType[typeId] || []) : Array.from({ length: count }, () => (findExtraType(typeId)?.ptsEach ?? EXTRA_DEFAULT_POINTS)));

  if (s.mc > 0) {
    part('mc', `MULTIPLE CHOICE — ANSWER ALL ${s.mc} (${s.mcChoices} CHOICES EACH)`, pointsListFor('mc', s.mc), Array.from({ length: s.mc }, (_, i) => {
      const cached = numberedText(caches.mc, i);
      const base = cached || bankItem('mc');
      return {
        type: 'mc',
        prompt: base.prompt,
        options: base.options || bankOptions(s.mcChoices),
        answer: base.answer ?? (i % s.mcChoices),
        lines: 0,
        points: pointsFor('mc', i)
      };
    }));
  }

  if (s.tf > 0) {
    part('tf', 'TRUE / FALSE — CIRCLE ONE', pointsListFor('tf', s.tf), Array.from({ length: s.tf }, (_, i) => {
      const cached = numberedText(caches.tf, i);
      const base = cached || bankItem('tf');
      return { type: 'tf', prompt: base.prompt, lines: 0, points: pointsFor('tf', i), truth: base.truth ?? (i % 2 === 0) };
    }));
  }

  if (s.fill > 0) {
    part('fill', 'FILL IN THE BLANK / TERMS', pointsListFor('fill', s.fill), Array.from({ length: s.fill }, (_, i) => {
      const cached = numberedText(caches.fill, i);
      const base = cached || bankItem('fill');
      return { type: 'fill', prompt: base.prompt, lines: base.lines ?? 1, points: pointsFor('fill', i) };
    }));
  }

  extrasList(s).forEach((entry) => {
    const meta = findExtraType(entry.typeId);
    const label = meta?.label || entry.typeId.toUpperCase();
    const list = Array.from({ length: entry.count }, (_, i) => ({
      type: 'extra',
      prompt: extraTemplate(entry.typeId, text, i),
      lines: meta?.pageWeight >= 0.4 ? 5 : 2,
      points: extraPointsFor(entry.typeId, entry.count)[i] ?? 5,
      extraType: entry.typeId
    }));
    part(entry.typeId, label, list.map((item) => item.points), list);
  });

  if (s.multiPart > 0) {
    part('multiPart', 'MULTI-PART / CHALLENGE PROBLEMS ((a)-(c) PARTS)', pointsListFor('multiPart', s.multiPart), Array.from({ length: s.multiPart }, (_, i) => {
      const cached = numberedText(caches.multiPart, i);
      const base = cached || bankItem('multiPart');
      return { type: 'multiPart', prompt: base.prompt, lines: 5, points: pointsFor('multiPart', i), isEssay: true };
    }));
  }

  if (s.frq > 0) {
    part('frq', 'FREE RESPONSE (SHORT ANSWER)', pointsListFor('frq', s.frq), Array.from({ length: s.frq }, (_, i) => {
      const cached = numberedText(caches.frq, i);
      const base = cached || bankItem('frq');
      return { type: 'frq', prompt: base.prompt, lines: base.lines ?? 4, points: pointsFor('frq', i) };
    }));
  }

  if (s.essay > 0) {
    const title = key === 'social'
      ? 'DOCUMENT-BASED ESSAY (DBQ)'
      : 'ESSAY PROMPTS — FULL PARAGRAPHS';
    part('essay', title, pointsListFor('essay', s.essay), Array.from({ length: s.essay }, (_, i) => {
      const cached = numberedText(caches.essay, i);
      const base = cached || bankItem('essay');
      return { type: 'essay', prompt: base.prompt, lines: base.lines ?? 12, points: pointsFor('essay', i), isEssay: true };
    }));
  }

  if (s.bonus > 0) {
    part('bonus', 'EXTRA CREDIT / BONUS — OPTIONAL', pointsListFor('bonus', s.bonus), Array.from({ length: s.bonus }, (_, i) => {
      const cached = numberedText(caches.bonus, i);
      const base = cached || bankItem('bonus');
      return { type: 'bonus', prompt: base.prompt, lines: base.lines ?? 2, points: pointsFor('bonus', i) };
    }));
  }

  if (s.hiddenFrq) {
    const hiddenPrompt = (caches.hidden && caches.hidden[0]?.prompt) || (text
      ? `THE HIDDEN BACK-PAGE QUESTION: ${text} — the one they thought they escaped. Prove you retained it, in 5+ sentences.`
      : 'THE HIDDEN BACK-PAGE QUESTION — the one they thought they escaped. Prove you retained it, in 5+ sentences.');
    partStore.hidden = [{
      typeKey: 'hidden',
      label: 'HIDDEN BACK-PAGE FRQ',
      instructions: 'SURPRISE. It was here the whole time. Flip over responsibly.',
      items: [{ type: 'frq', prompt: hiddenPrompt, lines: 6, points: hiddenAutoPoints, isHidden: true }],
      pointsEach: hiddenAutoPoints,
      pointsLabel: `${hiddenAutoPoints} PT EACH`
    }];
  }

  if (s.scratchWork) {
    partStore.scratch = [{
      typeKey: 'scratch',
      label: 'SCRATCH WORK',
      instructions: 'Everything else lived here. Show the chaos. Ungraded, unless the stapler judges.',
      items: [{ prompt: 'Scratch space — not for the graded pile. Let the pencil fly.', lines: 0, isScratch: true, points: 0 }],
      pointsEach: 0,
      pointsLabel: 'UNGRADED'
    }];
  }

  // SECTION ORDER — the assembled paper follows spec.sectionOrder (the drag
  // list); normalizeSpec already scrubs it to parts with count > 0, so the
  // drag list and the printed sections are always the exact same parts.
  const extraIds = extrasList(s).map((entry) => entry.typeId);
  const defaultOrder = ['mc', 'tf', 'fill', ...extraIds, 'multiPart', 'frq', 'essay', 'bonus', 'hidden', 'scratch'];
  const requested = Array.isArray(s.sectionOrder)
    ? s.sectionOrder.filter((key) => defaultOrder.includes(key) && Boolean(partStore[key]?.length))
    : [];
  const orderedKeys = requested.length ? [...requested, ...defaultOrder.filter((key) => !requested.includes(key))] : defaultOrder;

  const sections = orderedKeys.flatMap((key) => partStore[key] || []).map((entry, index) => {
    const count = entry.items.length;
    const first = number + 1;
    number += count;
    const range = count === 1 && (entry.typeKey === 'hidden' || entry.typeKey === 'scratch') ? `${number}` : `${first}–${number}`;
    return {
      typeKey: entry.typeKey,
      title: `PART ${ROMAN_PARTS[index]}: ${entry.label} (${range})`,
      instructions: entry.instructions,
      pointsLabel: entry.pointsLabel,
      pointsEach: entry.pointsEach,
      items: entry.items
    };
  });

  const directions = specDirections(s, controls);

  return {
    scratchWork: Boolean(s.scratchWork),
    scratchPages: s.scratchPages || 0,
    kindLabel: quizLabelFor(kind, s),
    topic: text,
    answerFormat: s.answerFormat,
    title: titleFor(kind, text, s),
    subject: courseLabel || SUBJECT_TAG[key] || 'GENERAL ACADEMIC',
    subjectKey: key,
    layout: key === 'social' ? 'dbq' : (key === 'english' ? 'literature' : (['math', 'chemistry', 'physics'].includes(key) ? 'problems' : 'general')),
    spec: s,
    timeLimit: s.timeLimit,
    directions,
    sections,
    extras,
    distribution: s.distribution,
    totalPoints: sections.reduce((sum, section) => sum + section.items.reduce((n, item) => n + (item.points ?? section.pointsEach), 0), 0),
    variance: varianceOf({
      totalPoints: sections.reduce((sum, section) => sum + section.items.reduce((n, item) => n + (item.points ?? section.pointsEach), 0), 0),
      itemPoints: sections.flatMap((section) => section.items.map((item) => item.points ?? section.pointsEach))
    }),
    totalItems: number,
    pageMode: s.pageMode === 'custom' ? 'custom' : 'auto',
    customPages: s.customPages ?? 1,
    blankHeader: s.blankHeader !== false,
    blankScratch: Boolean(s.blankScratch),
    rubric: Boolean(s.rubric),
    rubricData: s.rubric ? normalizeRubric(s.rubricData || {}) : null,
    answerKey: [],
    specDoc: true,
    source
  };
}

function titleFor(kind, text, spec = {}) {
  const label = quizLabelFor(kind, spec);
  return text ? `${label}: ${text}` : label;
}

// The QUIZ / TEST tool's PAPER KIND selector renames the paper. CUSTOM uses
// the name the teacher types (falls back to the generic QUIZ when empty).
const QUIZ_KIND_LABEL = { quiz: 'QUIZ', test: 'UNIT TEST', exam: 'EXAM', custom: 'QUIZ' };
function quizLabelFor(kind, spec = {}) {
  if (kind === 'quiz' && spec.quizKind === 'custom') {
    const named = String(spec.quizName || '').trim().toUpperCase();
    if (named) return named;
  }
  const meta = { ...KIND_LABEL, quiz: (spec.quizKind && QUIZ_KIND_LABEL[spec.quizKind]) || 'QUIZ' };
  return meta[kind] || 'QUIZ';
}

function partInstructions(type, s) {
  if (type === 'mc') return s.guessingPenalty
    ? `Wrong answers cost -0.25. ${s.answerFormat === 'circle' ? 'Circle' : 'Bubble'} the letter of your best guess.`
    : s.answerFormat === 'circle' ? 'Circle the letter of your choice.' : 'Bubble the letter clearly.';
  if (type === 'tf') return s.guessingPenalty ? '-0.25 per wrong circle. Only circle what you know.' : 'Circle T or F.';
  if (type === 'fill') return 'One word or term per blank. Spelling counts (mostly).';
  if (type === 'multiPart') return 'Every part letter counts — (a), (b), (c). No blank letters.';
  if (type === 'frq') return s.partialCredit ? 'Partial credit available — show the middle of your thinking.' : 'All-or-nothing. Complete answers only.';
  if (type === 'essay') return 'Claim + evidence + reasoning. The rubric was handed out AND is on the wall.';
  if (type === 'bonus') return 'Extra credit. Bragging rights.';
  return '';
}


function specDirections(s, controls = {}) {
  const lines = [
    `TIME LIMIT: ${s.timeLimit} MINUTES. The clock starts when the paper hits your desk.`,
    s.partialCredit ? 'Partial credit is real — show your steps.' : 'No partial credit. Complete answers only.',
    s.guessingPenalty ? 'Guessing penalty is ON (-0.25 per wrong answer).' : 'No guessing penalty.',
    {
      allowed: 'OPEN NOTE — binder out, phones away.',
      banned: 'CLOSED NOTE — eyes up.'
    }[controls.openNote || 'banned']
  ];
  if (s.doubleSided) lines.push('This sheet is double-sided. Yes, there is writing on the back.');
  return lines.join(' ');
}

// ---------------------------------------------------------------------------
// AI path — one call asks for classroom-safe item text per part, respecting
// the spec's exact counts. Falls back silently to the offline banks.
// ---------------------------------------------------------------------------

export async function generateSpecDoc({ topic = '', kind = 'quiz', subjectKey = 'general', courseLabel = '', controls = {}, spec = {}, existingCaches = {} } = {}) {
  const check = screenPrompt(topic);
  if (!check.allowed) return { blocked: true, rule: check.rule, reason: check.reason };

  const s = normalizeSpec(spec);
  const text = topicText(topic, subjectKey);
  const key = subjectKey || subjectKeyFromCourse(courseLabel) || 'general';

  const ask = (type, count, note) => (count > 0 ? `"${type}": [array of exactly ${count} objects: {"prompt":"student-facing text (max 30 words)"}${note}]` : null);
  const asks = [
    ask('mc', s.mc, ' plus each object needs "options":[n options as strings] and "answer":<0-based correct index>'),
    ask('tf', s.tf, ' plus each object needs "truth":true|false'),
    ask('fill', s.fill),
    ask('frq', s.frq),
    ask('multiPart', s.multiPart),
    ask('essay', s.essay),
    ask('bonus', s.bonus)
  ].filter(Boolean);

  if (!asks.length) {
    return { blocked: false, doc: buildSpecDoc({ topic, kind, subjectKey, courseLabel, controls, spec: s, caches: existingCaches, source: 'offline' }), caches: existingCaches };
  }

  const prompt = `
    You are writing the questions for a printable ${quizLabelFor(kind, s)} in a retro high school
    teacher-simulator game. Course: ${courseLabel || 'high school course'} (${SUBJECT_TAG[key]}).
    Topic: "${text.slice(0, 120)}". Difficulty: ${controls.difficulty || 'grade level'}. Vibe: ${controls.vibe || 'clean'}.
    Classroom-safe, mildly dry teacher voice.
    Generate these parts: ${asks.join(', ')}
    Respond ONLY with raw JSON, no markdown, keys exactly: mc, tf, fill, frq, multiPart, essay, bonus
    (omit any part with zero questions).
  `;

  const raw = await callGemini(prompt);
  const parsed = raw ? parseGeminiJson(raw) : null;
  if (getAIMode() === 'local' && !parsed) {
    // AI: LOCAL is on — dead transport or invalid JSON must SURFACE, never
    // silently swap in canned placeholder text.
    return {
      blocked: false,
      error: OLLAMA_ERROR_TEXT,
      doc: null,
      caches: existingCaches
    };
  }

  const caches = {};
  if (parsed && typeof parsed === 'object') {
    Object.keys(TYPE_META).forEach((type) => {
      const list = parsed[type];
      if (Array.isArray(list)) {
        caches[type] = list
          .filter((item) => item && typeof item.prompt === 'string')
          .map((item) => ({
            prompt: String(item.prompt).slice(0, 220),
            options: Array.isArray(item.options) ? item.options.map((o) => String(o).slice(0, 90)).slice(0, 6) : undefined,
            answer: Number.isFinite(Number(item.answer)) ? Math.max(0, Math.min(5, Number(item.answer))) : undefined,
            truth: typeof item.truth === 'boolean' ? item.truth : undefined
          }));
      }
    });
  }

  const merged = { ...existingCaches, ...caches };
  const doc = buildSpecDoc({ topic, kind, subjectKey, courseLabel, controls, spec: s, caches: merged, source: 'ai' });
  return { blocked: false, doc, caches: merged, source: doc.source };
}
