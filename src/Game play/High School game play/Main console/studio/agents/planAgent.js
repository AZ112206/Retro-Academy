// planAgent.js — the Studio AI agent's PLAN mode. Turns a freeform prompt
// into a structured, EDITABLE blueprint ({ title, type, mode, totalPoints,
// itemCount, items }) that APPROVE & BUILD converts into an exact specPatch —
// the strict 1:1 item/point locks live in the builders, so the blueprint only
// shapes their inputs. LOCAL AI via localLLM.generateJSON; offline = a fully
// deterministic fallback plan parsed right out of the prompt's own wording.
// Pure + testable.

import { generateJSON, getAIMode, getLocalModel } from '../../../../../services/localLLM.js';
import { defaultTopicFor } from '../courseModel.js';

export const PLAN_TYPES = ['quiz', 'hw', 'handout', 'slides'];
export const PLAN_MODES = ['PAPER', 'DIGITAL'];

const TYPE_LABEL = { quiz: 'QUIZ / TEST', hw: 'HOMEWORK', handout: 'HANDOUT / DOC', slides: 'SLIDES DECK' };

// keyword routers — deterministic, no AI required
const TYPE_KEYWORDS = [
  ['slides', /slide|deck|visual|projector|presentation/i],
  ['quiz', /quiz|test|exam|assessment|pop quiz|final|midterm/i],
  ['handout', /handout|worksheet|guided note|packet|cornell|dbq|reference sheet|lab sheet|doc\b/i],
  ['hw', /homework|\bhw\b|drill|practice set|worksheet practice|problem set|take-home/i]
];

/** Deterministic tool classification from the prompt's own wording. */
export function classifyTool(prompt) {
  for (const [type, matcher] of TYPE_KEYWORDS) {
    if (matcher.test(String(prompt || ''))) return type;
  }
  return 'quiz'; // the studio's default forge
}

function intFromPrompt(prompt) {
  const text = String(prompt || '');
  const patterns = [
    /(\d+)\s*[- ]?question/i, /(\d+)\s*[- ]?item/i, /(\d+)\s*[- ]?problem/i,
    /(\d+)\s*questions?\b/i, /(\d+)\s*problems?\b/i, /(\d+)\s*slides?\b/i,
    /(\d+)\s*q\b/i, /([a-z-]+)\s*[- ]?question/i
  ];
  const words = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20 };
  for (const pattern of patterns) {
    const match = pattern.exec(text);
    if (match) {
      const raw = match[1];
      if (words[raw.toLowerCase()]) return words[raw.toLowerCase()];
      const n = Math.round(Number(raw));
      if (Number.isFinite(n) && n > 0) return Math.min(200, n);
    }
  }
  return 5;
}

function titleFromPrompt(prompt, toolType, topic) {
  const words = String(prompt || '').replace(/^(make|create|build|write|generate)\s+(me\s+)?(a|an|the)?\s*/i, '').trim();
  const cleaned = words.replace(/\s+/g, ' ').slice(0, 40) || topic;
  const prefix = { quiz: 'Quiz', hw: 'HW', handout: 'Handout', slides: 'Visual Deck' }[toolType] || 'Material';
  return `${prefix}: ${cleaned}`;
}

// per-type default item shapes for the DETERMINISTIC offline plan
const DEFAULT_ITEM_KINDS = {
  quiz: ['mc', 'mc', 'mc', 'tf', 'frq'],
  hw: ['drill', 'drill', 'drill', 'drill', 'reflection'],
  handout: ['vocab', 'fill', 'check-in', 'prompt', 'prompt'],
  slides: ['slide', 'slide', 'slide', 'slide', 'slide']
};

const KIND_POINTS = { mc: 2, tf: 1, fill: 2, frq: 8, essay: 20, bonus: 3, multi: 8, drill: 2, reflection: 5, vocab: 3, fillnote: 2, 'check-in': 3, prompt: 4, slide: 0 };

/** Build one plan item with an even share of the plan's TOTAL points. */
function seedItem(index, kind, topic, perItemPoints) {
  const label = String(topic || 'the topic');
  return {
    number: index + 1,
    kind,
    topic: label,
    points: KIND_POINTS[kind] ?? perItemPoints,
    notes: ''
  };
}

