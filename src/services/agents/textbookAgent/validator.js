// validator.js — the textbookAgent's strict output contract. Pure + dependency-free
// (importable from node tests and the browser). Every LLM reply is normalized here
// so a hallucinated section id can never reach the reader: only ids that exist in
// the active textbook.json survive. When the LLM is offline, times out, or returns
// unusable JSON, `keywordSectionMatch` gives a fast deterministic score match.

export const MAX_MATCHES = 5;
export const MAX_REASON_LENGTH = 180;

const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'do', 'does', 'did', 'we', 'i', 'you', 'they', 'he', 'she', 'it',
  'in', 'on', 'at', 'of', 'to', 'for', 'and', 'or', 'with', 'about', 'from',
  'by', 'as', 'that', 'this', 'these', 'those', 'there', 'here', 'please',
  'where', 'what', 'when', 'which', 'how', 'why', 'who', 'whom',
  'can', 'could', 'should', 'would', 'will', 'may', 'might',
  'teach', 'taught', 'teaching', 'explain', 'explains', 'explained',
  'cover', 'covers', 'covered', 'learn', 'learning', 'find', 'show', 'tell',
  'give', 'get', 'need', 'use', 'used', 'using', 'me', 'my', 'our', 'us',
  'section', 'sections', 'chapter', 'chapters', 'page', 'pages', 'textbook',
  'book', 'lesson', 'lessons', 'formula', 'formulas', 'equation', 'equations',
  'im', 'ive', 'id', 'like'
]);

/** Strip markdown code fences the model may wrap around JSON. */
export function stripCodeFences(text) {
  return String(text ?? '').replace(/```json/gi, '').replace(/```/g, '').trim();
}

