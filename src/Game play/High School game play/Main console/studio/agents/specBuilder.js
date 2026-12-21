// specBuilder.js — composes the actual paper (cream document) from the
// granular Assignment & Exam spec: MC / T-F / fill-in / FRQ / essay / bonus
// parts with live question numbering (PART I ... PART VI, BONUS), point
// weights per type, the hidden back-page FRQ, and subject-aware extras
// (formula boxes, primary sources, annotated passages). AI supplies better
// item wording when a key exists; deterministic banks fill everything else.

import { normalizeSpec, ROMAN, TYPE_META } from '../blueprint.js';
import { defaultTopicFor, SUBJECT_TAG, subjectKeyFromCourse } from '../courseModel.js';
import { FORMULA_BOX, SOURCE_QUOTES, FALLBACK_QUOTE, PASSAGES, FALLBACK_PASSAGE } from './handoutAgent.js';
import { callGemini, parseGeminiJson } from './geminiClient.js';
import { screenPrompt } from '../contentFilter.js';

const KIND_LABEL = { handout: 'WORKSHEET', quiz: 'QUIZ', hw: 'HOMEWORK' };

const topicText = (topic, subjectKey) => String(topic || '').trim() || defaultTopicFor(subjectKey || 'general');

// ---------------------------------------------------------------------------
// deterministic item banks (topic-aware, offline-first)
// ---------------------------------------------------------------------------

const mcBank = (topic) => [
  `Which statement best describes ${topic}?`,
  `Which example shows ${topic} in action?`,
  `Which option explains how ${topic} developed?`,
  `A student claims X about ${topic}. Which evidence supports it?`,
  `Which outcome follows directly from ${topic}?`,
  `Which pair belongs with ${topic}?`,
  `Which detail does NOT fit ${topic}?`,
  `Select the correct relationship between ${topic} and its effects.`
];
const tfStatements = (topic) => [
  `${topic} occurred before the events in the unit's next chapter.`,
  `${topic} affected only one region of the subject area we studied.`,
  `The causes of ${topic} were debated at the time it happened.`,
  `The textbook gives one clear definition of ${topic}.`,
  `Primary sources about ${topic} agree with each other completely.`
];
const fillStems = (topic) => [
  `The term for the main idea behind ${topic} is the __________.`,
  `The year/step in which ${topic} occurred is the __________.`,
  `A person or factor directly involved in ${topic}: __________.`,
  `The opposite (or contrast) of ${topic} is __________.`,
  `The effect of ${topic} that we listed in class: __________.`,
  `Vocabulary: the process name for ${topic} is the __________.`
];
const frqPrompts = (topic) => [
  `Explain ${topic} in your own words, then support it with one detail from class.`,
  `Trace the cause-and-effect chain behind ${topic}.`,
  `Compare two effects of ${topic}. Which mattered more, and why?`,
  `A classmate missed this lesson. Teach ${topic} back in 4–6 sentences.`,
  `Apply ${topic} to a situation outside class.`
];
const essayPrompts = (topic) => [
  `Using the document above AND at least two unit sources, argue whether ${topic} was a turning point. Cite evidence.`,
  `Defend or attack the claim that ${topic} shaped the rest of the unit. Evidence required, vague feelings graded zero.`
];
const bonusPrompts = (topic) => [
  `TRICK: Which of these is technically true about ${topic} but would fool everyone at lunch?`,
  `BONUS: Invent one exam question about ${topic} that would make me laugh and then make me grade it seriously.`
];

const bankFor = {
  mc: mcBank, tf: tfStatements, fill: fillStems, frq: frqPrompts, essay: essayPrompts, bonus: bonusPrompts
};