/** DETERMINISTIC offline plan — no network, no AI needed. */
export function offlinePlanFor({ prompt = '', toolKey = null, subjectKey = 'general' } = {}) {
  const type = PLAN_TYPES.includes(toolKey) ? toolKey : classifyTool(prompt);
  const count = type === 'slides' ? Math.max(1, intFromPrompt(prompt)) : Math.max(1, intFromPrompt(prompt) || 5);
  const digital = /digital|portal|online submission/i.test(String(prompt || ''));
  const kinds = DEFAULT_ITEM_KINDS[type] || DEFAULT_ITEM_KINDS.quiz;
  const items = Array.from({ length: count }, (_, index) => seedItem(index, kinds[index % kinds.length], defaultTopicFor(subjectKey), 5));
  const totalPoints = type === 'slides' ? 0 : items.reduce((sum, item) => sum + item.points, 0);
  return {
    title: titleFromPrompt(prompt, type, defaultTopicFor(subjectKey)),
    type,
    mode: digital ? 'DIGITAL' : 'PAPER',
    difficulty: /hard|brutal|trick|difficult/i.test(String(prompt || '')) ? 'BRUTAL' : 'GRADE LEVEL',
    totalPoints,
    itemCount: count,
    items,
    source: 'offline'
  };
}

/** LOCAL AI plan (only called in AI: LOCAL mode) → same shape. */
export async function aiPlanFor(prompt, toolKey = null) {
  const fallback = () => offlinePlanFor({ prompt, toolKey });
  const result = await generateJSON({
    system: 'You blueprint printable classroom material for a retro high-school teacher simulator. Follow the requested structure EXACTLY; counts must match.',
    prompt: `Freeform request: "${String(prompt).slice(0, 240)}"
Blueprint as strict JSON only:
{"title": "short paper title", "type": "quiz|hw|handout|slides", "mode": "PAPER|DIGITAL", "difficulty": "GRADE LEVEL|STANDARD|HONORS|BRUTAL", "totalPoints": n, "itemCount": n, "items": [{"number": 1, "kind": "mc|tf|fill|frq|essay|bonus|multi|drill|reflection|vocab|fill-blank|check-in|prompt|slide", "topic": "what item N covers", "points": p, "notes": "teacher notes", , ...}] — items.length MUST equal itemCount. For slides use kind "slide" and 0 points.`,
    temperature: 0.6,
    fallback
  });
  if (!result || typeof result !== 'object' || !Array.isArray(result.items) || !result.items.length) return fallback();
  const type = PLAN_TYPES.includes(result.type) ? result.type : classifyTool(prompt);
  const items = result.items.slice(0, 200).map((item, index) => ({
    number: Math.round(Number(item?.number)) || index + 1,
    kind: String(item?.kind || '').trim().toLowerCase() || (DEFAULT_ITEM_KINDS[type][index % DEFAULT_ITEM_KINDS[type].length]),
    topic: String(item?.topic || '').trim().slice(0, 80),
    points: Math.max(0, Math.round(Number(item?.points)) || 0),
    notes: String(item?.notes || '').trim().slice(0, 100)
  }));
  return {
    title: String(result.title || titleFromPrompt(prompt, type, defaultTopicFor('general'))).trim().slice(0, 60),
    type,
    mode: PLAN_MODES.includes(result.mode) ? result.mode : 'PAPER',
    difficulty: String(result.difficulty || 'GRADE LEVEL').trim().slice(0, 16).toUpperCase(),
    totalPoints: Math.max(0, Math.min(1000, Math.round(Number(result.totalPoints)) || items.reduce((sum, item) => sum + item.points, 0))),
    itemCount: items.length,
    items,
    source: 'ai'
  };
}

/** The studio AI agent entry: AI plan in LOCAL mode, deterministic offline otherwise. */
export async function buildPlan({ prompt = '', toolKey = null, subjectKey = 'general' } = {}) {
  if (getAIMode() === 'local') return aiPlanFor(prompt, toolKey);
  return offlinePlanFor({ prompt, toolKey, subjectKey });
}

