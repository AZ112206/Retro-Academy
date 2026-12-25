// textbooks/english/vocab/index.js — Weekly Vocab Books loader + pure helpers.
// Three rigor tracks (standard / honors / advanced), each with 5 complete weeks
// of 20 distinct words (100 words per track = 300 total). A player can pull a
// full 100-word packet from any single track with zero duplicates, and the
// multi-week auto-pull walks Week 1 -> Week 5 in order.
//
// The pagination helpers here are pure and deterministic so the live preview,
// the cost meter and the tests all agree on page counts.

import standard from './standard.json' with { type: 'json' };
import honors from './honors.json' with { type: 'json' };
import advanced from './advanced.json' with { type: 'json' };
import roots from './roots.json' with { type: 'json' };

export const TRACK_ORDER = ['standard', 'honors', 'advanced'];

export const TRACK_LABELS = {
  standard: 'STANDARD',
  honors: 'HONORS',
  advanced: 'ADVANCED'
};

export const TRACK_RIGOR = { standard: 0, honors: 1, advanced: 2 };

export const VOCAB_TRACKS = { standard, honors, advanced };
export const ROOTS_BANK = roots;

/** All root entries in the roots bank. */
export function getAllRoots() {
  return Array.isArray(roots?.roots) ? roots.roots : [];
}

/** Convert a root entry into a word-like object for quiz generation. */
export function rootToWord(root) {
  if (!root) return null;
  return {
    id: root.id,
    term: root.root,
    partOfSpeech: 'root',
    definition: root.meaning,
    sampleSentence: (root.examples || []).join(', '),
    difficulty: 'standard',
    bookTag: 'root'
  };
}

/** Get roots as word-like objects. */
export function getRootsAsWords(count = 20, seed = null) {
  const roots = getAllRoots();
  const want = Math.max(0, Math.min(Math.floor(Number(count) || 0), roots.length));
  if (want === 0) return [];
  if (seed === null || seed === undefined) {
    return roots.slice(0, want).map(rootToWord).filter(Boolean);
  }
  const shuffled = shuffleWithSeed(roots, `roots|${seed}`);
  const picked = [];
  const seen = new Set();
  for (const root of shuffled) {
    if (seen.has(root.id)) continue;
    seen.add(root.id);
    picked.push(rootToWord(root));
    if (picked.length >= want) break;
  }
  return picked;
}

const resolveTrack = (track) => {
  if (track && typeof track === 'object' && Array.isArray(track.weeks)) return track;
  const key = String(track || 'standard').toLowerCase();
  return VOCAB_TRACKS[key] || VOCAB_TRACKS.standard;
};

/** All track books in display order: [standard, honors, advanced]. */
export function getAllTracks() {
  return TRACK_ORDER.map((key) => VOCAB_TRACKS[key]);
}

/** Week objects for one track (each: { week, label, theme, words }). */
export function getWeeks(track) {
  const book = resolveTrack(track);
  return Array.isArray(book.weeks) ? book.weeks : [];
}

/** The 20 words of one week (empty array when the week does not exist). */
export function getWordsByWeek(track, weekNum) {
  const week = getWeeks(track).find((entry) => Number(entry.week) === Number(weekNum));
  return week ? (week.words || []) : [];
}

/** Every word in a track, in week order. */
export function getAllWords(track) {
  return getWeeks(track).flatMap((week) => week.words || []);
}

/**
 * Pull `count` words starting at `startWeek`, walking forward across weeks
 * (Week 1 -> Week 5 then wrapping if needed) with zero duplicates. Clamped to
 * the track's total word count (100).
 */
export function pullWords(track, { startWeek = 1, count = 20 } = {}) {
  const weeks = getWeeks(track);
  const total = getAllWords(track).length;
  const want = Math.max(0, Math.min(Math.floor(Number(count) || 0), total));
  if (!weeks.length || want === 0) return [];
  const foundIndex = weeks.findIndex((week) => Number(week.week) === Number(startWeek));
  const startIndex = foundIndex >= 0 ? foundIndex : 0;
  const ordered = [...weeks.slice(startIndex), ...weeks.slice(0, startIndex)];
  const out = [];
  for (const week of ordered) {
    for (const word of week.words || []) {
      if (out.length >= want) break;
      out.push(word);
    }
    if (out.length >= want) break;
  }
  return out;
}

