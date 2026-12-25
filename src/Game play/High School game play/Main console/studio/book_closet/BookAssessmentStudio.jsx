// BookAssessmentStudio.jsx — integrated Book Quiz / Test / Reading Sheet (CW/HW)
// Assignment Builder for the English department in Retro-Academy. Same menu
// shape as VOCAB LISTS: course link, rigor track, drag-to-reorder sections,
// live paginated paper preview with click-to-edit text, PAPER & WASTE meter,
// and SAVE TO LIBRARY.

import { useEffect, useMemo, useRef, useState } from 'react';
import PreviewModal from '../../PreviewModal.jsx';
import PaperSheetHeader from '../paperSheet.jsx';
import { paperSheetStyles } from '../paperSheetStyles.js';
import { estimateVocabPrint, WASTE_LEVELS } from '../costMeter.js';
import { Chip, Stat, EditableText, WordBankBox, studioStyles as styles } from '../studioShared.jsx';
import { subjectKeyFromCourse } from '../courseModel.js';
import {
  TRACK_ORDER,
  TRACK_LABELS,
  trackFromCourseLabel,
  rigorBadge,
  partLabel,
  clampExtraBlankPages,
  MAX_EXTRA_BLANK_PAGES,
  shuffleWithSeed,
  QUIZ_FORMATS,
  QUIZ_FORMAT_BY_ID,
  evenSplitCounts,
  clampSectionCounts,
  setSectionCount as setSectionCountValue,
  allocatedQuestions,
  fillSectionCounts,
  buildFormatItems,
  blankOutWord
} from '../textbooks/english/vocab/index.js';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SECTION_IDS = ['mcq', 'short_answer', 'true_false', 'matching', 'fill_in_blank', 'passage_quote_id', 'essay_prompt'];

const SECTION_META = {
  mcq: { label: 'MCQ (MULTIPLE CHOICE)', title: 'MULTIPLE CHOICE', cap: 50 },
  short_answer: { label: 'SHORT ANSWER', title: 'SHORT ANSWER', cap: 20 },
  true_false: { label: 'TRUE / FALSE', title: 'TRUE / FALSE', cap: 20 },
  matching: { label: 'MATCHING', title: 'MATCHING', cap: 20 },
  fill_in_blank: { label: 'FILL-IN-THE-BLANK', title: 'FILL-IN-THE-BLANK', cap: 20 },
  passage_quote_id: { label: 'PASSAGE / QUOTE ID', title: 'PASSAGE / QUOTE IDENTIFICATION', cap: 20 },
  essay_prompt: { label: 'ESSAY PROMPT', title: 'ESSAY', cap: 20 }
};

const MAX_ITEMS = 60;
const MAX_POINTS = 200;
const MAX_POINTS_EACH = 10;

const DEFAULT_TYPES = {
  mcq: true, short_answer: false, true_false: false, matching: false,
  fill_in_blank: false, passage_quote_id: false, essay_prompt: false
};
const DEFAULT_COUNTS = {
  mcq: 5, short_answer: 3, true_false: 5, matching: 5,
  fill_in_blank: 5, passage_quote_id: 3, essay_prompt: 1
};
const DEFAULT_POINTS = {
  mcq: 2, short_answer: 5, true_false: 1, matching: 2,
  fill_in_blank: 2, passage_quote_id: 3, essay_prompt: 10
};

const SHORT_ANSWER_LINES = { compact: 2, standard: 3, extended: 5 };
const ESSAY_LINES = 8;
const EVIDENCE_BY_RIGOR = { easy: 2, balanced: 3, brutal: 4 };

const PLACEHOLDER_OPTIONS = [
  'Correct application of the concept',
  'Close, but confuses cause with correlation',
  'Describes a related but different concept',
  'Correct definition, wrong context',
  'Not supported by the text'
];

const RIGOR_FORECAST = {
  easy: 'High student morale, grade-inflation audit risk from Admin/Dept Head.',
  balanced: 'Steady morale, Dept Head on track.',
  brutal: 'Revolt/low-morale risk, higher rigor respect (with parent-email escalation risk if class average crashes).'
};

// Page capacity in layout "units" (~ one printed text line each).
const PAGE_UNITS = 32;
const FIRST_PAGE_UNITS = 29;
const SECTION_HEAD_UNITS = 2.6;
const CONT_HEAD_UNITS = 1.6;
const WORD_BANK_UNITS = 3.5;

const WASTE_COLORS = ['#39FF14', '#9acb92', '#f6d365', '#ff9f43', '#ff5a5a'];

const dollar = (value) => (Number.isFinite(value) && value % 1 ? `$${value.toFixed(2)}` : `$${Math.round(value || 0)}`);
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const toInt = (raw, fallback = 0) => {
  const n = Math.round(Number(raw));
  return Number.isFinite(n) ? n : fallback;
};

function kindLabelFor(assignmentType, cwHwMode) {
  if (assignmentType === 'reading_sheet') return cwHwMode === 'hw' ? 'READING SHEET (HW)' : 'READING SHEET (CW)';
  return assignmentType === 'test' ? 'TEST' : 'QUIZ';
}

const ORDER_STORAGE_KEY = 'ra.bookAssessment.sectionOrder';

function normalizeOrder(order) {
  const valid = Array.isArray(order) ? order.filter((id, i) => SECTION_IDS.includes(id) && order.indexOf(id) === i) : [];
  return [...valid, ...SECTION_IDS.filter((id) => !valid.includes(id))];
}

// Persisted section layout (order + which types are on) across builder sessions.
function loadStoredLayout() {
  try {
    const raw = window.localStorage?.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      sectionOrder: normalizeOrder(parsed?.sectionOrder),
      questionTypes: { ...DEFAULT_TYPES, ...(parsed?.questionTypes && typeof parsed.questionTypes === 'object' ? parsed.questionTypes : {}) }
    };
  } catch {
    return null;
  }
}

function initialPeriodFor(schedule, activePeriod, coursePeriod) {
  const entries = Array.isArray(schedule) ? schedule : [];
  const english = entries.filter((entry) => entry.teaching && subjectKeyFromCourse(entry.label) === 'english');
  const preferred = english.find((entry) => entry.period === activePeriod)
    || english.find((entry) => entry.period === coursePeriod)
    || english[0];
  const fallback = entries.find((entry) => entry.period === activePeriod)
    || entries.find((entry) => entry.period === coursePeriod)
    || entries[0];
  const chosen = preferred || fallback;
  return chosen ? chosen.period : null;
}

// Clamp every active section to its own cap, then to the 60-item / 200-pt
// totals in section order. Inactive sections print 0.
function fitCounts(order, types, counts, pointsEach) {
  let items = 0;
  let points = 0;
  const out = {};
  order.forEach((id) => {
    if (!types[id]) {
      out[id] = 0;
      return;
    }
    const pts = pointsEach[id] || 1;
    let n = clamp(toInt(counts[id], 0), 0, SECTION_META[id].cap);
    n = Math.min(n, MAX_ITEMS - items, Math.floor((MAX_POINTS - points) / pts));
    n = Math.max(0, n);
    out[id] = n;
    items += n;
    points += n * pts;
  });
  return out;
}

// ---------------------------------------------------------------------------
// Unit data → question pools
// ---------------------------------------------------------------------------

function unitPools(selectedUnits) {
  const quotes = [];
  const vocab = [];
  const characters = [];
  const labels = [];
  const seenWords = new Set();
  selectedUnits.forEach((unit) => {
    const unitLabel = unit.label || unit.unitId;
    labels.push(unitLabel);
    (unit.keyQuotes || []).forEach((quote) => {
      const text = typeof quote === 'string' ? quote : quote?.text;
      if (text) quotes.push({ text, speaker: typeof quote === 'object' ? quote.speaker || '' : '', unitLabel });
    });
    (unit.vocab || []).forEach((entry) => {
      const word = typeof entry === 'string' ? entry : (entry?.word || entry?.term);
      if (!word || seenWords.has(word.toLowerCase())) return;
      seenWords.add(word.toLowerCase());
      vocab.push({ word, definition: typeof entry === 'object' ? entry.definition || '' : '' });
    });
    (unit.keyCharacters || []).forEach((name) => {
      if (name && !characters.includes(name)) characters.push(name);
    });
  });
  return { quotes, vocab, characters, labels };
}

function buildSectionItems(sectionId, count, ctx) {
  const { pools, seed, mcqChoices, bookTitle, rigor, quoteList } = ctx;
  const labels = pools.labels.length ? pools.labels : [bookTitle];
  const label = (i) => labels[(i + seed) % labels.length];
  const hasChars = pools.characters.length > 0;
  const character = (i) => (hasChars ? pools.characters[(i + seed) % pools.characters.length] : 'the main character');
  const vocab = shuffleWithSeed(pools.vocab, `${seed}|vocab`);
  const defined = vocab.filter((entry) => entry.definition);
  const items = [];

  for (let i = 0; i < count; i += 1) {
    const key = `${sectionId}:${i}`;
    const t = i + seed;
    if (sectionId === 'mcq') {
      if (defined.length >= 2 && i % 3 === 2) {
        const entry = defined[Math.floor(i / 3) % defined.length];
        const others = shuffleWithSeed(defined.filter((d) => d.word !== entry.word), `${seed}|${key}|d`)
          .map((d) => d.definition);
        const options = [{ text: entry.definition, correct: true }];
        for (let j = 0; options.length < mcqChoices; j += 1) {
          options.push({ text: others[j] || PLACEHOLDER_OPTIONS[options.length], correct: false });
        }
        items.push({ key, prompt: `As used in ${label(i)}, "${entry.word}" most nearly means:`, options });
      } else {
        const templates = [
          `Which statement best describes the main conflict in ${label(i)}?`,
          hasChars ? `What does ${character(i)} most want in ${label(i)}?` : `Which statement best describes the concept in ${label(i)}?`,
          `Which detail from ${label(i)} best supports the central theme?`,
          `Why does the author most likely include this scene in ${label(i)}?`
        ];
        const options = PLACEHOLDER_OPTIONS.slice(0, mcqChoices).map((text, j) => ({ text, correct: j === 0 }));
        items.push({ key, prompt: templates[t % templates.length], options });
      }
    } else if (sectionId === 'short_answer') {
      const templates = [
        `Summarize the most important event in ${label(i)} in 2–3 sentences.`,
        `Explain how ${character(i)} changes over the course of ${label(i)}. Use at least one detail from the text.`,
        `What conflict drives ${label(i)}? Explain in 2–3 sentences.`,
        `Describe the mood of ${label(i)} and cite one detail that creates it.`,
        `Why is ${character(i)} important to ${label(i)}? Support your answer with evidence.`
      ];
      items.push({ key, prompt: templates[t % templates.length] });
    } else if (sectionId === 'true_false') {
      const candidates = [];
      pools.characters.forEach((name) => candidates.push({ prompt: `${name} appears in ${labels[0]}.`, answer: 'TRUE' }));
      defined.forEach((entry, j) => {
        if (j % 2 === 0 || defined.length < 2) {
          candidates.push({ prompt: `"${entry.word}" means "${entry.definition}."`, answer: 'TRUE' });
        } else {
          const wrong = defined[(j + 1) % defined.length];
          candidates.push({ prompt: `"${entry.word}" means "${wrong.definition}."`, answer: 'FALSE' });
        }
      });
      pools.quotes.forEach((quote) => {
        if (quote.speaker) candidates.push({ prompt: `"${quote.text}" is spoken by ${quote.speaker}.`, answer: 'TRUE' });
      });
      const pick = candidates.length
        ? shuffleWithSeed(candidates, `${seed}|tf`)[i % candidates.length]
        : { prompt: 'True or False: The statement is correct.', answer: 'TRUE' };
      items.push({ key, ...pick });
    } else if (sectionId === 'matching') {
      const entry = defined[i];
      items.push(entry
        ? { key, prompt: entry.word, definition: entry.definition, term: entry.word }
        : { key, prompt: `Term ${i + 1}`, definition: `Definition ${i + 1}`, term: `Term ${i + 1}` });
    } else if (sectionId === 'fill_in_blank') {
      const offset = pools.vocab.length ? (i + (ctx.matchingCount || 0)) : i;
      const entry = defined.length ? defined[offset % defined.length] : (vocab.length ? vocab[i % vocab.length] : null);
      if (entry && entry.definition) {
        items.push({ key, prompt: `The word that means "${entry.definition}" is ____________.`, answer: entry.word, term: entry.word });
      } else if (entry) {
        items.push({ key, prompt: `Fill in the blank with a vocabulary word from ${label(i)}: ____________`, answer: entry.word, term: entry.word });
      } else {
        items.push({ key, prompt: 'Fill in the blank: ____', answer: 'sample answer' });
      }
    } else if (sectionId === 'passage_quote_id') {
      const quote = quoteList.length ? quoteList[i % quoteList.length] : null;
      if (quote) {
        items.push({
          key,
          quote: quote.text,
          prompt: quote.kind === 'passage'
            ? `Read the passage above. What does it reveal about ${quote.unitLabel || label(i)}?`
            : 'Identify the speaker and explain the significance of this quote.',
          answer: quote.speaker ? `SPEAKER: ${quote.speaker} · ${quote.unitLabel || label(i)}` : (quote.unitLabel || label(i))
        });
      } else {
        items.push({ key, quote: 'Sample passage from the text...', prompt: 'Identify the passage/quote.', answer: 'sample passage' });
      }
    } else if (sectionId === 'essay_prompt') {
      const evidence = EVIDENCE_BY_RIGOR[rigor] || 3;
      const templates = [
        `In a well-organized essay, analyze how ${bookTitle} develops a central theme. Use at least ${evidence} pieces of textual evidence.`,
        `Choose one character from ${label(i)} and trace how they change. Support your claims with at least ${evidence} quotations.`,
        `Argue whether ${character(i)} is responsible for the main conflict in ${label(i)}. Use at least ${evidence} pieces of evidence.`
      ];
      items.push({ key, prompt: templates[t % templates.length] });
    }
  }
  return items;
}