/** Parse a raw model text reply into an object, or null when it is not JSON. */
export function parseJSONReply(text) {
  try {
    const parsed = JSON.parse(stripCodeFences(text));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Lightweight index of the textbook's real sections. Each entry holds only the
 * fields the prompt needs: id, sectionNumber, title, vocab terms, formula names.
 */
export function buildSectionIndex(textbook) {
  const rows = [];
  (textbook?.units || []).forEach((unit) => {
    (unit.chapters || []).forEach((chapter) => {
      (chapter.sections || []).forEach((section) => {
        rows.push({
          id: String(section.id ?? '').trim(),
          sectionNumber: String(section.sectionNumber ?? '').trim(),
          title: String(section.title ?? '').trim(),
          vocab: (section.vocab || []).map((entry) => String(entry?.term ?? '').trim()).filter(Boolean),
          formulas: (section.formulas || []).map((entry) => String(entry?.name ?? '').trim()).filter(Boolean)
        });
      });
    });
  });
  return rows.filter((row) => row.id);
}

/**
 * Validate a parsed LLM reply against the active textbook. Keeps only real
 * section ids (in the order the model ranked them), de-duplicates, caps the
 * runner-up list, and trims the reason. Returns null when no id is real.
 */
export function sanitizeSectionMatch(raw, { textbook = null } = {}) {
  const source = typeof raw === 'string' ? parseJSONReply(raw) : raw;
  if (!source || typeof source !== 'object' || Array.isArray(source)) return null;

  const knownIds = new Set(buildSectionIndex(textbook).map((row) => row.id));
  if (!knownIds.size) return null;

  const candidates = [];
  if (typeof source.sectionId === 'string') candidates.push(source.sectionId);
  if (Array.isArray(source.matchedSectionIds)) {
    source.matchedSectionIds.forEach((value) => {
      if (typeof value === 'string') candidates.push(value);
    });
  } else if (typeof source.matchedSectionIds === 'string') {
    candidates.push(source.matchedSectionIds);
  }

  const ids = [];
  candidates.forEach((candidate) => {
    const id = String(candidate ?? '').trim();
    if (!id || !knownIds.has(id) || ids.includes(id)) return;
    ids.push(id);
  });
  if (!ids.length) return null;

  const reasonText = String(source.reason ?? '').trim().replace(/\s+/g, ' ');
  return {
    sectionId: ids[0],
    matchedSectionIds: ids.slice(0, MAX_MATCHES),
    reason: reasonText ? reasonText.slice(0, MAX_REASON_LENGTH) : 'Matched the best textbook section for this query.'
  };
}

function stem(token) {
  if (token.length > 3 && token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1);
  return token;
}

function tokenize(value) {
  const text = String(value ?? '').toLowerCase().replace(/['’]s\b/g, '');
  const raw = text.match(/[a-z0-9]+(?:\.[0-9]+)?/g) || [];
  const out = [];
  raw.forEach((token) => {
    if (STOPWORDS.has(token)) return;
    out.push(stem(token));
  });
  return out;
}

function tokenSet(values) {
  const set = new Set();
  (Array.isArray(values) ? values : [values]).forEach((value) => {
    tokenize(value).forEach((token) => set.add(token));
  });
  return set;
}

function scoreSection(section, chapter, unit, queryTokens, queryPhrase) {
  const sectionNumberTokens = tokenSet(section.sectionNumber);
  const titleTokens = tokenSet(section.title);
  const vocabTerms = (section.vocab || []).map((entry) => entry?.term || '');
  const formulaNames = (section.formulas || []).map((entry) => entry?.name || '');
  const vocabTermTokens = tokenSet(vocabTerms);
  const formulaNameTokens = tokenSet(formulaNames);
  const contextTokens = tokenSet([chapter?.title || '', unit?.title || '']);
  const proseTokens = tokenSet([
    ...(section.vocab || []).map((entry) => entry?.definition || ''),
    ...(section.keyFacts || [])
  ]);
  const formulaTextTokens = tokenSet(
    (section.formulas || []).flatMap((entry) => [entry?.equation || '', entry?.variables || ''])
  );

  let score = 0;
  let matched = 0;
  queryTokens.forEach((token) => {
    let best = 0;
    if (sectionNumberTokens.has(token)) best = 14;
    else if (titleTokens.has(token)) best = 10;
    else if (vocabTermTokens.has(token)) best = 7;
    else if (formulaNameTokens.has(token)) best = 7;
    else if (contextTokens.has(token)) best = 3;
    else if (proseTokens.has(token)) best = 2;
    else if (formulaTextTokens.has(token)) best = 1;
    if (best) {
      score += best;
      matched += 1;
    }
  });
  if (!matched) return 0;

  const coverage = matched / queryTokens.length;
  score *= coverage * coverage;

  if (queryPhrase) {
    const phrases = [section.title, ...vocabTerms, ...formulaNames]
      .map((value) => tokenize(value).join(' '))
      .filter(Boolean);
    if (phrases.some((phrase) => phrase.includes(queryPhrase))) score += 15;
  }
  return score;
}

/**
 * Fast deterministic keyword/score match used when the LLM is unavailable or
 * returns unusable JSON. Never touches the network.
 */
export function keywordSectionMatch({ query = '', textbook = null } = {}) {
  const cleanQuery = String(query ?? '').replace(/\s+/g, ' ').trim();
  const queryTokens = tokenize(cleanQuery);
  const queryPhrase = queryTokens.join(' ');
  const shortQuery = cleanQuery.slice(0, 80);

  if (!queryTokens.length) {
    return { sectionId: null, matchedSectionIds: [], reason: '' };
  }

  const scored = [];
  (textbook?.units || []).forEach((unit) => {
    (unit.chapters || []).forEach((chapter) => {
      (chapter.sections || []).forEach((section) => {
        const score = scoreSection(section, chapter, unit, queryTokens, queryPhrase);
        if (score > 0) scored.push({ section, score });
      });
    });
  });

  scored.sort((a, b) => b.score - a.score);
  if (!scored.length) {
    return { sectionId: null, matchedSectionIds: [], reason: `No section matched "${shortQuery}".` };
  }

  const topScore = scored[0].score;
  const winners = scored
    .filter((entry, index) => index === 0 || entry.score >= topScore * 0.3)
    .slice(0, 3);
  const best = winners[0].section;
  const matchedSectionIds = winners.map((entry) => entry.section.id);

  return {
    sectionId: best.id,
    matchedSectionIds,
    reason: `Keyword match on "${shortQuery}" in Sec. ${best.sectionNumber} — ${best.title}.`
  };
}

export function emptyMatch(reason = '') {
  return { sectionId: null, matchedSectionIds: [], reason };
}

// ---------------------------------------------------------------------------
// ASK THE BOOK: intent detection, grounded answers, quiz question generation
// ---------------------------------------------------------------------------

export const MAX_QUESTIONS = 3;
export const QUESTION_TYPES = ['multiple_choice', 'short_answer'];

const QUESTION_INTENT_RE = /\b(quiz|quizzes|questions?|mcq|multiple[\s-]?choice|short[\s-]?answer|exit\s+ticket|pop\s+quiz|test\s+items?|practice\s+problems?)\b/i;
const QUESTION_COUNT_RE = /\b(\d+|one|two|three|four|five)\s+(?:[\w-]+\s+){0,2}(?:questions?|mcqs?|items?)\b/i;
const NUMBER_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5 };

/** True when the teacher query asks for quiz/test questions. */
export function wantsQuestions(query) {
  return QUESTION_INTENT_RE.test(String(query ?? ''));
}

/** Requested question count, clamped to 1..MAX_QUESTIONS (default 2). */
export function requestedQuestionCount(query, fallback = 2) {
  const match = String(query ?? '').match(QUESTION_COUNT_RE);
  if (!match) return Math.min(MAX_QUESTIONS, Math.max(1, Number(fallback) || 2));
  const token = match[1].toLowerCase();
  const parsed = /^\d+$/.test(token) ? Number(token) : NUMBER_WORDS[token];
  if (!parsed) return Math.min(MAX_QUESTIONS, Math.max(1, Number(fallback) || 2));
  return Math.min(MAX_QUESTIONS, Math.max(1, parsed));
}

function cleanText(value, max = 240) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function questionPrefix(subject) {
  const clean = String(subject || 'phys').toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean.slice(0, 4) || 'phys';
}

function allSections(textbook) {
  const out = [];
  (textbook?.units || []).forEach((unit) => {
    (unit.chapters || []).forEach((chapter) => {
      (chapter.sections || []).forEach((section) => out.push(section));
    });
  });
  return out;
}

/** Find a real section object in the textbook by exact id, or null. */
export function findTextbookSectionById(textbook, sectionId) {
  const id = String(sectionId ?? '').trim();
  if (!id) return null;
  return allSections(textbook).find((section) => String(section.id) === id) || null;
}

/**
 * Validate a list of LLM question objects against the active textbook.
 * Keeps only strict, complete questions: real sectionId, non-empty prompt and
 * answer, multiple_choice with 2-4 lettered choices (short_answer otherwise).
 * Invalid or hallucinated questions are dropped; capped at MAX_QUESTIONS.
 */
export function sanitizeQuestions(rawList, {
  textbook = null,
  subject = 'phys',
  defaultSectionId = null,
  limit = MAX_QUESTIONS
} = {}) {
  const list = Array.isArray(rawList) ? rawList : [];
  const knownIds = new Set(buildSectionIndex(textbook).map((row) => row.id));
  if (!knownIds.size) return [];
  const prefix = questionPrefix(subject);
  const cap = Math.min(MAX_QUESTIONS, Math.max(1, Number(limit) || MAX_QUESTIONS));
  const fallbackId = defaultSectionId && knownIds.has(String(defaultSectionId).trim())
    ? String(defaultSectionId).trim()
    : null;
  const out = [];
  const usedIds = new Set();

  for (const item of list) {
    if (out.length >= cap) break;
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const prompt = cleanText(item.prompt ?? item.question ?? '', 300);
    if (prompt.length < 4) continue;
    const rawSectionId = String(item.sectionId ?? '').trim();
    // Hallucinated section ids are rejected. A missing id is safe to fill only
    // when the caller supplied the single real section that was sent to the model.
    const sectionId = rawSectionId
      ? (knownIds.has(rawSectionId) ? rawSectionId : null)
      : fallbackId;
    if (!sectionId) continue;

    const rawType = String(item.type ?? '').trim().toLowerCase().replace(/[\s-]+/g, '_');
    const rawChoices = Array.isArray(item.choices)
      ? item.choices.map((choice) => cleanText(choice, 160)).filter(Boolean).slice(0, 4)
      : [];
    let type = rawType === 'multiple_choice' || rawType === 'mc' || rawType === 'mcq'
      ? 'multiple_choice'
      : rawType === 'short_answer' || rawType === 'short'
        ? 'short_answer'
        : (rawChoices.length >= 2 ? 'multiple_choice' : 'short_answer');
    let choices = [];
    let answer = cleanText(item.answer ?? item.correct ?? '', 220);
    if (type === 'multiple_choice') {
      if (rawChoices.length < 2) {
        type = 'short_answer';
      } else {
        choices = rawChoices.map((choice, index) => {
          const letter = String.fromCharCode(65 + index);
          return /^[A-D]\s*[).:-]\s+/i.test(choice) ? choice : `${letter}) ${choice}`;
        });
      }
    }
    if (!answer) continue;
    if (type === 'multiple_choice' && !/^[A-D]\s*[).:-]/i.test(answer)) {
      const matchIndex = choices.findIndex((choice) => (
        choice.replace(/^[A-D]\s*[).:-]\s*/i, '').toLowerCase() === answer.toLowerCase()
      ));
      if (matchIndex >= 0) answer = choices[matchIndex];
    }

    let id = cleanText(item.id, 64).toLowerCase();
    if (!/^q-[a-z0-9-]+$/.test(id) || usedIds.has(id)) {
      let n = out.length + 1;
      const safeSection = sectionId.replace(/[^a-z0-9-]/gi, '');
      do {
        id = `q-${prefix}-${safeSection}-${n}`;
        n += 1;
      } while (usedIds.has(id));
    }
    usedIds.add(id);

    const question = { id, type, prompt, answer, sectionId };
    if (type === 'multiple_choice') question.choices = choices;
    out.push(question);
  }
  return out;
}

