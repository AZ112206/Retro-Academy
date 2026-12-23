// validator.js — the textbookAgent's strict output contract. Pure + dependency-free
// (importable from node tests and the browser). Every LLM reply is normalized here
// so a hallucinated section id can never reach the reader: only ids that exist in
// the active textbook.json survive. When the LLM is offline, times out, or returns
// unusable JSON, `keywordSectionMatch` gives a fast deterministic score match.

export const MAX_MATCHES = 5;
export const MAX_REASON_LENGTH = 180;
// A lone prose/formula-word hit (score 1-2) is noise, not a real topic match.
const MIN_KEYWORD_SCORE = 2.5;
// Request/filler words never count as a class topic on their own.
const REQUEST_FILLER = new Set([
  'quiz', 'quizze', 'quizzes', 'question', 'questions', 'mcq', 'test', 'tests', 'exam', 'exams',
  'item', 'items', 'diagram', 'diagrams', 'figure', 'figures', 'graph', 'graphs', 'visual', 'visuals',
  'picture', 'pictures', 'chart', 'charts', 'plan', 'plans', 'recap', 'cheat', 'sheet',
  'make', 'makes', 'made', 'create', 'generate', 'write', 'explain', 'explanation', 'simply', 'simple',
  'more', 'detail', 'details', 'show', 'draw', 'key', 'lesson', 'lessons', 'class', 'classes',
  'period', 'periods', 'session', 'sessions', 'minute', 'minutes', 'student', 'students',
  'teacher', 'teachers', 'teach', 'teaching', 'handout', 'doc', 'slide', 'slides',
  'worksheet', 'homework', 'topic', 'topics', 'cover', 'covers', 'give', 'want', 'need',
  'quick', 'short', 'build', 'add', 'top', 'best', 'important', 'main', 'real', 'based',
  'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'
]);

/** True when a token is a request filler or a bare duration/number. */
function isNoiseToken(token) {
  return REQUEST_FILLER.has(token) || /^\d+(?:m|min|mins|minute|minutes)?$/.test(token);
}

/**
 * Topic-like words in a query that are not request filler. Used to tell
 * "key formula recap" (no topic -> open section is fine) apart from
 * "quiz on the cold war" (unknown topic -> never redirect to the open section).
 */
export function residualTopicTokens(query) {
  return tokenize(query).filter((token) => !isNoiseToken(token));
}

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
  const queryTokens = tokenize(cleanQuery).filter((token) => !REQUEST_FILLER.has(token));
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
  const meaningful = scored.filter((entry) => entry.score >= MIN_KEYWORD_SCORE);
  if (!meaningful.length) {
    return { sectionId: null, matchedSectionIds: [], reason: `No section matched "${shortQuery}".` };
  }

  const topScore = meaningful[0].score;
  const winners = meaningful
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

// ---------------------------------------------------------------------------
// CHAT / PLAN / ACT: casual replies, lesson plan validation, asset selection
// ---------------------------------------------------------------------------