/** Follow-up refinement: the same pass with the prior plan folded in. */
export async function refinePlan({ prompt = '', plan = null } = {}) {
  const priorNotes = (plan?.items || []).map((item) => `#${item.number} ${item.kind}${item.notes ? ` (${item.notes})` : ''}`).join('; ');
  if (getAIMode() === 'local') {
    return aiPlanFor(`${prompt} — revise the existing blueprint: ${priorNotes}`, plan?.type || null);
  }
  // offline refine: apply the obvious numeric/kind tweaks deterministically
  const revised = offlinePlanFor({ prompt, toolKey: plan?.type || null, subjectKey: plan?.type === undefined ? 'general' : undefined });
  return { ...plan, ...revised, items: revised.items, source: 'offline' };
}

/**
 * PLAN → specPatch: exact counters for the target tool so the builders run
 * their strict 1:1 locks on the teacher-approved shape. Pure.
 */
export function applyPlanToSpec(plan = {}) {
  const type = PLAN_TYPES.includes(plan.type) ? plan.type : 'quiz';
  const tally = { mc: 0, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, multi: 0, drill: 0, reflection: 0, vocab: 0, fillblank: 0, 'check-in': 0, prompt: 0, slide: 0 };
  let pointsSum = 0;
  (plan.items || []).forEach((item) => {
    const kind = String(item.kind || '').toLowerCase();
    const key = kind.includes('multi') || kind.includes('challenge') ? 'multi'
      : kind.includes('multiple') || kind === 'mc' ? 'mc'
      : kind.includes('true') || kind === 'tf' ? 'tf'
      : kind.includes('fill') && type === 'quiz' ? 'fill'
      : kind.includes('short') || kind === 'frq' ? 'frq'
      : kind.includes('essay') || kind.includes('dbq') ? 'essay'
      : kind.includes('bonus') ? 'bonus'
      : kind.includes('vocab') || kind.includes('term') ? 'vocab'
      : kind.includes('blank') && type === 'handout' ? 'fillblank'
      : kind.includes('check') || kind.includes('practice') ? 'check-in'
      : kind.includes('drill') || kind.includes('problem') ? 'drill'
      : kind.includes('reflection') ? 'reflection'
      : kind.includes('prompt') || kind.includes('discuss') ? 'prompt'
      : kind.includes('slide') ? 'slide'
      : type === 'quiz' ? 'mc' : type === 'hw' ? 'drill' : 'check-in';
    tally[key] += 1;
    pointsSum += Math.max(0, Math.round(Number(item.points)) || 0);
  });

  const totalPoints = Math.max(1, Math.min(1000, Math.round(Number(plan.totalPoints)) || Math.max(1, pointsSum)));

  if (type === 'quiz') {
    return {
      toolKey: 'quiz',
      patch: {
        mc: tally.mc, tf: tally.tf, fill: tally.fill, frq: tally.frq,
        essay: tally.essay, bonus: tally.bonus, multiPart: tally.multi,
        quizKind: 'custom', totalPoints, distribution: 'auto',
        extraCounts: {}, hiddenFrq: false, rubric: false, rubricData: null
      }
    };
  }
  if (type === 'hw') {
    return {
      toolKey: 'hw',
      patch: {
        drills: tally.drill, reflections: tally.reflection + (tally.frq || 0), multiPart: tally.multi,
        bonus: tally.bonus, readingPages: 0,
        submission: plan.mode === 'DIGITAL' ? 'digital' : 'paper',
        workKind: 'custom', totalPoints, distribution: 'auto',
        rubric: false, rubricData: null
      }
    };
  }
  if (type === 'handout') {
    return {
      toolKey: 'handout',
      patch: {
        keyTerms: tally.vocab, fillBlanks: tally.fillblank + (tally.fill || 0),
        practice: tally['check-in'] + (tally.mc || 0), prompts: tally.prompt + (tally.essay || 0),
        bonus: tally.bonus, extraCredit: tally.bonus > 0,
        ungraded: false, totalPoints, distribution: 'auto',
        rubric: false, rubricData: null
      }
    };
  }
  return {
    toolKey: 'slides',
    patch: {
      slideCount: Math.max(1, Math.min(40, tally.slide || plan.itemCount || 5)),
      printHandout: plan.mode === 'PAPER'
    }
  };
}

/** The bar's status label — AI: LOCAL (model) | AI: OFFLINE (Deterministic). */
export function studioAIBadge() {
  return getAIMode() === 'local' ? `AI: LOCAL (${getLocalModel()})` : 'AI: OFFLINE (Deterministic)';
}