/**
 * Validate the full ASK reply: real section match, grounded answer text, and
 * sanitized quiz questions. Returns null when nothing valid survives.
 */
export function sanitizeAskResult(raw, { textbook = null, subject = 'phys' } = {}) {
  const source = typeof raw === 'string' ? parseJSONReply(raw) : raw;
  if (!source || typeof source !== 'object' || Array.isArray(source)) return null;
  const match = sanitizeSectionMatch(source, { textbook });
  if (!match) return null;
  const questions = sanitizeQuestions(source.questions, { textbook, subject });
  const answer = cleanText(source.answer ?? source.explanation ?? source.response ?? '', 360);
  return {
    sectionId: match.sectionId,
    matchedSectionIds: match.matchedSectionIds,
    reason: match.reason,
    answer,
    questions
  };
}

/** Short grounded offline answer built from the section's own content. */
export function offlineAnswer(section) {
  if (!section) return '';
  const fact = cleanText((section.keyFacts || [])[0], 200);
  const head = `Sec. ${section.sectionNumber} — ${section.title}.`;
  return fact ? `${head} ${fact}` : `${head} Open this section to review its key facts, formulas, and terms.`;
}

function buildChoices(correct, distractors, slot) {
  const texts = [cleanText(correct, 160)];
  (Array.isArray(distractors) ? distractors : []).forEach((value) => {
    const text = cleanText(value, 160);
    if (!text || texts.length >= 4) return;
    if (texts.some((existing) => existing.toLowerCase() === text.toLowerCase())) return;
    texts.push(text);
  });
  if (texts.length < 2) return null;
  const correctText = texts[0];
  const rest = texts.slice(1);
  const position = slot % (rest.length + 1);
  rest.splice(position, 0, correctText);
  const choices = rest.map((text, index) => `${String.fromCharCode(65 + index)}) ${text}`);
  return { choices, answer: choices[position] };
}