/** Week numbers touched by a pull — e.g. [1, 2, 3] for Week 1 + 45 words. */
export function weeksForPull(track, { startWeek = 1, count = 20 } = {}) {
  const weeks = getWeeks(track);
  const total = getAllWords(track).length;
  const want = Math.max(0, Math.min(Math.floor(Number(count) || 0), total));
  if (!weeks.length || want === 0) return [];
  const foundIndex = weeks.findIndex((week) => Number(week.week) === Number(startWeek));
  const startIndex = foundIndex >= 0 ? foundIndex : 0;
  const ordered = [...weeks.slice(startIndex), ...weeks.slice(0, startIndex)];
  const touched = [];
  let taken = 0;
  for (const week of ordered) {
    if (taken >= want) break;
    const available = (week.words || []).length;
    if (available <= 0) continue;
    touched.push(Number(week.week));
    taken += Math.min(available, want - taken);
  }
  return [...new Set(touched)];
}

export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/** Clamp a letter to A–Z (single uppercase character). */
export function normalizeLetter(letter) {
  const text = String(letter ?? '').trim().toUpperCase();
  if (text.length === 1 && text >= 'A' && text <= 'Z') return text;
  return 'A';
}

/** Return [start, end] in A–Z order (swaps when the player picks Z to A). */
export function normalizeLetterRange(startLetter, endLetter) {
  const start = normalizeLetter(startLetter);
  const end = normalizeLetter(endLetter);
  return start <= end ? [start, end] : [end, start];
}

/** Personal random pick: `count` unique words from the track. */
export function getWordsRandom(track, count = 20, seed = Math.random()) {
  const words = getAllWords(track);
  const want = Math.max(0, Math.min(Math.floor(Number(count) || 0), words.length));
  if (want === 0) return [];
  const shuffled = shuffleWithSeed(words, `random|${track}|${seed}`);
  const seen = new Set();
  const picked = [];
  for (const word of shuffled) {
    if (seen.has(word.id)) continue;
    seen.add(word.id);
    picked.push(word);
    if (picked.length >= want) break;
  }
  return picked;
}

const byTermAZ = (a, b) => {
  const left = String(a.term || '').toLowerCase();
  const right = String(b.term || '').toLowerCase();
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
};

/** All track words whose first letter falls inside [startLetter, endLetter], A→Z. */
export function wordsInLetterRange(track, startLetter = 'A', endLetter = 'Z') {
  const [start, end] = normalizeLetterRange(startLetter, endLetter);
  const out = [];
  const seen = new Set();
  for (const word of getAllWords(track)) {
    const initial = String(word.term || '').trim().charAt(0).toUpperCase();
    if (initial < start || initial > end) continue;
    if (seen.has(word.id)) continue;
    seen.add(word.id);
    out.push(word);
  }
  return out.sort(byTermAZ);
}

/**
 * Alphabetical pull inside the letter range, up to `count` words, sorted A→Z.
 * With `seed`: pick a random subset of the range (still printed A→Z).
 * Without `seed`: take the first `count` words of the range.
 */
export function getWordsByLetterRange(track, startLetter = 'A', endLetter = 'Z', count = 20, seed = null) {
  const want = Math.max(0, Math.floor(Number(count) || 0));
  if (want === 0) return [];
  const range = wordsInLetterRange(track, startLetter, endLetter);
  if (seed === null || seed === undefined) return range.slice(0, want);
  const [start, end] = normalizeLetterRange(startLetter, endLetter);
  const seen = new Set();
  const picked = [];
  for (const word of shuffleWithSeed(range, `alpha|${track}|${start}|${end}|${seed}`)) {
    if (seen.has(word.id)) continue;
    seen.add(word.id);
    picked.push(word);
    if (picked.length >= want) break;
  }
  return picked.sort(byTermAZ);
}

// ---------------------------------------------------------------------------
// Per-section question allocation (mixed quiz / test mode)
// ---------------------------------------------------------------------------

export function normalizeFormatIds(formats = []) {
  const requested = (Array.isArray(formats) ? formats : [formats])
    .map((entry) => (typeof entry === 'string' ? entry : entry?.id))
    .filter((id) => QUIZ_FORMAT_BY_ID[id]);
  return [...new Set(requested)];
}

/** Spread `total` words evenly across the enabled sections (largest remainder). */
export function evenSplitCounts(formats = [], total = 0) {
  const ids = normalizeFormatIds(formats);
  const cap = Math.max(0, Math.floor(Number(total) || 0));
  if (!ids.length) return {};
  const base = Math.floor(cap / ids.length);
  let remainder = cap - base * ids.length;
  const counts = {};
  ids.forEach((id) => {
    counts[id] = base + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;
  });
  return counts;
}

