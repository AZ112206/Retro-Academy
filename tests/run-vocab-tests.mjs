// run-vocab-tests.mjs — focused tests for the English VOCAB LISTS feature:
// weekly vocab banks (3 tracks × 5 weeks × 20 distinct words), the pull
// helpers, and the pagination / paper-count helpers that drive the live
// preview and the cost meter. Run with: node tests/run-vocab-tests.mjs

import assert from 'node:assert/strict';
import {
  TRACK_ORDER,
  getAllTracks,
  getWeeks,
  getWordsByWeek,
  getAllWords,
  pullWords,
  weeksForPull,
  getWordsRandom,
  getWordsByLetterRange,
  wordsInLetterRange,
  buildVocabPages,
  countVocabPages,
  partLabel,
  trackFromCourseLabel,
  rigorBadge,
  QUIZ_FORMATS,
  evenSplitCounts,
  clampSectionCounts,
  allocatedQuestions,
  setSectionCount
} from '../src/Game play/High School game play/Main console/studio/textbooks/english/vocab/index.js';
import {
  estimateVocabPrint,
  WASTE_LEVELS
} from '../src/Game play/High School game play/Main console/studio/costMeter.js';

let passed = 0;
let failed = 0;
const failures = [];

function test(name, run) {
  try {
    run();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    failures.push({ name, error });
    console.log(`FAIL  ${name} -> ${error.message}`);
  }
}

const REQUIRED_POS = new Set(['noun', 'verb', 'adj.', 'adv.']);
const ID_PREFIX = { standard: 'std', honors: 'hon', advanced: 'adv' };

// ---------------------------------------------------------------------------
// weekly vocab book data
// ---------------------------------------------------------------------------

test('vocab data: all 3 tracks exist with 5 weeks each', () => {
  const tracks = getAllTracks();
  assert.equal(tracks.length, 3, 'three tracks loaded');
  assert.deepEqual(tracks.map((book) => book.track), TRACK_ORDER);
  assert.deepEqual(tracks.map((book) => book.track), ['standard', 'honors', 'advanced']);
  for (const book of tracks) {
    const weeks = getWeeks(book.track);
    assert.equal(weeks.length, 5, `${book.track} has 5 weeks`);
    assert.deepEqual(weeks.map((week) => week.week), [1, 2, 3, 4, 5], `${book.track} week numbers 1-5`);
  }
});

test('vocab data: 5 weeks × 20 unique words per track (100/track, 300 total)', () => {
  let grandTotal = 0;
  const globalTerms = new Set();
  const globalIds = new Set();
  for (const track of TRACK_ORDER) {
    const weeks = getWeeks(track);
    const trackTerms = new Set();
    for (const week of weeks) {
      assert.equal(week.words.length, 20, `${track} week ${week.week} has exactly 20 words`);
      const weekTerms = new Set(week.words.map((word) => word.term.toLowerCase()));
      assert.equal(weekTerms.size, 20, `${track} week ${week.week} terms are distinct`);
      for (const term of weekTerms) {
        assert.ok(!trackTerms.has(term), `${track} duplicate term within track: ${term}`);
        assert.ok(!globalTerms.has(term), `term duplicated across tracks: ${term}`);
        trackTerms.add(term);
        globalTerms.add(term);
      }
      for (const word of week.words) {
        assert.ok(!globalIds.has(word.id), `duplicate word id: ${word.id}`);
        globalIds.add(word.id);
      }
    }
    const words = getAllWords(track);
    assert.equal(words.length, 100, `${track} has 100 words`);
    assert.equal(new Set(words.map((word) => word.term.toLowerCase())).size, 100, `${track} has 100 unique terms`);
    grandTotal += words.length;
  }
  assert.equal(grandTotal, 300, '300 words total across tracks');
  assert.equal(globalTerms.size, 300, '300 distinct terms total');
  assert.equal(globalIds.size, 300, '300 unique ids total');
});