/**
 * Deterministic offline quiz questions from a real section's keyFacts,
 * formulas, and vocab. Never touches the network. Returns 0..count questions.
 */
export function offlineQuestions({ section = null, textbook = null, count = 2, subject = 'phys' } = {}) {
  if (!section || !section.id) return [];
  const limit = Math.min(MAX_QUESTIONS, Math.max(1, Number(count) || 2));
  const prefix = questionPrefix(subject);
  const siblings = allSections(textbook);
  const vocab = (section.vocab || []).filter((entry) => cleanText(entry?.term, 80) && cleanText(entry?.definition, 160));
  const formulas = (section.formulas || []).filter((entry) => cleanText(entry?.name, 80) && cleanText(entry?.equation, 120));
  const facts = (section.keyFacts || []).map((fact) => cleanText(fact, 160)).filter(Boolean);
  const allVocabDefs = siblings.flatMap((s) => (s.vocab || []).map((entry) => cleanText(entry?.definition, 160))).filter(Boolean);
  const allFacts = siblings.flatMap((s) => (s.keyFacts || []).map((fact) => cleanText(fact, 160))).filter(Boolean);

  const pool = [];
  vocab.forEach((entry, index) => {
    const correct = cleanText(entry.definition, 160);
    const distractors = vocab
      .filter((other) => other !== entry)
      .map((other) => other.definition)
      .concat(allVocabDefs);
    const built = buildChoices(correct, distractors, index);
    if (built) {
      pool.push({
        type: 'multiple_choice',
        prompt: `Which statement best defines "${cleanText(entry.term, 80)}"?`,
        choices: built.choices,
        answer: built.answer
      });
    }
  });
  formulas.forEach((formula) => {
    pool.push({
      type: 'short_answer',
      prompt: `Write the equation for ${cleanText(formula.name, 80)}.`,
      answer: cleanText(formula.equation, 160),
      choices: []
    });
  });
  facts.forEach((fact, index) => {
    const otherFacts = allFacts.filter((other) => other.toLowerCase() !== fact.toLowerCase());
    const built = buildChoices(fact, otherFacts, index + 1);
    if (built) {
      pool.push({
        type: 'multiple_choice',
        prompt: `Which statement is a key fact from Sec. ${section.sectionNumber} — ${section.title}?`,
        choices: built.choices,
        answer: built.answer
      });
    }
  });

  return pool.slice(0, limit).map((question, index) => {
    const id = `q-${prefix}-${String(section.id).replace(/[^a-z0-9-]/gi, '')}-${index + 1}`;
    const out = { id, type: question.type, prompt: question.prompt, answer: question.answer, sectionId: section.id };
    if (question.type === 'multiple_choice') out.choices = question.choices;
    return out;
  });
}

