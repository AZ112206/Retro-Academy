// index.js — public entry point for the textbookAgent. Resolves natural teacher
// queries against the active textbook through the shared Ollama client
// (localLLM.js) with three explicit modes:
//   CHAT — open conversation, warm replies, last ~6 turns of history, casual
//          greetings answered locally with no network call.
//   PLAN — timed 4-step lesson plan card grounded in one real section.
//   ACT  — grounded quiz questions, formulas, or figure ids from one section.
// Every mode validates against the real textbook.json and falls back cleanly to
// deterministic offline builders. Never throws; never invents section ids.

import { getAIMode, generateRaw } from '../../localLLM.js';
import {
  systemPrompt,
  buildSearchPrompt,
  askSystemPrompt,
  questionsSystemPrompt,
  chatSystemPrompt,
  planSystemPrompt,
  buildAnswerPrompt,
  buildQuestionsPrompt,
  buildChatPrompt,
  buildPlanPrompt
} from './prompts.js';
import {
  buildSectionIndex,
  parseJSONReply,
  sanitizeSectionMatch,
  keywordSectionMatch,
  keywordTopicMatch,
  residualTopicTokens,
  emptyMatch,
  wantsQuestions,
  wantsPlan,
  wantsFormula,
  wantsFigure,
  casualReply,
  requestedQuestionCount,
  requestedDuration,
  sanitizeQuestions,
  sanitizePlan,
  sanitizeSectionFormulas,
  sanitizeSectionFigureIds,
  offlineAnswer,
  offlineQuestions,
  offlinePlan,
  findTextbookSectionById
} from './validator.js';

const SEARCH_TIMEOUT_MS = 6000;
const ANSWER_TIMEOUT_MS = 10000;
const QUESTION_TIMEOUT_MS = 15000;
const CHAT_TIMEOUT_MS = 12000;
const ACTIVE_REF_RE = /\b(this|current|active|open)\s+(section|chapter|page|topic)\b/i;
// Strong school-structure words: these mean the query is about class content.
const COURSE_HINT_RE = /\b(section|sections|chapter|chapters|unit|units|lesson|lessons|curriculum|syllabus|textbook|worksheet|homework|quiz|quizzes|test|tests|exam|exams|mcq|formula|formulas|equation|equations|diagram|diagrams|figure|figures|graph|graphs|recap|vocab|vocabulary|concept|concepts|student|students|classroom|class|period|grade|slide|slides|handout|doc)\b/i;
// Follow-up words that point back at the previous turn (for example "explain it more simply").
const CONTINUATION_RE = /\b(it|simpler|simplify|rephrase|elaborate|summarize|summarise|again|example|examples|those|them|more\s+detail|more\s+simply)\b/i;
const SHORT_FOLLOWUP_RE = /^(why|how|why\s+not|really|and|so|then|what\s+about\s+it)\b[\s!.,?]*$/i;

function cleanInline(value, max = 400) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

/** Resolve the explicit mode, or infer it for legacy callers (auto). */
export function resolveAskMode(mode, query = '') {
  const explicit = String(mode ?? '').trim().toLowerCase();
  if (explicit === 'chat' || explicit === 'plan' || explicit === 'act') return explicit;
  if (wantsPlan(query)) return 'plan';
  if (wantsQuestions(query)) return 'act';
  return 'chat';
}

function baseResult(mode, questionIntent = false) {
  return {
    mode,
    sectionId: null,
    matchedSectionIds: [],
    reason: '',
    answer: '',
    questions: [],
    formulas: [],
    figureIds: [],
    plan: null,
    questionIntent,
    source: 'fallback'
  };
}

/**
 * Find the best real textbook section for a natural search query.
 * Returns { sectionId, matchedSectionIds, reason, source: 'llm' | 'fallback' }.
 */