test('vocab data: every word has required non-empty fields + valid metadata', () => {
  for (const track of TRACK_ORDER) {
    for (const week of getWeeks(track)) {
      for (const word of week.words) {
        for (const field of ['id', 'term', 'partOfSpeech', 'definition', 'sampleSentence']) {
          assert.equal(typeof word[field], 'string', `${word.id || '?'} ${field} must be a string`);
          assert.ok(word[field].trim().length > 0, `${word.id || '?'} ${field} must be non-empty`);
        }
        assert.ok(REQUIRED_POS.has(word.partOfSpeech), `${word.id} has allowed partOfSpeech (got ${word.partOfSpeech})`);
        assert.equal(word.difficulty, track, `${word.id} difficulty matches its track`);
        assert.ok(word.id.startsWith(`${ID_PREFIX[track]}-w${week.week}-`), `${word.id} follows the id pattern`);
        assert.ok(word.bookTag === null || typeof word.bookTag === 'string', `${word.id} bookTag is null or string`);
        assert.ok(word.sampleSentence.toLowerCase().includes(word.term.toLowerCase().slice(0, 4)), `${word.id} sample sentence uses the term`);
      }
    }
  }
});

test('vocab data: getWordsByWeek returns the exact week slice', () => {
  for (const track of TRACK_ORDER) {
    const weeks = getWeeks(track);
    for (let weekNum = 1; weekNum <= 5; weekNum += 1) {
      assert.equal(getWordsByWeek(track, weekNum).length, 20);
      assert.equal(getWordsByWeek(track, weekNum)[0].id, weeks[weekNum - 1].words[0].id);
    }
    assert.equal(getWordsByWeek(track, 99).length, 0, 'missing week returns empty array');
  }
});

// ---------------------------------------------------------------------------
// pullWords
// ---------------------------------------------------------------------------

test('pullWords: startWeek 1 count 100 returns 100 unique words with no duplicates', () => {
  for (const track of TRACK_ORDER) {
    const pulled = pullWords(track, { startWeek: 1, count: 100 });
    assert.equal(pulled.length, 100, `${track} pulls 100 words`);
    assert.equal(new Set(pulled.map((word) => word.id)).size, 100, `${track} pull has 100 unique ids`);
    assert.equal(new Set(pulled.map((word) => word.term.toLowerCase())).size, 100, `${track} pull has 100 unique terms`);
    assert.equal(pulled[0].id, getAllWords(track)[0].id, 'starts at the first word of Week 1');
    assert.deepEqual(weeksForPull(track, { startWeek: 1, count: 100 }), [1, 2, 3, 4, 5]);
  }
});

test('pullWords: multi-week auto-pull crosses weeks in order', () => {
  const track = 'standard';
  const week1 = getWordsByWeek(track, 1);
  const week2 = getWordsByWeek(track, 2);
  const pulled = pullWords(track, { startWeek: 1, count: 25 });
  assert.equal(pulled.length, 25);
  assert.deepEqual(pulled.slice(0, 20).map((w) => w.id), week1.map((w) => w.id));
  assert.deepEqual(pulled.slice(20).map((w) => w.id), week2.slice(0, 5).map((w) => w.id));
  assert.deepEqual(weeksForPull(track, { startWeek: 1, count: 25 }), [1, 2]);

  const fromWeek3 = pullWords(track, { startWeek: 3, count: 45 });
  assert.equal(fromWeek3.length, 45);
  assert.deepEqual(weeksForPull(track, { startWeek: 3, count: 45 }), [3, 4, 5]);
  assert.equal(new Set(fromWeek3.map((w) => w.id)).size, 45);
});

