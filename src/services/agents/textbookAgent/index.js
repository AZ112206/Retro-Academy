// index.js — public entry point for the textbookAgent. Resolves a natural
// teacher search query (e.g. "where do we teach Newton's second law?") to a real
// section of the active textbook through the shared Ollama client (localLLM.js).
// If Ollama is offline, times out, or returns invalid/hallucinated JSON, it falls
// back cleanly to a fast local keyword/score match. Never throws.

import { getAIMode, generateRaw } from '../../localLLM.js';
import { systemPrompt, buildSearchPrompt } from './prompts.js';
import {
  buildSectionIndex,
  parseJSONReply,
  sanitizeSectionMatch,
  keywordSectionMatch,
  emptyMatch
} from './validator.js';

const SEARCH_TIMEOUT_MS = 6000;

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
    raw = null;
  }

  if (raw?.ok) {
    const parsed = parseJSONReply(raw.text);
    const clean = parsed ? sanitizeSectionMatch(parsed, { textbook }) : null;
    if (clean) return { ...clean, source: 'llm' };
  }

  return { ...keywordSectionMatch({ query: cleanQuery, textbook }), source: 'fallback' };
}
