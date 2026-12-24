// VocabListsStudio.jsx — English-exclusive VOCAB LISTS mode for STUDIO.
// Weekly Vocab Books + Handout Packet Generator + Vocab Quiz Builder.
// Zero-typing default (weekly bank, presets, unlocked rigor tracks), live
// paginated paper preview, click-to-edit inline paper text, and the same
// COST & WASTE METER shape as every other Studio tool.

import { useEffect, useMemo, useState } from 'react';
import PreviewModal from '../PreviewModal.jsx';
import PaperSheetHeader from './paperSheet.jsx';
import { paperSheetStyles } from './paperSheetStyles.js';
import { estimateVocabPrint, WASTE_LEVELS } from './costMeter.js';
import { subjectKeyFromCourse } from './courseModel.js';
import {
  TRACK_ORDER,
  TRACK_LABELS,
  QUIZ_FORMATS,
  QUIZ_FORMAT_BY_ID,
  LETTERS,
  getAllWords,
  getWordsRandom,
  getWordsByLetterRange,
  wordsInLetterRange,
  getAllRoots,
  getRootsAsWords,
  rootToWord,
  normalizeLetterRange,
  applyWordEdits,
  buildVocabPages,
  clampExtraBlankPages,
  MAX_EXTRA_BLANK_PAGES,
  partLabel,
  trackFromCourseLabel,
  rigorBadge,
  handoutInstructions,
  evenSplitCounts,
  fillSectionCounts,
  clampSectionCounts,
  allocatedQuestions,
  setSectionCount as setSectionCountValue
} from './textbooks/english/vocab/index.js';

const COUNT_PRESETS = [5, 10, 15, 20];
const PART_OF_SPEECH = ['noun', 'verb', 'adj.', 'adv.'];
const WASTE_COLORS = ['#39FF14', '#9acb92', '#f6d365', '#ff9f43', '#ff5a5a'];

const dollar = (value) => (Number.isFinite(value) && value % 1 ? `$${value.toFixed(2)}` : `$${Math.round(value || 0)}`);
const clampCount = (raw) => {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, Math.min(100, n));
};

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

