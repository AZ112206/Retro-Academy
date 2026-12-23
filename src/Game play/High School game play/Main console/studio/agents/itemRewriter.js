// itemRewriter.js — hybrid question editing: an AI ASSISTANT for every item.
// The teacher types a directive ("make this harder", "add a trick choice",
// "write 3 questions about photosynthesis") and the rewriter fills blank
// placeholder stems with subject-appropriate drafts: Gemini when a key exists,
// a deterministic offline assistant otherwise. Prompts are pre-filtered by the
// caller (contentFilter).

import { callGemini, parseGeminiJson } from './geminiClient.js';

const TOPIC_WORDS = [
  'world war i', 'world war 1', 'wwi', 'world war ii', 'wwii', 'ww2', 'civil war', 'cold war',
  'photosynthesis', 'cell division', 'fractions', 'quadratics', 'shakespeare', 'the great gatsby',
  'the raven', 'chemistry', 'genetics'
];

// Pull a replacement topic out of a directive like "rewrite about World War I".
function extractTopic(directive) {
  const lower = String(directive || '').toLowerCase();
  const aboutMatch = lower.match(/(?:about|on|using|regarding)\s+([a-z0-9' ]{3,40})/);
  if (aboutMatch) {
    const rawCandidate = aboutMatch[1].replace(/^(the|this|that)\s+/, '').trim();
    const dictHit = TOPIC_WORDS.find((word) => rawCandidate.includes(word));
    const candidate = dictHit ? dictHit.toUpperCase() : rawCandidate;
    if (candidate.length >= 3) return candidate;
  }
  const hit = TOPIC_WORDS.find((word) => lower.includes(word));
  return hit ? hit.toUpperCase() : null;
}

/** Is this a blank placeholder stem waiting to be filled? */
export function isPlaceholder(text) {
  return /write your|write the |write a |write an |type over|write answer choice/i.test(String(text || ''));
}

function swapTopic(text, topic) {
  return String(text).replace(/\b(world war ii|photosynthesis|cell division|fractions|quadratics|the treaty of versailles|the water cycle)\b/gi, topic);
}

/**
 * Deterministic offline assistant. Recognizes effort-level, trickery,
 * topic-swap and shorten/lengthen intents — and FILLS blank placeholder stems
 * with subject-flavored first drafts whenever the item is still empty.
 */
export function offlineRewrite(text, directive = '', { choices = null, answer = null, topic = '', subject = '' } = {}) {
  const lower = String(directive || '').toLowerCase();
  const contextTopic = String(topic || '').trim() || extractTopic(directive) || '';
  let result = String(text ?? '').trim() || 'Respond to the classic unknown question of destiny.';

  const about = contextTopic ? ` about ${contextTopic}` : ' about this unit';
  const constraints = [];

  // BLANK-PLACEHOLDER ASSIST: a blank stem + any directive (or even none, with
  // a topic from the doc) gets a real first-draft question in the right flavor.
  if (isPlaceholder(result) && (contextTopic || directive)) {
    const flavors = {
      math: `Write your problem${about} — numbers, variables, work shown, and a required final answer.`,
      science: `Design one question${about} that asks for a claim, the evidence, and the reasoning.`,
      social: `Ask one evidence question${about}: claim first, then the source that proves it.`,
      english: `Interpret the passage${contextTopic ? ` (${contextTopic})` : ''}, supported by TWO specific lines (line numbers required).`,
      worldlang: `Write one translation or dialogue-completion prompt${about}, then justify the choice.`,
      chemistry: `Write one calculation or concept question${about} — show the units chain and the final answer.`,
      physics: `Write one problem${about} using the unit formulas — work shown, final answer circled.`,
      biology: `Write one diagram- or process-based question${about} — label, explain, then connect to function.`,
      geography: `Write one map- or data-based question${about} — locate, then explain the pattern.`,
      general: `Ask one clear question${about} a student can answer in 2–3 sentences.`
    };
    result = flavors[(subject || 'general').toLowerCase()] || flavors.general;
  }

  if (/\b(harde[rd]|brutal|rigor|challenge)/.test(lower)) {
    constraints.push('no partial credit intuition — justify every step');
    if (contextTopic) result = swapTopic(result, contextTopic);
    if (!isPlaceholder(result)) result = result.replace(/[.?!]?\s*$/, ', with a twist that punishes skimming.');
  } else if (/\b(easie[rd]|gentle|simplif|kid)/.test(lower)) {
    constraints.push('single step, vocabulary supported by the notes');
    result = `In one or two sentences, and no tricks: ${result.replace(/^in one /i, '').replace(/, with a twist[^.]*\./gi, '')}`;
  } else if (/\b(trick|distractor|mislead)/.test(lower)) {
    constraints.push('one option sounds scholarly and means nothing');
    if (!isPlaceholder(result)) result = `${result.replace(/[.?!]?\s*$/, '')} — ONE detail will be technically true and still be wrong.`;
  } else if (/\b(shorte[rd]|cut|trim|brief)/.test(lower)) {
    result = result.split(/[.?!]/)[0] + '.';
    constraints.push('half the words, same weight');
  } else if (/\b(longe[rd]|expand|elaborate|detail)/.test(lower)) {
    if (!isPlaceholder(result)) result = `${result.replace(/[.?!]?\s*$/, '')} Support your answer with TWO pieces of unit evidence and one counterexample you ruled out.`;
    constraints.push('cites unit evidence, names a counterexample');
  } else if (!isPlaceholder(result)) {
    const directiveTopic = extractTopic(directive);
    if (directiveTopic) {
      result = swapTopic(result, directiveTopic);
    } else if (directive.trim()) {
      result = `${directive.trim().replace(/\.$/, '')} (rewrite of: ${result})`;
    }
  }

  if (choices && Array.isArray(choices) && choices.length) {
    const newChoices = [...choices];
    const trapIndex = Math.max(0, Math.min(newChoices.length - 1, (answer ?? 0) === 0 ? 2 : 1));
    newChoices[trapIndex] = 'The tempting, scholarly-looking trap (per the teacher note)';
    return { text: result, choices: newChoices, constraints };
  }
  return { text: result, constraints };
}

/** AI path: one call per item, subject/topic-aware, silent fallback. */
import { getAIMode } from '../../../../../services/localLLM.js';

// Visible error for AI: LOCAL when Ollama is unreachable (never silently
// swap canned assists).
export const REWRITE_ERROR = 'Could not reach Ollama at http://localhost:11434 — make sure the local AI model is running, then click Retry.';

export async function rewriteItem({ text = '', prompt = '', choices = null, answer = null, topic = '', subject = '' } = {}) {
  const promptText = String(prompt || '').trim() || 'draft a clear classroom question';
  const isBlank = isPlaceholder(text);
  const raw = await callGemini(`
    You are the teaching assistant for a retro high school teacher-simulator game.
    ${isBlank ? `The current item is a BLANK PLACEHOLDER — write a real, complete question.` : 'Rewrite the current item per the directive.'}
    Subject: ${subject || 'any high school subject'}. Current unit topic: ${String(topic || 'the current unit').slice(0, 100)}.
    Current item text: "${String(text ?? '').slice(0, 200)}"
    ${choices ? `Answer choices: ${JSON.stringify(choices)} — keep the same array length; update wording.` : ''}
    Teacher directive: "${promptText.slice(0, 160)}"
    Classroom-safe, mildly dry teacher voice, max 40 words for the question text.
    Respond ONLY with raw JSON, no markdown:
    {"text":"the new question text"${choices ? ',"choices":["a","b","c","d"]' : ''},"note":"3-word summary of what changed"}
  `);
  const parsed = raw ? parseGeminiJson(raw) : null;
  if (getAIMode() === 'local' && (!parsed || (raw === null))) {
    return { error: REWRITE_ERROR, source: 'error' };
  }
  if (parsed && typeof parsed.text === 'string' && parsed.text.trim()) {
    return {
      text: parsed.text.trim().slice(0, 240),
      choices: choices && Array.isArray(parsed.choices) && parsed.choices.length === choices.length ? parsed.choices : null,
      note: String(parsed.note || 'edited').slice(0, 40),
      source: 'ai'
    };
  }
  const offline = offlineRewrite(text, promptText, { choices, answer, topic, subject });
  return { ...offline, note: 'offline assist', source: 'offline' };
}

/** AI MODIFY ALL: rewrite every item in one call (AI) or in a loop (offline). */
export async function rewriteAllItems({ items = [], prompt, topic = '', subject = '' } = {}) {
  const directive = String(prompt || '').trim();
  if (!items.length || !directive) return [items];

  const listJson = JSON.stringify(items.map((item) => ({ prompt: item.prompt, type: item.type || 'short' })));
  const raw = await callGemini(`
    You are the teaching assistant for a retro high school teacher-simulator game.
    Subject: ${subject || 'any high school subject'}. Current unit topic: ${String(topic || 'the current unit').slice(0, 100)}.
    Many items may be BLANK PLACEHOLDERS starting with "write your/item here" — for those, write complete classroom questions.
    Editing directive: "${directive.slice(0, 160)}"
    Questions: ${listJson.slice(0, 1200)}
    Apply the SAME directive to every question. Keep each under 40 words. Classroom-safe.
    Respond ONLY with raw JSON, no markdown:
    {"items":[{"prompt":"rewritten"}]}  (exactly ${items.length} items, same order)
  `);
  const parsed = raw ? parseGeminiJson(raw) : null;
  if (parsed && Array.isArray(parsed.items) && parsed.items.length === items.length) {
    return items.map((item, i) => ({ ...item, prompt: String(parsed.items[i]?.prompt || item.prompt).slice(0, 240) }));
  }
  return items.map((item) => ({ ...item, prompt: offlineRewrite(item.prompt, directive, { topic, subject }).text }));
}
