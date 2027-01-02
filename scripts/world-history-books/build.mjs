// build.mjs — compiles authored WORLD HISTORY track data into the three
// textbook.json files under studio/textbooks/history/world_history/<track>/.
// Usage: node scripts/world-history-books/build.mjs
//
// Units are authored incrementally (u1-standard.mjs, u1-honors.mjs,
// u1-advanced.mjs) and imported by standard-data.mjs / honors-data.mjs /
// advanced-data.mjs. Add Units 2–9 by importing more unit modules there.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIGURE_IDS } from '../../src/Game play/High School game play/Main console/studio/textbooks/history/world_history/figures.js';
import standard from './standard-data.mjs';
import honors from './honors-data.mjs';
import advanced from './advanced-data.mjs';
import { loadProse, paragraphsField } from '../shared/prose.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'textbooks', 'history', 'world_history');

const QUOTAS = {
  standard: {
    facts: [3, 4], vocab: [3, 10], primarySources: [0, 1], requireHipp: false,
    vocabCheck: [4, 6], checkUnderstanding: [2, 5], discussion: [1, 3]
  },
  honors: {
    facts: [4, 5], vocab: [6, 20], primarySources: [1, 2], requireHipp: false,
    vocabCheck: [7, 10], checkUnderstanding: [3, 5], discussion: [1, 3],
    timelineOrder: [4, 6], visualAnalysis: [1, 4]
  },
  advanced: {
    facts: [4, 5], vocab: [9, 25], primarySources: [1, 2], requireHipp: true,
    vocabCheck: [10, 14], checkUnderstanding: [3, 6], discussion: [2, 4],
    timelineOrder: [5, 6], visualAnalysis: [2, 4], sourceAnalysis: [2, 4]
  }
};

function fail(message) {
  throw new Error(message);
}

function inRange(count, [min, max], label, where) {
  if (count < min || count > max) {
    fail(`${where}: ${label} count ${count} not in ${min}..${max}`);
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
  let chapterCount = 0;

  const units = data.units.map((unit, ui) => {
    const unitNumber = ui + 1;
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
      if (track === 'honors' && nonEmpty(review.writingPrompt) && !/compar|contrast|both|two|TWO/i.test(review.writingPrompt)) {
        fail(`${track} ch ${chapterNumber}: honors writingPrompt must ask for a comparative paragraph`);
      }
      if (q.requireHipp && !/SAQ|DBQ|document-based/i.test(review.writingPrompt)) {
        fail(`${track} ch ${chapterNumber}: advanced writingPrompt must be document-based (SAQ/DBQ)`);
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
          for (const key of ['title', 'author', 'date', 'excerpt', 'question']) {
            if (!nonEmpty(source?.[key])) fail(`${where}: primarySource ${pi + 1} missing ${key}`);
          }
          if (q.requireHipp) {
            const hipp = source.hipp || {};
            for (const key of ['historicalSituation', 'intendedAudience', 'purpose', 'pointOfView']) {
              if (!nonEmpty(hipp[key])) fail(`${where}: primarySource ${pi + 1} missing hipp.${key}`);
            }
          }
          return {
            title: source.title,
            author: source.author,
            date: source.date,
            excerpt: source.excerpt,
            question: source.question,
            ...(source.hipp ? { hipp: source.hipp } : null)
          };
        });
        inRange(facts.length, q.facts, 'keyFacts', where);
        inRange(vocab.length, q.vocab, 'vocab', where);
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

  return {
    id: data.id,
    subject: 'world_history',
    title: data.title,
    shortTitle: data.shortTitle || 'WORLD HISTORY',
    tagline: data.tagline,
    edition: data.edition,
    gradeBand: data.gradeBand,
    track,
    units
  };
}

const tracks = { standard, honors, advanced };
for (const [track, data] of Object.entries(tracks)) {
  const built = buildTrack(track, data);
  const target = join(root, track, 'textbook.json');
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${JSON.stringify(built, null, 2)}\n`, 'utf8');
  const sections = built.units.flatMap((u) => u.chapters.flatMap((c) => c.sections));
  console.log(`${track}: ${built.units.length} units, ${built.units.flatMap((u) => u.chapters).length} chapters, ${sections.length} sections`);
}

const ids = Object.keys(tracks).map((track) => {
  const built = JSON.parse(readFileSync(join(root, track, 'textbook.json'), 'utf8'));
  return built.id;
});
if (new Set(ids).size !== 3) throw new Error('track ids must be unique');
console.log('WORLD HISTORY TRACKS BUILT OK');
