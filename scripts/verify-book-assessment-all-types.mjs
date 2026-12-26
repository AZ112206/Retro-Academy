import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
const root = process.cwd();
const validatorPath = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'agents', 'bookAssessmentAgent', 'validator.js');
const indexPath = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'agents', 'bookAssessmentAgent', 'index.js');
const { loadUnitText } = await import(pathToFileURL(validatorPath).href);
const { generateBookAssessment, SECTION_IDS } = await import(pathToFileURL(indexPath).href);
const types = ['mcq', 'short_answer', 'true_false', 'matching', 'fill_in_blank', 'passage_quote_id', 'essay_prompt'];
const book = JSON.parse(await fs.readFile(path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books', 'romeo_and_juliet.json'), 'utf8'));
const unit = book.units.find(u => u.unitId === 'act-1-scene-1');
await loadUnitText(unit);
const itemCounts = {};
types.forEach(t => { itemCounts[t] = 1; });
const result = await generateBookAssessment({
  bookTitle: book.title,
  units: [unit],
  checkedUnitIds: [unit.unitId],
  itemCounts,
  tierMix: { standard: 33, honors: 33, advanced: 34 },
  mcqChoices: 4,
  seed: 1,
  onStatus: () => {}
});

function preview(value, max = 60) {
  const s = String(value ?? '').replace(/\s+/g, ' ').trim();
  return s.length > max ? s.slice(0, max) + '...' : s;
}
function teacherKey(item, type) {
  if (!item) return '';
  switch (type) {
    case 'mcq': return `ans=${item.answer} :: ${item.rationale || ''}`;
    case 'short_answer': return `${item.answer || ''}${Array.isArray(item.keyPoints) && item.keyPoints.length ? ' | kp: ' + item.keyPoints.join('; ') : ''}`;
    case 'true_false': return `${item.answer} :: ${item.justification || ''}`;
    case 'matching': return `ans=${item.answer} :: ${item.definition || ''}`;
    case 'fill_in_blank': return item.answer || '';
    case 'passage_quote_id': return item.answer || '';
    case 'essay_prompt': return item.answer || '';
    default: return item.answer || '';
  }
}
function questionPreview(item, type) {
  if (!item) return '';
  if (type === 'passage_quote_id') return item.quote ? preview(item.quote, 50) + ' | ' + preview(item.prompt, 40) : preview(item.prompt, 60);
  return preview(item.prompt, 60);
}

console.log('type'.padEnd(20), '|', 'source'.padEnd(8), '|', 'question preview'.padEnd(62), '|', 'teacher key preview');
console.log('-'.repeat(20 + 3 + 8 + 3 + 62 + 3 + 60));
for (const type of types) {
  const items = result.itemsBySection?.[type] || [];
  const item = items[0] || null;
  const src = result.sourceByType?.[type] || (item ? 'llm' : 'fallback');
  console.log(
    type.padEnd(20), '|', src.padEnd(8), '|', questionPreview(item, type).padEnd(62), '|', preview(teacherKey(item, type), 60)
  );
}
console.log('\nGlobal source:', result.source, '| reason:', result.reason, '| error:', result.error);