/** Sum of allocated questions for the enabled sections. */
export function allocatedQuestions(counts = {}, formats = []) {
  return normalizeFormatIds(formats).reduce(
    (sum, id) => sum + Math.max(0, Math.round(Number(counts?.[id]) || 0)),
    0
  );
}

/**
 * Per-section cap: every section is a whole number between 0 and `total` (the
 * active list's word count). Each section is independent, so a 10-word list can
 * ask for 10 matching AND 10 sentence items when both sections are enabled.
 * A missing entry defaults to the full word count.
 */
export function clampSectionCounts(counts = {}, formats = [], total = 0) {
  const ids = normalizeFormatIds(formats);
  const cap = Math.max(0, Math.floor(Number(total) || 0));
  const out = {};
  ids.forEach((id) => {
    const raw = counts?.[id];
    if (raw === undefined || raw === null || raw === '') {
      out[id] = cap;
      return;
    }
    const value = Math.max(0, Math.round(Number(raw) || 0));
    out[id] = Math.min(value, cap);
  });
  return out;
}

/** Set one section's count; other sections keep their own counts. */
export function setSectionCount(counts = {}, formats = [], formatId, nextValue, total = 0) {
  const ids = normalizeFormatIds(formats);
  const base = clampSectionCounts(counts, ids, total);
  if (!ids.includes(formatId)) return base;
  const cap = Math.max(0, Math.floor(Number(total) || 0));
  const value = Math.max(0, Math.min(cap, Math.round(Number(nextValue) || 0)));
  return { ...base, [formatId]: value };
}

/** Fill every enabled section with the full word count. */
export function fillSectionCounts(formats = [], total = 0) {
  const ids = normalizeFormatIds(formats);
  const cap = Math.max(0, Math.floor(Number(total) || 0));
  const out = {};
  ids.forEach((id) => {
    out[id] = cap;
  });
  return out;
}

// ---------------------------------------------------------------------------
// Rigor track inference + neutral telemetry badge (never blocks the player)
// ---------------------------------------------------------------------------

export function trackFromCourseLabel(label) {
  const lower = String(label || '').toLowerCase();
  if (/\b(ap|advanced|college|ib)\b/.test(lower) || lower.includes('advanced')) return 'advanced';
  if (lower.includes('honor')) return 'honors';
  return 'standard';
}

export function rigorBadge(selectedTrack, activeTrack) {
  const delta = (TRACK_RIGOR[selectedTrack] ?? 0) - (TRACK_RIGOR[activeTrack] ?? 0);
  if (delta === 0) return 'RIGOR: MATCH';
  return `RIGOR: ${delta > 0 ? '+' : ''}${delta}`;
}

// ---------------------------------------------------------------------------
// Deterministic shuffling (same seed = same paper, even while editing)
// ---------------------------------------------------------------------------