export default function VocabListsStudio({
  schedule = [],
  activePeriod = null,
  coursePeriod = null,
  budget = 500,
  schoolType = null,
  onSaveToLibrary,
  onToast,
  onBackToHub,
  openDoc = null,
  bookVocab = null
}) {
  const [period, setPeriod] = useState(() => initialPeriodFor(schedule, activePeriod, coursePeriod));
  const [selectionMode, setSelectionMode] = useState('random'); // random | alpha (book is a visible hook)
  const [sourceMode, setSourceMode] = useState('words'); // words | roots
  const [bookContext, setBookContext] = useState(null); // { bookId, unitId, vocab: [{word, definition}] }
  const [fromLetter, setFromLetter] = useState('A');
  const [toLetter, setToLetter] = useState('Z');
  const [randomSeed, setRandomSeed] = useState(1);
  const [track, setTrack] = useState('standard');
  const [count, setCount] = useState(10);
  const [customCount, setCustomCount] = useState(false);
  const [mode, setMode] = useState('handout'); // handout | quiz
  const [handoutStyle, setHandoutStyle] = useState('study'); // study | blank
  const [formats, setFormats] = useState(['matching']);
  const [sectionCounts, setSectionCounts] = useState({});
  const [sectionPoints, setSectionPoints] = useState({});
  const [formMode, setFormMode] = useState(null);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [stackSections, setStackSections] = useState(false); // SECTION ORDER: false = each section on new page, true = sections below on same page
  const [handoutBelow, setHandoutBelow] = useState(true); // false = next section on new page
  const [wordBank, setWordBank] = useState(false);
  const [scrapPaper, setScrapPaper] = useState(false);
  const [extraBlankPages, setExtraBlankPages] = useState(0);
  const [teacherKey, setTeacherKey] = useState(false);
  const [doubleSided, setDoubleSided] = useState(false);
  const [rosterSize, setRosterSize] = useState(22);
  const [customOpen, setCustomOpen] = useState(false);
  const [customDraft, setCustomDraft] = useState({ term: '', partOfSpeech: 'noun', definition: '', sampleSentence: '' });
  const [customWords, setCustomWords] = useState([]);
  const [edits, setEdits] = useState({});
  const [promptEdits, setPromptEdits] = useState({});
  const [customTitle, setCustomTitle] = useState(null);
  const [customInstructions, setCustomInstructions] = useState(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [notice, setNotice] = useState(null);
  const [savedItem, setSavedItem] = useState(null);

  const flash = (text, tone = 'good') => {
    setNotice({ text, tone });
    window.setTimeout(() => setNotice(null), 2200);
  };

  // ---- hydrate a saved library item (OPEN in Saved Library) ----
  useEffect(() => {
    const saved = openDoc?.doc?.vocab;
    if (!openDoc || !saved) return;
    setSelectionMode(saved.selectionMode === 'alpha' ? 'alpha' : 'random');
    setFromLetter(saved.fromLetter || 'A');
    setToLetter(saved.toLetter || 'Z');
    setRandomSeed(Number(saved.randomSeed) || 1);
    setTrack(saved.track || 'standard');
    const savedCount = saved.count || 10;
    setCount(savedCount);
    setCustomCount(!COUNT_PRESETS.includes(Number(savedCount)));
    setMode(saved.mode || 'handout');
    setHandoutStyle(saved.handoutStyle || 'study');
    setFormats(Array.isArray(saved.formats) && saved.formats.length ? saved.formats : ['matching']);
    setSectionCounts(saved.sectionCounts && typeof saved.sectionCounts === 'object' ? saved.sectionCounts : {});
    setSectionPoints(saved.sectionPoints && typeof saved.sectionPoints === 'object' ? saved.sectionPoints : {});
    setFormMode(saved.formMode || null);
    setStackSections(Boolean(saved.stackSections));
    setHandoutBelow(saved.handoutBelow !== undefined ? Boolean(saved.handoutBelow) : true);
    setWordBank(Boolean(saved.wordBank));
    setScrapPaper(Boolean(saved.scrapPaper));
    setExtraBlankPages(clampExtraBlankPages(saved.extraBlankPages));
    setTeacherKey(Boolean(saved.teacherKey));
    setDoubleSided(Boolean(saved.doubleSided));
    setRosterSize(Number(saved.rosterSize) || 22);
    setCustomWords(Array.isArray(saved.customWords) ? saved.customWords : []);
    setEdits(saved.edits || {});
    setPromptEdits(saved.promptEdits || {});
    setCustomTitle(saved.customTitle ?? saved.title ?? null);
    setCustomInstructions(saved.customInstructions ?? saved.instructions ?? null);
    setSavedItem(openDoc);
    setPageIndex(0);
  }, [openDoc?.id]);

  // ---- hydrate Book Closet BY THE BOOK payload ----
  useEffect(() => {
    if (!bookVocab || !Array.isArray(bookVocab.vocab)) return;
    setBookContext(bookVocab);
    setSelectionMode('book');
    setSavedItem(null);
    resetDocCopy();
  }, [bookVocab]);

  // ---- bank pull + inline edits ----
  const letterRange = useMemo(() => normalizeLetterRange(fromLetter, toLetter), [fromLetter, toLetter]);
  const bankWords = useMemo(() => {
    if (sourceMode === 'roots') {
      return getRootsAsWords(count, randomSeed);
    }
    if (selectionMode === 'book' && bookContext?.vocab) {
      return bookContext.vocab.map((entry, index) => ({
        id: `book-${bookContext.bookId}-${bookContext.unitId || 'unit'}-${index}`,
        term: entry.word || entry.term || '',
        partOfSpeech: entry.partOfSpeech || 'noun',
        definition: entry.definition || '',
        sampleSentence: entry.sampleSentence || '',
        difficulty: track,
        bookTag: bookContext.bookId
      }));
    }
    if (selectionMode === 'alpha') {
      return getWordsByLetterRange(track, letterRange[0], letterRange[1], count, randomSeed);
    }
    return getWordsRandom(track, count, randomSeed);
  }, [sourceMode, selectionMode, track, count, randomSeed, letterRange, bookContext]);
  const rangeAvailable = useMemo(
    () => sourceMode === 'roots'
      ? getAllRoots().length
      : (selectionMode === 'alpha' ? wordsInLetterRange(track, letterRange[0], letterRange[1]).length : 0),
    [sourceMode, selectionMode, track, letterRange]
  );
  const effectiveBank = useMemo(() => bankWords.map((word) => applyWordEdits(word, edits)), [bankWords, edits]);
  const effectiveCustom = useMemo(() => customWords.map((word) => applyWordEdits(word, edits)), [customWords, edits]);
  const words = useMemo(() => [...effectiveBank, ...effectiveCustom], [effectiveBank, effectiveCustom]);
  const wordsById = useMemo(
    () => Object.fromEntries(words.map((word) => [word.id, word])),
    [words]
  );
  const distractorPool = useMemo(
    () => sourceMode === 'roots'
      ? getAllRoots().map(rootToWord).map((word) => applyWordEdits(word, edits))
      : getAllWords(track).map((word) => applyWordEdits(word, edits)),
    [sourceMode, track, edits]
  );

  // Per-section question counts apply to every QUIZ / TEST. Each section is
  // independent and capped at the total active word count.
  const isQuiz = mode === 'quiz';
  const activeSectionCounts = useMemo(
    () => (isQuiz ? clampSectionCounts(sectionCounts, formats, words.length) : null),
    [isQuiz, sectionCounts, formats, words.length]
  );
  const allocatedCount = isQuiz ? allocatedQuestions(activeSectionCounts || {}, formats) : 0;
  const totalPoints = useMemo(() => {
    if (!isQuiz || !activeSectionCounts) return 0;
    return formats.reduce((sum, fid) => {
      const cnt = activeSectionCounts[fid] || 0;
      const pts = sectionPoints[fid] || 1;
      return sum + cnt * pts;
    }, 0);
  }, [isQuiz, activeSectionCounts, formats, sectionPoints]);
  const sectionPointsReduce = () => totalPoints;
  const questionCount = mode === 'handout' ? words.length : allocatedCount;

  const rangeSeed = selectionMode === 'alpha'
    ? `alpha|${letterRange[0]}|${letterRange[1]}`
    : `random|${randomSeed}`;
  const pageSeed = `vocab|${track}|${rangeSeed}|${count}`;
  const pages = useMemo(() => buildVocabPages({
    words,
    mode,
    handoutStyle,
    formats,
    wordBank,
    scrapPaper,
    extraBlankPages,
    stackSections,
    handoutBelow,
    seed: pageSeed,
    pool: distractorPool,
    sectionCounts: activeSectionCounts
  }), [words, mode, handoutStyle, formats, wordBank, scrapPaper, extraBlankPages, stackSections, handoutBelow, pageSeed, distractorPool, activeSectionCounts]);

  const safeIndex = Math.min(Math.max(0, pageIndex), Math.max(0, pages.length - 1));

  // Reset the page stack position + saved marker when the draft shape changes.
  const sectionKey = activeSectionCounts
    ? formats.map((id) => `${id}:${activeSectionCounts[id] || 0}`).join(',')
    : 'no-sections';
  const controlsKey = [
    track, selectionMode, fromLetter, toLetter, randomSeed, count, mode, handoutStyle,
    formats.join(','), sectionKey, stackSections ? 'stack' : 'pages',
    handoutBelow ? 'hbelow' : 'hpages',
    wordBank ? 'wb' : 'no-wb', scrapPaper ? `sp${extraBlankPages}` : 'no-sp', teacherKey ? 'key' : 'student',
    doubleSided ? '2s' : '1s',
    customWords.length
  ].join('|');
  useEffect(() => {
    setPageIndex(0);
    setSavedItem(null);
  }, [controlsKey]);

  // ---- track inference + neutral rigor badge ----
  const periodEntry = (Array.isArray(schedule) ? schedule : []).find((entry) => entry.period === period) || null;
  const periodLabel = periodEntry ? periodEntry.label.replace('—', '-') : 'ENGLISH / LITERATURE';
  const activeTrack = trackFromCourseLabel(periodLabel);
  const badge = rigorBadge(track, activeTrack);
  const badgeStyle = badge === 'RIGOR: MATCH'
    ? { color: '#39FF14', borderColor: '#2f6f2f' }
    : { color: '#f6d365', borderColor: '#7a5f1d' };

  // ---- default + editable document copy ----
  const defaultTitle = useMemo(() => {
    const trackLabel = TRACK_LABELS[track] || 'STANDARD';
    const selectionSuffix = selectionMode === 'alpha'
      ? ` · ${letterRange[0]}–${letterRange[1]}`
      : ' · RANDOM';
    if (mode === 'handout') {
      return `${trackLabel}${selectionSuffix} · VOCAB ${handoutStyle === 'blank' ? 'FILL-IN PACKET' : 'STUDY SHEET'}`;
    }
    return `${trackLabel}${selectionSuffix} · VOCAB QUIZ`;
  }, [track, selectionMode, letterRange, mode, handoutStyle]);
  const defaultInstructions = useMemo(() => {
    if (mode === 'handout') return handoutInstructions(handoutStyle);
    return 'Complete every part below. Follow the directions printed above each section.';
  }, [mode, handoutStyle]);
  const docTitle = customTitle ?? defaultTitle;
  const docInstructions = customInstructions ?? defaultInstructions;

  // ---- live paper & waste telemetry ----
  const telemetry = estimateVocabPrint({
    pages: pages.length,
    students: rosterSize,
    teacherKey,
    scrapPaper,
    extraBlankPages,
    doubleSided,
    items: questionCount,
    budget
  });

  // ---- handlers ----
  const resetDocCopy = () => {
    setCustomTitle(null);
    setCustomInstructions(null);
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    resetDocCopy();
  };

  // Any change to the format set keeps existing section counts (clamped to the
  // word count) and gives new sections the full word count by default.
  const applyFormats = (nextFormats) => {
    setFormats(nextFormats);
    setSectionCounts((current) => {
      const clamped = clampSectionCounts(current, nextFormats, words.length);
      const next = {};
      nextFormats.forEach((id) => {
        next[id] = current && current[id] !== undefined ? clamped[id] : words.length;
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

  const updateSectionCount = (formatId, rawValue) => {
    setSectionCounts((current) => setSectionCountValue(current, formats, formatId, rawValue, words.length));
    setSavedItem(null);
  };

  const evenSplit = () => {
    setSectionCounts(evenSplitCounts(formats, words.length));
    setSavedItem(null);
  };

  const fillAllSections = () => {
    setSectionCounts(fillSectionCounts(formats, words.length));
    setSavedItem(null);
  };

  const chooseSelection = (nextMode) => {
    setSelectionMode(nextMode);
    setSavedItem(null);
    resetDocCopy();
  };

  const generateWords = () => {
    const nextSeed = randomSeed + 1;
    setRandomSeed(nextSeed);
    setSavedItem(null);
    if (selectionMode === 'alpha') {
      const pulled = getWordsByLetterRange(track, letterRange[0], letterRange[1], count, nextSeed);
      flash(`GENERATED ${pulled.length} RANDOM WORD${pulled.length === 1 ? '' : 'S'} · ${letterRange[0]}–${letterRange[1]} A–Z`);
    } else {
      const pulled = getWordsRandom(track, count, nextSeed);
      flash(`GENERATED ${pulled.length} RANDOM WORD${pulled.length === 1 ? '' : 'S'} · ${TRACK_LABELS[track]}`);
    }
  };

  const selectPresetCount = (value) => {
    setCount(value);
    setCustomCount(false);
  };

  const selectCustomCount = () => {
    setCustomCount(true);
  };

  const changeCustomCount = (raw) => {
    setCustomCount(true);
    setCount(clampCount(raw));
  };

  const changeFromLetter = (letter) => {
    setFromLetter(letter);
    if (letter > toLetter) setToLetter(letter);
    setSavedItem(null);
    resetDocCopy();
  };

  const changeToLetter = (letter) => {
    setToLetter(letter);
    if (letter < fromLetter) setFromLetter(letter);
    setSavedItem(null);
    resetDocCopy();
  };

  const resetOrder = () => {
    setFormats((current) => QUIZ_FORMATS.map((format) => format.id).filter((id) => current.includes(id)));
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

  const canonicalOrder = QUIZ_FORMATS.map((format) => format.id).filter((id) => formats.includes(id));
  const isCustomOrder = formats.join(',') !== canonicalOrder.join(',');

  const addCustomWord = () => {
    const term = customDraft.term.trim();
    const definition = customDraft.definition.trim();
    if (!term || !definition) {
      flash('CUSTOM WORD NEEDS A TERM + DEFINITION', 'bad');
      return;
    }
    const nextWord = {
      id: `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      term,
      partOfSpeech: customDraft.partOfSpeech || 'noun',
      definition,
      sampleSentence: customDraft.sampleSentence.trim() || `The class discussed the word "${term}" in context.`,
      difficulty: track,
      bookTag: null
    };
    setCustomWords((current) => [...current, nextWord]);
    setCustomDraft({ term: '', partOfSpeech: 'noun', definition: '', sampleSentence: '' });
    flash('CUSTOM WORD ADDED ✓');
  };

  const removeCustomWord = (wordId) => {
    setCustomWords((current) => current.filter((word) => word.id !== wordId));
  };

  const editWord = (wordId, field, value) => {
    const text = String(value ?? '').trim();
    if (!text) return;
    setEdits((current) => ({ ...current, [wordId]: { ...(current[wordId] || {}), [field]: text } }));
    setSavedItem(null);
  };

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

  const saveToLibrary = () => {
    if (savedItem) {
      flash('ALREADY SAVED — OPEN THE LIBRARY');
      return;
    }
    const doc = {
      kindLabel: 'VOCAB LIST',
      toolKey: 'vocab',
      title: docTitle,
      totalItems: words.length,
      source: 'offline',
      vocab: {
        selectionMode,
        fromLetter,
        toLetter,
        randomSeed,
        track,
        count,
        mode,
        handoutStyle,
        formats,
        sectionCounts: activeSectionCounts || {},
        sectionPoints,
        formMode,
        totalPoints,
        stackSections,
        handoutBelow,
        wordBank,
        scrapPaper,
        extraBlankPages,
        teacherKey,
        doubleSided,
        rosterSize,
        customWords,
        edits,
        promptEdits,
        customTitle,
        customInstructions,
        title: docTitle,
        instructions: docInstructions,
        words,
        pages: pages.length
      }
    };
    const item = {
      id: `mat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
      versionKey: `studio:vocab:${period ?? 'any'}`,
      toolKey: 'vocab',
      kindLabel: 'VOCAB LIST',
      title: docTitle,
      points: totalPoints,
      source: 'offline',
      cost: 0,
      doc
    };
    onSaveToLibrary?.(item);
    setSavedItem(item);
    flash(`SAVED TO LIBRARY ✓ · ${words.length} WORDS · ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}`);
    onToast?.(`SAVED TO LIBRARY — ${docTitle.toUpperCase().slice(0, 28)}`);
  };

  const resetAll = () => {
    setSelectionMode('random');
    setFromLetter('A');
    setToLetter('Z');
    setRandomSeed(1);
    setTrack('standard');
    setCount(10);
    setCustomCount(false);
    setMode('handout');
    setHandoutStyle('study');
    setFormats(['matching']);
    setSectionCounts({});
    setSectionPoints({});
    setFormMode(null);
    setStackSections(false);
    setHandoutBelow(true);
    setWordBank(false);
    setScrapPaper(false);
    setExtraBlankPages(0);
    setTeacherKey(false);
    setDoubleSided(false);
    setRosterSize(22);
    setCustomOpen(false);
    setCustomDraft({ term: '', partOfSpeech: 'noun', definition: '', sampleSentence: '' });
    setCustomWords([]);
    setEdits({});
    setPromptEdits({});
    setCustomTitle(null);
    setCustomInstructions(null);
    setPageIndex(0);
    setSavedItem(null);
    flash('RESET — CLEAN WEEKLY BANK');
  };

  // Part label for a format row — 0-count sections are skipped on the paper,
  // so the printed parts renumber Part I, II... from the first printed one.
  const partLabelAt = (index) => {
    if (!activeSectionCounts) return partLabel(index);
    let printed = 0;
    for (let i = 0; i < index; i += 1) {
      if ((activeSectionCounts[formats[i]] || 0) > 0) printed += 1;
    }
    return (activeSectionCounts[formats[index]] || 0) > 0 ? partLabel(printed) : 'SKIPPED';
  };

  const renderPaper = () => (
    <VocabPaperView
      pages={pages}
      pageIndex={safeIndex}
      onPageChange={setPageIndex}
      docTitle={docTitle}
      docInstructions={docInstructions}
      courseLabel={periodLabel}
      trackLabel={TRACK_LABELS[track] || 'STANDARD'}
      wordCount={words.length}
      mode={mode}
      handoutStyle={handoutStyle}
      schoolType={schoolType}
      teacherKey={teacherKey}
      formMode={formMode}
      totalPoints={totalPoints}
      wordsById={wordsById}
      promptEdits={promptEdits}
      onWordEdit={editWord}
      onPromptEdit={editPrompt}
      onTitleCommit={commitTitle}
      onInstructionsCommit={commitInstructions}
    />
  );

  return (
    <div className="no-scrollbar" style={styles.root}>
      <header style={styles.topBar}>
        <button type="button" style={styles.backButton} onClick={onBackToHub}>&larr; BACK TO STUDIO</button>
        <div style={styles.brandBlock}>
          <span style={styles.brandTitle}>VOCAB LISTS</span>
          <span style={styles.brandSub}>ENGLISH EXCLUSIVE · WEEKLY VOCAB BOOKS · PACKETS · QUIZZES</span>
        </div>
        <div style={styles.topField}>
          <label style={styles.topLabel} htmlFor="vocab-course-link">COURSE LINK</label>
          <select
            id="vocab-course-link"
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
          {/* 1 · WORD SELECTION */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>1 · WORD SELECTION</div>
            <div style={styles.chipRow}>
              <Chip active={sourceMode === 'words'} onClick={() => { setSourceMode('words'); setSavedItem(null); resetDocCopy(); }}>WORDS</Chip>
              <Chip active={sourceMode === 'roots'} onClick={() => { setSourceMode('roots'); setSavedItem(null); resetDocCopy(); }}>ROOTS</Chip>
            </div>
            <div style={styles.chipRow}>
              <Chip active={selectionMode === 'random'} onClick={() => chooseSelection('random')}>RANDOM</Chip>
              <Chip active={selectionMode === 'alpha'} onClick={() => chooseSelection('alpha')}>ALPHABETICAL (A–Z)</Chip>
              <Chip
                active={selectionMode === 'book'}
                disabled={!bookContext}
                title={bookContext ? 'BY THE BOOK — Book Closet vocab' : 'BY THE BOOK — send terms from Book Closet first'}
                onClick={() => { if (bookContext) chooseSelection('book'); }}
              >
                BY THE BOOK{bookContext ? '' : ' (COMING SOON)'}
              </Chip>
            </div>

            <div style={styles.generateRow}>
              <button type="button" style={styles.generateBtn} onClick={generateWords}>
                ⚡ GENERATE WORDS
              </button>
              <button type="button" style={styles.tinyButton} onClick={() => setShuffleSeed((s) => s + 1)}>
                SHUFFLE ORDER
              </button>
              <button type="button" style={styles.tinyButton} onClick={() => setShuffleSeed((s) => s + 1)}>
                SHUFFLE CHOICES
              </button>
              <button type="button" style={styles.tinyButton} onClick={() => setFormMode((f) => (f === 'A' ? 'B' : 'A'))}>
                {formMode ? `FORM ${formMode}` : 'FORM A / FORM B'}
              </button>
              <span style={styles.generateMeta}>
                {`${TRACK_LABELS[track]} · ${count} WORD${count === 1 ? '' : 'S'} · ${selectionMode === 'alpha' ? `A–Z ${letterRange[0]}–${letterRange[1]}` : 'RANDOM'}`}
              </span>
            </div>

            {selectionMode === 'random' ? (
              <>
                <div style={styles.subLabel}>{sourceMode === 'roots' ? 'ROOT PULL — ROOT BANK' : `RANDOM PULL — ${TRACK_LABELS[track]} BOOK`}</div>
                <div style={styles.pullLine}>
                  <span style={styles.pullHint}>
                    {sourceMode === 'roots'
                      ? `${bankWords.length} ROOTS PULLED · ${getAllRoots().length} IN ROOT POOL`
                      : selectionMode === 'random'
                        ? `${bankWords.length} WORDS PULLED · ${getAllWords(track).length} IN TRACK POOL`
                        : `${rangeAvailable} AVAILABLE FROM ${letterRange[0]}–${letterRange[1]}`}
                  </span>
                  <span style={styles.pullNote}>PRESS GENERATE TO RE-ROLL</span>
                </div>
              </>
            ) : (
              <>
                <div style={styles.subLabel}>LETTER RANGE — PULL WORDS A–Z</div>
                <div style={styles.letterRow}>
                  <span style={styles.smallLabel}>FROM:</span>
                  <select
                    aria-label="From letter"
                    style={styles.selectSm}
                    value={fromLetter}
                    onChange={(event) => changeFromLetter(event.target.value)}
                  >
                    {LETTERS.map((letter) => (
                      <option key={letter} value={letter}>{letter}</option>
                    ))}
                  </select>
                  <span style={styles.smallLabel}>TO:</span>
                  <select
                    aria-label="To letter"
                    style={styles.selectSm}
                    value={toLetter}
                    onChange={(event) => changeToLetter(event.target.value)}
                  >
                    {LETTERS.map((letter) => (
                      <option key={letter} value={letter}>{letter}</option>
                    ))}
                  </select>
                  <span style={styles.availableChip}>{sourceMode === 'roots' ? `${getAllRoots().length} AVAILABLE` : `${rangeAvailable} AVAILABLE`}</span>
                </div>
                <div style={styles.panelSub}>
                  {sourceMode === 'roots'
                    ? `PULLS UP TO ${count} ROOTS FROM ROOT BANK · ROOT WORDS ARE SORTED BY ORIGIN LATIN/ GREEK`
                    : selectionMode === 'alpha'
                      ? `ALPHABETICAL ${letterRange[0]}–${letterRange[1]}: PULLS ${Math.min(count, rangeAvailable)} OF ${rangeAvailable} AVAILABLE WORDS`
                      : `RANDOM PULL: ${bankWords.length} UNIQUE WORDS FROM ${TRACK_LABELS[track]}`}
                  {customWords.length ? ` · +${customWords.length} CUSTOM` : ''}
                </div>
              </>
            )}

            <div style={styles.pullLine}>
              <span style={styles.pullHint}>
                {customWords.length ? `${customWords.length} CUSTOM WORD${customWords.length === 1 ? '' : 'S'} ADDED` : 'MIX IN YOUR OWN WORDS'}
              </span>
              <button
                type="button"
                style={styles.tinyButton}
                onClick={() => setCustomOpen((open) => !open)}
              >
                {customOpen ? '− CUSTOM WORD' : '+ CUSTOM WORD'}
              </button>
            </div>

            {customOpen && (
              <div style={styles.customBox}>
                <div style={styles.customRow}>
                  <input
                    style={{ ...styles.input, flex: '1 1 120px' }}
                    placeholder="TERM"
                    value={customDraft.term}
                    onChange={(event) => setCustomDraft((draft) => ({ ...draft, term: event.target.value }))}
                  />
                  <select
                    style={styles.selectSm}
                    value={customDraft.partOfSpeech}
                    onChange={(event) => setCustomDraft((draft) => ({ ...draft, partOfSpeech: event.target.value }))}
                  >
                    {PART_OF_SPEECH.map((pos) => (
                      <option key={pos} value={pos}>{pos.toUpperCase()}</option>
                    ))}
                  </select>
                </div>
                <input
                  style={styles.input}
                  placeholder="DEFINITION"
                  value={customDraft.definition}
                  onChange={(event) => setCustomDraft((draft) => ({ ...draft, definition: event.target.value }))}
                />
                <input
                  style={styles.input}
                  placeholder="SAMPLE SENTENCE"
                  value={customDraft.sampleSentence}
                  onChange={(event) => setCustomDraft((draft) => ({ ...draft, sampleSentence: event.target.value }))}
                />
                <button type="button" style={styles.addWordBtn} onClick={addCustomWord}>ADD WORD</button>
                {customWords.length > 0 && (
                  <div style={styles.customList}>
                    {customWords.map((word) => (
                      <span key={word.id} style={styles.customChip}>
                        {word.term}
                        <button type="button" style={styles.customRemove} onClick={() => removeCustomWord(word.id)}>×</button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2 · RIGOR TRACK */}
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>2 · RIGOR TRACK</span>
              <span style={{ ...styles.rigorBadgeSm, ...badgeStyle }}>{badge}</span>
            </div>
            <div style={styles.chipRow}>
              {TRACK_ORDER.map((key) => (
                <Chip
                  key={key}
                  active={track === key}
                  onClick={() => { setTrack(key); resetDocCopy(); }}
                >
                  {TRACK_LABELS[key]}
                </Chip>
              ))}
            </div>
            <div style={styles.panelSub}>
              {`ALL 3 TRACKS UNLOCKED · PERIOD TRACK: ${TRACK_LABELS[activeTrack]} · NEUTRAL TELEMETRY ONLY`}
            </div>
          </div>

          {/* 3 · WORD COUNT */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>3 · WORD COUNT</div>
            <div style={styles.chipRow}>
              {COUNT_PRESETS.map((value) => (
                <Chip
                  key={value}
                  active={!customCount && count === value}
                  onClick={() => selectPresetCount(value)}
                >
                  {String(value)}
                </Chip>
              ))}
              <Chip active={customCount} onClick={selectCustomCount}>CUSTOM</Chip>
              {customCount && (
                <span style={styles.customTag}>{`CUSTOM · ${count}`}</span>
              )}
            </div>
            {customCount && (
              <div style={styles.sliderRow}>
                <span style={styles.smallLabel}>CUSTOM (1–100)</span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  style={styles.countInput}
                  value={count}
                  onFocus={(event) => event.target.select()}
                  onChange={(event) => changeCustomCount(event.target.value)}
                />
                <input
                  type="range"
                  min="1"
                  max="100"
                  step="1"
                  style={styles.range}
                  value={count}
                  onChange={(event) => changeCustomCount(event.target.value)}
                />
              </div>
            )}
            <div style={styles.panelSub}>
              {selectionMode === 'alpha'
                ? `ALPHABETICAL ${letterRange[0]}–${letterRange[1]}: PULLS ${Math.min(count, rangeAvailable)} OF ${rangeAvailable} AVAILABLE WORDS`
                : `RANDOM PULL: ${bankWords.length} UNIQUE WORDS FROM ${TRACK_LABELS[track]}`}
              {customWords.length ? ` · +${customWords.length} CUSTOM` : ''}
            </div>
          </div>

          {/* 4 · MODE */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>4 · MODE</div>
            <div style={styles.chipRow}>
              <Chip active={mode === 'handout'} onClick={() => switchMode('handout')}>HANDOUT PACKET</Chip>
              <Chip active={mode === 'quiz'} onClick={() => switchMode('quiz')}>QUIZ / TEST</Chip>
            </div>

            {mode === 'handout' ? (
              <>
                <div style={styles.subLabel}>PACKET STYLE</div>
                <div style={styles.chipRow}>
                  <Chip
                    active={handoutStyle === 'study'}
                    onClick={() => { setHandoutStyle('study'); resetDocCopy(); }}
                  >
                    STUDY SHEET
                  </Chip>
                  <Chip
                    active={handoutStyle === 'blank'}
                    onClick={() => { setHandoutStyle('blank'); resetDocCopy(); }}
                  >
                    BLANK FILL-IN
                  </Chip>
                </div>
                <div style={styles.panelSub}>
                  STUDY SHEET: TERM + PART OF SPEECH + DEFINITION + SAMPLE SENTENCE · BLANK FILL-IN: TERM + BLANK LINES FOR DEFINITION & SENTENCE
                  BLANK FILL-IN: TERM + BLANK LINES FOR DEFINITION &amp; SENTENCE
                </div>
                <div style={styles.subLabel}>SECTION LAYOUT</div>
                <div style={styles.chipRow}>
                  <Chip
                    active={handoutBelow}
                    onClick={() => { setHandoutBelow((on) => !on); setSavedItem(null); }}
                  >
                    {`NEXT SECTION: ${handoutBelow ? 'BELOW (SAME PAGE)' : 'NEW PAGE'}`}
                  </Chip>
                </div>
                <div style={styles.panelSub}>
                  {handoutBelow
                    ? `SECTIONS PRINT BELOW EACH OTHER — ${handoutStyle === 'blank' ? '6' : '8'} PER PAGE.`
                    : 'EACH SECTION STARTS ON ITS OWN PAGE.'}
                </div>
              </>
            ) : (
              <>
                <div style={styles.subLabel}>QUESTION FORMATS — PICK ONE, SEVERAL, OR MIXED</div>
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

                <div style={styles.orderBlock}>
                    <div style={styles.orderTitle}>{'⇅ SECTION ORDER & QUESTION COUNTS — DRAG TO REARRANGE PARTS'}</div>
                    {formats.map((formatId, index) => {
                      const value = activeSectionCounts?.[formatId] || 0;
                      const partName = partLabelAt(index);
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
                          <div
                            style={styles.sectionStepper}
                            draggable={false}
                            onDragStart={(event) => event.stopPropagation()}
                          >
                            <button
                              type="button"
                              style={{ ...styles.stepperBtn, ...(value <= 0 ? styles.stepperBtnDisabled : {}) }}
                              disabled={value <= 0}
                              onClick={() => updateSectionCount(formatId, value - 1)}
                            >
                              −
                            </button>
                            <input
                              type="number"
                              min="0"
                              max={words.length}
                              aria-label={`${QUIZ_FORMAT_BY_ID[formatId].label} question count`}
                              style={styles.stepperInput}
                              value={value}
                              onFocus={(event) => event.target.select()}
                              onChange={(event) => updateSectionCount(formatId, event.target.value)}
                            />
                            <button
                              type="button"
                              style={{ ...styles.stepperBtn, ...(value >= words.length ? styles.stepperBtnDisabled : {}) }}
                              disabled={value >= words.length}
                              onClick={() => updateSectionCount(formatId, value + 1)}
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
                                setSavedItem(null);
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
                                setSectionPoints((p) => ({ ...p, [formatId]: v }));
                                setSavedItem(null);
                              }}
                            />
                            <button
                              type="button"
                              style={{ ...styles.stepperBtn, ...((sectionPoints[formatId] || 1) >= 10 ? styles.stepperBtnDisabled : {}) }}
                              disabled={(sectionPoints[formatId] || 1) >= 10}
                              onClick={() => {
                                const cur = sectionPoints[formatId] || 1;
                                // check total cap
                                const otherTotal = formats.reduce((sum, fid) => {
                                  if (fid === formatId) return sum;
                                  const cnt = activeSectionCounts?.[fid] || 0;
                                  const pts = sectionPoints[fid] || 1;
                                  return sum + cnt * pts;
                                }, 0);
                                const thisCount = activeSectionCounts?.[formatId] || 0;
                                if (otherTotal + thisCount * (cur + 1) > 200) return;
                                setSectionPoints((p) => ({ ...p, [formatId]: Math.min(10, cur + 1) }));
                                setSavedItem(null);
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
                        {`TOTAL: ${allocatedCount} QUESTION${allocatedCount === 1 ? '' : 'S'} · ${totalPoints} / 200 PTS`}
                      </span>
                      <span style={styles.availableChip}>
                        {`MAX ${words.length} PER SECTION`}
                      </span>
                      <button type="button" style={styles.tinyButton} onClick={fillAllSections}>FILL ALL</button>
                      <button type="button" style={styles.tinyButton} onClick={evenSplit}>EVEN SPLIT</button>
                      {isCustomOrder && (
                        <button type="button" style={styles.tinyButton} onClick={resetOrder}>RESET ORDER</button>
                      )}
                    </div>
                    <div style={styles.allocNote}>
                      {`EACH SECTION CAN USE UP TO ${words.length} WORD${words.length === 1 ? '' : 'S'} — 0-COUNT SECTIONS ARE SKIPPED ON THE PAPER, AND PARTS RENUMBER AUTOMATICALLY. PTS EACH ARE 1–10; TOTAL QUIZ CAP: 200 PTS.`}
                    </div>
                  </div>
                <div style={styles.chipRow}>
                  <Chip
                    active={stackSections}
                    onClick={() => { setStackSections((on) => !on); setSavedItem(null); }}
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
                  {`PARTS RENUMBER AUTOMATICALLY: ${formats.map((_, index) => partLabelAt(index)).join(' · ')}`}
                </div>
              </>
            )}

            <div style={styles.subLabel}>PRINT OPTIONS</div>
            <div style={styles.chipRow}>
              {mode === 'quiz' && (
                <Chip active={wordBank} onClick={() => setWordBank((on) => !on)}>
                  {`WORD BANK: ${wordBank ? 'ON' : 'OFF'}`}
                </Chip>
              )}
              <Chip active={scrapPaper} onClick={() => setScrapPaper((on) => !on)}>
                {`SCRAP PAPER: ${scrapPaper ? 'ON' : 'OFF'}`}
              </Chip>
              {scrapPaper && (
                <div style={styles.extraBlankRow}>
                  <span style={styles.smallLabel}>EXTRA BLANK PAGES</span>
                  <div style={styles.sectionStepper}>
                    <button
                      type="button"
                      style={{ ...styles.stepperBtn, ...(extraBlankPages <= 0 ? styles.stepperBtnDisabled : {}) }}
                      disabled={extraBlankPages <= 0}
                      onClick={() => setExtraBlankPages((value) => clampExtraBlankPages(value - 1))}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="0"
                      max={MAX_EXTRA_BLANK_PAGES}
                      aria-label="Extra blank pages"
                      style={styles.stepperInput}
                      value={extraBlankPages}
                      onFocus={(event) => event.target.select()}
                      onChange={(event) => setExtraBlankPages(clampExtraBlankPages(event.target.value))}
                    />
                    <button
                      type="button"
                      style={{ ...styles.stepperBtn, ...(extraBlankPages >= MAX_EXTRA_BLANK_PAGES ? styles.stepperBtnDisabled : {}) }}
                      disabled={extraBlankPages >= MAX_EXTRA_BLANK_PAGES}
                      onClick={() => setExtraBlankPages((value) => clampExtraBlankPages(value + 1))}
                    >
                      +
                    </button>
                  </div>
                  <span style={styles.pullNote}>{`0–${MAX_EXTRA_BLANK_PAGES} PAGES`}</span>
                </div>
              )}
              <Chip
                active={teacherKey}
                onClick={() => { setTeacherKey((on) => !on); setSavedItem(null); }}
              >
                {teacherKey ? 'TEACHER KEY: ON — ANSWER KEY' : 'TEACHER KEY: OFF — STUDENT COPY'}
              </Chip>
              <Chip
                active={doubleSided}
                onClick={() => { setDoubleSided((on) => !on); setSavedItem(null); }}
              >
                {`2-SIDED: ${doubleSided ? 'ON' : 'OFF'}`}
              </Chip>
            </div>
          </div>

          <div style={styles.tipBox}>
            CLICK ANY TITLE, INSTRUCTION, TERM, DEFINITION, SAMPLE SENTENCE, OR QUIZ PROMPT IN THE
            LIVE PREVIEW TO EDIT IT INLINE BEFORE SAVING OR PREVIEWING.
          </div>
        </div>

        {/* ---------------- RIGHT: LIVE PREVIEW + METER ---------------- */}
        <div className="no-scrollbar" style={styles.rightCol}>
          <div style={styles.previewBar}>
            <div style={styles.previewBarTitle}>
              LIVE PREVIEW
              <span style={styles.previewBarMeta}>
                {`${words.length} WORDS · ${questionCount} QUESTION${questionCount === 1 ? '' : 'S'} · ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}`}
              </span>
            </div>
            <div style={styles.previewBarActions}>
              <button type="button" style={styles.actionPrimary} onClick={() => setPreviewOpen(true)}>FULL PREVIEW</button>
              <button
                type="button"
                style={{ ...styles.actionSave, ...(savedItem ? styles.actionDisabled : {}) }}
                disabled={Boolean(savedItem)}
                onClick={saveToLibrary}
              >
                {savedItem ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
              </button>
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
              <Stat label="WORDS" value={words.length} color="#f5f1dd" />
              <Stat label="PAGES" value={pages.length} color="#fff" />
              <Stat label="COPIES" value={telemetry.copies} color="#00FFFF" />
              <Stat
                label="WASTE"
                value={telemetry.waste.level}
                color={WASTE_COLORS[telemetry.waste.index]}
              />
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
                onChange={(event) => setRosterSize(Math.max(1, Math.min(60, Math.round(Number(event.target.value) || 1))))}
              />
              <span style={styles.rosterNote}>
                {`COPIES = ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}${doubleSided ? ` (${telemetry.sheetsPerCopy} SHEET${telemetry.sheetsPerCopy === 1 ? '' : 'S'} 2-SIDED)` : ''} × ${telemetry.rosterCopies} STUDENT${telemetry.rosterCopies === 1 ? '' : 'S'}${teacherKey ? ' + 1 TEACHER KEY' : ''}`}
              </span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>QUESTIONS PRINTED</span>
              <span style={styles.costValue}>{questionCount}</span>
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
          title="PREVIEW · VOCAB LISTS"
          warn={teacherKey ? 'ANSWER KEY COPY — +1 PRINTED SHEET' : null}
          publishLabel={savedItem ? 'SAVED ✓' : 'SAVE TO LIBRARY'}
          publishDisabled={Boolean(savedItem)}
          onPublish={saveToLibrary}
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

function VocabPaperView({
  pages,
  pageIndex,
  onPageChange,
  docTitle,
  docInstructions,
  courseLabel,
  trackLabel,
  wordCount,
  mode,
  handoutStyle,
  schoolType,
  teacherKey,
  formMode,
  totalPoints,
  wordsById,
  promptEdits,
  onWordEdit,
  onPromptEdit,
  onTitleCommit,
  onInstructionsCommit
}) {
  const index = Math.min(Math.max(0, pageIndex), Math.max(0, pages.length - 1));
  const page = pages[index] || pages[0] || { kind: 'empty', items: [] };
  const kindChip = [
    mode === 'handout'
      ? (handoutStyle === 'blank' ? 'BLANK FILL-IN PACKET' : 'STUDY SHEET')
      : 'VOCAB QUIZ / TEST',
    `${wordCount} WORDS`,
    `PAGE ${index + 1} OF ${Math.max(1, pages.length)}`,
    teacherKey ? 'ANSWER KEY' : 'STUDENT COPY',
    ...(formMode ? [`FORM ${formMode}`] : [])
  ].join(' · ');

  // Every page sheet keeps the same portrait paper ratio. Questions keep one
  // font size on every page; pagination moves overflow items to the next page
  // instead of shrinking the text.
  return (
    <div>
      <div style={{ ...paperSheetStyles.paper, ...styles.paperSheetFixed }}>
        <PaperSheetHeader
          course={courseLabel || 'ENGLISH / LITERATURE'}
          chips={[
            { label: `RIGOR: ${trackLabel}` },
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
        {mode === 'quiz' && totalPoints > 0 && (
          <div style={{ fontSize: '0.62rem', fontWeight: 'bold', letterSpacing: '1px', marginTop: '6px', color: '#1c1c1c' }}>
            {`SCORE: ____ / ${totalPoints} PTS`}
          </div>
        )}

        {page.kind === 'empty' && (
          <div style={styles.paperEmpty}>NO WORDS SELECTED — CHANGE THE SELECTION RANGE OR ADD A CUSTOM WORD.</div>
        )}

        {page.kind === 'wordbank' && (
          <WordBankBox terms={page.terms || []} />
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

        {page.kind === 'content' && page.mode === 'handout' && (
          <div>
            {(page.items || []).map(({ word, number }) => (
              <div key={word.id} style={styles.wordBlock}>
                <div style={styles.wordHead}>
                  <span style={styles.itemNo}>{`${number}.`}</span>
                  <span style={styles.wordTerm}>
                    <EditableText
                      value={word.term}
                      onCommit={(next) => onWordEdit(word.id, 'term', next)}
                    />
                  </span>
                  <span style={styles.wordPos}>{`(${word.partOfSpeech})`}</span>
                </div>
                {page.handoutStyle === 'study' ? (
                  <>
                    <div style={styles.wordLine}>
                      <span style={styles.wordField}>DEF:</span>
                      <span style={styles.wordBody}>
                        <EditableText
                          value={word.definition}
                          onCommit={(next) => onWordEdit(word.id, 'definition', next)}
                          multiline
                        />
                      </span>
                    </div>
                    <div style={styles.wordLine}>
                      <span style={styles.wordField}>EX:</span>
                      <span style={styles.wordBody}>
                        <EditableText
                          value={word.sampleSentence}
                          onCommit={(next) => onWordEdit(word.id, 'sampleSentence', next)}
                          multiline
                        />
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={styles.blankRow}>
                      <span style={styles.wordField}>DEF:</span>
                      <span style={styles.blankLine} />
                    </div>
                    <div style={styles.blankRow}>
                      <span style={styles.wordField}>EX:</span>
                      <span style={styles.blankLine} />
                    </div>
                    {teacherKey && (
                      <div style={styles.keyAnswer}>
                        <div><span style={styles.keyTag}>DEF</span>{' '}{word.definition}</div>
                        <div><span style={styles.keyTag}>EX</span>{' '}{word.sampleSentence}</div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {page.kind === 'content' && page.mode === 'quiz' && (
          <div>
            {page.wordBank && <WordBankBox terms={page.wordBankTerms || []} />}
            {(page.blocks && page.blocks.length ? page.blocks : [page]).map((blockPage, blockIndex) => {
              const page = blockPage;
              return (
                <div key={`${page.format}-${page.part}-${blockIndex}`}>
            <div style={styles.paperSectionHead}>
              <span style={styles.paperSectionTitle}>
                {`${page.partLabel} — ${page.formatLabel}${page.continued ? " (CONT'D)" : ''}`}
              </span>
              <span style={styles.paperSectionPoints}>
                {page.items.length
                  ? `Q${page.items[0].number}–Q${page.items[page.items.length - 1].number}`
                  : ''}
              </span>
            </div>
            {!page.continued && page.instructions && (
              <div style={styles.paperSectionInstructions}>{page.instructions}</div>
            )}

            {page.format === 'matching' && (
              <div style={styles.matchingGrid}>
                <div style={styles.matchCol}>
                  <div style={styles.matchColTitle}>TERM</div>
                  {(page.items || []).map((item) => {
                    const word = wordsById[item.wordId];
                    const answer = (page.definitions || []).find((entry) => entry.wordId === item.wordId);
                    return (
                      <div key={item.wordId} style={styles.matchRow}>
                        <span style={styles.itemNo}>{`${item.number}.`}</span>
                        <span style={styles.matchTerm}>
                          <EditableText
                            value={word ? word.term : item.term}
                            onCommit={(next) => onWordEdit(item.wordId, 'term', next)}
                          />
                        </span>
                        <span style={{ ...styles.matchBlank, ...(teacherKey ? styles.keyHighlight : {}) }}>
                          {teacherKey ? (answer ? answer.letter : '—') : '______'}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div style={styles.matchCol}>
                  <div style={styles.matchColTitle}>DEFINITION</div>
                  {(page.definitions || []).map((definition) => {
                    const word = wordsById[definition.wordId];
                    return (
                      <div key={definition.wordId} style={styles.matchRow}>
                        <span style={styles.matchLetter}>{`${definition.letter}.`}</span>
                        <span style={styles.matchDef}>
                          <EditableText
                            value={word ? word.definition : definition.definition}
                            onCommit={(next) => onWordEdit(definition.wordId, 'definition', next)}
                            multiline
                          />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {page.format === 'multipleChoice' && (page.items || []).map((item) => {
              const promptKey = `multipleChoice:${item.wordId}`;
              const entries = item.optionEntries || (item.options || []).map((text) => ({ text, wordId: null }));
              return (
                <div key={item.wordId} style={styles.quizItem}>
                  <div style={styles.quizPromptRow}>
                    <span style={styles.itemNo}>{`${item.number}.`}</span>
                    <span style={styles.quizPrompt}>
                      <EditableText
                        value={promptEdits[promptKey] ?? item.prompt}
                        onCommit={(next) => onPromptEdit(promptKey, next)}
                        multiline
                      />
                    </span>
                    {teacherKey && <span style={styles.keyTag}>{`ANS: ${item.answer}`}</span>}
                  </div>
                  <div style={styles.mcList}>
                    {entries.map((entry, optionIndex) => {
                      const letter = String.fromCharCode(65 + optionIndex);
                      const isCorrect = teacherKey && letter === item.answer;
                      const optionWord = entry.wordId ? wordsById[entry.wordId] : null;
                      return (
                        <div
                          key={`${item.wordId}-${optionIndex}`}
                          style={{ ...styles.mcOption, ...(isCorrect ? styles.keyHighlight : {}) }}
                        >
                          <span style={styles.mcLetter}>{`${letter}.`}</span>
                          <span style={styles.mcText}>
                            {optionWord ? (
                              <EditableText
                                value={optionWord.definition}
                                onCommit={(next) => onWordEdit(entry.wordId, 'definition', next)}
                                multiline
                              />
                            ) : entry.text}
                          </span>
                          {isCorrect && <span style={styles.keyCheck}>✓</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {page.format === 'fillBlank' && (page.items || []).map((item) => {
              const promptKey = `fillBlank:${item.wordId}`;
              return (
                <div key={item.wordId} style={styles.quizItem}>
                  <div style={styles.quizPromptRow}>
                    <span style={styles.itemNo}>{`${item.number}.`}</span>
                    <span style={styles.quizPrompt}>
                      <EditableText
                        value={promptEdits[promptKey] ?? item.prompt}
                        onCommit={(next) => onPromptEdit(promptKey, next)}
                        multiline
                      />
                    </span>
                  </div>
                  {teacherKey && (
                    <div style={styles.keyAnswer}>
                      <span style={styles.keyTag}>ANSWER</span>
                      <span style={styles.keyAnswerText}>{item.answer}</span>
                    </div>
                  )}
                </div>
              );
            })}

            {page.format === 'shortDefinition' && (page.items || []).map((item) => {
              const word = wordsById[item.wordId];
              return (
                <div key={item.wordId} style={styles.quizItem}>
                  <div style={styles.quizPromptRow}>
                    <span style={styles.itemNo}>{`${item.number}.`}</span>
                    <span style={styles.quizPrompt}>
                      <EditableText
                        value={word ? word.term : item.prompt}
                        onCommit={(next) => onWordEdit(item.wordId, 'term', next)}
                      />
                    </span>
                  </div>
                  <div style={styles.answerLine} />
                  <div style={styles.answerLine} />
                  {teacherKey && (
                    <div style={styles.keyAnswer}>
                      <span style={styles.keyTag}>SAMPLE DEFINITION</span>
                      <span style={styles.keyAnswerText}>
                        <EditableText
                          value={word ? word.definition : item.definition}
                          onCommit={(next) => onWordEdit(item.wordId, 'definition', next)}
                          multiline
                        />
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {page.format === 'writeSentences' && (page.items || []).map((item) => {
              const word = wordsById[item.wordId];
              return (
                <div key={item.wordId} style={styles.quizItem}>
                  <div style={styles.quizPromptRow}>
                    <span style={styles.itemNo}>{`${item.number}.`}</span>
                    <span style={styles.quizPrompt}>
                      <EditableText
                        value={word ? word.term : item.prompt}
                        onCommit={(next) => onWordEdit(item.wordId, 'term', next)}
                      />
                    </span>
                  </div>
                  {Array.from({ length: item.lines || 3 }, (_, lineIndex) => (
                    <div key={lineIndex} style={styles.answerLine} />
                  ))}
                  {teacherKey && (
                    <div style={styles.keyAnswer}>
                      <span style={styles.keyTag}>SAMPLE SENTENCE</span>
                      <span style={styles.keyAnswerText}>
                        <EditableText
                          value={word ? word.sampleSentence : item.answer}
                          onCommit={(next) => onWordEdit(item.wordId, 'sampleSentence', next)}
                          multiline
                        />
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {page.format === 'synonymAntonym' && (page.items || []).map((item) => {
              const word = wordsById[item.wordId];
              return (
                <div key={item.wordId} style={styles.quizItem}>
                  <div style={styles.quizPromptRow}>
                    <span style={styles.itemNo}>{`${item.number}.`}</span>
                    <span style={styles.quizPrompt}>
                      <EditableText
                        value={word ? word.term : item.term}
                        onCommit={(next) => onWordEdit(item.wordId, 'term', next)}
                      />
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
                      <span style={styles.keyTag}>DEFINITION</span>
                      <span style={styles.keyAnswerText}>
                        <EditableText
                          value={word ? word.definition : item.definition}
                          onCommit={(next) => onWordEdit(item.wordId, 'definition', next)}
                          multiline
                        />
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {page.format === 'contextClues' && (page.items || []).map((item) => {
              const promptKey = `contextClues:${item.wordId}`;
              return (
                <div key={item.wordId} style={styles.quizItem}>
                  <div style={styles.quizPromptRow}>
                    <span style={styles.itemNo}>{`${item.number}.`}</span>
                    <span style={styles.quizPrompt}>
                      <EditableText
                        value={promptEdits[promptKey] ?? item.prompt}
                        onCommit={(next) => onPromptEdit(promptKey, next)}
                        multiline
                      />
                    </span>
                  </div>
                  <div style={styles.blankRow}>
                    <span style={styles.wordField}>WORD:</span>
                    <span style={styles.blankLine} />
                  </div>
                  {teacherKey && (
                    <div style={styles.keyAnswer}>
                      <span style={styles.keyTag}>ANSWER</span>
                      <span style={styles.keyAnswerText}>{item.answer}</span>
                    </div>
                  )}
                </div>
              );
            })}

            {page.format === 'wordRoots' && (page.items || []).map((item) => {
              const word = wordsById[item.wordId];
              return (
                <div key={item.wordId} style={styles.quizItem}>
                  <div style={styles.quizPromptRow}>
                    <span style={styles.itemNo}>{`${item.number}.`}</span>
                    <span style={styles.quizPrompt}>
                      <EditableText
                        value={word ? word.term : item.term}
                        onCommit={(next) => onWordEdit(item.wordId, 'term', next)}
                      />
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
                      <span style={styles.keyTag}>DEFINITION</span>
                      <span style={styles.keyAnswerText}>
                        <EditableText
                          value={word ? word.definition : item.definition}
                          onCommit={(next) => onWordEdit(item.wordId, 'definition', next)}
                          multiline
                        />
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
                </div>
              );
            })}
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

function WordBankBox({ terms = [] }) {
  if (!terms.length) return null;
  return (
    <div style={styles.wordBank}>
      <div style={styles.wordBankTitle}>WORD BANK</div>
      <div style={styles.wordBankTerms}>{terms.join('  ·  ')}</div>
    </div>
  );
}

// Click-to-edit inline text (same interaction as StudioTab's paper editor).
function EditableText({ value, onCommit, style, multiline = false, minWidth = '40px' }) {
  const [draft, setDraft] = useState(null);
  const editing = draft !== null;

  const commit = () => {
    const next = String(draft ?? '').trim();
    setDraft(null);
    if (next && next !== String(value ?? '')) onCommit(next);
  };

  const shared = {
    autoFocus: true,
    value: draft ?? '',
    onFocus: (event) => event.target.select(),
    onChange: (event) => setDraft(event.target.value),
    onBlur: commit,
    style: {
      ...style,
      width: '100%',
      minWidth,
      boxSizing: 'border-box',
      fontFamily: 'inherit',
      fontSize: 'inherit',
      color: '#8a1f1f',
      background: 'rgba(57, 255, 20, 0.09)',
      border: '1px dashed #2f6f2f',
      outline: 'none',
      padding: multiline ? '3px 5px' : '0 4px',
      resize: 'vertical'
    },
    onKeyDown: (event) => {
      if (event.key === 'Enter' && !multiline) commit();
      if (event.key === 'Escape') setDraft(null);
    }
  };

  if (editing && multiline) return <textarea rows={2} {...shared} />;
  if (editing) return <input {...shared} />;
  return (
    <span
      style={{ ...style, cursor: 'text', borderBottom: '1px dotted rgba(40, 40, 40, 0.55)' }}
      title="CLICK TO EDIT"
      onClick={() => setDraft(String(value ?? ''))}
    >
      {value}
    </span>
  );
}

function Chip({ active = false, disabled = false, onClick, children, title }) {
  return (
    <button
      type="button"
      disabled={disabled}
      title={title}
      style={{
        ...styles.chip,
        ...(active ? styles.chipActive : {}),
        ...(disabled ? styles.chipDisabled : {})
      }}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </button>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={styles.statBox}>
      <span style={styles.statLabel}>{label}</span>
      <span style={{ ...styles.statValue, color }}>{value}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Styles — RETRO-OS CRT frame consistent with StudioTab / TextbookView.
// ---------------------------------------------------------------------------

const styles = {
  root: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010',
    overflow: 'hidden'
  },
  topBar: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '9px 12px',
    backgroundColor: '#131313',
    borderBottom: '2px solid #39FF14'
  },
  backButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '8px 11px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  brandBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1px',
    minWidth: 0
  },
  brandTitle: {
    color: '#39FF14',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    letterSpacing: '2.5px',
    lineHeight: 1.1
  },
  brandSub: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  topField: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    minWidth: 0
  },
  topLabel: {
    color: '#6f8f6f',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1.3px'
  },
  courseSelect: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#f6d365',
    backgroundColor: '#0d130d',
    border: '1px solid #3a4a2a',
    borderRadius: '5px',
    padding: '7px 8px',
    cursor: 'pointer',
    maxWidth: '260px'
  },
  rigorBadge: {
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#0d0d0d',
    whiteSpace: 'nowrap'
  },
  rigorBadgeSm: {
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: '999px',
    padding: '3px 8px',
    backgroundColor: '#0d0d0d',
    whiteSpace: 'nowrap'
  },
  topHint: {
    marginLeft: 'auto',
    color: '#7ca37f',
    fontSize: '0.52rem',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  workspace: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 3fr) minmax(360px, 2.4fr)',
    gap: '12px',
    padding: '12px',
    overflow: 'hidden',
    alignItems: 'stretch'
  },
  leftCol: {
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    overflowY: 'auto',
    paddingRight: '2px'
  },
  rightCol: {
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    overflowY: 'auto',
    paddingRight: '2px'
  },
  panel: {
    flexShrink: 0,
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '12px'
  },
  panelTitleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px'
  },
  panelTitle: {
    color: '#39FF14',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  panelSub: {
    color: '#5e6e5e',
    fontSize: '0.56rem',
    letterSpacing: '0.5px',
    lineHeight: 1.5,
    marginTop: '6px'
  },
  subLabel: {
    color: '#6f7f6f',
    fontSize: '0.56rem',
    letterSpacing: '1.5px',
    marginTop: '10px',
    marginBottom: '5px'
  },
  smallLabel: {
    color: '#6f7f6f',
    fontSize: '0.56rem',
    letterSpacing: '1.2px',
    whiteSpace: 'nowrap'
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    marginTop: '4px'
  },
  chip: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#888',
    backgroundColor: '#111',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#2b2b2b',
    borderRadius: '999px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  chipActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)'
  },
  chipDisabled: {
    color: '#4a4a4a',
    backgroundColor: '#0c0c0c',
    borderColor: '#1f1f1f',
    cursor: 'not-allowed',
    opacity: 0.8
  },
  customTag: {
    color: '#00FFFF',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #006666',
    borderRadius: '999px',
    padding: '5px 9px',
    backgroundColor: '#0c1a1a'
  },
  pullLine: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    marginTop: '10px',
    flexWrap: 'wrap'
  },
  pullHint: {
    color: '#9acb92',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  pullNote: {
    color: '#6f7f6f',
    fontSize: '0.5rem',
    letterSpacing: '0.8px',
    whiteSpace: 'nowrap'
  },
  extraBlankRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    width: '100%',
    marginTop: '6px'
  },
  generateRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '8px'
  },
  generateBtn: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 12px',
    cursor: 'pointer',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)'
  },
  generateMeta: {
    color: '#7a8a8a',
    fontSize: '0.52rem',
    letterSpacing: '0.8px',
    lineHeight: 1.5
  },
  tinyButton: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#f6d365',
    backgroundColor: '#1a1608',
    border: '1px dashed #7a5f1d',
    borderRadius: '5px',
    padding: '4px 8px',
    cursor: 'pointer'
  },
  customBox: {
    marginTop: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '8px',
    border: '1px dashed #2f6f2f',
    borderRadius: '6px',
    backgroundColor: '#0f140f'
  },
  customRow: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center'
  },
  input: {
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f4a2f',
    borderRadius: '5px',
    padding: '6px 8px',
    outline: 'none'
  },
  selectSm: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    color: '#f6d365',
    backgroundColor: '#0d130d',
    border: '1px solid #3a4a2a',
    borderRadius: '5px',
    padding: '6px 6px',
    cursor: 'pointer'
  },
  addWordBtn: {
    alignSelf: 'flex-start',
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 10px',
    cursor: 'pointer'
  },
  customList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  customChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    color: '#9acb92',
    fontSize: '0.56rem',
    backgroundColor: '#121a12',
    border: '1px solid #2f4a2f',
    borderRadius: '999px',
    padding: '2px 7px'
  },
  customRemove: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    color: '#ff8080',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0 1px',
    lineHeight: 1
  },
  sliderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '8px'
  },
  countInput: {
    width: '58px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '6px 6px',
    textAlign: 'center',
    outline: 'none'
  },
  range: {
    flex: 1,
    minWidth: 0,
    accentColor: '#39FF14',
    cursor: 'pointer'
  },
  orderBlock: {
    marginTop: '10px',
    border: '1px dashed #2f6f2f',
    borderRadius: '6px',
    backgroundColor: 'rgba(57, 255, 20, 0.04)',
    padding: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  orderTitle: {
    color: '#9acb92',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginBottom: '2px'
  },
  orderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    padding: '5px 7px',
    backgroundColor: '#141414',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    cursor: 'grab',
    userSelect: 'none'
  },
  orderRowActive: {
    border: '1px solid #39FF14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.25)'
  },
  orderHandle: {
    color: '#666',
    fontSize: '0.78rem',
    lineHeight: 1
  },
  orderIndex: {
    color: '#39FF14',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    minWidth: '16px'
  },
  orderLabel: {
    color: '#ccc',
    fontSize: '0.62rem',
    letterSpacing: '0.8px',
    flex: 1
  },
  orderCount: {
    color: '#888',
    fontSize: '0.56rem',
    whiteSpace: 'nowrap'
  },
  sectionStepper: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
    flexShrink: 0
  },
  stepperBtn: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    lineHeight: 1,
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '4px',
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    padding: 0
  },
  stepperBtnDisabled: {
    backgroundColor: '#333',
    color: '#777',
    cursor: 'not-allowed'
  },
  stepperInput: {
    width: '36px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '3px 2px',
    textAlign: 'center',
    outline: 'none'
  },
  allocRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '4px'
  },
  allocChip: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#9acb92',
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '999px',
    padding: '4px 8px',
    whiteSpace: 'nowrap'
  },
  allocOver: {
    color: '#ff5a5a',
    borderColor: '#7a2020'
  },
  unassignedChip: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#a8b0a8',
    backgroundColor: '#151515',
    border: '1px solid #3a3a3a',
    borderRadius: '999px',
    padding: '4px 8px',
    whiteSpace: 'nowrap'
  },
  allocNote: {
    color: '#5e6e5e',
    fontSize: '0.5rem',
    letterSpacing: '0.5px',
    lineHeight: 1.5,
    marginTop: '2px'
  },
  letterRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '4px'
  },
  availableChip: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#9acb92',
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '999px',
    padding: '4px 8px',
    whiteSpace: 'nowrap'
  },
  tipBox: {
    flexShrink: 0,
    color: '#5e6e5e',
    fontSize: '0.56rem',
    letterSpacing: '0.6px',
    lineHeight: 1.6,
    border: '1px dashed #2b2b2b',
    borderRadius: '6px',
    padding: '8px 10px'
  },
  previewBar: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '8px 10px'
  },
  previewBarTitle: {
    color: '#39FF14',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  previewBarMeta: {
    color: '#5e6e5e',
    fontSize: '0.5rem',
    letterSpacing: '1px',
    fontWeight: 'normal'
  },
  previewBarActions: {
    marginLeft: 'auto',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  actionPrimary: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#00FFFF',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer'
  },
  actionSave: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer'
  },
  actionGhost: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#999',
    backgroundColor: 'transparent',
    border: '1px solid #444',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer'
  },
  actionDisabled: {
    opacity: 0.4,
    cursor: 'not-allowed'
  },
  noticeChip: {
    alignSelf: 'flex-start',
    color: '#39FF14',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '5px 9px',
    backgroundColor: '#0f1a0f'
  },
  telemetryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '6px',
    marginTop: '8px'
  },
  statBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    backgroundColor: '#0d0d0d',
    border: '1px solid #232323',
    borderRadius: '5px',
    padding: '6px'
  },
  statLabel: {
    color: '#6f7f6f',
    fontSize: '0.48rem',
    letterSpacing: '1px'
  },
  statValue: {
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  rosterRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '8px',
    marginBottom: '4px'
  },
  rosterNote: {
    color: '#7a8a8a',
    fontSize: '0.52rem',
    letterSpacing: '0.5px'
  },
  costRow: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: '8px',
    fontSize: '0.58rem',
    letterSpacing: '0.5px',
    marginTop: '4px'
  },
  costLabel: {
    color: '#7a8a8a'
  },
  costValue: {
    color: '#f5f1dd',
    fontWeight: 'bold',
    whiteSpace: 'nowrap'
  },
  wasteTrack: {
    marginTop: '8px',
    height: '8px',
    borderRadius: '999px',
    backgroundColor: '#1b1b1b',
    border: '1px solid #2b2b2b',
    overflow: 'hidden'
  },
  wasteFill: {
    height: '100%',
    borderRadius: '999px',
    transition: 'width 120ms ease'
  },
  wasteTicks: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '4px',
    marginTop: '4px'
  },
  wasteTick: {
    fontSize: '0.42rem',
    letterSpacing: '0.4px',
    textAlign: 'center',
    flex: 1
  },
  pageNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    margin: '8px 0 2px'
  },
  pageNavBtn: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '5px 12px',
    cursor: 'pointer'
  },
  pageNavDisabled: {
    backgroundColor: '#333',
    color: '#777',
    cursor: 'not-allowed'
  },
  pageNavLabel: {
    color: '#39FF14',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px',
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '5px 10px',
    whiteSpace: 'nowrap'
  },
  // --- printed paper interior (colors live on the cream sheet) ---
  paperSheetFixed: {
    width: '100%',
    maxWidth: '820px',
    aspectRatio: '8.5 / 11',
    height: 'auto',
    overflow: 'hidden',
    position: 'relative',
    flexShrink: 0
  },
  paperEmpty: {
    textAlign: 'center',
    fontSize: '0.7rem',
    letterSpacing: '1px',
    padding: '30px 10px',
    color: '#555'
  },
  wordBank: {
    border: '2px solid #1c1c1c',
    borderRadius: '4px',
    backgroundColor: '#fdf7e2',
    padding: '8px 12px',
    marginTop: '10px'
  },
  wordBankTitle: {
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    borderBottom: '1px solid #1c1c1c',
    paddingBottom: '3px',
    marginBottom: '4px'
  },
  wordBankTerms: {
    fontSize: '0.68rem',
    lineHeight: 1.7,
    wordSpacing: '1px'
  },
  paperSectionHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '8px',
    borderBottom: '2px solid #1c1c1c',
    paddingBottom: '3px',
    marginTop: '14px'
  },
  paperSectionTitle: {
    fontWeight: 'bold',
    fontSize: '0.78rem',
    letterSpacing: '1.5px'
  },
  paperSectionPoints: {
    fontSize: '0.58rem',
    letterSpacing: '1px',
    fontWeight: 'bold'
  },
  paperSectionInstructions: {
    fontSize: '0.62rem',
    fontStyle: 'italic',
    marginTop: '3px',
    lineHeight: 1.5
  },
  wordBlock: {
    marginTop: '10px',
    paddingBottom: '6px',
    borderBottom: '1px dashed rgba(28, 28, 28, 0.25)'
  },
  wordHead: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
    fontSize: '0.8rem'
  },
  itemNo: {
    fontWeight: 'bold',
    flex: '0 0 auto'
  },
  wordTerm: {
    fontWeight: 'bold',
    flex: '0 1 auto',
    minWidth: '60px'
  },
  wordPos: {
    fontStyle: 'italic',
    fontSize: '0.68rem',
    color: '#444'
  },
  wordLine: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    fontSize: '0.7rem',
    lineHeight: 1.55,
    marginTop: '3px'
  },
  wordField: {
    fontWeight: 'bold',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    flex: '0 0 34px',
    paddingTop: '1px'
  },
  wordBody: {
    flex: '1 1 auto',
    minWidth: 0
  },
  blankRow: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '6px',
    marginTop: '4px'
  },
  blankLine: {
    flex: '1 1 auto',
    borderBottom: '1px solid #6a6a6a',
    height: '18px',
    minWidth: '80px'
  },
  answerLine: {
    borderBottom: '1px solid #b9b3a2',
    height: '22px',
    marginTop: '2px'
  },
  matchingGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)',
    gap: '14px',
    marginTop: '8px'
  },
  matchCol: {
    minWidth: 0
  },
  matchColTitle: {
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px',
    borderBottom: '1px solid #1c1c1c',
    paddingBottom: '2px',
    marginBottom: '4px',
    color: '#444'
  },
  matchRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '5px',
    fontSize: '0.7rem',
    lineHeight: 1.6,
    minHeight: '22px'
  },
  matchTerm: {
    flex: '1 1 auto',
    minWidth: 0
  },
  matchBlank: {
    flex: '0 0 auto',
    fontWeight: 'bold',
    letterSpacing: '1px',
    padding: '0 3px'
  },
  matchLetter: {
    fontWeight: 'bold',
    flex: '0 0 18px'
  },
  matchDef: {
    flex: '1 1 auto',
    minWidth: 0
  },
  quizItem: {
    marginTop: '10px'
  },
  quizPromptRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
    fontSize: '0.74rem',
    lineHeight: 1.55
  },
  quizPrompt: {
    flex: '1 1 auto',
    minWidth: 0
  },
  mcList: {
    margin: '4px 0 0 22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  mcOption: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '5px',
    fontSize: '0.68rem',
    lineHeight: 1.55,
    padding: '1px 4px',
    borderRadius: '3px'
  },
  mcLetter: {
    fontWeight: 'bold',
    flex: '0 0 18px'
  },
  mcText: {
    flex: '1 1 auto',
    minWidth: 0
  },
  keyHighlight: {
    backgroundColor: 'rgba(57, 255, 20, 0.28)',
    outline: '1px solid rgba(47, 111, 47, 0.55)'
  },
  keyCheck: {
    color: '#1f6f1f',
    fontWeight: 'bold',
    marginLeft: 'auto'
  },
  keyAnswer: {
    margin: '4px 0 0 22px',
    padding: '4px 7px',
    fontSize: '0.66rem',
    lineHeight: 1.55,
    backgroundColor: 'rgba(57, 255, 20, 0.16)',
    borderLeft: '3px solid #2f6f2f',
    color: '#1c3d1c'
  },
  keyTag: {
    display: 'inline-block',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#f2eddf',
    backgroundColor: '#2f6f2f',
    borderRadius: '3px',
    padding: '1px 5px',
    marginRight: '5px',
    verticalAlign: 'baseline'
  },
  keyAnswerText: {
    marginLeft: '18px',
    fontStyle: 'italic'
  },
  scrapHint: {
    fontSize: '0.6rem',
    fontStyle: 'italic',
    marginTop: '4px',
    letterSpacing: '1px',
    color: '#555'
  }
};