function bankItem(type, topic, i) {
  const bank = bankFor[type] || frqPrompts;
  const text = bank(String(topic), i % bank.length);
  if (type === 'tf') return { type: 'tf', prompt: `True or False: ${text}`, lines: 0 };
  return { type, prompt: text, lines: { fill: 1, frq: 4, essay: 12, bonus: 2 }[type] ?? 0 };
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
  const quote = SOURCE_QUOTES.find((entry) => entry.match.test(text)) || FALLBACK_QUOTE;
  const passage = PASSAGES.find((entry) => entry.match.test(text)) || FALLBACK_PASSAGE;
  if (key === 'social') { extras.sourceQuote = quote.quote; extras.quoteSource = quote.source; }
  if (key === 'english') { extras.annotatedPassage = passage.passage; extras.passageSource = passage.source; }

  let number = 0;
  const sections = [];

  const part = (type, title, per, items) => {
    if (!items.length) return;
    const first = number + 1;
    number += items.length;
    sections.push({
      title: `PART ${ROMAN[sections.length]}: ${title} (${first}–${number})`,
      instructions: partInstructions(type, s),
      pointsEach: per,
      items
    });
  };

  if (s.mc > 0) {
    part('mc', `MULTIPLE CHOICE — CHOOSE ${s.mcChoices}`, s.points.mc, Array.from({ length: s.mc }, (_, i) => {
      const cached = numberedText(caches.mc, i);
      const base = cached || bankItem('mc', text, i);
      return {
        type: 'mc',
        prompt: base.prompt,
        options: base.options || bankOptions(s.mcChoices, i, text),
        answer: base.answer ?? (i % s.mcChoices),
        lines: 0,
        points: s.points.mc
      };
    }));
  }

  if (s.tf > 0) {
    part('tf', 'TRUE / FALSE — CIRCLE ONE', s.points.tf, Array.from({ length: s.tf }, (_, i) => {
      const cached = numberedText(caches.tf, i);
      const base = cached || bankItem('tf', text, i);
      return { type: 'tf', prompt: base.prompt, lines: 0, points: s.points.tf, truth: base.truth ?? (i % 2 === 0) };
    }));
  }

  if (s.fill > 0) {
    part('fill', 'FILL IN THE BLANK / TERMS', s.points.fill, Array.from({ length: s.fill }, (_, i) => {
      const cached = numberedText(caches.fill, i);
      const base = cached || bankItem('fill', text, i);
      return { type: 'fill', prompt: base.prompt, lines: base.lines ?? 1, points: s.points.fill };
    }));
  }

  if (s.frq > 0) {
    part('frq', 'FREE RESPONSE (SHORT ANSWER)', s.points.frq, Array.from({ length: s.frq }, (_, i) => {
      const cached = numberedText(caches.frq, i);
      const base = cached || bankItem('frq', text, i);
      return { type: 'frq', prompt: base.prompt, lines: base.lines ?? 4, points: s.points.frq };
    }));
  }

  if (s.essay > 0) {
    const title = key === 'social'
      ? 'DOCUMENT-BASED ESSAY (DBQ) — USE THE SOURCES'
      : 'ESSAY PROMPTS — FULL PARAGRAPHS';
    part('essay', title, s.points.essay, Array.from({ length: s.essay }, (_, i) => {
      const cached = numberedText(caches.essay, i);
      const base = cached || bankItem('essay', text, i);
      return { type: 'essay', prompt: base.prompt, lines: base.lines ?? 12, points: s.points.essay, isEssay: true };
    }));
  }

  if (s.bonus > 0) {
    part('bonus', 'BONUS / TRICK QUESTIONS — OPTIONAL', s.points.bonus, Array.from({ length: s.bonus }, (_, i) => {
      const cached = numberedText(caches.bonus, i);
      const base = cached || bankItem('bonus', text, i);
      return { type: 'bonus', prompt: base.prompt, lines: base.lines ?? 2, points: s.points.bonus };
    }));
  }

  if (s.hiddenFrq) {
    const hiddenPrompt = (caches.hidden && caches.hidden[0]?.prompt) || `THE HIDDEN BACK-PAGE QUESTION: ${text} — the one they thought they escaped. Prove you retained it, in 5+ sentences.`;
    number += 1;
    sections.push({
      title: `PART ${ROMAN[sections.length]}: HIDDEN BACK-PAGE FRQ (${number})`,
      instructions: 'SURPRISE. It was here the whole time. Flip over responsibly.',
      pointsEach: s.points.frq,
      items: [{ type: 'frq', prompt: hiddenPrompt, lines: 6, points: s.points.frq, isHidden: true }]
    });
  }

  const directions = specDirections(s, controls);

  return {
    kindLabel: KIND_LABEL[kind] || 'QUIZ',
    title: titleFor(kind, text),
    subject: courseLabel || SUBJECT_TAG[key] || 'ACADEMIC COURSE',
    subjectKey: key,
    layout: key === 'social' ? 'dbq' : (key === 'english' ? 'literature' : (['math', 'chemistry', 'physics'].includes(key) ? 'problems' : 'general')),
    spec: s,
    timeLimit: s.timeLimit,
    directions,
    sections,
    extras,
    totalPoints: sections.reduce((sum, section) => sum + section.items.length * section.pointsEach, 0),
    totalItems: number,
    answerKey: [],
    specDoc: true,
    source
  };
}

function titleFor(kind, text) {
  const label = KIND_LABEL[kind] || 'QUIZ';
  return `${label}: ${text}`;
}

function partInstructions(type, s) {
  if (type === 'mc') return s.guessingPenalty ? 'Wrong answers cost -0.25. Guessing is math, not courage.' : 'Bubble clearly.';
  if (type === 'tf') return s.guessingPenalty ? '-0.25 per wrong circle. Only circle what you know.' : 'Circle T or F.';
  if (type === 'fill') return 'One word or term per blank. Spelling counts (mostly).';
  if (type === 'frq') return s.partialCredit ? 'Partial credit available — show the middle of your thinking.' : 'All-or-nothing. Complete answers only.';
  if (type === 'essay') return 'Claim + evidence + reasoning. The rubric was handed out AND is on the wall.';
  if (type === 'bonus') return 'Extra credit. Bragging rights.';
  return '';
}

function bankOptions(choices, i, text) {
  return Array.from({ length: choices }, (_, ci) => (
    ci === (i % choices)
      ? `The accurate account of ${text}`
      : ci === 1 ? 'Close, but one swapped fact' : ci === 2 ? 'A related but different concept' : 'Sounds scholarly, means nothing'
  ));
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
    ask('essay', s.essay),
    ask('bonus', s.bonus)
  ].filter(Boolean);

  if (!asks.length) {
    return { blocked: false, doc: buildSpecDoc({ topic, kind, subjectKey, courseLabel, controls, spec: s, caches: existingCaches, source: 'offline' }), caches: existingCaches };
  }

  const prompt = `
    You are writing the questions for a printable ${KIND_LABEL[kind] || 'QUIZ'} in a retro high school
    teacher-simulator game. Course: ${courseLabel || 'high school course'} (${SUBJECT_TAG[key]}).
    Topic: "${text.slice(0, 120)}". Difficulty: ${controls.difficulty || 'grade level'}. Vibe: ${controls.vibe || 'clean'}.
    Classroom-safe, mildly dry teacher voice.
    Generate these parts: ${asks.join(', ')}
    Respond ONLY with raw JSON, no markdown, keys exactly: mc, tf, fill, frq, essay, bonus
    (omit any part with zero questions).
  `;

  const raw = await callGemini(prompt);
  const parsed = raw ? parseGeminiJson(raw) : null;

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