test('pullWords: count is clamped to the track total (100) and handles zero', () => {
  const over = pullWords('honors', { startWeek: 1, count: 500 });
  assert.equal(over.length, 100, 'never returns more than the track has');
  assert.equal(new Set(over.map((w) => w.id)).size, 100);
  assert.equal(pullWords('honors', { startWeek: 1, count: 0 }).length, 0);
  assert.equal(pullWords('honors', { startWeek: 99, count: 5 }).length, 5, 'unknown start week falls back to Week 1');
});

// ---------------------------------------------------------------------------
// pagination / paper-count helpers
// ---------------------------------------------------------------------------

const words100 = pullWords('standard', { startWeek: 1, count: 100 });
const words20 = pullWords('standard', { startWeek: 1, count: 20 });

test('pagination: page count increases for 100 words vs 20 words', () => {
  const quiz100 = countVocabPages({ words: words100, mode: 'quiz', formats: ['matching'] });
  const quiz20 = countVocabPages({ words: words20, mode: 'quiz', formats: ['matching'] });
  assert.ok(quiz100 > quiz20, `100-word quiz (${quiz100}p) > 20-word quiz (${quiz20}p)`);
  assert.equal(quiz100, Math.ceil(100 / 14), 'matching capacity = 14/page');
  assert.equal(quiz20, Math.ceil(20 / 14));

  const handout100 = countVocabPages({ words: words100, mode: 'handout', handoutStyle: 'study' });
  const handout20 = countVocabPages({ words: words20, mode: 'handout', handoutStyle: 'study' });
  assert.ok(handout100 > handout20, `100-word handout (${handout100}p) > 20-word handout (${handout20}p)`);
  assert.equal(handout100, Math.ceil(100 / 8), 'study sheet capacity = 8/page');

  const pages = buildVocabPages({ words: words100, mode: 'handout', handoutStyle: 'study' });
  assert.equal(pages.length, handout100);
  assert.equal(pages.flatMap((page) => page.items).length, 100, 'every word lands on exactly one page');
  assert.equal(pages.reduce((max, page) => Math.max(max, page.items.length), 0), 8, 'no page over capacity');
});

test('pagination: WRITE SENTENCES uses more pages than any other single format', () => {
  const pagesByFormat = Object.fromEntries(
    QUIZ_FORMATS.map((format) => [
      format.id,
      countVocabPages({ words: words100, mode: 'quiz', formats: [format.id] })
    ])
  );
  assert.ok(
    pagesByFormat.writeSentences > pagesByFormat.matching,
    `write sentences (${pagesByFormat.writeSentences}p) > matching (${pagesByFormat.matching}p)`
  );
  assert.ok(
    pagesByFormat.writeSentences > pagesByFormat.shortDefinition,
    `write sentences > short definition (${pagesByFormat.shortDefinition}p)`
  );
  assert.ok(pagesByFormat.writeSentences > pagesByFormat.fillBlank);
  assert.ok(pagesByFormat.writeSentences > pagesByFormat.multipleChoice);
  assert.equal(pagesByFormat.writeSentences, Math.ceil(100 / 5), 'write sentences capacity = 5/page');
  const writePages = buildVocabPages({ words: words100, mode: 'quiz', formats: ['writeSentences'] });
  assert.equal(writePages.every((page) => page.format === 'writeSentences'), true);
  assert.ok(writePages.every((page) => page.items.every((item) => (item.lines || 0) >= 3)), 'lined writing space per item');
});

test('pagination: SCRAP PAPER: ON adds exactly one extra sheet', () => {
  for (const config of [
    { words: words20, mode: 'handout', handoutStyle: 'study' },
    { words: words100, mode: 'handout', handoutStyle: 'blank' },
    { words: words100, mode: 'quiz', formats: ['matching', 'multipleChoice'] }
  ]) {
    const base = buildVocabPages(config);
    const withScrap = buildVocabPages({ ...config, scrapPaper: true });
    assert.equal(withScrap.length, base.length + 1, 'scrap paper adds exactly one page');
    assert.equal(withScrap[withScrap.length - 1].kind, 'scrap');
  }
});

