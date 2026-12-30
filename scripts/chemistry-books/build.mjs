// build.mjs — compiles authored CHEMISTRY track data into the three separate
// textbook.json files under studio/textbooks/science/chemistry/<track>/.
// Usage: node scripts/chemistry-books/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIGURE_IDS } from '../../src/Game play/High School game play/Main console/studio/textbooks/science/chemistry/figures.js';
import standardSource from './standard-data.mjs';
import honorsSource from './honors-data.mjs';
import advancedSource from './advanced-data.mjs';
import { existsSync, readFileSync as readJsonSync } from 'node:fs';

const here = dirname(fileURLToPath(import.meta.url));
const patchFile = join(here, 'patched-data.json');
const usePatch = existsSync(patchFile) && process.env.CHEM_USE_PATCH !== '0';
const patched = usePatch ? JSON.parse(readJsonSync(patchFile, 'utf8')) : null;
const standard = patched?.standard || standardSource;
const honors = patched?.honors || honorsSource;
const advanced = patched?.advanced || advancedSource;
const root = join(here, '..', '..', 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'textbooks', 'science', 'chemistry');

const QUOTAS = {
  standard: {
    chapters: 16, facts: [5, 5], formulas: [0, 10], vocab: [4, 7], examples: [1, 2], problems: [5, 5],
    allowedTypes: ['multiple_choice', 'short_answer'], allowedDiff: ['easy', 'medium'],
    requiredTypes: ['multiple_choice', 'short_answer']
  },
  honors: {
    chapters: 20, facts: [5, 5], formulas: [0, 10], vocab: [4, 10], examples: [1, 2], problems: [5, 5],
    allowedTypes: ['multiple_choice', 'calculation', 'short_answer'], allowedDiff: ['easy', 'medium', 'hard'],
    requiredTypes: ['multiple_choice', 'calculation', 'short_answer']
  },
  advanced: {
    chapters: 24, facts: [4, 5], formulas: [0, 10], vocab: [4, 12], examples: [2, 2], problems: [4, 5],
    allowedTypes: ['multiple_choice', 'calculation', 'short_answer'], allowedDiff: ['easy', 'medium', 'hard'],
    requiredTypes: ['multiple_choice', 'calculation', 'short_answer']
  }
};

const FRQ_CATEGORIES = ['Quantitative Analysis', 'Experimental Design', 'Particle Representations'];

const slug = (value) => String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 26) || 'formula';

const COLLECT = process.env.CHEM_COLLECT === '1';
const ERRORS = [];
function inRange(count, [min, max], label, where) {
  if (count < min || count > max) {
    const msg = `${where}: ${label} count ${count} not in ${min}..${max}`;
    if (COLLECT) { ERRORS.push(msg); return; }
    throw new Error(msg);
  }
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
        const formulas = (sec.formulas || []).map(([name, equation, latex, variables, note, id]) => ({
          id: id || `form-chem-${chapterNumber}-${si + 1}-${slug(name)}`,
          name, equation, latex, variables,
          ...(note ? { note } : null)
        }));
        const examples = (sec.examples || []).map((raw, ei) => {
          const ex = Array.isArray(raw)
            ? { title: raw[0], prompt: raw[1], steps: raw[2], answer: raw[3] }
            : raw;
          return {
            id: `ex-chem-${track}-${chapterNumber}-${si + 1}-${ei + 1}`,
            title: ex.title, prompt: ex.prompt, steps: ex.steps, answer: ex.answer
          };
        });
        const problems = (sec.problems || []).map((raw, pi) => {
          const r = Array.isArray(raw) && raw.length === 5 ? [raw[0], raw[1], raw[2], undefined, raw[3], raw[4]] : raw;
        const p = Array.isArray(r)
            ? { d: r[0], t: r[1], p: r[2], c: r[3] || undefined, a: r[4], s: r[5] }
            : r;
          const out = {
            id: `pp-chem-${track}-${chapterNumber}-${si + 1}-${pi + 1}`,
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
        const fail = (msg) => {
          if (COLLECT) { ERRORS.push(msg); return; }
          throw new Error(msg);
        };
        inRange(facts.length, q.facts, 'keyFacts', where);
        inRange(formulas.length, q.formulas, 'formulas', where);
        inRange(vocab.length, q.vocab, 'vocab', where);
        inRange(examples.length, q.examples, 'workedExamples', where);
        inRange(problems.length, q.problems, 'practiceProblems', where);
        for (const p of problems) {
          if (!q.allowedTypes.includes(p.type)) fail(`${where}: type ${p.type} not allowed`);
          if (!q.allowedDiff.includes(p.difficulty)) fail(`${where}: difficulty ${p.difficulty} not allowed`);
          if (p.type === 'multiple_choice') {
            if (!Array.isArray(p.choices) || p.choices.length !== 4) fail(`${where}: MC needs 4 choices`);
            if (!/^[A-D]\)/.test(p.answer)) fail(`${where}: MC answer must start with A)-D)`);
            if (p.choices && !p.choices.some((c) => c === p.answer)) fail(`${where}: MC answer not in choices`);
          } else if (p.choices) {
            fail(`${where}: non-MC must omit choices`);
          }
          if (p.type === 'frq') {
            const match = String(p.prompt || '').match(/^FRQ — ([^:]+):/);
            if (!match || !FRQ_CATEGORIES.includes(match[1])) {
              fail(`${where}: FRQ must start with FRQ — <Quantitative Analysis|Experimental Design|Particle Representations>:`);
            }
          }
        }
        for (const t of q.requiredTypes) {
          if (!problems.some((p) => p.type === t)) fail(`${where}: missing required problem type ${t}`);
        }
        const pages = `${page}–${page + 7}`;
        page += 8;
        return {
          id: `sec-${chapterNumber}-${si + 1}`,
          sectionNumber,
          title: sec.title,
          pages,
          keyFacts: facts,
          vocab,
          figureIds,
          formulas,
          workedExamples: examples,
          practiceProblems: problems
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
  if (chapterCount !== q.chapters) {
    throw new Error(`${track}: expected ${q.chapters} chapters, got ${chapterCount}`);
  }
  return {
    id: data.id,
    subject: 'chemistry',
    title: data.title,
    shortTitle: data.shortTitle || 'CHEMISTRY',
    tagline: data.tagline,
    edition: data.edition,
    gradeBand: data.gradeBand,
    track,
    units
  };
}

const tracks = { standard, honors, advanced };
if (COLLECT) {
  for (const [track, data] of Object.entries(tracks)) {
    try { buildTrack(track, data); } catch (error) { ERRORS.push(error.message); }
  }
  console.log(`\n${ERRORS.length} error(s):`);
  for (const error of ERRORS) console.log(`- ${error}`);
  process.exit(ERRORS.length ? 1 : 0);
}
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
console.log('CHEMISTRY TRACKS BUILT OK');
