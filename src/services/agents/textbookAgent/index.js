// index.js — public entry point for the textbookAgent. Resolves a natural
// teacher search query (e.g. "where do we teach Newton's second law?") to a real
// section of the active textbook through the shared Ollama client (localLLM.js).
// If Ollama is offline, times out, or returns invalid/hallucinated JSON, it falls
// back cleanly to a fast local keyword/score match. Never throws.

import { getAIMode, generateRaw } from '../../localLLM.js';
import {
  systemPrompt,
  buildSearchPrompt,
  askSystemPrompt,
  questionsSystemPrompt,
  buildAnswerPrompt,
  buildQuestionsPrompt
} from './prompts.js';
import {
  buildSectionIndex,
  parseJSONReply,
  sanitizeSectionMatch,
  keywordSectionMatch,
  emptyMatch,
  wantsQuestions,
  requestedQuestionCount,
  sanitizeQuestions,
  offlineAnswer,
  offlineQuestions,
  findTextbookSectionById
} from './validator.js';

const SEARCH_TIMEOUT_MS = 6000;
const ANSWER_TIMEOUT_MS = 10000;
const QUESTION_TIMEOUT_MS = 15000;
const ACTIVE_REF_RE = /\b(this|current|active|open)\s+(section|chapter|page|topic)\b/i;

/**
 * Find the best real textbook section for a natural search query.
 * Returns { sectionId, matchedSectionIds, reason, source: 'llm' | 'fallback' }.
 */
export async function findTextbookSection({ query = '', textbook = null } = {}) {
  const cleanQuery = String(query ?? '').replace(/\s+/g, ' ').trim();
  const index = buildSectionIndex(textbook);
  if (!cleanQuery || !index.length) return { ...emptyMatch(), source: 'fallback' };

  if (getAIMode() !== 'local') {
    return { ...keywordSectionMatch({ query: cleanQuery, textbook }), source: 'fallback' };
  }

  let raw = null;
  try {
    raw = await generateRaw({
      system: systemPrompt(),
      prompt: buildSearchPrompt({ query: cleanQuery, sections: index }),
      temperature: 0.1,
      json: true,
      timeoutMs: SEARCH_TIMEOUT_MS
    });
  } catch {
    // fall back to keyword match when the local model is unreachable
  }

  if (raw?.ok) {
    const parsed = parseJSONReply(raw.text);
    const clean = parsed ? sanitizeSectionMatch(parsed, { textbook }) : null;
    if (clean) return { ...clean, source: 'llm' };
  }

  return { ...keywordSectionMatch({ query: cleanQuery, textbook }), source: 'fallback' };
}

async function generateLlmAnswer({ query, section }) {
  if (getAIMode() !== 'local' || !section) return '';
  let raw = null;
  try {
    raw = await generateRaw({
      system: askSystemPrompt(),
      prompt: buildAnswerPrompt({ query, section }),
      temperature: 0.1,
      json: true,
      timeoutMs: ANSWER_TIMEOUT_MS
    });
  } catch {
    // unreachable model -> offline answer
  }
  if (!raw?.ok) return '';
  const parsed = parseJSONReply(raw.text);
  const answer = String(parsed?.answer ?? parsed?.response ?? parsed?.text ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 360);
  return answer;
}

async function generateLlmQuestions({ query, section, count, subject, textbook }) {
  if (getAIMode() !== 'local' || !section) return null;
  let raw = null;
  try {
    raw = await generateRaw({
      system: questionsSystemPrompt(),
      prompt: buildQuestionsPrompt({ query, section, count, subject }),
      temperature: 0.3,
      json: true,
      timeoutMs: QUESTION_TIMEOUT_MS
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

/**
 * ASK THE BOOK: handle both natural teacher intents.
 * Step 1 — route the query to a real section (compact index, LLM + keyword fallback).
 * Step 2 — lookup: answer in 1-2 sentences from ONLY that section.
 *          quiz: write 1-3 clean questions from ONLY that section.
 * Offline, timeout, or invalid JSON → deterministic offline answer/questions.
 * Returns {
 *   sectionId, matchedSectionIds, reason, answer, questions,
 *   questionIntent, source: 'llm' | 'fallback'
 * }.
 */
export async function askTextbook({
  query = '',
  textbook = null,
  activeSectionId = null,
  subject = 'phys'
} = {}) {
  const cleanQuery = String(query ?? '').replace(/\s+/g, ' ').trim();
  const index = buildSectionIndex(textbook);
  const questionIntent = wantsQuestions(cleanQuery);
  const questionCount = requestedQuestionCount(cleanQuery, 2);
  const activeSection = findTextbookSectionById(textbook, activeSectionId);
  const prefersActive = Boolean(activeSection) && ACTIVE_REF_RE.test(cleanQuery);
  const emptyAsk = () => ({
    sectionId: null,
    matchedSectionIds: [],
    reason: '',
    answer: '',
    questions: [],
    questionIntent,
    source: 'fallback'
  });

  if (!index.length || !cleanQuery) return emptyAsk();

  // Step 1: route to one real section.
  let match;
  let usedLlm = false;
  if (prefersActive) {
    const keyword = keywordSectionMatch({ query: cleanQuery, textbook });
    const runnerIds = keyword.matchedSectionIds.filter((id) => (
      id !== activeSection.id && Boolean(findTextbookSectionById(textbook, id))
    ));
    match = {
      sectionId: activeSection.id,
      matchedSectionIds: [activeSection.id, ...runnerIds],
      reason: `Using the active section: Sec. ${activeSection.sectionNumber} — ${activeSection.title}.`,
      source: 'fallback'
    };
  } else {
    match = await findTextbookSection({ query: cleanQuery, textbook });
    usedLlm = match.source === 'llm';
    if (!match.sectionId && activeSection) {
      match = {
        sectionId: activeSection.id,
        matchedSectionIds: [activeSection.id],
        reason: `Using the active section: Sec. ${activeSection.sectionNumber} — ${activeSection.title}.`,
        source: 'fallback'
      };
    }
  }

  const primary = match.sectionId ? findTextbookSectionById(textbook, match.sectionId) : null;
  if (!primary) return { ...emptyAsk(), reason: match.reason || '' };

  // Step 2: answer OR generate questions from ONLY the matched section.
  if (questionIntent) {
    let questions = await generateLlmQuestions({
      query: cleanQuery,
      section: primary,
      count: questionCount,
      subject,
      textbook
    });
    if (questions) {
      usedLlm = true;
    } else {
      questions = offlineQuestions({ section: primary, textbook, count: questionCount, subject });
    }
    return {
      sectionId: primary.id,
      matchedSectionIds: match.matchedSectionIds,
      reason: match.reason,
      answer: `Made ${questions.length} question${questions.length === 1 ? '' : 's'} from Sec. ${primary.sectionNumber} — ${primary.title}.`,
      questions,
      questionIntent: true,
      source: usedLlm ? 'llm' : 'fallback'
    };
  }

  const llmAnswer = await generateLlmAnswer({ query: cleanQuery, section: primary });
  if (llmAnswer) usedLlm = true;
  return {
    sectionId: primary.id,
    matchedSectionIds: match.matchedSectionIds,
    reason: match.reason,
    answer: llmAnswer || offlineAnswer(primary),
    questions: [],
    questionIntent: false,
    source: usedLlm ? 'llm' : 'fallback'
  };
}