test('pagination: HANDOUT BLANK FILL-IN packs fewer words per page than STUDY SHEET', () => {
  const study = countVocabPages({ words: words100, mode: 'handout', handoutStyle: 'study' });
  const blank = countVocabPages({ words: words100, mode: 'handout', handoutStyle: 'blank' });
  assert.ok(blank > study, `blank fill-in (${blank}p) > study sheet (${study}p)`);
  assert.equal(blank, Math.ceil(100 / 6), 'blank fill-in capacity = 6/page');
});

test('pagination: word bank > 40 words gets its own front page; small lists ride page 1', () => {
  const large = buildVocabPages({ words: words100, mode: 'quiz', formats: ['matching'], wordBank: true });
  const largeBase = buildVocabPages({ words: words100, mode: 'quiz', formats: ['matching'] });
  assert.equal(large.length, largeBase.length + 1, 'large word bank adds a front page');
  assert.equal(large[0].kind, 'wordbank');
  assert.equal(large[0].terms.length, 100);

  const small = buildVocabPages({ words: words20, mode: 'quiz', formats: ['matching'], wordBank: true });
  const smallBase = buildVocabPages({ words: words20, mode: 'quiz', formats: ['matching'] });
  assert.equal(small.length, smallBase.length, 'small word bank stays on page 1');
  assert.equal(small[0].wordBank, true);
  assert.equal(small[0].wordBankTerms.length, 20);
});

test('pagination: format order drives PART labels and renumbers on reorder', () => {
  const mixed = buildVocabPages({
    words: words20,
    mode: 'quiz',
    formats: ['matching', 'multipleChoice', 'fillBlank', 'shortDefinition', 'writeSentences']
  });
  const firstOfEach = [];
  for (const page of mixed) {
    if (page.part && !firstOfEach.some((entry) => entry.part === page.part)) {
      firstOfEach.push({ part: page.part, label: page.partLabel, format: page.format });
    }
  }
  assert.deepEqual(firstOfEach.map((entry) => entry.label), ['PART I', 'PART II', 'PART III', 'PART IV', 'PART V']);
  assert.deepEqual(
    firstOfEach.map((entry) => entry.format),
    ['matching', 'multipleChoice', 'fillBlank', 'shortDefinition', 'writeSentences']
  );

  const reordered = buildVocabPages({
    words: words20,
    mode: 'quiz',
    formats: ['writeSentences', 'matching']
  });
  assert.equal(reordered[0].partLabel, 'PART I');
  assert.equal(reordered[0].format, 'writeSentences');
  const matchingPage = reordered.find((page) => page.format === 'matching');
  assert.equal(matchingPage.partLabel, 'PART II');
  assert.equal(partLabel(0), 'PART I');
  assert.equal(partLabel(4), 'PART V');

  const matchingOnly = reordered.find((page) => page.format === 'matching');
  assert.ok(matchingOnly.definitions.length > 0, 'matching page carries lettered definitions');
  assert.equal(matchingOnly.definitions[0].letter, 'A');
  assert.ok(matchingOnly.definitions.every((definition) => definition.wordId && definition.definition));
});

test('pagination: matching definitions are deterministic for the same seed', () => {
  const a = buildVocabPages({ words: words20, mode: 'quiz', formats: ['matching'], seed: 'fixed' });
  const b = buildVocabPages({ words: words20, mode: 'quiz', formats: ['matching'], seed: 'fixed' });
  assert.deepEqual(a[0].definitions, b[0].definitions);
});

// ---------------------------------------------------------------------------
// word selection modes (RANDOM / ALPHABETICAL A–Z)
// ---------------------------------------------------------------------------

