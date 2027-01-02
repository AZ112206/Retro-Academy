// check-prose.mjs — verifies expanded `paragraphs` in built history textbooks.
// Usage: node scripts/shared/check-prose.mjs <us|world|modern> [unitNumbers comma list] [--strict]
// Reports per section: paragraph count, word count, vocab bold coverage, AP codes, markup balance.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadProse } from './prose.mjs';

const BOOKS = {
  us: { scripts: 'us-history-books', dir: 'us_history', ap: /\b(NAT|WXT|GEO|MIG|PCE|WOR|ARC|SOC)\b/ },
  world: { scripts: 'world-history-books', dir: 'world_history', ap: null },
  modern: { scripts: 'modern-world-history-books', dir: 'modern_world_history', ap: /\b(ENV|CDI|GOV|ECN|SIO|TEC)\b/ }
};
// [paragraphs min, max, words min, words max]
const TARGETS = {
  world: { standard: [3, 3, 250, 300], honors: [4, 4, 350, 450], advanced: [5, 5, 500, 650] },
  modern: { standard: [3, 4, 280, 350], honors: [4, 5, 400, 520], advanced: [5, 6, 550, 720] },
  us: { standard: [3, 4, 300, 400], honors: [5, 5, 500, 620], advanced: [6, 7, 650, 850] }
};
const [book, unitsArg, ...flags] = process.argv.slice(2);
const chFlag = flags.find((f) => f.startsWith('--chapter='));
const chapterFilter = chFlag ? Number(chFlag.split('=')[1]) : null;
if (!BOOKS[book]) { console.error('book must be us|world|modern'); process.exit(2); }
const unitFilter = unitsArg && !unitsArg.startsWith('--') ? unitsArg.split(',').map(Number) : null;
const strict = flags.includes('--strict') || unitsArg === '--strict';
const root = join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'textbooks', 'history', BOOKS[book].dir);
const strip = (s) => s.replace(/\*\*/g, '').replace(/\*/g, '').replace(/^(## |> )/, '');
let problems = 0, sections = 0, withProse = 0;
for (const track of ['standard', 'honors', 'advanced']) {
  const file = join(root, track, 'textbook.json');
  if (!existsSync(file)) continue;
  const tb = JSON.parse(readFileSync(file, 'utf8'));
  const proseMap = loadProse(join('scripts', BOOKS[book].scripts), track);
  for (const unit of tb.units) {
    const uNum = unit.unitNumber ?? Number(String(unit.id).replace(/\D/g, ''));
    if (unitFilter && !unitFilter.includes(uNum)) continue;
    for (const ch of unit.chapters) for (const sec of ch.sections) {
      if (chapterFilter && ch.chapterNumber !== chapterFilter) continue;
      sections++;
      const where = `${track} ${sec.sectionNumber}`;
      const paras = proseMap[sec.sectionNumber];
      if (!paras) { if (strict) { console.log(`MISSING  ${where}`); problems++; } continue; }
      withProse++;
      const body = paras.filter((p) => !p.startsWith('## '));
      const words = body.map(strip).join(' ').split(/\s+/).filter(Boolean).length;
      const [pMin, pMax, wMin, wMax] = TARGETS[book][track];
      const notes = [];
      const realParas = body.filter((p) => !p.startsWith('> ')).length + body.filter((p) => p.startsWith('> ')).length;
      if (realParas < pMin || realParas > pMax + 1) notes.push(`paragraphs ${realParas} (want ${pMin}-${pMax})`);
      if (words < wMin * 0.9 || words > wMax * 1.15) notes.push(`words ${words} (want ${wMin}-${wMax})`);
      const all = paras.join('\n');
      if ((all.match(/\*\*/g) || []).length % 2) notes.push('unbalanced **');
      if (!body.some((p) => p.startsWith('> '))) notes.push('no "> " Competing Viewpoints callout');
      const bolded = new Set((all.match(/\*\*([^*]+)\*\*/g) || []).map((m) => m.slice(2, -2).toLowerCase()));
      const lowerAll = strip(all).toLowerCase();
      const vocabTerms = sec.vocab.map((v) => v.term);
      const hit = vocabTerms.filter((t) => [...bolded].some((b) => b.includes(t.toLowerCase().replace(/\s*\(.*?\)\s*/g, '').trim()) || t.toLowerCase().includes(b)));
      const present = vocabTerms.filter((t) => lowerAll.includes(t.toLowerCase().replace(/\s*\(.*?\)\s*/g, '').trim()));
      if (hit.length < Math.min(present.length, vocabTerms.length) * 0.5) notes.push(`vocab bolded ${hit.length}/${vocabTerms.length}`);
      if (BOOKS[book].ap && BOOKS[book].ap.test(all)) notes.push('AP theme code');
      if (/\b(I|you|your)\b/.test(strip(all)) && /\b(you|your)\b/i.test(strip(all))) notes.push('second person');
      console.log(`${notes.length ? 'WARN ' : 'ok   '} ${where} paras=${paras.length} words=${words} bold=${bolded.size}/${vocabTerms.length}${notes.length ? '  -> ' + notes.join('; ') : ''}`);
      if (notes.length) problems++;
    }
  }
}
console.log(`\nSections: ${sections}; with prose: ${withProse}; flagged: ${problems}`);
process.exit(0);

