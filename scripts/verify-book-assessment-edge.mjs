import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';

const root = process.cwd();
const validatorPath = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'agents', 'bookAssessmentAgent', 'validator.js');
const indexPath = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'agents', 'bookAssessmentAgent', 'index.js');
const localLLMPath = path.join(root, 'src', 'services', 'localLLM.js');

const { loadUnitText, SECTION_IDS } = await import(pathToFileURL(validatorPath).href);
const { generateBookAssessment } = await import(pathToFileURL(indexPath).href);
const { setAIMode } = await import(pathToFileURL(localLLMPath).href);

const book = JSON.parse(await fs.readFile(path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books', 'romeo_and_juliet.json'), 'utf8'));
const units = book.units.slice(0, 3);
for (const u of units) await loadUnitText(u);

let failures = 0;
function fail(msg) { console.log('FAIL:', msg); failures++; }

async function runCase(name, opts) {
  const progress = [];
  let result;
  try {
    result = await generateBookAssessment({
      bookTitle: book.title,
      units,
      checkedUnitIds: opts.checkedUnitIds || [units[0].unitId],
      itemCounts: opts.itemCounts || {},
      tierMix: opts.tierMix || { standard: 100, honors: 0, advanced: 0 },
      mcqChoices: opts.mcqChoices || 4,
      seed: 1,
      onStatus: () => {},
      onProgress: (pct) => progress.push(pct),
      signal: null
    });
  } catch (e) {
    fail(`${name}: threw ${e?.message}`); return;
  }
  // verify counts
  for (const t of SECTION_IDS) {
    const want = opts.itemCounts?.[t] || 0;
    const got = (result.itemsBySection?.[t] || []).length;
    if (got !== want) fail(`${name}: ${t} want ${want} got ${got}`);
  }
  // progress monotonic & ends 100
  if (progress.length === 0 || progress[progress.length-1] !== 100) fail(`${name}: progress last=${progress[progress.length-1]}`);
  for (let i=1;i<progress.length;i++) if (progress[i] < progress[i-1]) { fail(`${name}: progress not monotonic ${progress[i-1]}->${progress[i]}`); break; }
  // items have key/tier
  for (const t of SECTION_IDS) {
    for (const item of (result.itemsBySection?.[t]||[])) {
      if (!item.key) fail(`${name}: ${t} missing key`);
      if (!item.tier) fail(`${name}: ${t} missing tier`);
    }
  }
  console.log(`OK: ${name} (progress ${progress[0]}..${progress[progress.length-1]}, ${progress.length} steps)`);
}

// local mode
setAIMode('local');
await runCase('single mcq x1', { itemCounts: { mcq: 1 } });
await runCase('all types x1', { itemCounts: Object.fromEntries(SECTION_IDS.map(t=>[t,1])) });
await runCase('mcq x5 tf x3 frq-ish short x2', { itemCounts: { mcq: 5, true_false: 3, short_answer: 2 } });
await runCase('zero items (all off)', { itemCounts: {} });
await runCase('multi-unit 2 units, mcq x4', { checkedUnitIds: [units[0].unitId, units[1].unitId], itemCounts: { mcq: 4 } });
await runCase('mcq choices 5', { itemCounts: { mcq: 2 }, mcqChoices: 5 });

// offline mode
setAIMode('offline');
await runCase('offline: all types x1', { itemCounts: Object.fromEntries(SECTION_IDS.map(t=>[t,1])) });
await runCase('offline: mcq x3 essay x2', { itemCounts: { mcq: 3, essay_prompt: 2 } });
setAIMode('local');

console.log(failures === 0 ? '\nALL EDGE CASES OK' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