test('getWordsByLetterRange: honors A–F returns only A–F words in alphabetical order', () => {
  const picked = getWordsByLetterRange('honors', 'A', 'F', 20);
  assert.equal(picked.length, 20, 'pulls the requested 20 words');
  assert.equal(new Set(picked.map((word) => word.id)).size, 20, '20 unique words');
  for (const word of picked) {
    const initial = word.term.charAt(0).toUpperCase();
    assert.ok(initial >= 'A' && initial <= 'F', `${word.term} starts inside A–F (got ${initial})`);
  }
  for (let i = 1; i < picked.length; i += 1) {
    const prev = picked[i - 1].term.toLowerCase();
    const next = picked[i].term.toLowerCase();
    assert.ok(prev <= next, `alphabetical order: ${prev} <= ${next}`);
  }
  const allRange = wordsInLetterRange('honors', 'A', 'F');
  assert.equal(allRange.length, 48, 'honors has 48 words in A–F');
  assert.equal(getWordsByLetterRange('honors', 'A', 'F', 500).length, 48, 'count clamps to range size');
  assert.equal(getWordsByLetterRange('honors', 'F', 'A', 5).length, 5, 'reversed range swaps cleanly');
});

test('getWordsByLetterRange: seeded generate picks a random A–Z subset inside the range', () => {
  const full = wordsInLetterRange('honors', 'A', 'F');
  const fullIds = new Set(full.map((word) => word.id));
  const first = getWordsByLetterRange('honors', 'A', 'F', 20, 1);
  const repeat = getWordsByLetterRange('honors', 'A', 'F', 20, 1);
  const next = getWordsByLetterRange('honors', 'A', 'F', 20, 2);
  assert.equal(first.length, 20, 'pulls the requested count');
  assert.equal(new Set(first.map((word) => word.id)).size, 20, '20 unique words');
  assert.deepEqual(first.map((word) => word.id), repeat.map((word) => word.id), 'same seed = same set');
  assert.notDeepEqual(first.map((word) => word.id), next.map((word) => word.id), 'new seed = new set');
  for (const word of first) {
    const initial = word.term.charAt(0).toUpperCase();
    assert.ok(initial >= 'A' && initial <= 'F', `${word.term} starts inside A–F`);
    assert.ok(fullIds.has(word.id), `${word.id} comes from the range pool`);
  }
  for (let i = 1; i < first.length; i += 1) {
    assert.ok(first[i - 1].term.toLowerCase() <= first[i].term.toLowerCase(), 'still sorted A–Z');
  }
  assert.equal(getWordsByLetterRange('honors', 'A', 'F', 500, 7).length, full.length, 'count still clamps to the range');
  assert.equal(getWordsRandom('standard', 37).length, 37, 'custom counts work for random too');
  assert.equal(getWordsByLetterRange('standard', 'A', 'Z', 37, 5).length, 37, 'custom counts work for alphabetical too');
});

test('getWordsRandom: standard 15 returns 15 unique words from the track', () => {
  const poolIds = new Set(getAllWords('standard').map((word) => word.id));
  const picked = getWordsRandom('standard', 15);
  assert.equal(picked.length, 15);
  assert.equal(new Set(picked.map((word) => word.id)).size, 15, '15 unique ids');
  assert.equal(new Set(picked.map((word) => word.term.toLowerCase())).size, 15, '15 unique terms');
  for (const word of picked) assert.ok(poolIds.has(word.id), `${word.id} comes from the standard track`);
  const seededA = getWordsRandom('standard', 15, 'seed-1');
  const seededB = getWordsRandom('standard', 15, 'seed-1');
  assert.deepEqual(seededA.map((word) => word.id), seededB.map((word) => word.id), 'same seed = same pull');
  assert.equal(getWordsRandom('standard', 500).length, 100, 'never exceeds the 100-word bank');
  assert.equal(getWordsRandom('standard', 0).length, 0);
});

// ---------------------------------------------------------------------------
// per-section question allocation (mixed quiz / test mode)
// ---------------------------------------------------------------------------

