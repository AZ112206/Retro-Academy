// build.mjs — compiles authored GRADE 12 CIVICS, GOVERNMENT & LAW track data into
// the textbook.json files under studio/textbooks/civics/<track>/.
// Usage: node scripts/civics-books/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIGURE_IDS } from '../../src/Game play/High School game play/Main console/studio/textbooks/civics/figures.js';
import { loadProse } from '../shared/prose.mjs';
import standard from './standard-data.mjs';
import honors from './honors-data.mjs';
import advanced from './advanced-data.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'textbooks', 'civics');

const AP_THEME_RE = /\b(NAT|WXT|GEO|MIG|PCE|WOR|ARC|SOC|ENV|CDI|GOV|ECN|SIO|TEC)\b/;

const QUOTAS = {
  standard: {
    facts: [3, Infinity],
    paragraphs: [3, 4],
    words: [270, 440],
    vocabMin: 4,
    primarySources: [0, Infinity],
    vocabCheck: [4, 8],
    checkUnderstanding: [2, 3],
    discussion: [1, Infinity]
  },
  honors: {
    facts: [4, Infinity],
    paragraphs: [4, 5],
    words: [420, 620],
    vocabMin: 6,
    primarySources: [1, Infinity],
    vocabCheck: [7, 12],
    timelineOrder: [4, 5],
    visualAnalysis: [1, Infinity],
    checkUnderstanding: [3, 4],
    discussion: [1, 2]
  },
  advanced: {
    facts: [4, Infinity],
    paragraphs: [5, 6],
    words: [570, 860],
    vocabMin: 8,
    primarySources: [1, Infinity],
    vocabCheck: [7, Infinity],
    timelineOrder: [5, Infinity],
    visualAnalysis: [2, Infinity],
    sourceAnalysis: [2, Infinity],
    checkUnderstanding: [3, 4],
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

const stripMarkup = (s) => String(s).replace(/\*\*/g, '').replace(/\*/g, '').replace(/^(## |> )/, '');

function buildTrack(track, data) {
  const q = QUOTAS[track];
  if (!q) fail(`${track}: unknown track`);
  if (!data?.units?.length) fail(`${track}: no units`);

  let page = 4;
  const proseMap = loadProse(here, track);
  let chapterCount = 0;

  const units = data.units.map((unit, ui) => {
    const unitNumber = unit.number ?? (ui + 1);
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
      if (track === 'advanced' && !/AP|argument|evaluat|essay|claim|evidence/i.test(review.writingPrompt)) {
        fail(`${track} ch ${chapterNumber}: advanced writingPrompt must be an AP-style argument essay`);
      }

      const chapStart = page;
      const sections = secs.map((sec, si) => {
        const sectionNumber = `${chapterNumber}.${si + 1}`;
        const where = `${track} ${sectionNumber}`;
        const facts = sec.facts || [];
        const paragraphs = Array.isArray(sec.paragraphs) && sec.paragraphs.length
          ? sec.paragraphs
          : (proseMap[sectionNumber] || []);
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
        const bodyParas = paragraphs.filter((p) => !String(p).startsWith('## '));
        inRange(bodyParas.length, q.paragraphs, 'paragraphs', where);
        const wordCount = bodyParas.map(stripMarkup).join(' ').split(/\s+/).filter(Boolean).length;
        inRange(wordCount, q.words, 'paragraph words', where);
        const joinedProse = paragraphs.join('\n');
        if ((joinedProse.match(/\*\*/g) || []).length % 2 !== 0) {
          fail(`${where}: unbalanced ** bold markers in paragraphs`);
        }

        if (vocab.length < q.vocabMin) {
          fail(`${where}: vocab count ${vocab.length} < ${q.vocabMin}`);
        }
        inRange(primarySources.length, q.primarySources, 'primarySources', where);
        if (formulas.length !== 0) fail(`${where}: civics sections must keep formulas empty`);

        const pages = `${page}–${page + 7}`;
        page += 8;
        return {
          id: `sec-${chapterNumber}-${si + 1}`,
          sectionNumber,
          title: sec.title,
          pages,
          keyFacts: facts,
          paragraphs,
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
      title: `Unit ${unitNumber}: ${unit.title}`,
      summary: `${unit.period}. ${chapters.map((c) => c.title).join(' · ')}`,
      chapters
    };
  });

  const textbook = {
    id: data.id,
    subject: 'civics',
    title: data.title,
    shortTitle: data.shortTitle,
    tagline: data.tagline,
    edition: data.edition,
    gradeBand: data.gradeBand,
    track,
    units
  };

  const json = JSON.stringify(textbook, null, 2);
  if (AP_THEME_RE.test(json)) {
    const match = json.match(AP_THEME_RE);
    fail(`${track}: disallowed AP theme code found: ${match[0]}`);
  }
  return { textbook, json };
}

const tracks = [
  ['standard', standard],
  ['honors', honors],
  ['advanced', advanced]
];

for (const [track, data] of tracks) {
  const { textbook, json } = buildTrack(track, data);
  const outDir = join(root, track);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, 'textbook.json');
  writeFileSync(outPath, `${json}\n`, 'utf8');
  JSON.parse(readFileSync(outPath, 'utf8'));
  const chCount = textbook.units.reduce((sum, u) => sum + u.chapters.length, 0);
  const secCount = textbook.units.reduce((sum, u) => sum + u.chapters.reduce((s, c) => s + c.sections.length, 0), 0);
  console.log(`${track}: ${textbook.units.length} units, ${chCount} chapters, ${secCount} sections`);
}
console.log('CIVICS TRACKS BUILT OK');