export async function findTextbookSection({ query = '', textbook = null, signal = null } = {}) {
  const cleanQuery = String(query ?? '').replace(/\s+/g, ' ').trim();
  const index = buildSectionIndex(textbook);
  if (!cleanQuery || !index.length) return { ...emptyMatch(), source: 'fallback' };

  // Never ask the model to route a query with no real keyword overlap: a small
  // model will always pick some section (for example Ohm's Law) even for
  // "what is the capital of France?".
  const keyword = keywordSectionMatch({ query: cleanQuery, textbook });
  if (!keyword.sectionId) return { ...keyword, source: 'fallback' };

  if (getAIMode() !== 'local') {
    return { ...keyword, source: 'fallback' };
  }

  let raw = null;
  try {
    raw = await generateRaw({
      system: systemPrompt(),
      prompt: buildSearchPrompt({ query: cleanQuery, sections: index }),
      temperature: 0.1,
      json: true,
      timeoutMs: SEARCH_TIMEOUT_MS,
      signal
    });
  } catch {
    // fall back to keyword match when the local model is unreachable
  }

  if (raw?.ok) {
    const parsed = parseJSONReply(raw.text);
    const clean = parsed ? sanitizeSectionMatch(parsed, { textbook }) : null;
    // Accept the model's pick only when it is one of the plausible keyword
    // sections. Anything else is a hallucinated redirect.
    if (clean && keyword.matchedSectionIds.includes(clean.sectionId)) {
      return { ...clean, source: 'llm' };
    }
  }

  return { ...keyword, source: 'fallback' };
}

async function routeSection({ query, textbook, activeSection, prefersActive, signal }) {
  if (prefersActive && activeSection) {
    const keyword = keywordSectionMatch({ query, textbook });
    const runnerIds = keyword.matchedSectionIds.filter((id) => (
      id !== activeSection.id && Boolean(findTextbookSectionById(textbook, id))
    ));
    return {
      sectionId: activeSection.id,
      matchedSectionIds: [activeSection.id, ...runnerIds],
      reason: `Using the active section: Sec. ${activeSection.sectionNumber} — ${activeSection.title}.`,
      source: 'fallback'
    };
  }
  // No section preference: route by the query alone. A no-match stays empty so
  // non-course queries never get redirected to whatever section is open.
  return findTextbookSection({ query, textbook, signal });
}

async function generateLlmAnswer({ query, section, signal }) {
  if (getAIMode() !== 'local' || !section) return '';
  let raw = null;
  try {
    raw = await generateRaw({
      system: askSystemPrompt(),
      prompt: buildAnswerPrompt({ query, section }),
      temperature: 0.1,
      json: true,
      timeoutMs: ANSWER_TIMEOUT_MS,
      signal
    });
  } catch {
    // unreachable model -> offline answer
  }
  if (!raw?.ok) return '';
  const parsed = parseJSONReply(raw.text);
  return cleanInline(parsed?.answer ?? parsed?.response ?? parsed?.text ?? '', 360);
}

async function generateLlmChat({ query, section, history, signal }) {
  if (getAIMode() !== 'local') return '';
  let raw = null;
  try {
    raw = await generateRaw({
      system: chatSystemPrompt(),
      prompt: buildChatPrompt({ query, section, history }),
      temperature: 0.5,
      json: true,
      timeoutMs: CHAT_TIMEOUT_MS,
      signal
    });
  } catch {
    // unreachable model -> offline chat reply
  }
  if (!raw?.ok) return '';
  const parsed = parseJSONReply(raw.text);
  return cleanInline(parsed?.reply ?? parsed?.answer ?? parsed?.response ?? parsed?.text ?? '', 420);
}

async function generateLlmQuestions({ query, section, count, subject, textbook, signal }) {
  if (getAIMode() !== 'local' || !section) return null;
  let raw = null;
  try {
    raw = await generateRaw({
      system: questionsSystemPrompt(),
      prompt: buildQuestionsPrompt({ query, section, count, subject }),
      temperature: 0.3,
      json: true,
      timeoutMs: QUESTION_TIMEOUT_MS,
      signal
    });
  } catch {
    // unreachable model -> offline questions
  }
  if (!raw?.ok) return null;
  const parsed = parseJSONReply(raw.text);
  const list = Array.isArray(parsed?.questions)
    ? parsed.questions
    : (parsed && typeof parsed.prompt === 'string' ? [parsed] : []);
  const clean = sanitizeQuestions(list, {
    textbook,
    subject,
    defaultSectionId: section.id,
    limit: count
  });
  return clean.length ? clean : null;
}