test('allocation: even split distributes total across enabled sections exactly', () => {
  const all = QUIZ_FORMATS.map((format) => format.id);
  for (const total of [1, 7, 20, 48, 100]) {
    const counts = evenSplitCounts(all, total);
    assert.equal(allocatedQuestions(counts, all), total, `even split keeps all ${total} words assigned`);
    const values = Object.values(counts);
    assert.ok(Math.max(...values) - Math.min(...values) <= 1, 'even split differs by at most 1');
  }
  const two = evenSplitCounts(['matching', 'fillBlank'], 15);
  assert.equal(two.matching + two.fillBlank, 15);
});

test('allocation: per-section counts never exceed the total word count', () => {
  const formats = ['matching', 'multipleChoice', 'fillBlank'];
  const total = 20;
  // Over-allocated input is hard-clamped to the total.
  const clamped = clampSectionCounts({ matching: 15, multipleChoice: 10, fillBlank: 5 }, formats, total);
  assert.ok(allocatedQuestions(clamped, formats) <= total, 'clamped allocation <= total');
  assert.equal(allocatedQuestions(clamped, formats), total);
  // One section cannot eat words already given to another section.
  const base = evenSplitCounts(formats, total); // 7 / 7 / 6
  const bumped = setSectionCount(base, formats, 'matching', 500, total);
  assert.equal(bumped.matching, 7, 'matching caps at total minus the other sections');
  assert.ok(allocatedQuestions(bumped, formats) <= total);
  const lowered = setSectionCount(base, formats, 'matching', -5, total);
  assert.equal(lowered.matching, 0, 'negative counts clamp to zero');
  // A section with no remaining budget cannot be raised.
  const full = { matching: 10, multipleChoice: 5, fillBlank: 5 };
  const blocked = setSectionCount(full, formats, 'multipleChoice', 99, total);
  assert.equal(allocatedQuestions(blocked, formats), total, 'total stays at the cap');
});

test('allocation: pages reflect exact per-section counts and renumber printed parts', () => {
  const formats = ['matching', 'multipleChoice', 'fillBlank'];
  const counts = { matching: 6, multipleChoice: 0, fillBlank: 4 };
  const pages = buildVocabPages({
    words: words20,
    mode: 'quiz',
    formats,
    sectionCounts: counts,
    seed: 'alloc'
  });
  const quizPages = pages.filter((page) => page.kind === 'content');
  const totalItems = quizPages.reduce((sum, page) => sum + page.items.length, 0);
  assert.equal(totalItems, allocatedQuestions(counts, formats), 'printed items equal allocated questions');
  assert.equal(totalItems, 10);
  const matchingPages = quizPages.filter((page) => page.format === 'matching');
  const fillPages = quizPages.filter((page) => page.format === 'fillBlank');
  assert.equal(matchingPages.reduce((sum, page) => sum + page.items.length, 0), 6);
  assert.equal(fillPages.reduce((sum, page) => sum + page.items.length, 0), 4);
  assert.equal(quizPages.some((page) => page.format === 'multipleChoice'), false, '0-count section does not print');
  assert.equal(matchingPages[0].partLabel, 'PART I');
  assert.equal(fillPages[0].partLabel, 'PART II', 'printed parts renumber after the skipped section');
  // Fewer allocated questions = fewer pages than the full 20-word mixed paper.
  const fullPages = countVocabPages({ words: words20, mode: 'quiz', formats, sectionCounts: evenSplitCounts(formats, 20) });
  const lightPages = countVocabPages({ words: words20, mode: 'quiz', formats, sectionCounts: { matching: 3, multipleChoice: 3, fillBlank: 3 } });
  assert.ok(lightPages <= fullPages, 'light allocation never prints more pages');
});

// ---------------------------------------------------------------------------
// paper & waste meter
// ---------------------------------------------------------------------------