const GREETING_RE = /^(hi|hello|hey|hiya|yo|sup|howdy|greetings|good\s+(?:morning|afternoon|evening))\b/i;
const GREETING_FILLER_RE = /^(there|bot|assistant|friend|teacher|everyone|team|buddy|pal|again)\b[\s,!.?;:-]*/i;
const HOW_ARE_YOU_RE = /^(how\s+are\s+you(?:\s+doing)?(?:\s+today)?|how\s+is\s+it\s+going|how'?s\s+it\s+going|what'?s\s+up|how\s+do\s+you\s+feel)\b[\s!.,?]*$/i;
const THANKS_RE = /^(thanks|thank\s+you|thx|ty|cheers|appreciate\s+it)(\s+(so\s+much|very\s+much|a\s+lot|again|for\s+(your|the)\s+help))?[\s!.,?]*$/i;
const ACK_RE = /^(ok|okay|cool|nice|great|awesome|got\s+it|sounds\s+good|perfect|nice\s+to\s+meet\s+you|good\s+job|well\s+done)(\s+\w+){0,2}[\s!.,?]*$/i;
const AFFIRM_RE = /^(you'?re|you\s+are)\s+(great|awesome|cool|helpful|amazing|the\s+best|smart|funny)\b[\s!.,?]*$/i;
const BYE_RE = /^(bye|goodbye|good\s*night|see\s+you(?:\s+later|\s+soon)?|see\s+ya|later|take\s+care|cya)\b[\s!.,?]*$/i;
const IDENTITY_RE = /^(who\s+are\s+you|what\s+are\s+you|what'?s\s+your\s+name|what\s+is\s+your\s+name|introduce\s+yourself|tell\s+me\s+about\s+yourself)\b[\s!.,?]*$/i;
const CAPABILITY_RE = /^(what\s+can\s+you\s+do|what\s+do\s+you\s+do|what\s+are\s+you\s+able\s+to\s+do|how\s+can\s+you\s+help(?:\s+me)?|what\s+can\s+i\s+ask(?:\s+you)?|help|help\s+me)[\s!.,?]*$/i;
const JOKE_RE = /^(tell\s+me\s+a\s+joke|say\s+something\s+funny|make\s+me\s+laugh|know\s+any\s+jokes?)[\s!.,?]*$/i;
const MOOD_RE = /^(i'?m|i\s+am)\s+(tired|sleepy|bored|stressed|busy|fine|good|great|okay|ok)[\s!.,?]*$/i;
const TIME_RE = /^(what\s+time\s+is\s+it|what'?s\s+the\s+time|what\s+day\s+is\s+(it|today)|what'?s\s+today'?s\s+date|what\s+is\s+the\s+date|what'?s\s+the\s+date)[\s!.,?]*$/i;

function isGreetingOnly(text) {
  const match = text.match(GREETING_RE);
  if (!match) return false;
  let rest = text.slice(match[0].length).replace(/^[\s,!.?;:-]+/, '');
  for (let i = 0; i < 3 && rest; i += 1) {
    const filler = rest.match(GREETING_FILLER_RE);
    if (!filler) break;
    rest = rest.slice(filler[0].length).trim();
  }
  if (!rest) return true;
  return HOW_ARE_YOU_RE.test(rest);
}

/**
 * Fast local reply for greetings, identity, thanks, and small talk. Returns a
 * warm, assistant-like string or null when the query is a real question. Never
 * calls the network and never fabricates section ids.
 */
export function casualReply(query) {
  const text = String(query ?? '').replace(/\s+/g, ' ').trim();
  if (!text) return null;
  if (HOW_ARE_YOU_RE.test(text)) {
    return 'Running at full power and glad to help. What are we teaching today?';
  }
  if (THANKS_RE.test(text)) {
    return 'Anytime! I am happy to help with the next section whenever you need it.';
  }
  if (IDENTITY_RE.test(text)) {
    return 'I am your textbook assistant here in the Retro Academy studio. I help with sections, lesson plans, quiz questions, and formulas. I am also happy to chat about anything else.';
  }
  if (CAPABILITY_RE.test(text)) {
    return 'I can explain a section in simple words, build a timed lesson plan, make quiz questions, and pull real formulas or figures from the book. I can also just chat when you need a hand.';
  }
  if (JOKE_RE.test(text)) {
    return 'Why did the student bring a ladder to physics class? To reach a higher potential! Ask me for another one any time.';
  }
  if (TIME_RE.test(text)) {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `It is ${hours}:${minutes} right now. What else can I do for you?`;
  }
  if (isGreetingOnly(text)) {
    return 'Hey there, teacher! I am at the textbook desk and ready. Ask me to explain a section, plan a lesson, make quiz questions — or just chat with me.';
  }
  if (MOOD_RE.test(text)) {
    return 'Got it. Take a short breath when you can. I am here if you want to chat or work on a class topic.';
  }
  if (BYE_RE.test(text)) {
    return 'See you next period. Your chat history will be here when you get back.';
  }
  if (AFFIRM_RE.test(text)) {
    return 'Thank you! I am glad to help. What should we do next?';
  }
  if (ACK_RE.test(text)) {
    return 'Great. Tell me the next topic or section you want to dig into, or just say hi for a chat.';
  }
  return null;
}

/** True when the teacher query asks for a lesson plan. */
export function wantsPlan(query) {
  const text = String(query ?? '');
  if (/\blesson\s*plan\b/i.test(text)) return true;
  return /\bplan\b[^.!?]{0,30}\b(lesson|class|period|session)\b/i.test(text);
}

/** Requested lesson duration in minutes, clamped to 10..120 (default 45). */
export function requestedDuration(query, fallback = 45) {
  const safeFallback = Math.min(120, Math.max(10, Math.round(Number(fallback) || 45)));
  const match = String(query ?? '').match(/\b(\d{1,3})\s*(?:m|min|mins|minute|minutes)\b/i);
  if (!match) return safeFallback;
  const parsed = Number(match[1]);
  if (!Number.isFinite(parsed) || parsed <= 0) return safeFallback;
  return Math.min(120, Math.max(10, Math.round(parsed)));
}

/** True when the ACT query asks for formulas / equation recap. */
export function wantsFormula(query) {
  return /\b(formula|formulas|equation|equations|recap|cheat\s*sheet)\b/i.test(String(query ?? ''));
}

/** True when the ACT query asks for figures / diagrams. */
export function wantsFigure(query) {
  return /\b(figure|figures|diagram|diagrams|graph|graphs|visual|visuals|picture|chart)\b/i.test(String(query ?? ''));
}

/**
 * Fast deterministic topic-only match for chat routing: only counts tokens
 * that appear in a section's number, title, vocab terms, or formula names
 * (never prose). Used to tell "explain momentum simply" (topic: momentum)
 * apart from "explain it more simply" (follow-up on the active section).
 */
const GENERIC_REQUEST_TOKENS = new Set([
  'quiz', 'quizze', 'quizzes', 'question', 'questions', 'mcq', 'test', 'tests', 'item', 'items',
  'diagram', 'diagrams', 'figure', 'figures', 'graph', 'graphs', 'visual', 'visuals',
  'picture', 'pictures', 'chart', 'charts', 'plan', 'plans', 'recap', 'cheat', 'sheet',
  'make', 'create', 'generate', 'write', 'explain', 'explanation', 'simply', 'simple',
  'more', 'detail', 'details', 'show', 'draw', 'key'
]);

export function keywordTopicMatch({ query = '', textbook = null } = {}) {
  const cleanQuery = String(query ?? '').replace(/\s+/g, ' ').trim();
  const tokens = tokenize(cleanQuery).filter((token) => !GENERIC_REQUEST_TOKENS.has(token));
  if (!tokens.length) return { sectionId: null, matchedSectionIds: [], reason: '' };
  const scored = [];
  (textbook?.units || []).forEach((unit) => {
    (unit.chapters || []).forEach((chapter) => {
      (chapter.sections || []).forEach((section) => {
        const numberTokens = tokenSet(section.sectionNumber);
        const titleTokens = tokenSet(section.title);
        const vocabTokens = tokenSet((section.vocab || []).map((entry) => entry?.term || ''));
        const formulaTokens = tokenSet((section.formulas || []).map((entry) => entry?.name || ''));
        let score = 0;
        let matched = 0;
        tokens.forEach((token) => {
          let best = 0;
          if (numberTokens.has(token)) best = 14;
          else if (titleTokens.has(token)) best = 10;
          else if (vocabTokens.has(token)) best = 7;
          else if (formulaTokens.has(token)) best = 7;
          if (best) {
            score += best;
            matched += 1;
          }
        });
        if (matched) {
          const coverage = matched / tokens.length;
          scored.push({ section, score: score * coverage * coverage });
        }
      });
    });
  });
  scored.sort((a, b) => b.score - a.score);
  if (!scored.length) return { sectionId: null, matchedSectionIds: [], reason: '' };
  const top = scored[0].section;
  return {
    sectionId: top.id,
    matchedSectionIds: [top.id],
    reason: `Topic match on Sec. ${top.sectionNumber} — ${top.title}.`
  };
}

const PLAN_STEPS = [
  { key: 'warmup', name: 'Warm-Up', share: 0.15 },
  { key: 'concept', name: 'Concept & Formulas', share: 0.35 },
  { key: 'practice', name: 'Practice', share: 0.35 },
  { key: 'exit', name: 'Exit Ticket', share: 0.15 }
];

function splitMinutes(total, shares) {
  const raw = shares.map((share) => total * share);
  const out = raw.map((value) => Math.max(1, Math.floor(value)));
  let diff = total - out.reduce((sum, value) => sum + value, 0);
  let index = 0;
  while (diff !== 0 && out.length) {
    if (diff > 0) {
      out[index % out.length] += 1;
      diff -= 1;
    } else if (out[index % out.length] > 1) {
      out[index % out.length] -= 1;
      diff += 1;
    }
    index += 1;
    if (index > 200) break;
  }
  return out;
}

function scaleMinutes(values, total) {
  const sum = values.reduce((acc, value) => acc + value, 0);
  if (!sum) return splitMinutes(total, PLAN_STEPS.map((step) => step.share));
  const out = values.map((value) => Math.max(1, Math.round((value / sum) * total)));
  let diff = total - out.reduce((acc, value) => acc + value, 0);
  let index = 0;
  while (diff !== 0 && out.length) {
    if (diff > 0) {
      out[index % out.length] += 1;
      diff -= 1;
    } else if (out[index % out.length] > 1) {
      out[index % out.length] -= 1;
      diff += 1;
    }
    index += 1;
    if (index > 200) break;
  }
  return out;
}

function stepKeyFromName(name) {
  const text = String(name ?? '').toLowerCase();
  if (/warm|exist|do\s*now|open|hook/.test(text)) return 'warmup';
  if (/exit|ticket|check|close|wrap|reflect/.test(text)) return 'exit';
  if (/pract|activ|worksheet|apply|try|problem|group/.test(text)) return 'practice';
  if (/concept|formula|teach|lecture|note|instruct|mini/.test(text)) return 'concept';
  return null;
}

/** Deterministic lesson plan built only from a real section's own content. */
export function offlinePlan({ section = null, duration = 45 } = {}) {
  if (!section || !section.id) return null;
  const total = Math.min(120, Math.max(10, Math.round(Number(duration) || 45)));
  const minutes = splitMinutes(total, PLAN_STEPS.map((step) => step.share));
  const firstFact = cleanText((section.keyFacts || [])[0], 160) || `The main idea of ${section.title}.`;
  const formula = (section.formulas || [])[0];
  const formulaText = formula ? `${cleanText(formula.name, 60)} (${cleanText(formula.equation, 60)})` : '';
  const term = cleanText((section.vocab || [])[0]?.term, 60);
  const details = {
    warmup: `Ask students to recall the previous idea, then preview Sec. ${section.sectionNumber} — ${section.title}.`,
    concept: formulaText
      ? `Teach ${section.title} with ${formulaText}. Anchor it with: ${firstFact}`
      : `Teach ${section.title}. Anchor the mini-lecture with: ${firstFact}`,
    practice: term
      ? `Students apply the idea with a guided task on "${term}", then compare answers in pairs.`
      : `Students apply the idea with a guided task that uses: ${firstFact}`,
    exit: `Quick exit ticket: students write one sentence that answers — ${firstFact}`
  };
  return {
    title: `Sec. ${section.sectionNumber} — ${section.title}`.slice(0, 80),
    duration: total,
    sectionId: section.id,
    steps: PLAN_STEPS.map((step, index) => ({
      name: step.name,
      minutes: minutes[index],
      detail: details[step.key]
    }))
  };
}

/**
 * Validate an LLM lesson plan against the active textbook. Hallucinated or
 * missing sectionId is stripped and replaced with the real section that was
 * sent to the model. Always returns 4 canonical timed steps.
 */
export function sanitizePlan(raw, {
  textbook = null,
  fallbackSectionId = null,
  duration = 45
} = {}) {
  const source = typeof raw === 'string' ? parseJSONReply(raw) : raw;
  if (!source || typeof source !== 'object' || Array.isArray(source)) return null;
  const knownIds = new Set(buildSectionIndex(textbook).map((row) => row.id));
  if (!knownIds.size) return null;

  const rawId = String(source.sectionId ?? '').trim();
  const fallbackId = fallbackSectionId && knownIds.has(String(fallbackSectionId).trim())
    ? String(fallbackSectionId).trim()
    : null;
  const sectionId = rawId && knownIds.has(rawId) ? rawId : fallbackId;
  if (!sectionId) return null;

  const section = findTextbookSectionById(textbook, sectionId);
  if (!section) return null;

  let planDuration = Math.min(120, Math.max(10, Math.round(Number(duration) || 45)));
  if (Number.isFinite(Number(source.duration))) {
    planDuration = Math.min(120, Math.max(10, Math.round(Number(source.duration))));
  } else if (typeof source.duration === 'string' && source.duration.trim()) {
    const parsed = Number(String(source.duration).match(/\d+/)?.[0]);
    if (Number.isFinite(parsed) && parsed > 0) planDuration = Math.min(120, Math.max(10, Math.round(parsed)));
  }

  const base = offlinePlan({ section, duration: planDuration });
  const rawSteps = Array.isArray(source.steps) ? source.steps : [];
  const byKey = {};
  rawSteps.forEach((step) => {
    if (!step || typeof step !== 'object') return;
    const key = stepKeyFromName(step.name ?? step.title ?? step.label);
    if (!key || byKey[key]) return;
    byKey[key] = {
      minutes: Number(step.minutes ?? step.duration),
      detail: cleanText(step.detail ?? step.description ?? step.activity ?? '', 240)
    };
  });

  const llmMinutes = PLAN_STEPS.map((step) => byKey[step.key]?.minutes);
  const allTimed = llmMinutes.every((value) => Number.isFinite(value) && value > 0);
  const minutes = allTimed
    ? scaleMinutes(llmMinutes, planDuration)
    : base.steps.map((step) => step.minutes);

  const title = cleanText(source.title, 80) || base.title;
  return {
    title,
    duration: planDuration,
    sectionId,
    steps: PLAN_STEPS.map((step, index) => ({
      name: step.name,
      minutes: minutes[index],
      detail: byKey[step.key]?.detail || base.steps[index].detail
    }))
  };
}

/** Real formulas of a section, normalized for ACT asset cards. 0..4 items. */
export function sanitizeSectionFormulas(section) {
  if (!section || !section.id) return [];
  return (section.formulas || [])
    .filter((formula) => formula && cleanText(formula.id, 60) && cleanText(formula.name, 80) && cleanText(formula.equation, 120))
    .slice(0, 4)
    .map((formula) => ({
      id: String(formula.id),
      name: cleanText(formula.name, 80),
      equation: cleanText(formula.equation, 140),
      latex: formula.latex || null,
      variables: cleanText(formula.variables, 200),
      sectionId: section.id
    }));
}

/** Real figure ids assigned to a section, filtered to strings. 0..4 items. */
export function sanitizeSectionFigureIds(section) {
  if (!section || !section.id) return [];
  return (section.figureIds || [])
    .map((id) => cleanText(id, 60))
    .filter(Boolean)
    .slice(0, 4);
}