async function generateLlmPlan({ query, section, duration, textbook, signal }) {
  if (getAIMode() !== 'local' || !section) return null;
  let raw = null;
  try {
    raw = await generateRaw({
      system: planSystemPrompt(),
      prompt: buildPlanPrompt({ query, section, duration }),
      temperature: 0.3,
      json: true,
      timeoutMs: QUESTION_TIMEOUT_MS,
      signal
    });
  } catch {
    // unreachable model -> offline plan
  }
  if (!raw?.ok) return null;
  const parsed = parseJSONReply(raw.text);
  if (!parsed) return null;
  return sanitizePlan(parsed, { textbook, fallbackSectionId: section.id, duration });
}

function buildTranscript(history) {
  return (Array.isArray(history) ? history : [])
    .map((message) => ({
      role: message?.role === 'assistant' ? 'assistant' : 'user',
      content: cleanInline(message?.content ?? message?.text ?? '', 400)
    }))
    .filter((message) => message.content)
    .slice(-6);
}

/**
 * ASK THE BOOK: CHAT / PLAN / ACT.
 * `mode` is 'chat' | 'plan' | 'act'. When omitted, it is inferred (lesson plan
 * or quiz request -> plan/act, otherwise chat) for older callers.
 * `history` is the prior thread as [{ role: 'user' | 'assistant', content }].
 * `signal` is an optional AbortSignal so the UI can stop an in-flight request.
 */