test('paper meter: estimateVocabPrint scales with pages, roster, teacher key and waste', () => {
  const small = estimateVocabPrint({ pages: 2, students: 22, budget: 500, items: 20 });
  const large = estimateVocabPrint({ pages: 20, students: 22, budget: 500, items: 100 });
  assert.ok(large.totalCost > small.totalCost, 'more pages cost more');
  assert.equal(large.copies, 22);
  assert.equal(large.totalSheets, 20 * 22);
  assert.equal(large.paperCost, Math.round(20 * 22 * 0.07 * 100) / 100);
  assert.equal(large.tonerCost, Math.round(20 * 22 * 0.016 * 100) / 100);
  assert.equal(large.waste.level, WASTE_LEVELS[large.waste.index]);
  assert.ok(large.waste.index > small.waste.index, 'waste ladder climbs on 20-page stacks');

  const withKey = estimateVocabPrint({ pages: 20, students: 22, budget: 500, teacherKey: true, items: 100 });
  assert.equal(withKey.copies, 23, 'teacher key adds one full copy');
  assert.equal(withKey.teacherKeyCopy, 1);
  assert.ok(withKey.totalCost > large.totalCost, 'teacher key copy raises cost');
  assert.ok(withKey.copyChargeNote.includes('TEACHER KEY'));

  const scrap = estimateVocabPrint({ pages: 20, students: 22, scrapPaper: true, items: 100 });
  assert.equal(scrap.scrapPages, 1);
  assert.equal(scrap.paperWaste, 0, 'vocab scrap sheet is tracked, not blank-paper waste');

  const busted = estimateVocabPrint({ pages: 20, students: 22, budget: 5, items: 100 });
  assert.equal(busted.overBudget, true);
  assert.equal(busted.budgetAfter, 0);
  assert.equal(busted.totalSheets, 20 * 22);
});

test('paper meter: 100-word WRITE SENTENCES test with scrap + key spikes harder than 20-word matching', () => {
  const smallPages = countVocabPages({ words: words20, mode: 'quiz', formats: ['matching'] });
  const monsterPages = countVocabPages({
    words: words100,
    mode: 'quiz',
    formats: ['writeSentences'],
    scrapPaper: true
  });
  const small = estimateVocabPrint({ pages: smallPages, students: 22, items: 20 });
  const monster = estimateVocabPrint({ pages: monsterPages, students: 22, teacherKey: true, items: 100 });
  assert.ok(monsterPages >= 21, '100 write-sentence items = 20 pages + scrap paper');
  assert.ok(monster.totalCost > small.totalCost * 3, 'monster stack costs far more');
  assert.ok(monster.waste.index >= 3, 'monster stack hits the upper waste ladder');
  assert.equal(monster.totalSheets, (20 + 1) * 23);
});

// ---------------------------------------------------------------------------
// rigor track inference + neutral badge
// ---------------------------------------------------------------------------

test('rigor telemetry: track inference + neutral badge never blocks', () => {
  assert.equal(trackFromCourseLabel('P2 — Honors English'), 'honors');
  assert.equal(trackFromCourseLabel('P1 — AP English Literature'), 'advanced');
  assert.equal(trackFromCourseLabel('P3 — Advanced Composition'), 'advanced');
  assert.equal(trackFromCourseLabel('P4 — English 10'), 'standard');
  assert.equal(rigorBadge('standard', 'standard'), 'RIGOR: MATCH');
  assert.equal(rigorBadge('honors', 'standard'), 'RIGOR: +1');
  assert.equal(rigorBadge('advanced', 'standard'), 'RIGOR: +2');
  assert.equal(rigorBadge('standard', 'honors'), 'RIGOR: -1');
  assert.equal(rigorBadge('honors', 'advanced'), 'RIGOR: -1');
  assert.equal(rigorBadge('advanced', 'honors'), 'RIGOR: +1');
});

test('empty list still yields a single printable page', () => {
  const pages = buildVocabPages({ words: [], mode: 'handout' });
  assert.equal(pages.length, 1);
  assert.equal(pages[0].kind, 'empty');
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
