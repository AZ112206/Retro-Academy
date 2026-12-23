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