export function hashSeed(text) {
  const input = String(text ?? '');
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function seededRandom(seed) {
  let state = hashSeed(seed);
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithSeed(list, seed) {
  const source = Array.isArray(list) ? [...list] : [];
  const random = seededRandom(seed);
  for (let i = source.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [source[i], source[j]] = [source[j], source[i]];
  }
  return source;
}

// ---------------------------------------------------------------------------
// Quiz format definitions + page capacity
// ---------------------------------------------------------------------------

export const QUIZ_FORMATS = [
  {
    id: 'matching',
    label: 'MATCHING',
    capacity: 14,
    instructions: 'Match each term on the left to the correct lettered definition on the right. Write the letter on the line.'
  },
  {
    id: 'multipleChoice',
    label: 'MULTIPLE CHOICE',
    // Full-size prompt + 4 options fit 6 per fixed page; item 7 moves to the next page.
    capacity: 6,
    instructions: 'Circle the letter of the best definition for each term.'
  },
  {
    id: 'fillBlank',
    label: 'FILL-IN-THE-BLANK',
    capacity: 14,
    instructions: 'Complete each sentence with the correct vocabulary word. Words may be used once.'
  },
  {
    id: 'shortDefinition',
    label: 'SHORT DEFINITION',
    // Prompt + 2 answer lines fit 10 per fixed page at the same font size.
    capacity: 10,
    instructions: 'Write a short definition for each term in your own words.'
  },
  {
    id: 'writeSentences',
    label: 'WRITE SENTENCES',
    capacity: 5,
    instructions: 'Write an original sentence that uses each term correctly.'
  },
  {
    id: 'synonymAntonym',
    label: 'SYNONYM / ANTONYM',
    capacity: 10,
    instructions: 'For each term, write a synonym and an antonym.'
  },
  {
    id: 'contextClues',
    label: 'CONTEXT CLUES',
    capacity: 8,
    instructions: 'Read each sentence and write the vocabulary word that fits.'
  },
  {
    id: 'wordRoots',
    label: 'WORD ROOTS',
    capacity: 10,
    instructions: 'Identify the root, prefix, or suffix in each term and explain its meaning.'
  }
];

export const QUIZ_FORMAT_BY_ID = Object.fromEntries(QUIZ_FORMATS.map((entry) => [entry.id, entry]));

export const HANDOUT_CAPACITY = { study: 8, blank: 6 };

export const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export function partLabel(formatIndex) {
  const numeral = ROMAN_NUMERALS[formatIndex] || String(formatIndex + 1);
  return `PART ${numeral}`;
}

// ---------------------------------------------------------------------------
// Inline edit overlay + question builders
// ---------------------------------------------------------------------------

/** Apply player inline edits ({ [wordId]: { term, definition, sampleSentence } }). */
export function applyWordEdits(word, edits = {}) {
  if (!word) return word;
  const patch = edits && edits[word.id] ? edits[word.id] : {};
  return {
    ...word,
    term: patch.term !== undefined ? patch.term : word.term,
    definition: patch.definition !== undefined ? patch.definition : word.definition,
    sampleSentence: patch.sampleSentence !== undefined ? patch.sampleSentence : word.sampleSentence
  };
}

/** Replace the target term in a sentence with a blank line. */
export function blankOutWord(sentence, term) {
  const text = String(sentence || '');
  const word = String(term || '').trim();
  if (!word) return text;
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Also catch the common inflected form (abandoned, accumulates, debated...).
  const pattern = `\\b${escaped}(?:s|es|ed|d|ing)?\\b`;
  const tester = new RegExp(pattern, 'i');
  if (!tester.test(text)) return `________  ${text}`;
  return text.replace(new RegExp(pattern, 'ig'), '________');
}

/**
 * Build the question items for one quiz format from the current word list.
 * `pool` is an optional larger word list used to fill multiple-choice
 * distractors when the active list has fewer than 4 words.
 */
export function buildFormatItems(formatId, words = [], { seed = '', pool = [] } = {}) {
  const list = Array.isArray(words) ? words.filter(Boolean) : [];
  if (formatId === 'matching') {
    return list.map((word) => ({
      format: 'matching',
      wordId: word.id,
      term: word.term,
      definition: word.definition,
      prompt: word.term,
      answer: word.definition
    }));
  }
  if (formatId === 'multipleChoice') {
    const candidatePool = list.length >= 4 ? list : (Array.isArray(pool) && pool.length >= 4 ? pool : list);
    return list.map((word, index) => {
      const candidates = candidatePool.filter((entry) => (
        entry && entry.id !== word.id && entry.definition && entry.definition !== word.definition
      ));
      const distractors = shuffleWithSeed(candidates, `${seed}|mc|${word.id}`).slice(0, 3);
      const optionEntries = shuffleWithSeed(
        [
          { wordId: word.id, text: word.definition },
          ...distractors.map((entry) => ({ wordId: entry.id, text: entry.definition }))
        ],
        `${seed}|opts|${word.id}|${index}`
      );
      const answerIndex = optionEntries.findIndex((entry) => entry.wordId === word.id);
      return {
        format: 'multipleChoice',
        wordId: word.id,
        term: word.term,
        definition: word.definition,
        prompt: `Which definition best matches "${word.term}"?`,
        options: optionEntries.map((entry) => entry.text),
        optionEntries,
        answer: String.fromCharCode(65 + Math.max(0, answerIndex))
      };
    });
  }
  if (formatId === 'fillBlank') {
    return list.map((word) => ({
      format: 'fillBlank',
      wordId: word.id,
      term: word.term,
      definition: word.definition,
      prompt: blankOutWord(word.sampleSentence, word.term),
      answer: word.term
    }));
  }
  if (formatId === 'shortDefinition') {
    return list.map((word) => ({
      format: 'shortDefinition',
      wordId: word.id,
      term: word.term,
      definition: word.definition,
      prompt: word.term,
      answer: word.definition
    }));
  }
  if (formatId === 'writeSentences') {
    return list.map((word) => ({
      format: 'writeSentences',
      wordId: word.id,
      term: word.term,
      definition: word.definition,
      prompt: word.term,
      answer: word.sampleSentence,
      lines: 3
    }));
  }
  if (formatId === 'synonymAntonym') {
    return list.map((word) => ({
      format: 'synonymAntonym',
      wordId: word.id,
      term: word.term,
      definition: word.definition,
      prompt: word.term,
      answer: ''
    }));
  }
  if (formatId === 'contextClues') {
    return list.map((word) => ({
      format: 'contextClues',
      wordId: word.id,
      term: word.term,
      definition: word.definition,
      prompt: word.sampleSentence,
      answer: word.term
    }));
  }
  if (formatId === 'wordRoots') {
    return list.map((word) => ({
      format: 'wordRoots',
      wordId: word.id,
      term: word.term,
      definition: word.definition,
      prompt: word.term,
      answer: ''
    }));
  }
  return [];
}

// ---------------------------------------------------------------------------
// Pagination — one page descriptor per printed sheet
// ---------------------------------------------------------------------------

/**
 * Build the physical page stack for a vocab handout or quiz.
 * - Handout STUDY SHEET packs 8 words/page; BLANK FILL-IN packs 6 words/page.
 * - Quiz formats each paginate by their own capacity (WRITE SENTENCES is the
 *   heaviest because it prints lined writing space). Capacities are sized so
 *   every question keeps the same font size on the fixed page; overflow goes
 *   to the next page instead of shrinking.
 * - WORD BANK > 40 words takes its own front page; otherwise it rides page 1.
 * - SCRAP PAPER adds one extra sheet at the end.
 */
export const MAX_EXTRA_BLANK_PAGES = 10;

export function clampExtraBlankPages(raw) {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(MAX_EXTRA_BLANK_PAGES, n));
}

export function buildVocabPages({
  words = [],
  mode = 'handout',
  handoutStyle = 'study',
  formats = ['matching'],
  wordBank = false,
  scrapPaper = false,
  extraBlankPages = 0,
  stackSections = false,
  handoutBelow = true,
  seed = 'vocab',
  pool = [],
  sectionCounts = null
} = {}) {
  const list = Array.isArray(words) ? words.filter(Boolean) : [];
  const pages = [];
  if (!list.length) return [{ kind: 'empty', items: [], part: null, continued: false }];

  // SCRAP PAPER adds one lined scratch sheet, then any EXTRA BLANK PAGES after it.
  const pushScratch = () => {
    if (!scrapPaper) return;
    pages.push({ kind: 'scrap', items: [], part: null, continued: false });
    const extra = clampExtraBlankPages(extraBlankPages);
    for (let i = 0; i < extra; i += 1) {
      pages.push({ kind: 'blank', items: [], part: null, continued: false });
    }
  };

  if (mode === 'handout') {
    const style = handoutStyle === 'blank' ? 'blank' : 'study';
    const capacity = HANDOUT_CAPACITY[style];
    // BELOW = pack words one under another up to the page capacity.
    // NEW PAGE = every single word starts its own page.
    const perPage = handoutBelow === false ? 1 : capacity;
    for (let start = 0; start < list.length; start += perPage) {
      pages.push({
        kind: 'content',
        mode: 'handout',
        handoutStyle: style,
        part: null,
        partLabel: null,
        continued: start > 0,
        itemOffset: start,
        items: list.slice(start, start + perPage).map((word, index) => ({
          format: 'handout',
          wordId: word.id,
          word,
          number: start + index + 1
        }))
      });
    }
    pushScratch();
    return pages;
  }

  const requested = normalizeFormatIds(formats);
  const activeFormats = requested.length ? requested : ['matching'];
  // Per-section counts (quiz / test): each section can request up to the
  // active word count. Sections capped at 0 do not print, and the printed
  // parts renumber Part I, II... from the first printed section.
  const sectionCaps = sectionCounts && typeof sectionCounts === 'object' ? sectionCounts : null;
  const sectionLimit = (formatId) => {
    if (!sectionCaps) return null;
    return Math.max(0, Math.round(Number(sectionCaps[formatId]) || 0));
  };
  const printedFormats = sectionCaps
    ? activeFormats.filter((id) => sectionLimit(id) > 0)
    : activeFormats;
  const bankOnOwnPage = Boolean(wordBank) && list.length > 40;
  if (bankOnOwnPage) {
    pages.push({
      kind: 'wordbank',
      items: [],
      part: null,
      continued: false,
      terms: list.map((word) => word.term)
    });
  }

  // Each page can hold one or more stacked section blocks. `stackSections`
  // OFF = every section starts a fresh page (existing layout).
  // ON = the next section prints below the previous one when the page still
  // has room (page budget = 1, measured in fractions of each format capacity).
  const stackMode = Boolean(stackSections);
  const formatUnit = (id) => 1 / ((QUIZ_FORMAT_BY_ID[id] && QUIZ_FORMAT_BY_ID[id].capacity) || 1);
  const pageUsed = (page) => (page.blocks || []).reduce((sum, block, blockIndex) => {
    const unit = formatUnit(block.format);
    return sum + block.items.length * unit + (blockIndex > 0 ? unit : 0);
  }, 0);

  const buildBlock = (formatId, meta, formatIndex, chunk, start) => {
    const block = {
      format: formatId,
      formatLabel: meta.label,
      part: formatIndex + 1,
      partLabel: partLabel(formatIndex),
      instructions: meta.instructions,
      continued: start > 0,
      itemOffset: start,
      items: chunk.map((item, index) => ({ ...item, number: start + index + 1 }))
    };
    if (formatId === 'matching') {
      const shuffled = shuffleWithSeed(
        chunk.map((item) => ({
          wordId: item.wordId,
          term: item.term,
          definition: item.definition
        })),
        `${seed}|matching|${start}`
      );
      block.definitions = shuffled.map((entry, index) => ({
        ...entry,
        letter: String.fromCharCode(65 + index)
      }));
    }
    return block;
  };

  const makeQuizPage = (block) => {
    const page = {
      kind: 'content',
      mode: 'quiz',
      format: block.format,
      formatLabel: block.formatLabel,
      part: block.part,
      partLabel: block.partLabel,
      instructions: block.instructions,
      continued: block.continued,
      itemOffset: block.itemOffset,
      items: block.items,
      blocks: [block],
      wordBank: !bankOnOwnPage && Boolean(wordBank) && pages.length === 0,
      wordBankTerms: (!bankOnOwnPage && Boolean(wordBank) && pages.length === 0)
        ? list.map((word) => word.term)
        : []
    };
    if (block.definitions) page.definitions = block.definitions;
    return page;
  };

  let openPage = null;
  printedFormats.forEach((formatId, formatIndex) => {
    const meta = QUIZ_FORMAT_BY_ID[formatId];
    let allItems = buildFormatItems(formatId, list, { seed: `${seed}|${formatId}`, pool });
    const limit = sectionLimit(formatId);
    if (limit !== null) allItems = allItems.slice(0, limit);
    if (!allItems.length) return;
    const unit = formatUnit(formatId);
    let start = 0;
    while (start < allItems.length) {
      let targetPage = stackMode ? openPage : null;
      if (stackMode && targetPage) {
        const remaining = 1 - pageUsed(targetPage);
        // Need room for the section header + at least one item.
        if (remaining < unit) targetPage = null;
      }
      let maxItems;
      if (!targetPage) {
        maxItems = meta.capacity;
      } else {
        const remaining = 1 - pageUsed(targetPage) - unit;
        maxItems = Math.max(1, Math.floor((remaining + 1e-9) / unit));
      }
      maxItems = Math.min(maxItems, allItems.length - start);
      if (maxItems < 1) {
        // Not enough room even for one item — close this page and try a fresh one.
        openPage = null;
        continue;
      }
      const chunk = allItems.slice(start, start + maxItems);
      const block = buildBlock(formatId, meta, formatIndex, chunk, start);
      if (!targetPage) {
        const page = makeQuizPage(block);
        pages.push(page);
        if (stackMode) openPage = page;
      } else {
        targetPage.blocks.push(block);
      }
      start += chunk.length;
    }
  });

  pushScratch();
  return pages;
}

export function countVocabPages(config = {}) {
  return buildVocabPages(config).length;
}

/** Default instructions for the handout packet modes. */
export function handoutInstructions(style = 'study') {
  if (style === 'blank') return 'For each term, write the definition and an original sentence on the lines provided.';
  return 'Study each term, its part of speech, its definition, and the sample sentence.';
}
