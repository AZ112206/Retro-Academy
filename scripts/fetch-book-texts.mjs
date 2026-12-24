#!/usr/bin/env node
// scripts/fetch-book-texts.mjs
// Fetches verified Project Gutenberg plain-text editions for the Book Closet
// books (Grade 9 + Grade 10), strips the Gutenberg license header/footer,
// splits each into unit-level text files matching book_closet/books/<book_id>.json,
// and writes clean .txt files to public/book_closet/texts/<book_id>/<unit_id>.txt.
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
  jekyll_hyde: 'https://www.gutenberg.org/cache/epub/43/pg43.txt',
  sophocles: 'https://www.gutenberg.org/cache/epub/31/pg31.txt',
  macbeth: 'https://www.gutenberg.org/cache/epub/1533/pg1533.txt',
  frankenstein: 'https://www.gutenberg.org/cache/epub/84/pg84.txt',
  great_expectations: 'https://www.gutenberg.org/cache/epub/1400/pg1400.txt'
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

  const caskRaw = await fetchText(SOURCES.poe_cask);
  await writeUnit(bookId, 'cask-amontillado', stripGutenberg(caskRaw));

  const ravenRaw = await fetchText(SOURCES.poe_raven);
  await writeUnit(bookId, 'the-raven', stripGutenberg(ravenRaw));

  const vol2Raw = await fetchText(SOURCES.poe_volume2);
  const vol2Text = stripGutenberg(vol2Raw);
  const vol2Lines = vol2Text.split('\n');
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

// ---------- Odyssey (individual books) ----------
async function processOdyssey() {
  console.log('\n=== Odyssey ===');
  const bookId = 'the_odyssey';
  const raw = await fetchText(SOURCES.odyssey);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');

  // Find "BOOK [Roman]" markers (last occurrence to skip TOC)
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].trim().match(/^BOOK ([IVXLCDM]+)$/);
    if (m) markers.push({ index: i, roman: m[1] });
  }
  // Keep last occurrence of each book number
  const lastByRoman = new Map();
  for (const m of markers) {
    lastByRoman.set(m.roman, m);
  }
  const uniqueBooks = Array.from(lastByRoman.values()).sort((a, b) => a.index - b.index);

  // Convert roman to number
  function romanToNum(r) {
    const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0, prev = 0;
    for (let i = r.length - 1; i >= 0; i--) {
      const v = map[r[i]] || 0;
      if (v < prev) total -= v; else total += v;
      prev = v;
    }
    return total;
  }

  for (let i = 0; i < uniqueBooks.length; i++) {
    const cur = uniqueBooks[i];
    const next = uniqueBooks[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    const num = romanToNum(cur.roman);
    await writeUnit(bookId, `book-${num}`, body + '\n');
  }
}

// ---------- Romeo and Juliet (individual scenes) ----------
async function processRomeoJuliet() {
  console.log('\n=== Romeo and Juliet ===');
  const bookId = 'romeo_and_juliet';
  const raw = await fetchText(SOURCES.romeo_juliet);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');

  // Find ACT and SCENE markers (last occurrence to skip TOC)
  const actMarkers = [];
  const sceneMarkers = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    const actM = t.match(/^ACT ([IVXLCDM]+)$/);
    if (actM) { actMarkers.push({ index: i, roman: actM[1] }); continue; }
    const sceneM = t.match(/^SCENE ([IVXLCDM]+)\./);
    if (sceneM) { sceneMarkers.push({ index: i, roman: sceneM[1] }); }
  }

  // Keep last occurrence of each scene marker (body, not TOC)
  // We need to track which act each scene belongs to
  // First, determine act boundaries
  const lastActMarkers = new Map();
  for (const m of actMarkers) lastActMarkers.set(m.roman, m);
  const uniqueActs = Array.from(lastActMarkers.values()).sort((a, b) => a.index - b.index);

  // For scenes, keep last occurrence of each (index, act) combo
  // Actually, scenes repeat roman numerals across acts (Scene I in each act)
  // So we need to track by (act, scene) position
  // Strategy: iterate through lines, track current act, collect scene positions
  let currentAct = null;
  const scenes = []; // { actNum, sceneNum, index }
  const actNumMap = { I: 1, II: 2, III: 3, IV: 4, V: 5 };
  const romanToNum = (r) => {
    const map = { I: 1, V: 5, X: 10, L: 50 };
    let total = 0, prev = 0;
    for (let i = r.length - 1; i >= 0; i--) {
      const v = map[r[i]] || 0;
      if (v < prev) total -= v; else total += v;
      prev = v;
    }
    return total;
  };

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    const actM = t.match(/^ACT ([IVXLCDM]+)$/);
    if (actM) { currentAct = romanToNum(actM[1]); continue; }
    const sceneM = t.match(/^SCENE ([IVXLCDM]+)\./);
    if (sceneM && currentAct !== null) {
      // Only take body occurrences (after TOC). We'll filter later.
      scenes.push({ actNum: currentAct, sceneNum: romanToNum(sceneM[1]), index: i, line: t });
    }
  }

  // Remove TOC duplicates: keep last occurrence of each (act, scene) combo
  const lastByScene = new Map();
  for (const s of scenes) {
    lastByScene.set(`${s.actNum}-${s.sceneNum}`, s);
  }
  const uniqueScenes = Array.from(lastByScene.values()).sort((a, b) => a.index - b.index);

  for (let i = 0; i < uniqueScenes.length; i++) {
    const cur = uniqueScenes[i];
    const next = uniqueScenes[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    const unitId = `act-${cur.actNum}-scene-${cur.sceneNum}`;
    await writeUnit(bookId, unitId, body + '\n');
  }
}

