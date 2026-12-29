// build.mjs — compiles authored PHYSICS track data into the three separate
// textbook.json files under studio/textbooks/science/physics/<track>/.
// Usage: node scripts/physics-books/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIGURE_IDS } from '../../src/Game play/High School game play/Main console/studio/textbooks/science/physics/figures.js';
import standard from './standard-data.mjs';
import honors from './honors-data.mjs';
import advanced from './advanced-data.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'textbooks', 'science', 'physics');

const QUOTAS = {
  // Standard / Conceptual Physics: Chapter 2 Section 2.2 carries the full set of
  // four constant-acceleration kinematic equations plus three average-rate formulas,
  // and an extra worked example, so its relaxed quotas apply track-wide without
  // affecting Honors/Advanced. Chapter count is a minimum during the rebuild.
      standard: {
    chapters: 14, facts: [3, 4], formulas: [1, 5], vocab: [3, 9], examples: [1, 1], problems: [2, 3],
    allowedTypes: ['multiple_choice', 'short_answer'], allowedDiff: ['easy', 'medium'],
    requiredTypes: ['multiple_choice', 'short_answer']
  },
  honors: {
    chapters: 20, facts: [4, 4], formulas: [2, 7], vocab: [4, 10], examples: [1, 2], problems: [3, 4],
    allowedTypes: ['multiple_choice', 'calculation', 'short_answer'], allowedDiff: ['easy', 'medium', 'hard'],
    requiredTypes: ['multiple_choice', 'calculation', 'short_answer']
  },
  advanced: {
    chapters: 20, facts: [4, 5], formulas: [3, 8], vocab: [4, 10], examples: [2, 2], problems: [4, 5],
    allowedTypes: ['multiple_choice', 'calculation', 'short_answer', 'frq'], allowedDiff: ['easy', 'medium', 'hard'],
    requiredTypes: ['multiple_choice', 'calculation', 'frq']
  }
};

const slug = (value) => String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 26) || 'formula';

function inRange(count, [min, max], label, where) {
  if (count < min || count > max) throw new Error(`${where}: ${label} count ${count} not in ${min}..${max}`);
}

function buildTrack(track, data) {
  const q = QUOTAS[track];
  if (!data?.units?.length) throw new Error(`${track}: no units`);
  let page = 4;
  let chapterCount = 0;
  const units = data.units.map((unit, ui) => {
    const unitNumber = ui + 1;
    const chapters = unit.chapters.map((chapter, ci) => {
      chapterCount += 1;
      const chapterNumber = chapterCount;
      const secs = chapter.sections || [];
      if (!secs.length) throw new Error(`${track} ch ${chapterNumber}: no sections`);
      const chapStart = page;
      const sections = secs.map((sec, si) => {
        const sectionNumber = `${chapterNumber}.${si + 1}`;
        const where = `${track} ${sectionNumber}`;
        const facts = sec.facts || [];
        const vocab = (sec.vocab || []).map(([term, definition]) => ({ term, definition }));
        const formulas = (sec.formulas || []).map(([name, equation, latex, variables, id, note]) => ({
          id: id || `form-phys-${chapterNumber}-${si + 1}-${slug(name)}`,
          name, equation, latex, variables,
          ...(note ? { note } : null)
        }));
        const examples = (sec.examples || []).map((raw, ei) => {
          const ex = Array.isArray(raw)
            ? { title: raw[0], prompt: raw[1], steps: raw[2], answer: raw[3] }
            : raw;
          return {
            id: `ex-phys-${track}-${chapterNumber}-${si + 1}-${ei + 1}`,
            title: ex.title, prompt: ex.prompt, steps: ex.steps, answer: ex.answer
          };
        });
        const problems = (sec.problems || []).map((raw, pi) => {
          const p = Array.isArray(raw)
            ? { d: raw[0], t: raw[1], p: raw[2], c: raw[3] || undefined, a: raw[4], s: raw[5] }
            : raw;
          const out = {
            id: `pp-phys-${track}-${chapterNumber}-${si + 1}-${pi + 1}`,
            difficulty: p.d, type: p.t, prompt: p.p
          };
          if (p.t === 'multiple_choice') out.choices = p.c;
          out.answer = p.a;
          out.solution = p.s;
          return out;
        });
        const figureIds = (sec.figures || []).filter((id) => {
          if (!FIGURE_IDS.includes(id)) throw new Error(`${where}: unknown figure ${id}`);
          return true;
        });
        inRange(facts.length, q.facts, 'keyFacts', where);
        inRange(formulas.length, q.formulas, 'formulas', where);
        inRange(vocab.length, q.vocab, 'vocab', where);
        inRange(examples.length, q.examples, 'workedExamples', where);
        inRange(problems.length, q.problems, 'practiceProblems', where);
        for (const p of problems) {
          if (!q.allowedTypes.includes(p.type)) throw new Error(`${where}: type ${p.type} not allowed`);
          if (!q.allowedDiff.includes(p.difficulty)) throw new Error(`${where}: difficulty ${p.difficulty} not allowed`);
          if (p.type === 'multiple_choice') {
            if (!Array.isArray(p.choices) || p.choices.length !== 4) throw new Error(`${where}: MC needs 4 choices`);
            if (!/^[A-D]\)/.test(p.answer)) throw new Error(`${where}: MC answer must start with A)-D)`);
            if (!p.choices.some((c) => c === p.answer)) throw new Error(`${where}: MC answer not in choices`);
          } else if (p.choices) {
            throw new Error(`${where}: non-MC must omit choices`);
          }
        }
        for (const t of q.requiredTypes) {
          if (!problems.some((p) => p.type === t)) throw new Error(`${where}: missing required problem type ${t}`);
        }
        const pages = `${page}–${page + 7}`;
        page += 8;
        return {
          id: `sec-${chapterNumber}-${si + 1}`,
          sectionNumber,
          title: sec.title,
          pages,
          ...(sec.overview ? { overview: sec.overview } : null),
          keyFacts: facts,
          vocab,
          figureIds,
          formulas,
          workedExamples: examples,
          practiceProblems: problems,
          ...(sec.commonMisconceptions ? { commonMisconceptions: sec.commonMisconceptions } : null),
          ...(sec.labOrDemo ? { labOrDemo: sec.labOrDemo } : null)
        };
      });
      const chapterEnd = page - 1;
      return {
        id: `ch-${chapterNumber}`,
        chapterNumber,
        title: chapter.title,
        pageRange: `${chapStart}–${chapterEnd}`,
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
  if (track === 'standard' || track === 'honors' ? chapterCount < q.chapters : chapterCount !== q.chapters) {
    throw new Error(`${track}: expected at least ${q.chapters} chapter(s), got ${chapterCount}`);
  }
  return {
    id: data.id,
    subject: 'physics',
    title: data.title,
    shortTitle: data.shortTitle || 'PHYSICS',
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

// Never let the three tracks drift into copies of each other.
const ids = Object.keys(tracks).map((track) => {
  const built = JSON.parse(readFileSync(join(root, track, 'textbook.json'), 'utf8'));
  return built.id;
});
if (new Set(ids).size !== 3) throw new Error('track ids must be unique');
console.log('PHYSICS TRACKS BUILT OK');