const SECTION_INSTRUCTIONS = {
  mcq: (opts) => (opts.mcqStyle === 'bubble'
    ? 'Fill in the bubble next to the best answer.'
    : 'Circle the letter of the best answer.'),
  short_answer: () => 'Answer each question in complete sentences on the lines provided.',
  true_false: () => 'Circle TRUE or FALSE for each statement.',
  matching: () => 'Write the letter of the correct definition on the line next to each term.',
  fill_in_blank: (opts) => (opts.wordBank ? 'Complete each sentence using a word from the word bank.' : 'Complete each sentence with the correct word.'),
  passage_quote_id: (opts) => (opts.openBook ? 'Read each passage. You may use your book.' : 'Read each passage and answer from memory.'),
  essay_prompt: () => 'Write a well-organized response. Use evidence from the text.'
};

function itemCost(sectionId, item, opts) {
  const keyExtra = opts.teacherKey && sectionId !== 'matching' ? 1 : 0;
  switch (sectionId) {
    case 'mcq': return 1.4 + (item.options?.length || 4) * 0.9 + keyExtra;
    case 'short_answer': return 1.4 + opts.saLines * 1.1 + keyExtra;
    case 'true_false': return 2.2 + keyExtra;
    case 'matching': return 1.2 + Math.ceil(String(item.definition || '').length / 40) * 0.6;
    case 'fill_in_blank': return 2 + keyExtra;
    case 'passage_quote_id': return 2.4 + Math.ceil(String(item.quote || '').length / 70) * 0.9 + 2.2 + keyExtra;
    case 'essay_prompt': return 2 + ESSAY_LINES * 1.1 + keyExtra;
    // Question formats
    case 'multipleChoice': return 1.4 + (item.options?.length || 4) * 0.9 + keyExtra;
    case 'fillBlank': return 2 + keyExtra;
    case 'shortDefinition': return 1.4 + 2 * 1.1 + keyExtra;
    case 'writeSentences': return 2 + 3 * 1.1 + keyExtra;
    case 'synonymAntonym': return 2 + 2 * 1.1 + keyExtra;
    case 'contextClues': return 1.4 + 1.1 + keyExtra;
    case 'wordRoots': return 1.4 + 2 * 1.1 + keyExtra;
    default: return 2;
  }
}

