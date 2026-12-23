// prompts.js — compact, strict JSON prompts for the textbookAgent. Injects the
// teacher's natural search query and a lightweight index of the active course's
// real sections (id, sectionNumber, title, vocab terms, formula names) so
// qwen2.5:3b returns only real section ids with a crisp one-sentence reason.
// Pure + dependency-free.

import { buildSectionIndex } from './validator.js';

const SYSTEM_RULES = [
  'You are a textbook search router for a retro high-school teacher simulator.',
  'Match the teacher query to real sections from the provided section index ONLY.',
  'Never invent section ids, chapters, or prose. Use exact section ids from the index.',
  'The reason is one crisp sentence, 24 words max.',
  'Respond with strict JSON only, no markdown or commentary.'
];

export function systemPrompt() {
  return SYSTEM_RULES.join(' ');
}

function compactList(list, max) {
  return (Array.isArray(list) ? list : []).slice(0, max).map((item) => String(item).slice(0, 48)).join(', ');
}

export function formatSectionLine(section) {
  const vocab = compactList(section.vocab, 6);
  const formulas = compactList(section.formulas, 5);
  const parts = [`- [id: ${section.id}] Sec. ${section.sectionNumber} — ${section.title}`];
  if (vocab) parts.push(`vocab: ${vocab}`);
  if (formulas) parts.push(`formulas: ${formulas}`);
  return parts.join(' | ');
}

export function buildSearchPrompt({ query = '', textbook = null, sections = null } = {}) {
  const index = Array.isArray(sections)
    ? sections
    : (textbook ? buildSectionIndex(textbook) : []);
  return [
    `Teacher search query: "${String(query ?? '').trim().replace(/\s+/g, ' ').slice(0, 240)}"`,
    'Pick the single best matching section id, then up to 2 runner-up section ids in order.',
    'Only use exact ids from this real section index:',
    ...index.map(formatSectionLine),
    'Respond with strict JSON only:',
    '{"sectionId":"exact section id","matchedSectionIds":["exact best id","runner up id"],"reason":"one crisp sentence why it matched"}'
  ].join('\n');
}