// ---------- Jekyll and Hyde (individual chapters) ----------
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

  const positions = [];
  for (let i = 0; i < lines.length; i++) {
    const t = norm(lines[i]);
    const idx = normTitles.indexOf(t);
    if (idx !== -1) {
      positions.push({ index: i, title: chapterTitles[idx] });
    }
  }
  const lastByTitle = new Map();
  for (const p of positions) {
    lastByTitle.set(p.title, p);
  }
  const uniquePositions = Array.from(lastByTitle.values()).sort((a, b) => a.index - b.index);

  for (let i = 0; i < uniquePositions.length; i++) {
    const cur = uniquePositions[i];
    const next = uniquePositions[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    const chapterNum = i + 1;
    await writeUnit(bookId, `chapter-${chapterNum}`, body + '\n');
  }
}

// ---------- Antigone (keep as scenes) ----------
async function processAntigone() {
  console.log('\n=== Antigone ===');
  const bookId = 'antigone';
  const raw = await fetchText(SOURCES.sophocles);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');

  let dramatisCount = 0;
  let antigoneStart = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() === 'DRAMATIS PERSONAE') {
      dramatisCount++;
      if (dramatisCount === 3) {
        for (let j = i + 1; j < lines.length; j++) {
          if (lines[j].trim() === 'ANTIGONE') { antigoneStart = j; break; }
        }
        break;
      }
    }
  }
  if (antigoneStart === -1) {
    console.warn('  Antigone play start not found');
    return;
  }
  const playLines = lines.slice(antigoneStart);

  const enterCreonIdx = playLines.findIndex((l) => l.trim() === '[Enter CREON]');
  const enterIsmeneIdx = playLines.findIndex((l) => l.trim() === '[Enter ISMENE]');
  const exitAntigoneIdx = playLines.findIndex((l) => l.trim() === '[Exit ANTIGONE]');

  const prologue = playLines.slice(0, enterCreonIdx >= 0 ? enterCreonIdx : playLines.length).join('\n').trim();
  const scene12 = (enterCreonIdx >= 0 && enterIsmeneIdx >= 0)
    ? playLines.slice(enterCreonIdx, enterIsmeneIdx).join('\n').trim()
    : '';
  const scene34 = (enterIsmeneIdx >= 0 && exitAntigoneIdx >= 0)
    ? playLines.slice(enterIsmeneIdx, exitAntigoneIdx).join('\n').trim()
    : '';
  const scene5Exodos = (exitAntigoneIdx >= 0)
    ? playLines.slice(exitAntigoneIdx).join('\n').trim()
    : '';

  if (prologue) await writeUnit(bookId, 'prologue-parodos', prologue + '\n');
  if (scene12) await writeUnit(bookId, 'scene-1-2', scene12 + '\n');
  if (scene34) await writeUnit(bookId, 'scene-3-4', scene34 + '\n');
  if (scene5Exodos) await writeUnit(bookId, 'scene-5-exodos', scene5Exodos + '\n');
}

