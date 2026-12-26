import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const booksDir = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books');

const validatorPath = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'agents', 'bookAssessmentAgent', 'validator.js');
const indexPath = path.join(root, 'src', 'Game play', 'High School game play', 'Main console', 'studio', 'agents', 'bookAssessmentAgent', 'index.js');

import { pathToFileURL } from 'node:url';
const { loadUnitText } = await import(pathToFileURL(validatorPath).href);
const { generateBookAssessment } = await import(pathToFileURL(indexPath).href);

const files = (await fs.readdir(booksDir)).filter((f) => f.endsWith('.json')).sort();

const rows = [];
for (const file of files) {
  const bookId = file.replace(/\.json$/, '');
  let book;
  try {
    book = JSON.parse(await fs.readFile(path.join(booksDir, file), 'utf8'));
  } catch (e) {
    rows.push({ book: bookId, chars: 0, source: 'error', q1: `read error: ${e.message}` });
    continue;
  }
  const units = Array.isArray(book.units) ? book.units : [];
  const unit = units[0];
  if (!unit) {
    rows.push({ book: bookId, chars: 0, source: 'no-units', q1: 'no units' });
    continue;
  }
  const text = await loadUnitText(unit);
  const chars = String(text || '').trim().length;
  let source = 'fallback';
  let q1 = '';
  try {
    const result = await generateBookAssessment({
      bookTitle: book.title || bookId,
      units: [unit],
      checkedUnitIds: [unit.unitId],
      itemCounts: { mcq: 1 },
      tierMix: { standard: 100, honors: 0, advanced: 0 },
      mcqChoices: 4,
      seed: 1,
      onStatus: () => {}
    });
    source = result?.source || 'fallback';
    const items = result?.itemsBySection?.mcq || [];
    q1 = items[0]?.prompt || items[0]?.question || '(none)';
    if (result?.reason) q1 = `${q1}  [reason: ${result.reason}]`;
  } catch (e) {
    source = 'error';
    q1 = `gen error: ${e.message}`;
  }
  rows.push({ book: bookId, chars, source, q1: String(q1).slice(0, 90) });
}

// print table
const bookW = Math.max(12, ...rows.map((r) => r.book.length));
const srcW = 12;
console.log(`${'book'.padEnd(bookW)} | ${'chars'.padStart(6)} | ${'source'.padEnd(srcW)} | sample Q1`);
console.log('-'.repeat(bookW + 6 + srcW + 4 + 90));
for (const r of rows) {
  console.log(`${r.book.padEnd(bookW)} | ${String(r.chars).padStart(6)} | ${r.source.padEnd(srcW)} | ${r.q1}`);
}
console.log('\nTotal books:', rows.length);
console.log('Any zero-char:', rows.filter((r) => r.chars === 0).map((r) => r.book).join(', ') || 'none');
console.log('Any fallback/error:', rows.filter((r) => r.source !== 'llm').map((r) => `${r.book}(${r.source})`).join(', ') || 'none');