export async function askTextbook({
  query = '',
  textbook = null,
  activeSectionId = null,
  subject = 'phys',
  mode = null,
  history = [],
  signal = null
} = {}) {
  const cleanQuery = cleanInline(query, 400);
  const index = buildSectionIndex(textbook);
  const resolvedMode = resolveAskMode(mode, cleanQuery);
  const activeSection = findTextbookSectionById(textbook, activeSectionId);
  const topicMatch = keywordTopicMatch({ query: cleanQuery, textbook });
  // Topic words that do not match any section: the query names something
  // outside the course (for example "the cold war"), so never redirect it to
  // the section that happens to be open.
  const unknownTopic = !topicMatch.sectionId && residualTopicTokens(cleanQuery).length > 0;
  // Use the open section when the query says "this section" OR names no topic.
  const prefersActive = Boolean(activeSection)
    && (ACTIVE_REF_RE.test(cleanQuery) || (!topicMatch.sectionId && !unknownTopic));
  const empty = () => baseResult(resolvedMode);

  if (signal?.aborted) return { ...empty(), aborted: true };
  if (!index.length || !cleanQuery) return empty();

  // Greetings, thanks, identity, and small talk always answer locally in any
  // mode — no model call and no forced section lookup.
  const casual = casualReply(cleanQuery);
  if (casual) {
    return { ...empty(), answer: casual, source: 'local' };
  }

  // --- CHAT ----------------------------------------------------------------
  if (resolvedMode === 'chat') {
    const refersActive = ACTIVE_REF_RE.test(cleanQuery);
    const courseHint = COURSE_HINT_RE.test(cleanQuery);
    const continuation = CONTINUATION_RE.test(cleanQuery) || SHORT_FOLLOWUP_RE.test(cleanQuery);

    // Pick a real section only when the query is about class content or follows
    // up on the open section. Anything else gets a normal conversational reply.
    let primary = null;
    let courseIntent = false;
    if (refersActive) {
      primary = activeSection;
      courseIntent = true;
    } else if (topicMatch.sectionId) {
      primary = findTextbookSectionById(textbook, topicMatch.sectionId);
      courseIntent = true;
    } else if (courseHint && !unknownTopic) {
      courseIntent = true;
      if (activeSection) {
        primary = activeSection;
      } else {
        const weak = keywordSectionMatch({ query: cleanQuery, textbook });
        primary = weak.sectionId ? findTextbookSectionById(textbook, weak.sectionId) : null;
      }
    } else if (continuation && activeSection) {
      primary = activeSection;
      courseIntent = true;
    }

    const turns = buildTranscript(history);
    let usedLlm = false;
    let answer = '';

    if (getAIMode() === 'local') {
      if (!primary) {
        // Not about the course: answer like a general assistant, no section context.
        answer = await generateLlmChat({ query: cleanQuery, section: null, history: turns, signal });
      } else if (!turns.length) {
        answer = await generateLlmAnswer({ query: cleanQuery, section: primary, signal });
      } else {
        answer = await generateLlmChat({ query: cleanQuery, section: primary, history: turns, signal });
      }
      if (answer) usedLlm = true;
    }
    if (signal?.aborted) return { ...empty(), aborted: true };
    if (!answer) {
      if (primary) {
        answer = offlineAnswer(primary);
      } else if (courseIntent) {
        answer = 'I could not match that to a section yet. Open a section or name a topic, and I can help with it.';
      } else {
        answer = 'I am here and happy to chat. If you want help with class, name a topic or open a section and I will jump in.';
      }
    }
    return {
      ...empty(),
      sectionId: primary?.id || null,
      matchedSectionIds: primary ? [primary.id] : [],
      reason: primary ? `Context: Sec. ${primary.sectionNumber} — ${primary.title}.` : '',
      answer,
      source: usedLlm ? 'llm' : 'fallback'
    };
  }

  // --- PLAN / ACT: route to ONE real section first -------------------------
  const match = await routeSection({
    query: cleanQuery,
    textbook,
    activeSection,
    prefersActive,
    signal
  });
  if (signal?.aborted) return { ...empty(), aborted: true };
  const primary = match.sectionId ? findTextbookSectionById(textbook, match.sectionId) : null;

  if (!primary) {
    return {
      ...empty(),
      reason: match.reason || '',
      answer: resolvedMode === 'plan'
        ? 'Name a topic or open a section, and I can build a timed lesson plan for it.'
        : 'Name a topic or open a section, and I can make quiz questions or surface its formulas and figures.'
    };
  }

  let usedLlm = match.source === 'llm';

  // --- PLAN ----------------------------------------------------------------
  if (resolvedMode === 'plan') {
    const duration = requestedDuration(cleanQuery, 45);
    let plan = await generateLlmPlan({ query: cleanQuery, section: primary, duration, textbook, signal });
    if (signal?.aborted) return { ...empty(), aborted: true };
    if (plan) usedLlm = true;
    else plan = offlinePlan({ section: primary, duration });
    return {
      ...empty(),
      sectionId: primary.id,
      matchedSectionIds: match.matchedSectionIds,
      reason: match.reason,
      answer: `Lesson plan ready: ${plan.duration} min on Sec. ${primary.sectionNumber} — ${primary.title}.`,
      plan,
      source: usedLlm ? 'llm' : 'fallback'
    };
  }

  // --- ACT -----------------------------------------------------------------
  const formulaWanted = wantsFormula(cleanQuery);
  const figureWanted = wantsFigure(cleanQuery);
  const explicitAssets = formulaWanted || figureWanted;
  const formulas = formulaWanted ? sanitizeSectionFormulas(primary) : [];
  const figureIds = figureWanted ? sanitizeSectionFigureIds(primary) : [];
  const missingRequested = (formulaWanted && !formulas.length) || (figureWanted && !figureIds.length && !formulas.length);
  const wantQuestions = wantsQuestions(cleanQuery) || !explicitAssets || missingRequested;

  let questions = [];
  if (wantQuestions) {
    const count = requestedQuestionCount(cleanQuery, 2);
    const llmQuestions = await generateLlmQuestions({
      query: cleanQuery,
      section: primary,
      count,
      subject,
      textbook,
      signal
    });
    if (signal?.aborted) return { ...empty(), aborted: true };
    if (llmQuestions) {
      questions = llmQuestions;
      usedLlm = true;
    } else {
      questions = offlineQuestions({ section: primary, textbook, count, subject });
    }
  }

  const parts = [];
  if (questions.length) parts.push(`made ${questions.length} question${questions.length === 1 ? '' : 's'}`);
  if (formulas.length) parts.push(`found ${formulas.length} formula${formulas.length === 1 ? '' : 's'}`);
  if (figureIds.length) parts.push(`found ${figureIds.length} figure${figureIds.length === 1 ? '' : 's'}`);
  const summaryText = parts.join(', ').replace(/^./, (ch) => ch.toUpperCase());
  const answer = summaryText
    ? `Sec. ${primary.sectionNumber} — ${primary.title}: ${summaryText}.`
    : `Sec. ${primary.sectionNumber} — ${primary.title} has no matching formulas or figures. Try making quiz questions instead.`;

  return {
    ...empty(),
    sectionId: primary.id,
    matchedSectionIds: match.matchedSectionIds,
    reason: match.reason,
    answer,
    questions,
    formulas,
    figureIds,
    questionIntent: questions.length > 0,
    source: usedLlm ? 'llm' : 'fallback'
  };
}