// Paginate printed sections into fixed-size pages (same font size on every
// page; overflow moves to the next page). Sections either stack below each
// other or start on a new page. Scrap pages are appended at the end.
// Pages are filled to the end of available space before moving to the next page.
function buildAssessmentPages({ sections, stackSections, wordBankTerms, scrapPaper, extraBlankPages, teacherKey, showScore, saLines, seed }) {
  const pages = [];
  const opts = { teacherKey, saLines };
  let current = null;
  const newPage = () => {
    current = {
      kind: 'content',
      blocks: [],
      used: showScore ? 1 : 0,
      cap: pages.length === 0 ? FIRST_PAGE_UNITS : PAGE_UNITS
    };
    pages.push(current);
  };

  const startBlock = (section, continued) => {
    const block = { ...section, continued, items: [] };
    current.blocks.push(block);
    current.used += continued ? CONT_HEAD_UNITS : SECTION_HEAD_UNITS;
    return block;
  };

  // Fit as many items as possible into the current block/page before
  // forcing a page break. Returns the index of the first item that didn't fit.
  const fitItems = (items, startIdx, block) => {
    let i = startIdx;
    while (i < items.length) {
      const cost = itemCost(block.id, items[i], opts);
      if (current.used + cost > current.cap) break;
      block.items.push(items[i]);
      current.used += cost;
      i += 1;
    }
    return i;
  };

  if (sections.length) {
    newPage();
    if (wordBankTerms.length) {
      current.wordBankTerms = wordBankTerms;
      current.used += WORD_BANK_UNITS;
    }
    sections.forEach((section, sectionIndex) => {
      if (!stackSections && sectionIndex > 0 && current.blocks.length > 0) newPage();
      const firstCost = section.items.length ? itemCost(section.id, section.items[0], opts) : 0;

      let needNewPage = false;
      if (current.blocks.length > 0) {
        if (stackSections) {
          // Stacking: only new page if we can't fit even the section header.
          if (current.used + SECTION_HEAD_UNITS > current.cap) needNewPage = true;
        } else if (sectionIndex > 0) {
          needNewPage = true;
        } else if (current.used + SECTION_HEAD_UNITS + firstCost > current.cap) {
          needNewPage = true;
        }
      }

      if (needNewPage) newPage();

      const block = startBlock(section, false);
      const nextIdx = fitItems(section.items, 0, block);

      // If not all items fit on this page, continue on the next page(s).
      if (nextIdx < section.items.length) {
        newPage();
        const contBlock = startBlock(section, true);
        fitItems(section.items, nextIdx, contBlock);
      }
    });
  } else {
    pages.push({ kind: 'empty', blocks: [] });
  }

  // Matching definitions are lettered per printed block.
  pages.forEach((page, pageIdx) => {
    (page.blocks || []).forEach((block, blockIdx) => {
      if (block.id !== 'matching') return;
      const defs = shuffleWithSeed(
        block.items.map((item) => ({ key: item.key, definition: item.definition })),
        `${seed}|match|${pageIdx}|${blockIdx}`
      ).map((def, i) => ({ ...def, letter: String.fromCharCode(65 + (i % 26)) }));
      block.definitions = defs;
      block.items = block.items.map((item) => ({
        ...item,
        answer: (defs.find((def) => def.key === item.key) || {}).letter || '—'
      }));
    });
  });

  if (scrapPaper) {
    const scrapCount = 1 + clampExtraBlankPages(extraBlankPages);
    for (let i = 0; i < scrapCount; i += 1) pages.push({ kind: 'scrap', blocks: [] });
  }
  return pages;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function BookAssessmentStudio({
  bookId,
  bookTitle = null,
  selectedUnitId,
  units = [],
  onClose,
  schedule = [],
  activePeriod = null,
  coursePeriod = null,
  budget = 500,
  schoolType = null,
  onSaveToLibrary,
  onToast,
  openDoc = null
}) {
  const safeUnits = Array.isArray(units) ? units : [];
  const initialChecked = () => {
    if (safeUnits.length === 0) return new Set();
    if (selectedUnitId && safeUnits.some((u) => u.unitId === selectedUnitId)) return new Set([selectedUnitId]);
    return new Set([safeUnits[0].unitId]);
  };

  const [period, setPeriod] = useState(() => initialPeriodFor(schedule, activePeriod, coursePeriod));
  const [assignmentType, setAssignmentType] = useState('reading_sheet');
  const [cwHwMode, setCwHwMode] = useState('cw');
  const [scope, setScope] = useState('current');
  const [checkedUnits, setCheckedUnits] = useState(initialChecked);
  const [rigor, setRigor] = useState('balanced');
  const [track, setTrack] = useState('standard');
  const [questionTypes, setQuestionTypes] = useState(() => loadStoredLayout()?.questionTypes || DEFAULT_TYPES);
  const [counts, setCounts] = useState(DEFAULT_COUNTS);
  const [pointsEach, setPointsEach] = useState(DEFAULT_POINTS);
  const [formats, setFormats] = useState([]);
  const [sectionCounts, setSectionCounts] = useState({});
  const [sectionPoints, setSectionPoints] = useState({});
  const [sectionOrder, setSectionOrder] = useState(() => loadStoredLayout()?.sectionOrder || SECTION_IDS);
  const [mcqChoices, setMcqChoices] = useState(4);
  const [mcqStyle, setMcqStyle] = useState('circle');
  const [shortAnswerLines, setShortAnswerLines] = useState('standard');
  const [wordBank, setWordBank] = useState(false);
  const [openBook, setOpenBook] = useState(true);
  const [scrapPaper, setScrapPaper] = useState(false);
  const [extraBlankPages, setExtraBlankPages] = useState(0);
  const [teacherKey, setTeacherKey] = useState(false);
  const [doubleSided, setDoubleSided] = useState(false);
  const [stackSections, setStackSections] = useState(true);
  const [formMode, setFormMode] = useState(null);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [orderSeed, setOrderSeed] = useState(0);
  const [choiceSeed, setChoiceSeed] = useState(0);
  const [rosterSize, setRosterSize] = useState(22);
  const [insertedQuotes, setInsertedQuotes] = useState([]);
  const [insertedPassages, setInsertedPassages] = useState([]);
  const [promptEdits, setPromptEdits] = useState({});
  const [customTitle, setCustomTitle] = useState(null);
  const [customInstructions, setCustomInstructions] = useState(null);
  const [leftPane, setLeftPane] = useState('builder'); // builder | text
  const [pageIndex, setPageIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [notice, setNotice] = useState(null);
  const [savedItem, setSavedItem] = useState(null);
  const hydratingRef = useRef(false);

  const flash = (text, tone = 'good') => {
    setNotice({ text, tone });
    window.setTimeout(() => setNotice(null), 2200);
  };

  // ---- keep the scope checklist in sync when units arrive / unit changes ----
  const unitsKey = safeUnits.map((u) => u.unitId).join('|');
  useEffect(() => {
    if (openDoc?.doc?.bookAssessment) return;
    if (scope === 'all') setCheckedUnits(new Set(safeUnits.map((u) => u.unitId)));
    else setCheckedUnits(initialChecked());
  }, [unitsKey, selectedUnitId]);

  // ---- hydrate a saved library item (OPEN in Saved Library) ----
  useEffect(() => {
    const saved = openDoc?.doc?.bookAssessment;
    if (!openDoc || !saved) return;
    hydratingRef.current = true;
    if (saved.period !== undefined) setPeriod(saved.period);
    setAssignmentType(['reading_sheet', 'quiz', 'test'].includes(saved.assignmentType) ? saved.assignmentType : 'reading_sheet');
    setCwHwMode(saved.cwHwMode === 'hw' ? 'hw' : 'cw');
    setScope(saved.scope === 'all' ? 'all' : 'current');
    setCheckedUnits(new Set(Array.isArray(saved.checkedUnits) ? saved.checkedUnits : []));
    setRigor(['easy', 'balanced', 'brutal'].includes(saved.rigor) ? saved.rigor : 'balanced');
    setTrack(TRACK_ORDER.includes(saved.track) ? saved.track : 'standard');
    setQuestionTypes({ ...DEFAULT_TYPES, ...(saved.questionTypes || {}) });
    setCounts({ ...DEFAULT_COUNTS, ...(saved.counts || {}) });
    setPointsEach({ ...DEFAULT_POINTS, ...(saved.pointsEach || {}) });
    setFormats(Array.isArray(saved.formats) && saved.formats.length ? saved.formats : []);
    setSectionCounts(saved.sectionCounts && typeof saved.sectionCounts === 'object' ? saved.sectionCounts : {});
    setSectionPoints(saved.sectionPoints && typeof saved.sectionPoints === 'object' ? saved.sectionPoints : {});
    setSectionOrder(normalizeOrder(saved.sectionOrder));
    setMcqChoices([3, 4, 5].includes(saved.mcqChoices) ? saved.mcqChoices : 4);
    setMcqStyle(saved.mcqStyle === 'bubble' ? 'bubble' : 'circle');
    setShortAnswerLines(SHORT_ANSWER_LINES[saved.shortAnswerLines] ? saved.shortAnswerLines : 'standard');
    setWordBank(Boolean(saved.wordBank));
    setOpenBook(saved.openBook !== undefined ? Boolean(saved.openBook) : true);
    setScrapPaper(Boolean(saved.scrapPaper));
    setExtraBlankPages(clampExtraBlankPages(saved.extraBlankPages));
    setTeacherKey(Boolean(saved.teacherKey));
    setDoubleSided(Boolean(saved.doubleSided));
    setStackSections(saved.stackSections !== undefined ? Boolean(saved.stackSections) : true);
    setFormMode(saved.formMode === 'A' || saved.formMode === 'B' ? saved.formMode : null);
    setShuffleSeed(toInt(saved.shuffleSeed, 0));
    setOrderSeed(toInt(saved.orderSeed, 0));
    setChoiceSeed(toInt(saved.choiceSeed, 0));
    setRosterSize(toInt(saved.rosterSize, 22) || 22);
    setInsertedQuotes(Array.isArray(saved.insertedQuotes) ? saved.insertedQuotes : []);
    setInsertedPassages(Array.isArray(saved.insertedPassages) ? saved.insertedPassages : []);
    setPromptEdits(saved.promptEdits || {});
    setCustomTitle(saved.customTitle ?? null);
    setCustomInstructions(saved.customInstructions ?? null);
    setSavedItem(openDoc);
    setPageIndex(0);
  }, [openDoc?.id]);

  // ---- persist section order + active types (openDoc hydration wins on mount) ----
  useEffect(() => {
    try {
      window.localStorage?.setItem(ORDER_STORAGE_KEY, JSON.stringify({ sectionOrder, questionTypes, formats, sectionCounts, sectionPoints }));
    } catch {
      // storage unavailable — layout simply won't persist
    }
  }, [sectionOrder, questionTypes]);

  // ---- derived: book + scope ----
  const displayTitle = bookTitle || (bookId ? bookId.replace(/_/g, ' ') : 'BOOK');
  const selectedUnits = useMemo(
    () => safeUnits.filter((u) => checkedUnits.has(u.unitId)),
    [safeUnits, checkedUnits]
  );
  const scopeLabel = selectedUnits.length === 0
    ? 'NO UNITS'
    : selectedUnits.length === 1
      ? (selectedUnits[0].label || selectedUnits[0].unitId)
      : selectedUnits.length === safeUnits.length ? 'ALL UNITS' : `${selectedUnits.length} UNITS`;
  const pools = useMemo(() => unitPools(selectedUnits), [selectedUnits]);
  const unassigned = selectedUnits.length === 0;

  // ---- derived: counts / points ----
  const effectiveCounts = useMemo(
    () => fitCounts(sectionOrder, questionTypes, counts, pointsEach),
    [sectionOrder, questionTypes, counts, pointsEach]
  );
  const isQuiz = assignmentType === 'quiz' || assignmentType === 'test';
  const activeSectionCounts = isQuiz ? clampSectionCounts(sectionCounts, formats, 60) : null;
  const formatAllocated = isQuiz ? allocatedQuestions(activeSectionCounts || {}, formats) : 0;
  const formatTotalPoints = isQuiz ? formats.reduce((sum, fid) => {
    const cnt = activeSectionCounts[fid] || 0;
    const pts = sectionPoints[fid] || 1;
    return sum + cnt * pts;
  }, 0) : 0;
  const totalItems = SECTION_IDS.reduce((sum, id) => sum + (effectiveCounts[id] || 0), 0) + formatAllocated;
  const totalPoints = SECTION_IDS.reduce((sum, id) => sum + (effectiveCounts[id] || 0) * (pointsEach[id] || 1), 0) + formatTotalPoints;
  const isPrinted = (id) => questionTypes[id] && (effectiveCounts[id] || 0) > 0;
  const hasBankSections = questionTypes.matching || questionTypes.fill_in_blank;

  // Part label for an order row — inactive / 0-count sections are skipped on
  // the paper, so printed parts renumber Part I, II... from the first printed.
  const partLabelAt = (index) => {
    let printed = 0;
    for (let i = 0; i < index; i += 1) {
      if (isPrinted(sectionOrder[i])) printed += 1;
    }
    return isPrinted(sectionOrder[index]) ? partLabel(printed) : 'SKIPPED';
  };

  // Part label for a format row — 0-count sections are skipped on the paper,
  // so the printed parts renumber Part I, II... from the first printed one.
  const formatPartLabelAt = (index) => {
    if (!activeSectionCounts) return partLabel(index);
    let printed = 0;
    for (let i = 0; i < index; i += 1) {
      if ((activeSectionCounts[formats[i]] || 0) > 0) printed += 1;
    }
    return (activeSectionCounts[formats[index]] || 0) > 0 ? partLabel(printed) : 'SKIPPED';
  };

  // ---- track inference + neutral rigor badge ----
  const periodEntry = (Array.isArray(schedule) ? schedule : []).find((entry) => entry.period === period) || null;
  const periodLabel = periodEntry ? periodEntry.label.replace('—', '-') : 'ENGLISH / LITERATURE';
  const activeTrack = trackFromCourseLabel(periodLabel);
  const badge = rigorBadge(track, activeTrack);
  const badgeStyle = badge === 'RIGOR: MATCH'
    ? { color: '#39FF14', borderColor: '#2f6f2f' }
    : { color: '#f6d365', borderColor: '#7a5f1d' };

  // ---- document copy ----
  const kindLabel = kindLabelFor(assignmentType, cwHwMode);
  const defaultTitle = `${displayTitle.toUpperCase()} — ${kindLabel} · ${scopeLabel.toUpperCase()}`;
  const defaultInstructions = assignmentType === 'reading_sheet'
    ? `Answer all questions using the text. ${openBook ? 'Open book' : 'Closed book'}.`
    : `${openBook ? 'Open book' : 'Closed book'}. No talking. Eyes on your own paper. Follow the directions printed above each section.`;
  const docTitle = customTitle ?? defaultTitle;
  const docInstructions = customInstructions ?? defaultInstructions;

  // ---- question generation + shuffles ----
  const formKey = formMode === 'B' ? 'B' : 'A';
  const quoteList = useMemo(() => {
    const lookup = (text) => pools.quotes.find((quote) => quote.text === text);
    const inserted = [
      ...insertedQuotes.map((text) => ({ text, speaker: lookup(text)?.speaker || '', unitLabel: lookup(text)?.unitLabel || '', kind: 'quote' })),
      ...insertedPassages.map((text) => ({ text, speaker: '', unitLabel: '', kind: 'passage' }))
    ];
    const insertedTexts = new Set(inserted.map((entry) => entry.text));
    const rest = shuffleWithSeed(pools.quotes.filter((quote) => !insertedTexts.has(quote.text)), `${shuffleSeed}|quotes`)
      .map((quote) => ({ ...quote, kind: 'quote' }));
    return [...inserted, ...rest];
  }, [pools, insertedQuotes, insertedPassages, shuffleSeed]);

  const printedSections = useMemo(() => {
    const ctx = {
      pools,
      seed: shuffleSeed,
      mcqChoices,
      bookTitle: displayTitle,
      rigor,
      quoteList,
      matchingCount: questionTypes.matching ? effectiveCounts.matching || 0 : 0
    };
    const instructionOpts = { mcqStyle, wordBank: wordBank && hasBankSections, openBook };
    const shuffleOrder = orderSeed > 0 || formKey === 'B';
    let number = 1;
    let printedIndex = 0;
    const out = [];
    sectionOrder.forEach((id) => {
      const count = questionTypes[id] ? effectiveCounts[id] || 0 : 0;
      if (count <= 0) return;
      let items = buildSectionItems(id, count, ctx);
      if (shuffleOrder) items = shuffleWithSeed(items, `${orderSeed}|${formKey}|${id}`);
      if (id === 'mcq') {
        items = items.map((item) => {
          const options = shuffleWithSeed(item.options, `${choiceSeed}|${formKey}|${item.key}`);
          const correctIndex = Math.max(0, options.findIndex((option) => option.correct));
          return { ...item, options, answer: String.fromCharCode(65 + correctIndex) };
        });
      }
      items = items.map((item) => ({ ...item, number: number++ }));
      out.push({
        id,
        partLabel: partLabel(printedIndex),
        title: SECTION_META[id].title,
        instructions: SECTION_INSTRUCTIONS[id](instructionOpts),
        pointsEach: pointsEach[id] || 1,
        items
      });
      printedIndex += 1;
    });

    // ---- QUESTION FORMATS (quiz / test mode) ----
    if (isQuiz && formats.length > 0) {
      // Convert book vocab entries to vocab-compatible word objects for buildFormatItems.
      const compatibleWords = pools.vocab.map((entry, i) => ({
        id: `book-vocab-${i}`,
        term: entry.word,
        partOfSpeech: 'noun',
        definition: entry.definition,
        sampleSentence: ''
      }));

      formats.forEach((formatId) => {
        const count = activeSectionCounts?.[formatId] || 0;
        if (count <= 0) return;

        const rawItems = buildFormatItems(formatId, compatibleWords, {
          seed: `${shuffleSeed}|${formKey}|${formatId}`,
          pool: compatibleWords
        }).slice(0, count);

        let items = rawItems;
        if (shuffleOrder) {
          items = shuffleWithSeed(items, `${orderSeed}|${formKey}|fmt-${formatId}`);
        }
        if (formatId === 'multipleChoice') {
          items = items.map((item) => {
            const options = shuffleWithSeed(item.options || [], `${choiceSeed}|${formKey}|${item.wordId || item.key}`);
            const correctIndex = Math.max(0, options.findIndex((opt, idx) => String.fromCharCode(65 + idx) === item.answer));
            return { ...item, options, answer: String.fromCharCode(65 + correctIndex) };
          });
        }

        items = items.map((item) => ({
          ...item,
          key: item.key || item.wordId || `fmt-${formatId}-${number}`,
          number: number++
        }));

        out.push({
          id: formatId,
          format: formatId,
          partLabel: partLabel(printedIndex),
          title: QUIZ_FORMAT_BY_ID[formatId]?.label || formatId,
          instructions: '',
          pointsEach: sectionPoints[formatId] || 1,
          items
        });
        printedIndex += 1;
      });
    }

    return out;
  }, [pools, shuffleSeed, mcqChoices, displayTitle, rigor, quoteList, questionTypes, effectiveCounts, mcqStyle, wordBank, hasBankSections, openBook, orderSeed, formKey, sectionOrder, choiceSeed, pointsEach, isQuiz, formats, activeSectionCounts, sectionPoints, formKey, shuffleOrder]);

  const wordBankTerms = useMemo(() => {
    if (!wordBank || !hasBankSections) return [];
    const terms = [];
    printedSections.forEach((section) => {
      if (section.id !== 'matching' && section.id !== 'fill_in_blank') return;
      section.items.forEach((item) => {
        if (item.term && !terms.includes(item.term)) terms.push(item.term);
      });
    });
    return shuffleWithSeed(terms, `${shuffleSeed}|${formKey}|bank`);
  }, [wordBank, hasBankSections, printedSections, shuffleSeed, formKey]);

  const showScore = assignmentType !== 'reading_sheet' && totalPoints > 0;
  const saLines = SHORT_ANSWER_LINES[shortAnswerLines] || 3;
  const pages = useMemo(() => buildAssessmentPages({
    sections: printedSections,
    stackSections,
    wordBankTerms,
    scrapPaper,
    extraBlankPages,
    teacherKey,
    showScore,
    saLines,
    seed: `${choiceSeed}|${formKey}|${shuffleSeed}`
  }), [printedSections, stackSections, wordBankTerms, scrapPaper, extraBlankPages, teacherKey, showScore, saLines, choiceSeed, formKey, shuffleSeed]);

  const safeIndex = Math.min(Math.max(0, pageIndex), Math.max(0, pages.length - 1));

  // Reset the page stack position + saved marker when the draft shape changes.
  const controlsKey = [
    period, assignmentType, cwHwMode, rigor, track,
    Array.from(checkedUnits).sort().join(','),
    sectionOrder.map((id) => `${id}:${questionTypes[id] ? effectiveCounts[id] : 'off'}x${pointsEach[id]}`).join(','),
    formats.join(','),
    Object.entries(sectionCounts || {}).sort().map(([k, v]) => `${k}:${v}`).join(','),
    Object.entries(sectionPoints || {}).sort().map(([k, v]) => `${k}:${v}`).join(','),
    mcqChoices, mcqStyle, shortAnswerLines,
    wordBank ? 'wb' : 'no-wb', openBook ? 'open' : 'closed',
    scrapPaper ? `sp${extraBlankPages}` : 'no-sp', teacherKey ? 'key' : 'student',
    doubleSided ? '2s' : '1s', stackSections ? 'stack' : 'pages',
    formMode || 'noform', shuffleSeed, orderSeed, choiceSeed,
    insertedQuotes.length, insertedPassages.length
  ].join('|');
  useEffect(() => {
    if (hydratingRef.current) {
      hydratingRef.current = false;
      return;
    }
    setPageIndex(0);
    setSavedItem(null);
  }, [controlsKey]);

  // ---- live paper & waste telemetry ----
  const telemetry = estimateVocabPrint({
    pages: pages.length,
    students: rosterSize,
    teacherKey,
    scrapPaper,
    extraBlankPages,
    doubleSided,
    items: totalItems,
    budget
  });

  // ---- handlers ----
  const resetDocCopy = () => {
    setCustomTitle(null);
    setCustomInstructions(null);
  };

  const chooseAssignmentType = (next) => {
    setAssignmentType(next);
    resetDocCopy();
  };

  const toggleUnit = (unitId) => {
    setCheckedUnits((prev) => {
      const next = new Set(prev);
      if (next.has(unitId)) next.delete(unitId);
      else next.add(unitId);
      return next;
    });
    resetDocCopy();
  };

  const chooseScope = (next) => {
    setScope(next);
    setCheckedUnits(next === 'all' ? new Set(safeUnits.map((u) => u.unitId)) : initialChecked());
    resetDocCopy();
  };

  const otherTotals = (id) => SECTION_IDS.reduce((acc, sid) => {
    if (sid === id || !questionTypes[sid]) return acc;
    const n = effectiveCounts[sid] || 0;
    return { items: acc.items + n, points: acc.points + n * (pointsEach[sid] || 1) };
  }, { items: 0, points: 0 });

  const updateCount = (id, raw) => {
    const requested = clamp(toInt(raw, 0), 0, SECTION_META[id].cap);
    const others = otherTotals(id);
    const pts = pointsEach[id] || 1;
    const limit = Math.max(0, Math.min(MAX_ITEMS - others.items, Math.floor((MAX_POINTS - others.points) / pts)));
    const next = Math.min(requested, limit);
    if (next < requested) flash(`CAP REACHED — MAX ${MAX_ITEMS} ITEMS / ${MAX_POINTS} PTS`, 'bad');
    setCounts((prev) => ({ ...prev, [id]: next }));
  };

  const updatePoints = (id, raw) => {
    const requested = clamp(toInt(raw, 1) || 1, 1, MAX_POINTS_EACH);
    const count = questionTypes[id] ? effectiveCounts[id] || 0 : 0;
    let next = requested;
    if (count > 0) {
      const others = otherTotals(id);
      next = Math.max(1, Math.min(requested, Math.floor((MAX_POINTS - others.points) / count)));
      if (next < requested) flash(`POINT CAP — TOTAL MAX ${MAX_POINTS} PTS`, 'bad');
    }
    setPointsEach((prev) => ({ ...prev, [id]: next }));
  };

  const toggleType = (id) => {
    const turningOn = !questionTypes[id];
    setQuestionTypes((prev) => ({ ...prev, [id]: turningOn }));
    if (turningOn && !(counts[id] > 0)) setCounts((prev) => ({ ...prev, [id]: 1 }));
    setCustomInstructions(null);
  };

  const activeIds = sectionOrder.filter((id) => questionTypes[id]);

  const fillAllSections = () => {
    if (!activeIds.length) {
      flash('TURN ON A QUESTION TYPE FIRST', 'bad');
      return;
    }
    const next = { ...counts };
    activeIds.forEach((id) => { next[id] = SECTION_META[id].cap; });
    const fitted = fitCounts(sectionOrder, questionTypes, next, pointsEach);
    setCounts({ ...counts, ...Object.fromEntries(activeIds.map((id) => [id, fitted[id]])) });
    flash('FILLED TO CAPS ✓');
  };

  const evenSplit = () => {
    if (!activeIds.length) {
      flash('TURN ON A QUESTION TYPE FIRST', 'bad');
      return;
    }
    const target = totalItems > 0 ? totalItems : activeIds.length * 5;
    const base = Math.floor(target / activeIds.length);
    const remainder = target % activeIds.length;
    const next = { ...counts };
    activeIds.forEach((id, index) => { next[id] = Math.max(1, base + (index < remainder ? 1 : 0)); });
    const fitted = fitCounts(sectionOrder, questionTypes, next, pointsEach);
    setCounts({ ...counts, ...Object.fromEntries(activeIds.map((id) => [id, fitted[id]])) });
    flash(`EVEN SPLIT ✓ · ${activeIds.length} SECTION${activeIds.length === 1 ? '' : 'S'}`);
  };

  const isCustomOrder = sectionOrder.join(',') !== SECTION_IDS.join(',');
  const resetOrder = () => {
    setSectionOrder(SECTION_IDS);
    setCustomInstructions(null);
  };

  // ---- QUIZ FORMATS (matching, multiple choice, fill-in, etc.) ----

  const applyFormats = (nextFormats) => {
    setFormats(nextFormats);
    setSectionCounts((current) => {
      const clamped = clampSectionCounts(current, nextFormats, 60);
      const next = {};
      nextFormats.forEach((id) => {
        next[id] = current && current[id] !== undefined ? clamped[id] : 5;
      });
      return next;
    });
    setCustomInstructions(null);
  };

  const toggleFormat = (formatId) => {
    if (formats.includes(formatId)) {
      if (formats.length === 1) return;
      applyFormats(formats.filter((entry) => entry !== formatId));
      return;
    }
    applyFormats([...formats, formatId]);
  };

  const chooseMixed = () => {
    applyFormats(QUIZ_FORMATS.map((format) => format.id));
  };

  const updateFormatCount = (formatId, rawValue) => {
    setSectionCounts((current) => setSectionCountValue(current, formats, formatId, rawValue, 60));
    setCustomInstructions(null);
  };

  const updateFormatPoints = (formatId, rawValue) => {
    const v = Math.max(1, Math.min(10, Math.round(Number(rawValue) || 1)));
    setSectionPoints((p) => ({ ...p, [formatId]: v }));
    setCustomInstructions(null);
  };

  const evenSplitFormats = () => {
    setSectionCounts(evenSplitCounts(formats, 60));
    setCustomInstructions(null);
  };

  const fillAllFormats = () => {
    setSectionCounts(fillSectionCounts(formats, 60));
    setCustomInstructions(null);
  };

  const resetFormatsOrder = () => {
    setFormats(QUIZ_FORMATS.map((format) => format.id).filter((id) => formats.includes(id)));
    setCustomInstructions(null);
  };

  const reorderFormats = (dropIndex) => {
    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      return;
    }
    setFormats((current) => {
      const next = [...current];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(dropIndex, 0, moved);
      return next;
    });
    setDragIndex(null);
    setCustomInstructions(null);
  };

  const canonicalFormats = QUIZ_FORMATS.map((format) => format.id).filter((id) => formats.includes(id));
  const isCustomFormatsOrder = formats.join(',') !== canonicalFormats.join(',');

  const reorderSections = (dropIndex) => {
    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      return;
    }
    setSectionOrder((current) => {
      const next = [...current];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(dropIndex, 0, moved);
      return next;
    });
    setDragIndex(null);
  };

  const moveSection = (index, delta) => {
    const target = index + delta;
    if (target < 0 || target >= sectionOrder.length) return;
    setSectionOrder((current) => {
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const generate = () => {
    setShuffleSeed((s) => s + 1);
    if (unassigned) {
      flash("GENERATED — NO CHAPTERS / ACTS SELECTED, PROMPTS WON'T BE TIED TO THE TEXT", 'bad');
      return;
    }
    flash(`GENERATED ✓ · ${totalItems} ITEM${totalItems === 1 ? '' : 'S'} · ${scopeLabel.toUpperCase()}`);
  };

  const shuffleOrder = () => {
    setOrderSeed((s) => s + 1);
    flash('QUESTION ORDER SHUFFLED ✓');
  };

  const shuffleChoices = () => {
    setChoiceSeed((s) => s + 1);
    flash('ANSWER CHOICES A–E SHUFFLED ✓');
  };

  const toggleForm = () => {
    const next = formMode === null ? 'A' : formMode === 'A' ? 'B' : null;
    setFormMode(next);
    flash(next ? `FORM ${next} ✓` : 'FORM RESET ✓');
  };

  // ---- book text inserts ----
  const selectionText = () => {
    try {
      return String(window.getSelection?.()?.toString() || '').trim();
    } catch {
      return '';
    }
  };

  const insertQuote = (explicit = null) => {
    const unused = pools.quotes.find((quote) => !insertedQuotes.includes(quote.text));
    const text = explicit || selectionText() || unused?.text || `Sample quote from ${scopeLabel}`;
    if (insertedQuotes.includes(text)) {
      flash('QUOTE ALREADY INSERTED', 'bad');
      return;
    }
    setInsertedQuotes((prev) => [...prev, text]);
    setQuestionTypes((prev) => ({ ...prev, passage_quote_id: true }));
    if (!(counts.passage_quote_id > 0)) setCounts((prev) => ({ ...prev, passage_quote_id: 1 }));
    flash('QUOTE INSERTED → PASSAGE / QUOTE ID ✓');
  };

  const insertPassage = () => {
    const unit = selectedUnits.find((u) => u.summary && !insertedPassages.includes(u.summary));
    const text = selectionText() || unit?.summary || `Sample passage from ${scopeLabel}`;
    if (insertedPassages.includes(text)) {
      flash('PASSAGE ALREADY INSERTED', 'bad');
      return;
    }
    setInsertedPassages((prev) => [...prev, text]);
    setQuestionTypes((prev) => ({ ...prev, passage_quote_id: true }));
    if (!(counts.passage_quote_id > 0)) setCounts((prev) => ({ ...prev, passage_quote_id: 1 }));
    flash('PASSAGE INSERTED → PASSAGE / QUOTE ID ✓');
  };

  // ---- inline edits ----
  const editPrompt = (key, value) => {
    const text = String(value ?? '').trim();
    if (!text) return;
    setPromptEdits((current) => ({ ...current, [key]: text }));
    setSavedItem(null);
  };

  const commitTitle = (value) => {
    const text = String(value ?? '').trim();
    if (!text) return;
    setCustomTitle(text);
    setSavedItem(null);
  };

  const commitInstructions = (value) => {
    const text = String(value ?? '').trim();
    if (!text) return;
    setCustomInstructions(text);
    setSavedItem(null);
  };

  // ---- library / assign ----
  const saveToLibrary = ({ silent = false } = {}) => {
    if (savedItem) {
      if (!silent) flash('ALREADY SAVED — OPEN THE LIBRARY');
      return savedItem;
    }
    const doc = {
      kindLabel: 'BOOK ASSIGNMENT',
      toolKey: 'book_assessment',
      title: docTitle,
      totalItems,
      source: 'offline',
      bookAssessment: {
        bookId,
        bookTitle: displayTitle,
        selectedUnitId,
        period,
        assignmentType,
        cwHwMode,
        scope,
        rigor,
        track,
        questionTypes,
        counts: effectiveCounts,
        pointsEach,
        totalPoints,
        sectionOrder,
        mcqChoices,
        mcqStyle,
        shortAnswerLines,
        wordBank,
        openBook,
        scrapPaper,
        extraBlankPages,
        teacherKey,
        doubleSided,
        stackSections,
        formMode,
        shuffleSeed,
        orderSeed,
        choiceSeed,
        rosterSize,
        formats,
        sectionCounts: activeSectionCounts || {},
        sectionPoints,
        checkedUnits: Array.from(checkedUnits),
        insertedQuotes,
        insertedPassages,
        promptEdits,
        customTitle,
        customInstructions,
        title: docTitle,
        instructions: docInstructions,
        pages: pages.length
      }
    };
    const item = {
      id: `mat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
      versionKey: `studio:book_assessment:${bookId}:${period ?? 'any'}`,
      toolKey: 'book_assessment',
      kindLabel: 'BOOK ASSIGNMENT',
      title: docTitle,
      points: totalPoints,
      source: 'offline',
      cost: 0,
      doc
    };
    onSaveToLibrary?.(item);
    setSavedItem(item);
    if (!silent && unassigned) {
      flash('SAVED — BUT NO CHAPTERS / ACTS SELECTED (NOT TIED TO THE TEXT)', 'bad');
      onToast?.(`SAVED TO LIBRARY — ${docTitle.toUpperCase().slice(0, 28)}`);
    } else if (!silent) {
      flash(`SAVED TO LIBRARY ✓ · ${totalItems} ITEMS · ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}`);
      onToast?.(`SAVED TO LIBRARY — ${docTitle.toUpperCase().slice(0, 28)}`);
    }
    return item;
  };

  const assignToPeriod = () => {
    if (totalItems <= 0) {
      flash('ADD AT LEAST ONE QUESTION BEFORE ASSIGNING', 'bad');
      return;
    }
    saveToLibrary({ silent: true });
    const label = period ?? '—';
    if (unassigned) flash(`ASSIGNED TO PERIOD ${label} — NO CHAPTERS / ACTS SELECTED`, 'bad');
    else flash(`ASSIGNED TO PERIOD ${label} ✓`);
    onToast?.(`ASSIGNED TO PERIOD ${label}`);
  };

  const resetAll = () => {
    setAssignmentType('reading_sheet');
    setCwHwMode('cw');
    setScope('current');
    setCheckedUnits(initialChecked());
    setRigor('balanced');
    setTrack('standard');
    setQuestionTypes(DEFAULT_TYPES);
    setCounts(DEFAULT_COUNTS);
    setPointsEach(DEFAULT_POINTS);
    setFormats([]);
    setSectionCounts({});
    setSectionPoints({});
    setSectionOrder(SECTION_IDS);
    setMcqChoices(4);
    setMcqStyle('circle');
    setShortAnswerLines('standard');
    setWordBank(false);
    setOpenBook(true);
    setScrapPaper(false);
    setExtraBlankPages(0);
    setTeacherKey(false);
    setDoubleSided(false);
    setStackSections(true);
    setFormMode(null);
    setShuffleSeed(0);
    setOrderSeed(0);
    setChoiceSeed(0);
    setRosterSize(22);
    setInsertedQuotes([]);
    setInsertedPassages([]);
    setPromptEdits({});
    setCustomTitle(null);
    setCustomInstructions(null);
    setPageIndex(0);
    setSavedItem(null);
    flash('RESET — CLEAN ASSIGNMENT');
  };

  const renderPaper = () => (
    <BookPaperView
      pages={pages}
      pageIndex={safeIndex}
      onPageChange={setPageIndex}
      docTitle={docTitle}
      docInstructions={docInstructions}
      courseLabel={periodLabel}
      trackLabel={TRACK_LABELS[track] || 'STANDARD'}
      rigor={rigor}
      kindLabel={kindLabel}
      totalItems={totalItems}
      schoolType={schoolType}
      teacherKey={teacherKey}
      formMode={formMode}
      openBook={openBook}
      showScore={showScore}
      totalPoints={totalPoints}
      mcqStyle={mcqStyle}
      saLines={saLines}
      promptEdits={promptEdits}
      onPromptEdit={editPrompt}
      onTitleCommit={commitTitle}
      onInstructionsCommit={commitInstructions}
    />
  );

  const stepper = (value, min, max, onChange, ariaLabel) => (
    <div style={styles.sectionStepper} draggable={false} onDragStart={(event) => event.stopPropagation()}>
      <button
        type="button"
        style={{ ...styles.stepperBtn, ...(value <= min ? styles.stepperBtnDisabled : {}) }}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <input
        type="number"
        min={min}
        max={max}
        aria-label={ariaLabel}
        style={styles.stepperInput}
        value={value}
        onFocus={(event) => event.target.select()}
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        type="button"
        style={{ ...styles.stepperBtn, ...(value >= max ? styles.stepperBtnDisabled : {}) }}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );

  return (
    <div className="no-scrollbar" style={styles.root}>
      <header style={styles.topBar}>
        <button type="button" style={styles.backButton} onClick={onClose}>&larr; BACK TO BOOK CLOSET</button>
        <div style={styles.brandBlock}>
          <span style={styles.brandTitle}>{`${displayTitle.toUpperCase()} — ASSIGNMENT BUILDER`}</span>
          <span style={styles.brandSub}>{`${kindLabel} · ${scopeLabel.toUpperCase()} · ${totalItems} ITEMS · ${totalPoints} PTS`}</span>
        </div>
        <div style={styles.topField}>
          <label style={styles.topLabel} htmlFor="book-assessment-course-link">COURSE LINK</label>
          <select
            id="book-assessment-course-link"
            style={styles.courseSelect}
            value={String(period ?? '')}
            onChange={(event) => setPeriod(event.target.value === '' ? null : Number(event.target.value))}
          >
            {(Array.isArray(schedule) && schedule.length > 0) ? schedule.map((entry) => (
              <option key={entry.period} value={String(entry.period)}>
                {entry.label.replace('—', '-')}{entry.teaching ? '' : ' (FREE)'}
              </option>
            )) : <option value="">ENGLISH / LITERATURE</option>}
          </select>
        </div>
        <span style={{ ...styles.rigorBadge, ...badgeStyle }}>{badge}</span>
        <span style={styles.topHint}>{`PERIOD TRACK: ${TRACK_LABELS[activeTrack]}`}</span>
      </header>

      <div style={styles.workspace}>
        {/* ---------------- LEFT: CONTROLS ---------------- */}
        <div className="no-scrollbar" style={styles.leftCol}>
          {/* BUILDER / BOOK TEXT switcher */}
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>{leftPane === 'text' ? 'BOOK TEXT' : 'ASSIGNMENT BUILDER'}</span>
              <div style={styles.chipRow}>
                <Chip active={leftPane === 'builder'} onClick={() => setLeftPane('builder')}>BUILDER</Chip>
                <Chip active={leftPane === 'text'} onClick={() => setLeftPane('text')}>BOOK TEXT</Chip>
              </div>
            </div>
            <div style={styles.panelSub}>
              {`${displayTitle.toUpperCase()} · ${scopeLabel.toUpperCase()} · ${insertedQuotes.length} QUOTE${insertedQuotes.length === 1 ? '' : 'S'} + ${insertedPassages.length} PASSAGE${insertedPassages.length === 1 ? '' : 'S'} INSERTED`}
            </div>
          </div>

          {leftPane === 'builder' && (<>
          {/* 1 · ASSIGNMENT TYPE */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>1 · ASSIGNMENT TYPE</div>
            <div style={styles.chipRow}>
              <Chip active={assignmentType === 'reading_sheet'} onClick={() => chooseAssignmentType('reading_sheet')}>READING SHEET (CW / HW)</Chip>
              <Chip active={assignmentType === 'quiz'} onClick={() => chooseAssignmentType('quiz')}>QUIZ</Chip>
              <Chip active={assignmentType === 'test'} onClick={() => chooseAssignmentType('test')}>TEST</Chip>
            </div>
            {assignmentType === 'reading_sheet' && (
              <div style={styles.chipRow}>
                <Chip active={cwHwMode === 'cw'} onClick={() => { setCwHwMode('cw'); resetDocCopy(); }}>CLASSWORK (CW)</Chip>
                <Chip active={cwHwMode === 'hw'} onClick={() => { setCwHwMode('hw'); resetDocCopy(); }}>HOMEWORK (HW)</Chip>
              </div>
            )}
            <div style={styles.panelSub}>
              {assignmentType === 'reading_sheet'
                ? 'READING SHEETS ARE PRACTICE — NO SCORE LINE PRINTED.'
                : `${kindLabel} PRINTS A SCORE LINE: ____ / ${totalPoints} PTS.`}
            </div>
          </div>

          {/* 2 · SCOPE */}
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>2 · SCOPE (CHAPTERS / ACTS)</span>
              <span style={styles.availableChip}>{`${selectedUnits.length} / ${safeUnits.length} CHECKED`}</span>
            </div>
            <div style={styles.chipRow}>
              <Chip active={scope === 'current'} onClick={() => chooseScope('current')}>CURRENT</Chip>
              <Chip active={scope === 'all'} onClick={() => chooseScope('all')}>ALL</Chip>
            </div>
            <div className="no-scrollbar" style={local.scopeList}>
              {safeUnits.length === 0 && (
                <span style={styles.pullNote}>NO UNITS AVAILABLE FOR THIS BOOK.</span>
              )}
              {safeUnits.map((u) => (
                <label key={u.unitId} style={local.scopeItem}>
                  <input type="checkbox" checked={checkedUnits.has(u.unitId)} onChange={() => toggleUnit(u.unitId)} />
                  {u.label || u.unitId}
                  {u.unitId === selectedUnitId && <span style={local.scopeCurrent}>· CURRENT</span>}
                </label>
              ))}
            </div>
            {unassigned && (
              <div style={local.warnSub}>
                {"⚠ NO CHAPTERS / ACTS SELECTED — QUESTIONS WON'T BE TIED TO THE TEXT."}
              </div>
            )}
            <div style={styles.panelSub}>
              {`POOL: ${pools.quotes.length} KEY QUOTE${pools.quotes.length === 1 ? '' : 'S'} · ${pools.vocab.length} VOCAB WORD${pools.vocab.length === 1 ? '' : 'S'} · ${pools.characters.length} CHARACTER${pools.characters.length === 1 ? '' : 'S'}`}
            </div>
          </div>

          {/* 3 · RIGOR */}
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>3 · RIGOR / DIFFICULTY DIAL</span>
              <span style={{ ...styles.rigorBadgeSm, ...badgeStyle }}>{badge}</span>
            </div>
            <div style={styles.chipRow}>
              {['easy', 'balanced', 'brutal'].map((r) => (
                <Chip key={r} active={rigor === r} onClick={() => setRigor(r)}>{r.toUpperCase()}</Chip>
              ))}
            </div>
            <div style={local.forecastBox}>
              {RIGOR_FORECAST[rigor] || RIGOR_FORECAST.balanced}
            </div>
            <div style={styles.subLabel}>RIGOR TRACK</div>
            <div style={styles.chipRow}>
              {TRACK_ORDER.map((key) => (
                <Chip key={key} active={track === key} onClick={() => setTrack(key)}>{TRACK_LABELS[key]}</Chip>
              ))}
            </div>
            <div style={styles.panelSub}>
              {`ALL 3 TRACKS UNLOCKED · PERIOD TRACK: ${TRACK_LABELS[activeTrack]} · NEUTRAL TELEMETRY ONLY`}
            </div>
          </div>

          {/* 4 · QUESTION TYPES & SECTION ORDER */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>4 · QUESTION TYPES</div>
            <div style={styles.panelSub}>
              {`HARD CAPS: MCQ 0–50 · SHORT ANSWER 0–20 · OTHERS 0–20 · TOTAL ≤ ${MAX_ITEMS} ITEMS · ≤ ${MAX_POINTS} PTS`}
            </div>
            <div style={styles.orderBlock}>
              <div style={styles.orderTitle}>{'⇅ SECTION ORDER & QUESTION COUNTS — DRAG TO REARRANGE PARTS'}</div>
              {sectionOrder.map((id, index) => {
                const isActive = questionTypes[id];
                const value = isActive ? effectiveCounts[id] || 0 : clamp(toInt(counts[id], 0), 0, SECTION_META[id].cap);
                const pts = pointsEach[id] || 1;
                return (
                  <div
                    key={id}
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.effectAllowed = 'move';
                      setDragIndex(index);
                    }}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => { event.preventDefault(); reorderSections(index); }}
                    onDragEnd={() => setDragIndex(null)}
                    style={{
                      ...styles.orderRow,
                      ...(dragIndex === index ? styles.orderRowActive : {}),
                      ...local.orderRowWrap,
                      ...(isActive ? {} : local.orderRowInactive)
                    }}
                  >
                    <span style={styles.orderHandle}>{'⠿'}</span>
                    <span style={styles.orderIndex}>{`${index + 1}.`}</span>
                    <input
                      type="checkbox"
                      checked={isActive}
                      aria-label={`Include ${SECTION_META[id].label}`}
                      onChange={() => toggleType(id)}
                    />
                    <span style={styles.orderLabel}>{`${partLabelAt(index)} — ${SECTION_META[id].label}`}</span>
                    {stepper(value, 0, SECTION_META[id].cap, (raw) => updateCount(id, raw), `${SECTION_META[id].label} question count`)}
                    <div style={{ ...styles.sectionStepper, ...local.ptsStepper }}>
                      <span style={local.ptsLabel}>PTS</span>
                      {stepper(pts, 1, MAX_POINTS_EACH, (raw) => updatePoints(id, raw), `${SECTION_META[id].label} points each`)}
                    </div>
                    <div style={{ ...styles.sectionStepper, ...local.arrowGroup }}>
                      <button type="button" style={styles.tinyButton} disabled={index === 0} onClick={() => moveSection(index, -1)}>↑</button>
                      <button type="button" style={styles.tinyButton} disabled={index === sectionOrder.length - 1} onClick={() => moveSection(index, 1)}>↓</button>
                    </div>
                  </div>
                );
              })}
              <div style={styles.allocRow}>
                <span style={{ ...styles.allocChip, ...(totalItems >= MAX_ITEMS || totalPoints >= MAX_POINTS ? styles.allocOver : {}) }}>
                  {`TOTAL: ${totalItems} / ${MAX_ITEMS} ITEMS · ${totalPoints} / ${MAX_POINTS} PTS`}
                </span>
                <button type="button" style={styles.tinyButton} onClick={fillAllSections}>FILL ALL</button>
                <button type="button" style={styles.tinyButton} onClick={evenSplit}>EVEN SPLIT</button>
                {isCustomOrder && (
                  <button type="button" style={styles.tinyButton} onClick={resetOrder}>RESET ORDER</button>
                )}
              </div>
              <div style={styles.allocNote}>
                {`CHECK A TYPE TO INCLUDE IT — UNCHECKED OR 0-COUNT SECTIONS ARE SKIPPED ON THE PAPER, AND PARTS RENUMBER AUTOMATICALLY. PTS EACH ARE 1–${MAX_POINTS_EACH}; TOTAL CAP: ${MAX_ITEMS} ITEMS / ${MAX_POINTS} PTS.`}
              </div>
            </div>

            {questionTypes.mcq && (
              <>
                <div style={styles.subLabel}>MCQ STYLE · CHOICES</div>
                <div style={styles.chipRow}>
                  <Chip active={mcqStyle === 'circle'} onClick={() => setMcqStyle('circle')}>CIRCLE</Chip>
                  <Chip active={mcqStyle === 'bubble'} onClick={() => setMcqStyle('bubble')}>BUBBLE</Chip>
                  {[3, 4, 5].map((n) => (
                    <Chip key={n} active={mcqChoices === n} onClick={() => setMcqChoices(n)}>{`${n} CHOICES`}</Chip>
                  ))}
                </div>
              </>
            )}

            {questionTypes.short_answer && (
              <>
                <div style={styles.subLabel}>SHORT ANSWER LINES</div>
                <div style={styles.chipRow}>
                  {Object.keys(SHORT_ANSWER_LINES).map((key) => (
                    <Chip key={key} active={shortAnswerLines === key} onClick={() => setShortAnswerLines(key)}>
                      {`${key.toUpperCase()} (${SHORT_ANSWER_LINES[key]})`}
                    </Chip>
                  ))}
                </div>
              </>
            )}

            <div style={styles.subLabel}>SECTION LAYOUT</div>
            <div style={styles.chipRow}>
              <Chip active={stackSections} onClick={() => setStackSections((on) => !on)}>
                {`NEXT SECTION: ${stackSections ? 'BELOW (SAME PAGE)' : 'NEW PAGE'}`}
              </Chip>
            </div>
            <div style={styles.panelSub}>
              {stackSections
                ? 'SECTIONS PRINT ONE BELOW THE OTHER ON THE SAME PAGE WHEN SPACE ALLOWS.'
                : 'EACH SECTION STARTS ON ITS OWN PAGE.'}
            </div>
            <div style={styles.panelSub}>
              {`PARTS RENUMBER AUTOMATICALLY: ${sectionOrder.filter((id) => questionTypes[id]).map((id) => `${partLabelAt(sectionOrder.indexOf(id))} ${SECTION_META[id].title}`).join(' · ') || 'NONE'}`}
            </div>
          </div>

          {/* 5 · QUESTION FORMATS — PICK ONE, SEVERAL, OR MIXED */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>5 · QUESTION FORMATS</div>
            <div style={styles.panelSub}>
              {isQuiz ? 'QUIZ / TEST FORMATS — PICK ONE, SEVERAL, OR MIXED' : 'FORMATS APPLY IN QUIZ / TEST MODE'}
            </div>
            <div style={styles.chipRow}>
              <Chip active={formats.length === QUIZ_FORMATS.length} onClick={chooseMixed}>MIXED</Chip>
              {QUIZ_FORMATS.map((format) => (
                <Chip
                  key={format.id}
                  active={formats.includes(format.id)}
                  onClick={() => toggleFormat(format.id)}
                >
                  {format.label}
                </Chip>
              ))}
            </div>

            {isQuiz && formats.length > 0 && (
              <>
                <div style={styles.orderBlock}>
                  <div style={styles.orderTitle}>{'⇅ SECTION ORDER & QUESTION COUNTS — DRAG TO REARRANGE PARTS'}</div>
                  {formats.map((formatId, index) => {
                    const value = activeSectionCounts?.[formatId] || 0;
                    const partName = formatPartLabelAt(index);
                    return (
                      <div
                        key={formatId}
                        draggable
                        onDragStart={(event) => {
                          event.dataTransfer.effectAllowed = 'move';
                          setDragIndex(index);
                        }}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => { event.preventDefault(); reorderFormats(index); }}
                        onDragEnd={() => setDragIndex(null)}
                        style={{
                          ...styles.orderRow,
                          ...(dragIndex === index ? styles.orderRowActive : {})
                        }}
                      >
                        <span style={styles.orderHandle}>{'⠿'}</span>
                        <span style={styles.orderIndex}>{`${index + 1}.`}</span>
                        <span style={styles.orderLabel}>
                          {`${partName} — ${QUIZ_FORMAT_BY_ID[formatId].label}`}
                        </span>
                        <div style={styles.sectionStepper}>
                          <button
                            type="button"
                            style={{ ...styles.stepperBtn, ...(value <= 0 ? styles.stepperBtnDisabled : {}) }}
                            disabled={value <= 0}
                            onClick={() => updateFormatCount(formatId, value - 1)}
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min="0"
                            max="60"
                            aria-label={`${QUIZ_FORMAT_BY_ID[formatId].label} question count`}
                            style={styles.stepperInput}
                            value={value}
                            onFocus={(event) => event.target.select()}
                            onChange={(event) => updateFormatCount(formatId, event.target.value)}
                          />
                          <button
                            type="button"
                            style={{ ...styles.stepperBtn, ...(value >= 60 ? styles.stepperBtnDisabled : {}) }}
                            disabled={value >= 60}
                            onClick={() => updateFormatCount(formatId, value + 1)}
                          >
                            +
                          </button>
                        </div>
                        <div style={{ ...styles.sectionStepper, marginLeft: '6px' }}>
                          <span style={{ fontSize: '0.5rem', color: '#7ca37f', marginRight: '2px' }}>PTS</span>
                          <button
                            type="button"
                            style={{ ...styles.stepperBtn, ...((sectionPoints[formatId] || 1) <= 1 ? styles.stepperBtnDisabled : {}) }}
                            disabled={(sectionPoints[formatId] || 1) <= 1}
                            onClick={() => {
                              const cur = sectionPoints[formatId] || 1;
                              setSectionPoints((p) => ({ ...p, [formatId]: Math.max(1, cur - 1) }));
                              setCustomInstructions(null);
                            }}
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            aria-label={`${QUIZ_FORMAT_BY_ID[formatId].label} points each`}
                            style={styles.stepperInput}
                            value={sectionPoints[formatId] || 1}
                            onFocus={(event) => event.target.select()}
                            onChange={(event) => {
                              const v = Math.max(1, Math.min(10, Math.round(Number(event.target.value) || 1)));
                              updateFormatPoints(formatId, v);
                            }}
                          />
                          <button
                            type="button"
                            style={{ ...styles.stepperBtn, ...((sectionPoints[formatId] || 1) >= 10 ? styles.stepperBtnDisabled : {}) }}
                            disabled={(sectionPoints[formatId] || 1) >= 10}
                            onClick={() => {
                              const cur = sectionPoints[formatId] || 1;
                              const otherTotal = formats.reduce((sum, fid) => {
                                if (fid === formatId) return sum;
                                const cnt = activeSectionCounts?.[fid] || 0;
                                const pts = sectionPoints[fid] || 1;
                                return sum + cnt * pts;
                              }, 0);
                              const thisCount = activeSectionCounts?.[formatId] || 0;
                              if (otherTotal + thisCount * (cur + 1) > MAX_POINTS) return;
                              setSectionPoints((p) => ({ ...p, [formatId]: Math.min(10, cur + 1) }));
                              setCustomInstructions(null);
                            }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  <div style={styles.allocRow}>
                    <span style={styles.allocChip}>
                      {`TOTAL: ${formatAllocated} QUESTION${formatAllocated === 1 ? '' : 'S'} · ${formatTotalPoints} / ${MAX_POINTS} PTS`}
                    </span>
                    <span style={styles.availableChip}>
                      {`MAX 60 PER SECTION`}
                    </span>
                    <button type="button" style={styles.tinyButton} onClick={fillAllFormats}>FILL ALL</button>
                    <button type="button" style={styles.tinyButton} onClick={evenSplitFormats}>EVEN SPLIT</button>
                    {isCustomFormatsOrder && (
                      <button type="button" style={styles.tinyButton} onClick={resetFormatsOrder}>RESET ORDER</button>
                    )}
                  </div>
                  <div style={styles.allocNote}>
                    {`EACH SECTION CAN USE UP TO 60 QUESTIONS — 0-COUNT SECTIONS ARE SKIPPED ON THE PAPER, AND PARTS RENUMBER AUTOMATICALLY. PTS EACH ARE 1–10; TOTAL CAP: ${MAX_ITEMS} ITEMS / ${MAX_POINTS} PTS.`}
                  </div>
                </div>
                <div style={styles.chipRow}>
                  <Chip
                    active={stackSections}
                    onClick={() => { setStackSections((on) => !on); setCustomInstructions(null); }}
                  >
                    {`NEXT SECTION: ${stackSections ? 'BELOW (SAME PAGE)' : 'NEW PAGE'}`}
                  </Chip>
                </div>
                <div style={styles.panelSub}>
                  {stackSections
                    ? 'SECTIONS PRINT ONE BELOW THE OTHER ON THE SAME PAGE WHEN SPACE ALLOWS.'
                    : 'EACH SECTION STARTS ON ITS OWN PAGE.'}
                </div>
                <div style={styles.panelSub}>
                  {`PARTS RENUMBER AUTOMATICALLY: ${formats.map((_, index) => formatPartLabelAt(index)).join(' · ')}`}
                </div>
              </>
            )}
          </div>

          {/* 6 · GENERATE & SHUFFLE */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>6 · GENERATE &amp; SHUFFLE</div>
            <div style={styles.generateRow}>
              <button type="button" style={styles.generateBtn} onClick={generate}>⚡ GENERATE</button>
              <button type="button" style={styles.tinyButton} onClick={shuffleOrder}>SHUFFLE ORDER</button>
              <button type="button" style={styles.tinyButton} onClick={shuffleChoices}>SHUFFLE CHOICES (A–E)</button>
              <button type="button" style={styles.tinyButton} onClick={toggleForm}>
                {formMode ? `FORM ${formMode}` : 'FORM A / FORM B'}
              </button>
              <span style={styles.generateMeta}>
                {`${kindLabel} · ${totalItems} ITEM${totalItems === 1 ? '' : 'S'} · ${rigor.toUpperCase()} · ${TRACK_LABELS[track]}${formMode ? ` · FORM ${formMode}` : ''}`}
              </span>
            </div>
            <div style={styles.panelSub}>
              GENERATE RE-ROLLS PROMPTS FROM THE CHECKED UNITS · SHUFFLE ORDER REORDERS QUESTIONS IN EACH PART ·
              SHUFFLE CHOICES REORDERS ANSWERS A–E · FORM B USES ITS OWN SHUFFLE.
            </div>
          </div>

          {/* 7 · PRINT OPTIONS */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>7 · PRINT OPTIONS</div>
            <div style={styles.chipRow}>
              {hasBankSections && (
                <Chip active={wordBank} onClick={() => setWordBank((on) => !on)}>
                  {`WORD BANK: ${wordBank ? 'ON' : 'OFF'}`}
                </Chip>
              )}
              <Chip active={openBook} onClick={() => { setOpenBook((on) => !on); setCustomInstructions(null); }}>
                {openBook ? 'OPEN BOOK' : 'CLOSED BOOK'}
              </Chip>
              <Chip active={scrapPaper} onClick={() => setScrapPaper((on) => !on)}>
                {`SCRAP PAPER: ${scrapPaper ? 'ON' : 'OFF'}`}
              </Chip>
              {scrapPaper && (
                <div style={styles.extraBlankRow}>
                  <span style={styles.smallLabel}>EXTRA BLANK PAGES</span>
                  {stepper(extraBlankPages, 0, MAX_EXTRA_BLANK_PAGES, (raw) => setExtraBlankPages(clampExtraBlankPages(raw)), 'Extra blank pages')}
                  <span style={styles.pullNote}>{`0–${MAX_EXTRA_BLANK_PAGES} PAGES`}</span>
                </div>
              )}
              <Chip active={teacherKey} onClick={() => setTeacherKey((on) => !on)}>
                {teacherKey ? 'TEACHER KEY: ON — ANSWER KEY' : 'TEACHER KEY: OFF — STUDENT COPY'}
              </Chip>
              <Chip active={doubleSided} onClick={() => setDoubleSided((on) => !on)}>
                {`2-SIDED: ${doubleSided ? 'ON' : 'OFF'}`}
              </Chip>
            </div>
          </div>

          </>)}

          {/* BOOK TEXT (single panel, shown via the BOOK TEXT switcher) */}
          {leftPane === 'text' && (
          <div style={styles.panel}>
            <div style={styles.panelTitle}>{`BOOK TEXT — ${displayTitle.toUpperCase()}`}</div>
            {unassigned && (
              <div style={local.warnSub}>
                {"⚠ NO CHAPTERS / ACTS SELECTED — QUESTIONS WON'T BE TIED TO THE TEXT."}
              </div>
            )}
            <div style={styles.generateRow}>
              <button type="button" style={styles.tinyButton} onClick={() => insertQuote()}>+ QUOTE</button>
              <button type="button" style={styles.tinyButton} onClick={insertPassage}>+ PASSAGE</button>
              <span style={styles.pullNote}>HIGHLIGHT TEXT FIRST, OR PULL THE NEXT KEY QUOTE / UNIT SUMMARY</span>
            </div>
            {(insertedQuotes.length > 0 || insertedPassages.length > 0) && (
              <div style={{ ...styles.customList, ...local.insertedList }}>
                {insertedQuotes.map((text, i) => (
                  <span key={`q-${i}`} style={styles.customChip} title={text}>
                    {`QUOTE: ${text.slice(0, 32)}${text.length > 32 ? '…' : ''}`}
                    <button type="button" style={styles.customRemove} onClick={() => setInsertedQuotes((prev) => prev.filter((_, j) => j !== i))}>×</button>
                  </span>
                ))}
                {insertedPassages.map((text, i) => (
                  <span key={`p-${i}`} style={styles.customChip} title={text}>
                    {`PASSAGE: ${text.slice(0, 32)}${text.length > 32 ? '…' : ''}`}
                    <button type="button" style={styles.customRemove} onClick={() => setInsertedPassages((prev) => prev.filter((_, j) => j !== i))}>×</button>
                  </span>
                ))}
              </div>
            )}
            <div className="no-scrollbar" style={local.bookTextBody}>
                {selectedUnits.length === 0 ? (
                  <p style={local.bookTextEmpty}>Check a chapter / act in SCOPE (BUILDER) to view its text notes.</p>
                ) : selectedUnits.map((unit) => (
                  <div key={unit.unitId} style={local.bookUnit}>
                    <div style={local.bookUnitTitle}>
                      {(unit.label || unit.unitId).toUpperCase()}
                    </div>
                    {unit.summary && <p style={local.bookSummary}>{unit.summary}</p>}
                    {Array.isArray(unit.keyCharacters) && unit.keyCharacters.length > 0 && (
                      <div style={local.bookCharacters}>{`Characters: ${unit.keyCharacters.join(', ')}`}</div>
                    )}
                    {(unit.keyQuotes || []).map((quote, qi) => {
                      const text = typeof quote === 'string' ? quote : quote?.text;
                      if (!text) return null;
                      const used = insertedQuotes.includes(text);
                      return (
                        <div key={qi} style={local.bookQuoteRow}>
                          <span style={local.bookQuoteText}>
                            {`“${text}”`}
                            {typeof quote === 'object' && quote.speaker ? ` — ${quote.speaker}` : ''}
                          </span>
                          <button
                            type="button"
                            style={{ ...styles.tinyButton, ...(used ? styles.actionDisabled : {}) }}
                            disabled={used}
                            onClick={() => insertQuote(text)}
                          >
                            {used ? 'ADDED ✓' : '+ QUOTE'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ))}
            </div>
          </div>
          )}

          <div style={styles.tipBox}>
            CLICK ANY TITLE, DIRECTIONS LINE, OR QUESTION PROMPT IN THE LIVE PREVIEW TO EDIT IT INLINE
            BEFORE SAVING OR PREVIEWING.
          </div>
        </div>

        {/* ---------------- RIGHT: LIVE PREVIEW + METER ---------------- */}
        <div className="no-scrollbar" style={styles.rightCol}>
          <div style={styles.previewBar}>
            <div style={styles.previewBarTitle}>
              LIVE PREVIEW
              <span style={styles.previewBarMeta}>
                {`${totalItems} ITEM${totalItems === 1 ? '' : 'S'} · ${totalPoints} PTS · ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}`}
              </span>
            </div>
            <div style={styles.previewBarActions}>
              <button type="button" style={styles.actionPrimary} onClick={() => setPreviewOpen(true)}>FULL PREVIEW</button>
              <button
                type="button"
                style={{ ...styles.actionSave, ...(savedItem ? styles.actionDisabled : {}) }}
                disabled={Boolean(savedItem)}
                onClick={() => saveToLibrary()}
              >
                {savedItem ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
              </button>
              <button type="button" style={styles.actionGhost} onClick={() => setPreviewOpen(true)}>PRINT / EXPORT</button>
              <button type="button" style={styles.actionGhost} onClick={assignToPeriod}>ASSIGN TO PERIOD</button>
              <button type="button" style={styles.actionGhost} onClick={resetAll}>CLEAR / RESET</button>
            </div>
          </div>

          {notice && (
            <div style={{ ...styles.noticeChip, ...(notice.tone === 'bad' ? { color: '#ff5a5a', borderColor: '#7a2020' } : {}) }}>
              {notice.text}
            </div>
          )}

          {renderPaper()}

          {/* COST & WASTE METER */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>PAPER &amp; WASTE METER</div>
            <div style={styles.telemetryGrid}>
              <Stat label="ITEMS" value={totalItems} color="#f5f1dd" />
              <Stat label="PAGES" value={pages.length} color="#fff" />
              <Stat label="COPIES" value={telemetry.copies} color="#00FFFF" />
              <Stat label="WASTE" value={telemetry.waste.level} color={WASTE_COLORS[telemetry.waste.index]} />
            </div>
            <div style={styles.rosterRow}>
              <span style={styles.smallLabel}>CLASS ROSTER SIZE</span>
              <input
                type="number"
                min="1"
                max="60"
                style={styles.countInput}
                value={rosterSize}
                onFocus={(event) => event.target.select()}
                onChange={(event) => setRosterSize(clamp(toInt(event.target.value, 1) || 1, 1, 60))}
              />
              <span style={styles.rosterNote}>
                {`COPIES = ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}${doubleSided ? ` (${telemetry.sheetsPerCopy} SHEET${telemetry.sheetsPerCopy === 1 ? '' : 'S'} 2-SIDED)` : ''} × ${telemetry.rosterCopies} STUDENT${telemetry.rosterCopies === 1 ? '' : 'S'}${teacherKey ? ' + 1 TEACHER KEY' : ''}`}
              </span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>QUESTIONS PRINTED</span>
              <span style={styles.costValue}>{totalItems}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>PAPER / COPY COST</span>
              <span style={styles.costValue}>{dollar(telemetry.paperCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>INK / TONER</span>
              <span style={styles.costValue}>{dollar(telemetry.tonerCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>{`TOTAL ON PRINT · ${telemetry.totalSheets} SHEETS`}</span>
              <span style={{ ...styles.costValue, color: telemetry.totalCost > 12 ? '#f6d365' : '#fff' }}>
                {dollar(telemetry.totalCost)}
              </span>
            </div>
            {scrapPaper && (
              <div style={styles.costRow}>
                <span style={{ ...styles.costLabel, color: '#ff9f43' }}>SCRAP PAPER EXTRA SHEETS</span>
                <span style={styles.costValue}>
                  {`+${telemetry.scrapPages} PAGE${telemetry.scrapPages === 1 ? '' : 'S'} × ${telemetry.copies} COPIES`}
                </span>
              </div>
            )}
            {teacherKey && (
              <div style={styles.costRow}>
                <span style={{ ...styles.costLabel, color: '#ff9f43' }}>TEACHER KEY COPY</span>
                <span style={styles.costValue}>{'+1 FULL COPY'}</span>
              </div>
            )}
            {doubleSided && (
              <div style={styles.costRow}>
                <span style={{ ...styles.costLabel, color: '#39FF14' }}>DOUBLE-SIDED PRINTING</span>
                <span style={styles.costValue}>{`${telemetry.sheetsPerCopy} SHEET${telemetry.sheetsPerCopy === 1 ? '' : 'S'} / COPY`}</span>
              </div>
            )}
            <div style={styles.costRow}>
              <span style={styles.costLabel}>{`BUDGET ($ ${Number(budget || 0).toFixed(2)} NOW)`}</span>
              <span style={{
                ...styles.costValue,
                color: telemetry.overBudget ? '#ff5a5a' : telemetry.budgetAfter < 20 ? '#f6d365' : '#39FF14'
              }}>
                {telemetry.overBudget ? 'NEGATIVE!' : dollar(telemetry.budgetAfter)}
              </span>
            </div>
            <div style={styles.wasteTrack}>
              <div
                style={{
                  ...styles.wasteFill,
                  width: `${telemetry.waste.pct}%`,
                  backgroundColor: WASTE_COLORS[telemetry.waste.index]
                }}
              />
            </div>
            <div style={styles.wasteTicks}>
              {WASTE_LEVELS.map((level, index) => (
                <span
                  key={level}
                  style={{
                    ...styles.wasteTick,
                    color: index === telemetry.waste.index ? '#fff' : '#4d5d4d',
                    fontWeight: index === telemetry.waste.index ? 'bold' : 'normal'
                  }}
                >
                  {level}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {previewOpen && (
        <PreviewModal
          title={`PREVIEW · ${displayTitle.toUpperCase()} — ${kindLabel}`}
          warn={teacherKey ? 'ANSWER KEY COPY — +1 PRINTED SHEET' : null}
          publishLabel={savedItem ? 'SAVED ✓' : 'SAVE TO LIBRARY'}
          publishDisabled={Boolean(savedItem)}
          onPublish={() => saveToLibrary()}
          onClose={() => setPreviewOpen(false)}
        >
          {renderPaper()}
        </PreviewModal>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Live paper renderer (shared by the inline preview and FULL PREVIEW modal)
// ---------------------------------------------------------------------------

function BookPaperView({
  pages,
  pageIndex,
  onPageChange,
  docTitle,
  docInstructions,
  courseLabel,
  trackLabel,
  rigor,
  kindLabel,
  totalItems,
  schoolType,
  teacherKey,
  formMode,
  openBook,
  showScore,
  totalPoints,
  mcqStyle,
  saLines,
  promptEdits,
  onPromptEdit,
  onTitleCommit,
  onInstructionsCommit
}) {
  const index = Math.min(Math.max(0, pageIndex), Math.max(0, pages.length - 1));
  const page = pages[index] || pages[0] || { kind: 'empty', blocks: [] };
  const kindChip = [
    kindLabel,
    `${totalItems} ITEMS`,
    `PAGE ${index + 1} OF ${Math.max(1, pages.length)}`,
    teacherKey ? 'ANSWER KEY' : 'STUDENT COPY',
    ...(formMode ? [`FORM ${formMode}`] : [])
  ].join(' · ');

  const promptFor = (item) => (
    <EditableText
      value={promptEdits[item.key] ?? item.prompt}
      onCommit={(next) => onPromptEdit(item.key, next)}
      multiline
    />
  );

  const keyBox = (tag, text) => (teacherKey ? (
    <div style={styles.keyAnswer}>
      <span style={styles.keyTag}>{tag}</span>
      <span style={styles.keyAnswerText}>{text}</span>
    </div>
  ) : null);

  const renderItem = (sectionId, item) => {
    const head = (
      <div style={styles.quizPromptRow}>
        <span style={styles.itemNo}>{`${item.number}.`}</span>
        <span style={styles.quizPrompt}>{promptFor(item)}</span>
        {teacherKey && sectionId === 'mcq' && <span style={styles.keyTag}>{`ANS: ${item.answer}`}</span>}
      </div>
    );
    if (sectionId === 'mcq') {
      return (
        <div key={item.key} style={styles.quizItem}>
          {head}
          <div style={styles.mcList}>
            {item.options.map((option, optionIndex) => {
              const letter = String.fromCharCode(65 + optionIndex);
              const isCorrect = teacherKey && option.correct;
              return (
                <div key={`${item.key}-${optionIndex}`} style={{ ...styles.mcOption, ...(isCorrect ? styles.keyHighlight : {}) }}>
                  {mcqStyle === 'bubble' && (
                    <span style={{ ...local.bubble, ...(isCorrect ? local.bubbleFilled : {}) }} />
                  )}
                  <span style={styles.mcLetter}>{`${letter}.`}</span>
                  <span style={styles.mcText}>{option.text}</span>
                  {isCorrect && <span style={styles.keyCheck}>✓</span>}
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    if (sectionId === 'short_answer') {
      return (
        <div key={item.key} style={styles.quizItem}>
          {head}
          {Array.from({ length: saLines }, (_, lineIndex) => <div key={lineIndex} style={styles.answerLine} />)}
          {keyBox('SAMPLE ANSWER', 'Answers will vary — look for a clear claim supported by a detail from the text.')}
        </div>
      );
    }
    if (sectionId === 'true_false') {
      return (
        <div key={item.key} style={styles.quizItem}>
          {head}
          <div style={{ ...styles.mcList, ...local.tfList }}>
            {['TRUE', 'FALSE'].map((choice) => {
              const isCorrect = teacherKey && item.answer === choice;
              return (
                <span key={choice} style={{ ...styles.mcOption, ...(isCorrect ? styles.keyHighlight : {}) }}>
                  <span style={styles.mcLetter}>{choice}</span>
                  {isCorrect && <span style={styles.keyCheck}>✓</span>}
                </span>
              );
            })}
          </div>
        </div>
      );
    }
    if (sectionId === 'fill_in_blank') {
      return (
        <div key={item.key} style={styles.quizItem}>
          {head}
          {keyBox('ANSWER', item.answer)}
        </div>
      );
    }
    if (sectionId === 'passage_quote_id') {
      return (
        <div key={item.key} style={styles.quizItem}>
          {head}
          <div style={local.quoteBox}>{`“${item.quote}”`}</div>
          <div style={styles.answerLine} />
          <div style={styles.answerLine} />
          {keyBox('ANSWER', item.answer)}
        </div>
      );
    }
    if (sectionId === 'essay_prompt') {
      return (
        <div key={item.key} style={styles.quizItem}>
          {head}
          {Array.from({ length: ESSAY_LINES }, (_, lineIndex) => <div key={lineIndex} style={styles.answerLine} />)}
          {keyBox('RUBRIC', 'Thesis · Textual evidence · Analysis · Organization · Conventions')}
        </div>
      );
    }

    // ---- Question format rendering ----
    if (sectionId === 'multipleChoice') {
      return (
        <div key={item.key} style={styles.quizItem}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText value={promptEdits[item.key] ?? item.prompt} onCommit={(next) => onPromptEdit(item.key, next)} multiline />
            </span>
            {teacherKey && <span style={styles.keyTag}>{`ANS: ${item.answer}`}</span>}
          </div>
          <div style={styles.mcList}>
            {(item.options || []).map((option, optionIndex) => {
              const letter = String.fromCharCode(65 + optionIndex);
              const isCorrect = teacherKey && letter === item.answer;
              return (
                <div key={`${item.key}-${optionIndex}`} style={{ ...styles.mcOption, ...(isCorrect ? styles.keyHighlight : {}) }}>
                  <span style={styles.mcLetter}>{`${letter}.`}</span>
                  <span style={styles.mcText}>{option}</span>
                  {isCorrect && <span style={styles.keyCheck}>✓</span>}
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    if (sectionId === 'fillBlank') {
      return (
        <div key={item.key} style={styles.quizItem}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText value={promptEdits[item.key] ?? item.prompt} onCommit={(next) => onPromptEdit(item.key, next)} multiline />
            </span>
            {teacherKey && (
              <div style={styles.keyAnswer}>
                <span style={styles.keyTag}>ANSWER</span>
                <span style={styles.keyAnswerText}>{item.answer}</span>
              </div>
            )}
          </div>
        </div>
      );
    }
    if (sectionId === 'shortDefinition') {
      return (
        <div key={item.key} style={styles.quizItem}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText value={promptEdits[item.key] ?? item.prompt} onCommit={(next) => onPromptEdit(item.key, next)} />
            </span>
          </div>
          <div style={styles.answerLine} />
          <div style={styles.answerLine} />
          {teacherKey && (
            <div style={styles.keyAnswer}>
              <span style={styles.keyTag}>SAMPLE DEFINITION</span>
              <span style={styles.keyAnswerText}>{item.definition || item.answer}</span>
            </div>
          )}
        </div>
      );
    }
    if (sectionId === 'writeSentences') {
      return (
        <div key={item.key} style={styles.quizItem}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText value={promptEdits[item.key] ?? item.prompt} onCommit={(next) => onPromptEdit(item.key, next)} />
            </span>
          </div>
          {Array.from({ length: item.lines || 3 }, (_, lineIndex) => (
            <div key={lineIndex} style={styles.answerLine} />
          ))}
          {teacherKey && (
            <div style={styles.keyAnswer}>
              <span style={styles.keyTag}>SAMPLE SENTENCE</span>
              <span style={styles.keyAnswerText}>{item.answer || item.sampleSentence}</span>
            </div>
          )}
        </div>
      );
    }
    if (sectionId === 'synonymAntonym') {
      return (
        <div key={item.key} style={styles.quizItem}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText value={promptEdits[item.key] ?? item.term} onCommit={(next) => onPromptEdit(item.key, next)} />
            </span>
          </div>
          <div style={styles.blankRow}>
            <span style={styles.wordField}>SYNONYM:</span>
            <span style={styles.blankLine} />
          </div>
          <div style={styles.blankRow}>
            <span style={styles.wordField}>ANTONYM:</span>
            <span style={styles.blankLine} />
          </div>
          {teacherKey && (
            <div style={styles.keyAnswer}>
              <span style={styles.keyTag}>SAMPLE SYNONYM / ANTONYM</span>
              <span style={styles.keyAnswerText}>{item.answer}</span>
            </div>
          )}
        </div>
      );
    }
    if (sectionId === 'contextClues') {
      return (
        <div key={item.key} style={styles.quizItem}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText value={promptEdits[item.key] ?? item.prompt} onCommit={(next) => onPromptEdit(item.key, next)} multiline />
            </span>
            {teacherKey && (
              <div style={styles.keyAnswer}>
                <span style={styles.keyTag}>ANSWER</span>
                <span style={styles.keyAnswerText}>{item.answer}</span>
              </div>
            )}
          </div>
        </div>
      );
    }
    if (sectionId === 'wordRoots') {
      return (
        <div key={item.key} style={styles.quizItem}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText value={promptEdits[item.key] ?? item.term} onCommit={(next) => onPromptEdit(item.key, next)} />
            </span>
          </div>
          <div style={styles.blankRow}>
            <span style={styles.wordField}>ROOT / PREFIX / SUFFIX:</span>
            <span style={styles.blankLine} />
          </div>
          <div style={styles.blankRow}>
            <span style={styles.wordField}>MEANING:</span>
            <span style={styles.blankLine} />
          </div>
          {teacherKey && (
            <div style={styles.keyAnswer}>
              <span style={styles.keyTag}>SAMPLE ANSWER</span>
              <span style={styles.keyAnswerText}>{item.answer}</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const renderMatching = (block) => (
    <div style={styles.matchingGrid}>
      <div style={styles.matchCol}>
        <div style={styles.matchColTitle}>TERM</div>
        {block.items.map((item) => (
          <div key={item.key} style={styles.matchRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.matchTerm}>
              <EditableText value={promptEdits[item.key] ?? item.prompt} onCommit={(next) => onPromptEdit(item.key, next)} />
            </span>
            <span style={{ ...styles.matchBlank, ...(teacherKey ? styles.keyHighlight : {}) }}>
              {teacherKey ? item.answer : '______'}
            </span>
          </div>
        ))}
      </div>
      <div style={styles.matchCol}>
        <div style={styles.matchColTitle}>DEFINITION</div>
        {(block.definitions || []).map((definition) => (
          <div key={definition.key} style={styles.matchRow}>
            <span style={styles.matchLetter}>{`${definition.letter}.`}</span>
            <span style={styles.matchDef}>{definition.definition}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ ...paperSheetStyles.paper, ...styles.paperSheetFixed }}>
        <PaperSheetHeader
          course={courseLabel || 'ENGLISH / LITERATURE'}
          chips={[
            { label: `RIGOR: ${trackLabel}` },
            { label: `DIAL: ${String(rigor || '').toUpperCase()}` },
            { label: openBook ? 'OPEN BOOK' : 'CLOSED BOOK' },
            ...(formMode ? [{ label: `FORM ${formMode}` }] : []),
            ...(teacherKey ? [{ label: 'ANSWER KEY', danger: true }] : [{ label: 'STUDENT COPY' }])
          ]}
          showPageHead
          showSchool
          showNameLine={index === 0 && !teacherKey}
          showBodyHead
          schoolType={schoolType}
          title={<EditableText value={docTitle} onCommit={onTitleCommit} />}
          kindChip={kindChip}
          directions={<EditableText value={docInstructions} onCommit={onInstructionsCommit} multiline />}
        />
        {showScore && (
          <div style={local.scoreLine}>
            {`SCORE: ____ / ${totalPoints} PTS`}
          </div>
        )}

        {page.kind === 'empty' && (
          <div style={styles.paperEmpty}>NO QUESTIONS SELECTED — CHECK A QUESTION TYPE AND SET A COUNT ABOVE 0.</div>
        )}

        {page.kind === 'scrap' && (
          <div>
            <div style={styles.paperSectionHead}>
              <span style={styles.paperSectionTitle}>SCRAP PAPER</span>
              <span style={styles.paperSectionPoints}>UNGRADED · EXTRA SHEET</span>
            </div>
            <div style={styles.scrapHint}>[SCRATCH WORK / PLANNING SPACE — DO NOT GRADE]</div>
            {Array.from({ length: 28 }, (_, lineIndex) => (
              <div key={lineIndex} style={styles.answerLine} />
            ))}
          </div>
        )}

        {page.kind === 'content' && (
          <div>
            {page.wordBankTerms && <WordBankBox terms={page.wordBankTerms} />}
            {(page.blocks || []).map((block, blockIndex) => (
              <div key={`${block.id}-${blockIndex}`}>
                <div style={styles.paperSectionHead}>
                  <span style={styles.paperSectionTitle}>
                    {`${block.partLabel} — ${block.title}${block.continued ? " (CONT'D)" : ''}`}
                  </span>
                  <span style={styles.paperSectionPoints}>
                    {block.items.length
                      ? `Q${block.items[0].number}–Q${block.items[block.items.length - 1].number} · ${block.pointsEach} PT${block.pointsEach === 1 ? '' : 'S'} EA`
                      : ''}
                  </span>
                </div>
                {!block.continued && block.instructions && (
                  <div style={styles.paperSectionInstructions}>{block.instructions}</div>
                )}
                {block.id === 'matching'
                  ? renderMatching(block)
                  : block.items.map((item) => renderItem(block.id, item))}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={styles.pageNav}>
        <button
          type="button"
          style={{ ...styles.pageNavBtn, ...(index <= 0 ? styles.pageNavDisabled : {}) }}
          disabled={index <= 0}
          onClick={() => onPageChange(index - 1)}
        >
          &larr;
        </button>
        <span style={styles.pageNavLabel}>{`< PAGE ${index + 1} OF ${Math.max(1, pages.length)} >`}</span>
        <button
          type="button"
          style={{ ...styles.pageNavBtn, ...(index >= pages.length - 1 ? styles.pageNavDisabled : {}) }}
          disabled={index >= pages.length - 1}
          onClick={() => onPageChange(index + 1)}
        >
          &rarr;
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Book-only style additions (no Vocab equivalent) — same RETRO-OS palette.
// Everything else comes from the shared `studioStyles`.
// ---------------------------------------------------------------------------

const local = {
  scopeList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    maxHeight: '160px',
    overflowY: 'auto',
    marginTop: '8px'
  },
  scopeItem: {
    color: '#ccc',
    fontSize: '0.58rem',
    letterSpacing: '0.8px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    cursor: 'pointer'
  },
  scopeCurrent: {
    color: '#39FF14',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  warnSub: {
    color: '#ff5a5a',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    lineHeight: 1.5,
    marginTop: '6px',
    border: '1px solid #7a2020',
    borderRadius: '6px',
    backgroundColor: '#1a0a0a',
    padding: '5px 8px'
  },
  forecastBox: {
    marginTop: '6px',
    color: '#9acb92',
    fontSize: '0.56rem',
    letterSpacing: '0.5px',
    lineHeight: 1.5,
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '6px 8px'
  },
  orderRowWrap: {
    flexWrap: 'wrap'
  },
  orderRowInactive: {
    opacity: 0.55
  },
  ptsStepper: {
    marginLeft: '6px'
  },
  ptsLabel: {
    fontSize: '0.5rem',
    color: '#7ca37f',
    marginRight: '2px'
  },
  arrowGroup: {
    marginLeft: '4px'
  },
  insertedList: {
    marginTop: '8px'
  },
  bookTextBody: {
    marginTop: '8px',
    backgroundColor: '#0d0d0d',
    border: '1px solid #252525',
    borderRadius: '6px',
    padding: '8px 10px',
    maxHeight: '60vh',
    overflowY: 'auto',
    color: '#e8e4d8',
    fontSize: '0.66rem',
    lineHeight: 1.6
  },
  bookTextEmpty: {
    margin: 0,
    color: '#6f7f6f',
    fontStyle: 'italic'
  },
  bookUnit: {
    marginBottom: '10px'
  },
  bookUnitTitle: {
    color: '#39FF14',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px'
  },
  bookSummary: {
    margin: '3px 0',
    fontFamily: 'Georgia, "Times New Roman", serif'
  },
  bookCharacters: {
    color: '#9acb92',
    fontSize: '0.58rem',
    letterSpacing: '0.5px'
  },
  bookQuoteRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    marginTop: '4px'
  },
  bookQuoteText: {
    flex: 1,
    fontStyle: 'italic',
    fontFamily: 'Georgia, "Times New Roman", serif'
  },
  // --- printed paper interior ---
  scoreLine: {
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginTop: '6px',
    color: '#1c1c1c'
  },
  bubble: {
    display: 'inline-block',
    width: '11px',
    height: '11px',
    flex: '0 0 11px',
    border: '1px solid #1c1c1c',
    borderRadius: '50%',
    boxSizing: 'border-box',
    alignSelf: 'center'
  },
  bubbleFilled: {
    backgroundColor: '#1c1c1c'
  },
  tfList: {
    flexDirection: 'row',
    gap: '18px'
  },
  quoteBox: {
    margin: '4px 0 4px 22px',
    padding: '4px 8px',
    borderLeft: '3px solid #1c1c1c',
    fontStyle: 'italic',
    fontSize: '0.68rem',
    lineHeight: 1.55,
    backgroundColor: 'rgba(28, 28, 28, 0.04)'
  }
};