// ---------- Macbeth (individual scenes) ----------
async function processMacbeth() {
  console.log('\n=== Macbeth ===');
  const bookId = 'macbeth';
  const raw = await fetchText(SOURCES.macbeth);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');

  const romanToNum = (r) => {
    const map = { I: 1, V: 5, X: 10, L: 50 };
    let total = 0, prev = 0;
    for (let i = r.length - 1; i >= 0; i--) {
      const v = map[r[i]] || 0;
      if (v < prev) total -= v; else total += v;
      prev = v;
    }
    return total;
  };

  // Track current act, collect scene positions (last occurrence = body)
  let currentAct = null;
  const scenes = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    const actM = t.match(/^ACT ([IVXLCDM]+)$/);
    if (actM) { currentAct = romanToNum(actM[1]); continue; }
    const sceneM = t.match(/^SCENE ([IVXLCDM]+)\./);
    if (sceneM && currentAct !== null) {
      scenes.push({ actNum: currentAct, sceneNum: romanToNum(sceneM[1]), index: i });
    }
  }

  // Keep last occurrence of each (act, scene) combo
  const lastByScene = new Map();
  for (const s of scenes) {
    lastByScene.set(`${s.actNum}-${s.sceneNum}`, s);
  }
  const uniqueScenes = Array.from(lastByScene.values()).sort((a, b) => a.index - b.index);

  for (let i = 0; i < uniqueScenes.length; i++) {
    const cur = uniqueScenes[i];
    const next = uniqueScenes[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    const unitId = `act-${cur.actNum}-scene-${cur.sceneNum}`;
    await writeUnit(bookId, unitId, body + '\n');
  }
}

// ---------- Frankenstein (individual letters + chapters) ----------
async function processFrankenstein() {
  console.log('\n=== Frankenstein ===');
  const bookId = 'frankenstein';
  const raw = await fetchText(SOURCES.frankenstein);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');

  const markerRegex = /^(Letter|Chapter) (\d+)$/;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].trim().match(markerRegex);
    if (m) {
      markers.push({ index: i, kind: m[1], num: parseInt(m[2], 10) });
    }
  }
  // Keep last occurrence of each marker
  const lastByKey = new Map();
  for (const m of markers) {
    lastByKey.set(`${m.kind} ${m.num}`, m);
  }
  const uniqueMarkers = Array.from(lastByKey.values()).sort((a, b) => a.index - b.index);

  for (let i = 0; i < uniqueMarkers.length; i++) {
    const cur = uniqueMarkers[i];
    const next = uniqueMarkers[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    const kind = cur.kind.toLowerCase();
    const unitId = `${kind}-${cur.num}`;
    await writeUnit(bookId, unitId, body + '\n');
  }
}

// ---------- Great Expectations (individual chapters) ----------
function romanToNumber(roman) {
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0, prev = 0;
  for (let i = roman.length - 1; i >= 0; i--) {
    const val = map[roman[i]] || 0;
    if (val < prev) total -= val; else total += val;
    prev = val;
  }
  return total;
}

async function processGreatExpectations() {
  console.log('\n=== Great Expectations ===');
  const bookId = 'great_expectations';
  const raw = await fetchText(SOURCES.great_expectations);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');

  const markerRegex = /^Chapter ([IVXLC]+)\.$/;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].trim().match(markerRegex);
    if (m) {
      markers.push({ index: i, roman: m[1], num: romanToNumber(m[1]) });
    }
  }
  // Keep last occurrence of each chapter
  const lastByChap = new Map();
  for (const m of markers) {
    lastByChap.set(m.num, m);
  }
  const uniqueChapters = Array.from(lastByChap.values()).sort((a, b) => a.num - b.num);

  for (let i = 0; i < uniqueChapters.length; i++) {
    const cur = uniqueChapters[i];
    const next = uniqueChapters[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    await writeUnit(bookId, `chapter-${cur.num}`, body + '\n');
  }
}

async function main() {
  console.log('Fetching Book Closet texts...');
  await ensureDir(OUT_BASE);
  await processPoe();
  await processOdyssey();
  await processRomeoJuliet();
  await processJekyllHyde();
  await processAntigone();
  await processMacbeth();
  await processFrankenstein();
  await processGreatExpectations();
  console.log('\nDone. Text files written to public/book_closet/texts/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
