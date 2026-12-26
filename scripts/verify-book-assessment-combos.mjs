import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';

const root = process.cwd();
const validatorPath = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'agents', 'bookAssessmentAgent', 'validator.js');
const indexPath = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'agents', 'bookAssessmentAgent', 'index.js');

const { loadUnitText, SECTION_IDS } = await import(pathToFileURL(validatorPath).href);
const { generateBookAssessment } = await import(pathToFileURL(indexPath).href);

const book = JSON.parse(await fs.readFile(path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books', 'romeo_and_juliet.json'), 'utf8'));
const unit = book.units.find(u => u.unitId === 'act-1-scene-1');
await loadUnitText(unit);

const combos = [
  { mcq: 2, short_answer: 1 },
  { mcq: 1, true_false: 1, matching: 1 },
  { fill_in_blank: 2, passage_quote_id: 1, essay_prompt: 1 },
  { mcq: 1, short_answer: 1, true_false: 1, matching: 1, fill_in_blank: 1, passage_quote_id: 1, essay_prompt: 1 },
  { mcq: 3, essay_prompt: 2 },
];

let allOk = true;
for (const combo of combos) {
  const itemCounts = {};
  SECTION_IDS.forEach(t => { itemCounts[t] = combo[t] || 0; });
  const progress = [];
  const result = await generateBookAssessment({
    bookTitle: book.title,
    units: [unit],
    checkedUnitIds: [unit.unitId],
    itemCounts,
    tierMix: { standard: 50, honors: 25, advanced: 25 },
    mcqChoices: 4,
    seed: 1,
    onStatus: () => {},
    onProgress: (pct) => progress.push(pct)
  });
  // verify counts
  for (const t of SECTION_IDS) {
    const want = combo[t] || 0;
    const got = (result.itemsBySection?.[t] || []).length;
    if (want > 0 && got !== want) { console.log('COUNT MISMATCH', t, 'want', want, 'got', got); allOk = false; }
    if (want === 0 && got !== 0) { console.log('UNEXPECTED ITEMS', t, got); allOk = false; }
  }
  const lastProgress = progress[progress.length - 1];
  if (lastProgress !== 100) { console.log('PROGRESS NOT 100', lastProgress); allOk = false; }
  const types = Object.keys(combo).join(',');
  console.log(`combo [${types}] -> progress last=${lastProgress}% source=${result.source}`);
}

console.log(allOk ? 'ALL COMBOS OK' : 'FAILURES PRESENT');
process.exit(allOk ? 0 : 1);
