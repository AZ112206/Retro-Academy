// build.mjs — compiles authored GRADE 11 U.S. HISTORY track data into
// the textbook.json files under studio/textbooks/history/us_history/<track>/.
// Usage: node scripts/us-history-books/build.mjs
//
// Units are authored incrementally (u1-honors.mjs, u1-advanced.mjs, etc.) and
// imported by standard-data.mjs / honors-data.mjs / advanced-data.mjs.
// Standard skips Units 1–3 and starts at Unit 4 (1861 Civil War).
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIGURE_IDS } from '../../src/Game play/High School game play/Main console/studio/textbooks/history/us_history/figures.js';
import standard from './standard-data.mjs';
import honors from './honors-data.mjs';
import advanced from './advanced-data.mjs';
import { loadProse, paragraphsField } from '../shared/prose.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'textbooks', 'history', 'us_history');

const AP_THEME_RE = /\b(NAT|WXT|GEO|MIG|PCE|WOR|ARC|SOC)\b/;

const QUOTAS = {
  standard: {
    facts: [3, Infinity],
    vocabMin: 5,
    primarySources: [0, Infinity],
    vocabCheck: [4, Infinity],
    checkUnderstanding: [2, 3],
    discussion: [1, Infinity]
  },
  honors: {
    facts: [4, Infinity],
    vocabMin: 5,
    primarySources: [1, Infinity],
    vocabCheck: [4, Infinity],
    timelineOrder: [5, 5],
    visualAnalysis: [1, Infinity],
    checkUnderstanding: [3, 4],
    discussion: [1, 2]
  },
  advanced: {
    facts: [4, Infinity],
    vocabMin: 10,
    primarySources: [1, Infinity],
    vocabCheck: [4, Infinity],
    timelineOrder: [6, Infinity],
    visualAnalysis: [2, Infinity],
    sourceAnalysis: [2, Infinity],
    checkUnderstanding: [4, 4],
    discussion: [2, Infinity]
  }
};

function fail(message) {
  throw new Error(message);
}

function inRange(count, [min, max], label, where) {
  if (count < min || count > max) {
    const rangeStr = max === Infinity ? `${min}+` : `${min}..${max}`;
    fail(`${where}: ${label} count ${count} not in ${rangeStr}`);
  }
}

function nonEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function buildTrack(track, data) {
  const q = QUOTAS[track];
  if (!q) fail(`${track}: unknown track`);
  if (!data?.units?.length) fail(`${track}: no units`);
  let page = 4;
  const prose = loadProse(here, track);
  let chapterCount = (data.chapterStart || 1) - 1;
  const unitStart = data.unitStart || 1;

  const units = data.units.map((unit, ui) => {
    const unitNumber = unitStart + ui;
    const chapters = unit.chapters.map((chapter) => {
      chapterCount += 1;
      const chapterNumber = chapterCount;
      const secs = chapter.sections || [];
      if (!secs.length) fail(`${track} ch ${chapterNumber}: no sections`);
      if (!nonEmpty(chapter.essentialQuestion)) {
        fail(`${track} ch ${chapterNumber}: missing essentialQuestion`);
      }

      const review = chapter.reviewQuestions || {};
      inRange(Array.isArray(review.vocabCheck) ? review.vocabCheck.length : 0, q.vocabCheck, 'reviewQuestions.vocabCheck', `${track} ch ${chapterNumber}`);
      inRange(Array.isArray(review.checkUnderstanding) ? review.checkUnderstanding.length : 0, q.checkUnderstanding, 'reviewQuestions.checkUnderstanding', `${track} ch ${chapterNumber}`);
      inRange(Array.isArray(review.discussion) ? review.discussion.length : 0, q.discussion, 'reviewQuestions.discussion', `${track} ch ${chapterNumber}`);
      for (const key of ['vocabCheck', 'checkUnderstanding', 'discussion']) {
        if (review[key].some((item) => !nonEmpty(item))) {
          fail(`${track} ch ${chapterNumber}: reviewQuestions.${key} has an empty item`);
        }
      }

      for (const key of ['timelineOrder', 'visualAnalysis', 'sourceAnalysis']) {
        const range = q[key];
        if (!range) continue;
        const list = review[key];
        const count = Array.isArray(list) ? list.length : 0;
        inRange(count, range, `reviewQuestions.${key}`, `${track} ch ${chapterNumber}`);
        if (count > 0 && list.some((item) => !nonEmpty(item))) {
          fail(`${track} ch ${chapterNumber}: reviewQuestions.${key} has an empty item`);
        }
      }

      if (track === 'standard' && review.writingPrompt != null && !nonEmpty(review.writingPrompt)) {
        fail(`${track} ch ${chapterNumber}: reviewQuestions.writingPrompt must be a string or omitted`);
      }
      if (track !== 'standard' && !nonEmpty(review.writingPrompt)) {
        fail(`${track} ch ${chapterNumber}: missing reviewQuestions.writingPrompt`);
      }
      if (track === 'honors' && !/compar|contrast|both|two|TWO/i.test(review.writingPrompt)) {
        fail(`${track} ch ${chapterNumber}: honors writingPrompt must ask for a comparative paragraph`);
      }
      if (track === 'advanced' && !/CCOT|DBQ|LEQ|document-based|long essay|continuity|change over time/i.test(review.writingPrompt)) {
        fail(`${track} ch ${chapterNumber}: advanced writingPrompt must be a mini-DBQ/LEQ short essay`);
      }

      const chapStart = page;
      const sections = secs.map((sec, si) => {
        const sectionNumber = `${chapterNumber}.${si + 1}`;
        const where = `${track} ${sectionNumber}`;
        const facts = sec.facts || [];
        const vocab = (sec.vocab || []).map(([term, definition]) => ({ term, definition }));
        const formulas = sec.formulas || [];
        const figureIds = (sec.figures || []).filter((id) => {
          if (!FIGURE_IDS.includes(id)) fail(`${where}: unknown figure ${id}`);
          return true;
        });

        const primarySources = (sec.primarySources || []).map((source, pi) => {
          if (!source || typeof source !== 'object' || Array.isArray(source)) {
            fail(`${where}: primarySource ${pi + 1} must be an object`);
          }
          if ('fullReaderAvailable' in source) {
            fail(`${where}: primarySource ${pi + 1} must not include fullReaderAvailable`);
          }
          const keys = Object.keys(source);
          const extraKeys = keys.filter((k) => k !== 'title' && k !== 'type' && k !== 'hook');
          if (extraKeys.length > 0) {
            fail(`${where}: primarySource ${pi + 1} has disallowed keys: ${extraKeys.join(', ')}`);
          }
          for (const key of ['title', 'type', 'hook']) {
            if (!nonEmpty(source[key])) fail(`${where}: primarySource ${pi + 1} missing ${key}`);
          }
          return {
            title: source.title,
            type: source.type,
            hook: source.hook
          };
        });

        inRange(facts.length, q.facts, 'keyFacts', where);
        if (vocab.length < q.vocabMin) {
          fail(`${where}: vocab count ${vocab.length} < ${q.vocabMin}`);
        }
        inRange(primarySources.length, q.primarySources, 'primarySources', where);
        if (formulas.length !== 0) fail(`${where}: history sections must keep formulas empty`);

        const pages = `${page}–${page + 7}`;
        page += 8;
        return {
          id: `sec-${chapterNumber}-${si + 1}`,
          sectionNumber,
          title: sec.title,
          pages,
          keyFacts: facts,
          ...paragraphsField(prose, sectionNumber),
          vocab,
          figureIds,
          formulas: [],
          primarySources,
          workedExamples: [],
          practiceProblems: []
        };
      });

      const chapterEnd = page - 1;
      return {
        id: `ch-${chapterNumber}`,
        chapterNumber,
        title: chapter.title,
        pageRange: `${chapStart}–${chapterEnd}`,
        essentialQuestion: chapter.essentialQuestion,
        reviewQuestions: {
          vocabCheck: review.vocabCheck,
          ...(Array.isArray(review.timelineOrder) && review.timelineOrder.length ? { timelineOrder: review.timelineOrder } : null),
          ...(Array.isArray(review.visualAnalysis) && review.visualAnalysis.length ? { visualAnalysis: review.visualAnalysis } : null),
          ...(Array.isArray(review.sourceAnalysis) && review.sourceAnalysis.length ? { sourceAnalysis: review.sourceAnalysis } : null),
          checkUnderstanding: review.checkUnderstanding,
          discussion: review.discussion,
          ...(nonEmpty(review.writingPrompt) ? { writingPrompt: review.writingPrompt } : null)
        },
        sections
      };
    });

    return {
      id: `unit-${unitNumber}`,
      unitNumber,
      title: unit.title,
      summary: unit.summary || '',
      chapters
    };
  });

  const built = {
    id: data.id,
    subject: 'us_history',
    title: data.title,
    shortTitle: data.shortTitle || 'U.S. HISTORY',
    tagline: data.tagline,
    edition: data.edition,
    gradeBand: data.gradeBand,
    track,
    units
  };

  const json = `${JSON.stringify(built, null, 2)}\n`;
  const match = json.match(AP_THEME_RE);
  if (match) {
    fail(`${track}: disallowed AP theme code "${match[0]}" found in output`);
  }

  return { built, json };
}

const tracks = { standard, honors, advanced };
const builtTracks = [];
for (const [track, data] of Object.entries(tracks)) {
  if (track === 'standard' && data.units.length === 0) {
    console.log('standard: skipped (starts at Unit 4)');
    continue;
  }
  const { built, json } = buildTrack(track, data);
  const target = join(root, track, 'textbook.json');
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, json, 'utf8');
  builtTracks.push(track);
  const sections = built.units.flatMap((u) => u.chapters.flatMap((c) => c.sections));
  console.log(`${track}: ${built.units.length} units, ${built.units.flatMap((u) => u.chapters).length} chapters, ${sections.length} sections`);
}

const ids = builtTracks.map((track) => {
  const built = JSON.parse(readFileSync(join(root, track, 'textbook.json'), 'utf8'));
  return built.id;
});
if (new Set(ids).size !== builtTracks.length) throw new Error('track ids must be unique');
console.log('U.S. HISTORY TRACKS BUILT OK');
