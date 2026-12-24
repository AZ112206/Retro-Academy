#!/usr/bin/env node
// scripts/fetch-book-texts.mjs
// Fetches verified Project Gutenberg plain-text editions for the 4 Grade 9
// Book Closet books, strips the Gutenberg license header/footer, splits each
// into unit-level text files matching book_closet/books/<book_id>.json, and
// writes clean .txt files to public/book_closet/texts/<book_id>/<unit_id>.txt.
//
// Usage: node scripts/fetch-book-texts.mjs

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const OUT_BASE = path.join(ROOT, 'public', 'book_closet', 'texts');

const SOURCES = {
  poe_volume2: 'https://www.gutenberg.org/cache/epub/2148/pg2148.txt',
  poe_cask: 'https://www.gutenberg.org/cache/epub/1063/pg1063.txt',
  poe_raven: 'https://www.gutenberg.org/cache/epub/1065/pg1065.txt',
  odyssey: 'https://www.gutenberg.org/cache/epub/1727/pg1727.txt',
  romeo_juliet: 'https://www.gutenberg.org/cache/epub/1513/pg1513.txt',
  jekyll_hyde: 'https://www.gutenberg.org/cache/epub/43/pg43.txt'
};

async function fetchText(url) {
  console.log(`Fetching ${url} ...`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

function stripGutenberg(raw) {
  let text = raw;
  const startMarker = /\*{3}\s*START OF THE PROJECT GUTENBERG EBOOK/i;
  const endMarker = /\*{3}\s*END OF THE PROJECT GUTENBERG EBOOK/i;
  const startMatch = text.match(startMarker);
  const endMatch = text.match(endMarker);
  if (startMatch) text = text.slice(startMatch.index + startMatch[0].length);
  if (endMatch) text = text.slice(0, text.indexOf(endMatch[0]));
  return text.trim() + '\n';
}

function splitByMarker(text, markerRegex) {
  const lines = text.split('\n');
  const sections = [];
  let currentKey = null;
  let currentBody = [];
  for (const line of lines) {
    const m = line.match(markerRegex);
    if (m) {
      if (currentKey !== null) {
        sections.push({ key: currentKey, body: currentBody.join('\n').trim() });
      }
      currentKey = (m[1] || m[0]).trim();
      currentBody = [];
    } else if (currentKey !== null) {
      currentBody.push(line);
    }
  }
  if (currentKey !== null) {
    sections.push({ key: currentKey, body: currentBody.join('\n').trim() });
  }
  return sections;
}

function norm(s) {
  return String(s).trim().toUpperCase().replace(/[\u2018\u2019']/g, "'");
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function writeUnit(bookId, unitId, content) {
  const dir = path.join(OUT_BASE, bookId);
  await ensureDir(dir);
  const file = path.join(dir, `${unitId}.txt`);
  await fs.writeFile(file, content, 'utf8');
  console.log(`  wrote ${path.relative(ROOT, file)} (${content.length} chars)`);
}

// ---------- Poe ----------
async function processPoe() {
  console.log('\n=== Poe ===');
  const bookId = 'edgar_allan_poe_stories';

  // Cask of Amontillado
  const caskRaw = await fetchText(SOURCES.poe_cask);
  await writeUnit(bookId, 'cask-amontillado', stripGutenberg(caskRaw));

  // The Raven
  const ravenRaw = await fetchText(SOURCES.poe_raven);
  await writeUnit(bookId, 'the-raven', stripGutenberg(ravenRaw));

  // Tell-Tale Heart: extract from Volume 2 (stripped text)
  const vol2Raw = await fetchText(SOURCES.poe_volume2);
  const vol2Text = stripGutenberg(vol2Raw);
  const vol2Lines = vol2Text.split('\n');
  // Find start line "THE TELL-TALE HEART." and end at "BERENICE"
  // Find the LAST occurrence (body, not TOC)
  let startIdx = -1;
  for (let i = 0; i < vol2Lines.length; i++) {
    if (norm(vol2Lines[i]) === "THE TELL-TALE HEART.") startIdx = i;
  }
  let endIdx = -1;
  for (let i = startIdx + 1; i < vol2Lines.length; i++) {
    if (norm(vol2Lines[i]) === "BERENICE") { endIdx = i; break; }
  }
  if (startIdx === -1) {
    console.warn('  Tell-Tale Heart start marker not found');
    return;
  }
  const slice = vol2Lines.slice(startIdx, endIdx === -1 ? vol2Lines.length : endIdx).join('\n').trim();
  await writeUnit(bookId, 'tell-tale-heart', slice + '\n');
}

// ---------- Odyssey ----------
async function processOdyssey() {
  console.log('\n=== Odyssey ===');
  const bookId = 'the_odyssey';
  const raw = await fetchText(SOURCES.odyssey);
  const text = stripGutenberg(raw);

  const sections = splitByMarker(text, /^BOOK ([IVXLCDM]+)\s*$/m);
  const byRoman = new Map(sections.map((s) => [s.key.trim(), s.body]));

  const groups = [
    { unitId: 'telemachy', romans: ['I','II','III','IV'] },
    { unitId: 'lotus-cyclops', romans: ['V','VI','VII','VIII','IX','X'] },
    { unitId: 'circe-underworld', romans: ['X','XI','XII'] },
    { unitId: 'sirens-scylla', romans: ['XII','XIII','XIV','XV','XVI'] },
    { unitId: 'return-ithaca', romans: ['XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV'] }
  ];

  for (const g of groups) {
    const bodies = g.romans
      .map((r) => byRoman.get(r))
      .filter(Boolean)
      .map((b, i) => `BOOK ${g.romans[i]}\n\n${b}`);
    await writeUnit(bookId, g.unitId, bodies.join('\n\n\n') + '\n');
  }
}

// ---------- Romeo and Juliet ----------
async function processRomeoJuliet() {
  console.log('\n=== Romeo and Juliet ===');
  const bookId = 'romeo_and_juliet';
  const raw = await fetchText(SOURCES.romeo_juliet);
  const text = stripGutenberg(raw);

  const sections = splitByMarker(text, /^ACT (I{1,3}V?I{0,3}|V|X{0,2}I{0,3})\s*$/m);
  const byAct = new Map(sections.map((s) => [s.key.trim(), s.body]));

  const actMap = { 'act-1': 'I', 'act-2': 'II', 'act-3': 'III', 'act-4': 'IV', 'act-5': 'V' };
  for (const [unitId, roman] of Object.entries(actMap)) {
    const body = byAct.get(roman);
    if (body) {
      await writeUnit(bookId, unitId, `ACT ${roman}\n\n${body}\n`);
    } else {
      console.warn(`  Act ${roman} not found`);
    }
  }
}

// ---------- Jekyll and Hyde ----------
async function processJekyllHyde() {
  console.log('\n=== Jekyll and Hyde ===');
  const bookId = 'jekyll_and_hyde';
  const raw = await fetchText(SOURCES.jekyll_hyde);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');

  const chapterTitles = [
    'STORY OF THE DOOR',
    'SEARCH FOR MR. HYDE',
    "DR. JEKYLL WAS QUITE AT EASE",
    'THE CAREW MURDER CASE',
    'INCIDENT OF THE LETTER',
    'INCIDENT OF DR. LANYON',
    'INCIDENT AT THE WINDOW',
    'THE LAST NIGHT',
    'DR. LANYON\u2019S NARRATIVE',
    'HENRY JEKYLL\u2019S FULL STATEMENT OF THE CASE'
  ];
  const normTitles = chapterTitles.map(norm);

  // Find positions of each chapter title in the body.
  // The TOC at the top lists all titles, so we take the LAST occurrence of each.
  const positions = [];
  for (let i = 0; i < lines.length; i++) {
    const t = norm(lines[i]);
    const idx = normTitles.indexOf(t);
    if (idx !== -1) {
      positions.push({ index: i, title: chapterTitles[idx] });
    }
  }
  // Keep the last occurrence of each title (body, not TOC)
  const lastByTitle = new Map();
  for (const p of positions) {
    lastByTitle.set(p.title, p);
  }
  const uniquePositions = Array.from(lastByTitle.values()).sort((a, b) => a.index - b.index);

  const units = [
    { unitId: 'ch-1-3', chapters: ['STORY OF THE DOOR', 'SEARCH FOR MR. HYDE', "DR. JEKYLL WAS QUITE AT EASE"] },
    { unitId: 'ch-4-5', chapters: ['THE CAREW MURDER CASE', 'INCIDENT OF THE LETTER'] },
    { unitId: 'ch-6-8', chapters: ['INCIDENT OF DR. LANYON', 'INCIDENT AT THE WINDOW', 'THE LAST NIGHT'] },
    { unitId: 'ch-9-10', chapters: ["DR. LANYON'S NARRATIVE", 'HENRY JEKYLL\u2019S FULL STATEMENT OF THE CASE'] }
  ];

  for (const u of units) {
    const chapterBodies = [];
    for (const chTitle of u.chapters) {
      const pos = uniquePositions.find((p) => norm(p.title) === norm(chTitle));
      if (!pos) { console.warn(`  Chapter not found: ${chTitle}`); continue; }
      const nextPos = uniquePositions.find((p) => p.index > pos.index);
      const endIdx = nextPos ? nextPos.index : lines.length;
      const body = lines.slice(pos.index, endIdx).join('\n').trim();
      chapterBodies.push(body);
    }
    await writeUnit(bookId, u.unitId, chapterBodies.join('\n\n\n') + '\n');
  }
}

async function main() {
  console.log('Fetching Book Closet texts...');
  await ensureDir(OUT_BASE);
  await processPoe();
  await processOdyssey();
  await processRomeoJuliet();
  await processJekyllHyde();
  console.log('\nDone. Text files written to public/book_closet/texts/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
