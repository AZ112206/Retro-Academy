#!/usr/bin/env node
// scripts/fetch-book-texts.mjs
// Fetches verified Project Gutenberg plain-text editions for the Book Closet
// books (Grade 9 + Grade 10 + Grade 11), strips the Gutenberg license header/footer,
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
  great_expectations: 'https://www.gutenberg.org/cache/epub/1400/pg1400.txt',
  frederick_douglass: 'https://www.gutenberg.org/cache/epub/23/pg23.txt',
  ethan_frome: 'https://www.gutenberg.org/cache/epub/4517/pg4517.txt',
  the_great_gatsby: 'https://www.gutenberg.org/cache/epub/64317/pg64317.txt',
  the_scarlet_letter: 'https://www.gutenberg.org/cache/epub/33/pg33.txt',
  importance_of_being_earnest: 'https://www.gutenberg.org/cache/epub/844/pg844.txt',
  pride_and_prejudice: 'https://www.gutenberg.org/cache/epub/1342/pg1342.txt',
  hamlet: 'https://www.gutenberg.org/cache/epub/1524/pg1524.txt',
  as_i_lay_dying: 'https://www.fadedpage.com/books/20171024/20171024.txt'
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

function romanToNum(roman) {
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0, prev = 0;
  for (let i = roman.length - 1; i >= 0; i--) {
    const v = map[roman[i]] || 0;
    if (v < prev) total -= v; else total += v;
    prev = v;
  }
  return total;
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
  if (startIdx === -1) { console.warn('  Tell-Tale Heart start marker not found'); return; }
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
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].trim().match(/^BOOK ([IVXLCDM]+)$/);
    if (m) markers.push({ index: i, roman: m[1] });
  }
  const lastByRoman = new Map();
  for (const m of markers) lastByRoman.set(m.roman, m);
  const uniqueBooks = Array.from(lastByRoman.values()).sort((a, b) => a.index - b.index);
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
  const lastByScene = new Map();
  for (const s of scenes) lastByScene.set(`${s.actNum}-${s.sceneNum}`, s);
  const uniqueScenes = Array.from(lastByScene.values()).sort((a, b) => a.index - b.index);
  for (let i = 0; i < uniqueScenes.length; i++) {
    const cur = uniqueScenes[i];
    const next = uniqueScenes[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    await writeUnit(bookId, `act-${cur.actNum}-scene-${cur.sceneNum}`, body + '\n');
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
    'STORY OF THE DOOR', 'SEARCH FOR MR. HYDE', "DR. JEKYLL WAS QUITE AT EASE",
    'THE CAREW MURDER CASE', 'INCIDENT OF THE LETTER', 'INCIDENT OF DR. LANYON',
    'INCIDENT AT THE WINDOW', 'THE LAST NIGHT', 'DR. LANYON\'S NARRATIVE',
    'HENRY JEKYLL\'S FULL STATEMENT OF THE CASE'
  ];
  const normTitles = chapterTitles.map(norm);
  const positions = [];
  for (let i = 0; i < lines.length; i++) {
    const t = norm(lines[i]);
    const idx = normTitles.indexOf(t);
    if (idx !== -1) positions.push({ index: i, title: chapterTitles[idx] });
  }
  const lastByTitle = new Map();
  for (const p of positions) lastByTitle.set(p.title, p);
  const uniquePositions = Array.from(lastByTitle.values()).sort((a, b) => a.index - b.index);
  for (let i = 0; i < uniquePositions.length; i++) {
    const cur = uniquePositions[i];
    const next = uniquePositions[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    await writeUnit(bookId, `chapter-${i + 1}`, body + '\n');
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
  if (antigoneStart === -1) { console.warn('  Antigone play start not found'); return; }
  const playLines = lines.slice(antigoneStart);
  const enterCreonIdx = playLines.findIndex((l) => l.trim() === '[Enter CREON]');
  const enterIsmeneIdx = playLines.findIndex((l) => l.trim() === '[Enter ISMENE]');
  const exitAntigoneIdx = playLines.findIndex((l) => l.trim() === '[Exit ANTIGONE]');
  const prologue = playLines.slice(0, enterCreonIdx >= 0 ? enterCreonIdx : playLines.length).join('\n').trim();
  const scene12 = (enterCreonIdx >= 0 && enterIsmeneIdx >= 0) ? playLines.slice(enterCreonIdx, enterIsmeneIdx).join('\n').trim() : '';
  const scene34 = (enterIsmeneIdx >= 0 && exitAntigoneIdx >= 0) ? playLines.slice(enterIsmeneIdx, exitAntigoneIdx).join('\n').trim() : '';
  const scene5Exodos = (exitAntigoneIdx >= 0) ? playLines.slice(exitAntigoneIdx).join('\n').trim() : '';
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
  const lastByScene = new Map();
  for (const s of scenes) lastByScene.set(`${s.actNum}-${s.sceneNum}`, s);
  const uniqueScenes = Array.from(lastByScene.values()).sort((a, b) => a.index - b.index);
  for (let i = 0; i < uniqueScenes.length; i++) {
    const cur = uniqueScenes[i];
    const next = uniqueScenes[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    await writeUnit(bookId, `act-${cur.actNum}-scene-${cur.sceneNum}`, body + '\n');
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
    if (m) markers.push({ index: i, kind: m[1], num: parseInt(m[2], 10) });
  }
  const lastByKey = new Map();
  for (const m of markers) lastByKey.set(`${m.kind} ${m.num}`, m);
  const uniqueMarkers = Array.from(lastByKey.values()).sort((a, b) => a.index - b.index);
  for (let i = 0; i < uniqueMarkers.length; i++) {
    const cur = uniqueMarkers[i];
    const next = uniqueMarkers[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    const kind = cur.kind.toLowerCase();
    await writeUnit(bookId, `${kind}-${cur.num}`, body + '\n');
  }
}

// ---------- Great Expectations (individual chapters) ----------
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
    if (m) markers.push({ index: i, roman: m[1], num: romanToNum(m[1]) });
  }
  const lastByChap = new Map();
  for (const m of markers) lastByChap.set(m.num, m);
  const uniqueChapters = Array.from(lastByChap.values()).sort((a, b) => a.num - b.num);
  for (let i = 0; i < uniqueChapters.length; i++) {
    const cur = uniqueChapters[i];
    const next = uniqueChapters[i + 1];
    const endIdx = next ? next.index : lines.length;
    const body = lines.slice(cur.index, endIdx).join('\n').trim();
    await writeUnit(bookId, `chapter-${cur.num}`, body + '\n');
  }
}

// ---------- Frederick Douglass (11 chapters grouped) ----------
async function processFrederickDouglass() {
  console.log('\n=== Frederick Douglass ===');
  const bookId = 'frederick_douglass';
  const raw = await fetchText(SOURCES.frederick_douglass);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');
  const chapterRegex = /^CHAPTER\s+[IVXLCDM]+/i;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].trim().match(chapterRegex);
    if (m) {
      const roman = m[0].replace(/^CHAPTER\s+/i, '');
      const num = romanToNum(roman);
      markers.push({ index: i, num });
    }
  }
  const lastByChap = new Map();
  for (const m of markers) lastByChap.set(m.num, m);
  const uniqueChapters = Array.from(lastByChap.values()).sort((a, b) => a.num - b.num);
  const groupDefs = [
    { label: 'Ch. 1-3', chapters: [1, 2, 3] },
    { label: 'Ch. 4-6', chapters: [4, 5, 6] },
    { label: 'Ch. 7-9', chapters: [7, 8, 9] },
    { label: 'Ch. 10-11', chapters: [10, 11] }
  ];
  for (let g = 0; g < groupDefs.length; g++) {
    const grp = groupDefs[g];
    const firstChap = grp.chapters[0];
    const lastChap = grp.chapters[grp.chapters.length - 1];
    const startMarker = uniqueChapters.find(c => c.num === firstChap);
    const lastMarker = uniqueChapters.find(c => c.num === lastChap);
    const nextMarker = uniqueChapters.find(c => c.num === lastChap + 1);
    const startIdx = startMarker ? startMarker.index : 0;
    const endIdx = nextMarker ? nextMarker.index : lines.length;
    const body = lines.slice(startIdx, endIdx).join('\n').trim();
    await writeUnit(bookId, `part-${g + 1}`, body + '\n');
    console.log(`  wrote part-${g + 1}: ${grp.label}`);
  }
}

// ---------- Ethan Frome (4 groups) ----------
async function processEthanFrome() {
  console.log('\n=== Ethan Frome ===');
  const bookId = 'ethan_frome';
  const raw = await fetchText(SOURCES.ethan_frome);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');
  const chapterRegex = /^[IVXLCDM]+$/;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (chapterRegex.test(t) && t.length < 10) {
      markers.push({ index: i, num: romanToNum(t) });
    }
  }
  const lastByChap = new Map();
  for (const m of markers) lastByChap.set(m.num, m);
  const uniqueChapters = Array.from(lastByChap.values()).sort((a, b) => a.num - b.num);
  const groupDefs = [
    { label: 'Intro & Ch. 1-2', chapters: [1, 2] },
    { label: 'Ch. 3-5', chapters: [3, 4, 5] },
    { label: 'Ch. 6-8', chapters: [6, 7, 8] },
    { label: 'Ch. 9 & Epilogue', chapters: [9] }
  ];
  for (let g = 0; g < groupDefs.length; g++) {
    const grp = groupDefs[g];
    const firstChap = grp.chapters[0];
    const lastChap = grp.chapters[grp.chapters.length - 1];
    const startMarker = uniqueChapters.find(c => c.num === firstChap);
    const nextMarker = uniqueChapters.find(c => c.num === lastChap + 1);
    const startIdx = startMarker ? startMarker.index : 0;
    const endIdx = nextMarker ? nextMarker.index : lines.length;
    const body = lines.slice(startIdx, endIdx).join('\n').trim();
    await writeUnit(bookId, `part-${g + 1}`, body + '\n');
    console.log(`  wrote part-${g + 1}: ${grp.label}`);
  }
}

// ---------- The Great Gatsby (3 groups) ----------
async function processGreatGatsby() {
  console.log('\n=== The Great Gatsby ===');
  const bookId = 'the_great_gatsby';
  const raw = await fetchText(SOURCES.the_great_gatsby);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');
  const chapterRegex = /^[IVXLCDM]+$/;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (chapterRegex.test(t) && t.length < 10) {
      markers.push({ index: i, num: romanToNum(t) });
    }
  }
  const lastByChap = new Map();
  for (const m of markers) lastByChap.set(m.num, m);
  const uniqueChapters = Array.from(lastByChap.values()).sort((a, b) => a.num - b.num);
  const groupDefs = [
    { label: 'Ch. 1-3', chapters: [1, 2, 3] },
    { label: 'Ch. 4-6', chapters: [4, 5, 6] },
    { label: 'Ch. 7-9', chapters: [7, 8, 9] }
  ];
  for (let g = 0; g < groupDefs.length; g++) {
    const grp = groupDefs[g];
    const firstChap = grp.chapters[0];
    const lastChap = grp.chapters[grp.chapters.length - 1];
    const startMarker = uniqueChapters.find(c => c.num === firstChap);
    const nextMarker = uniqueChapters.find(c => c.num === lastChap + 1);
    const startIdx = startMarker ? startMarker.index : 0;
    const endIdx = nextMarker ? nextMarker.index : lines.length;
    const body = lines.slice(startIdx, endIdx).join('\n').trim();
    await writeUnit(bookId, `part-${g + 1}`, body + '\n');
    console.log(`  wrote part-${g + 1}: ${grp.label}`);
  }
}

// ---------- The Scarlet Letter (5 groups) ----------
async function processScarletLetter() {
  console.log('\n=== The Scarlet Letter ===');
  const bookId = 'the_scarlet_letter';
  const raw = await fetchText(SOURCES.the_scarlet_letter);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');
  const chapterRegex = /^[IVXLCDM]+\./;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    const m = t.match(chapterRegex);
    if (m) {
      const num = romanToNum(t.split('.')[0].trim());
      markers.push({ index: i, num });
    }
  }
  const lastByChap = new Map();
  for (const m of markers) lastByChap.set(m.num, m);
  const uniqueChapters = Array.from(lastByChap.values()).sort((a, b) => a.num - b.num);
  const groupDefs = [
    { label: 'Intro & Ch. 1-4', chapters: [1, 2, 3, 4] },
    { label: 'Ch. 5-9', chapters: [5, 6, 7, 8, 9] },
    { label: 'Ch. 10-14', chapters: [10, 11, 12, 13, 14] },
    { label: 'Ch. 15-19', chapters: [15, 16, 17, 18, 19] },
    { label: 'Ch. 20-24', chapters: [20, 21, 22, 23, 24] }
  ];
  for (let g = 0; g < groupDefs.length; g++) {
    const grp = groupDefs[g];
    const firstChap = grp.chapters[0];
    const lastChap = grp.chapters[grp.chapters.length - 1];
    const startMarker = uniqueChapters.find(c => c.num === firstChap);
    const nextMarker = uniqueChapters.find(c => c.num === lastChap + 1);
    const startIdx = startMarker ? startMarker.index : 0;
    const endIdx = nextMarker ? nextMarker.index : lines.length;
    const body = lines.slice(startIdx, endIdx).join('\n').trim();
    await writeUnit(bookId, `part-${g + 1}`, body + '\n');
    console.log(`  wrote part-${g + 1}: ${grp.label}`);
  }
}

// ---------- The Importance of Being Earnest (3 acts) ----------
async function processImportanceOfBeingEarnest() {
  console.log('\n=== The Importance of Being Earnest ===');
  const bookId = 'the_importance_of_being_earnest';
  const raw = await fetchText(SOURCES.importance_of_being_earnest);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');
  const actRegex = /^FIRST ACT|^SECOND ACT|^THIRD ACT/;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (actRegex.test(t)) {
      const num = markers.length + 1;
      markers.push({ index: i, num });
    }
  }
  const lastByAct = new Map();
  for (const m of markers) lastByAct.set(m.num, m);
  const uniqueActs = Array.from(lastByAct.values()).sort((a, b) => a.num - b.num);
  const groups = [
    { label: 'Act I', chapters: [1] },
    { label: 'Act II', chapters: [2] },
    { label: 'Act III', chapters: [3] }
  ];
  for (let g = 0; g < groups.length; g++) {
    const grp = groups[g];
    const firstChap = grp.chapters[0];
    const lastChap = grp.chapters[grp.chapters.length - 1];
    const startMarker = uniqueActs.find(c => c.num === firstChap);
    const nextMarker = uniqueActs.find(c => c.num === lastChap + 1);
    const startIdx = startMarker ? startMarker.index : 0;
    const endIdx = nextMarker ? nextMarker.index : lines.length;
    const body = lines.slice(startIdx, endIdx).join('\n').trim();
    await writeUnit(bookId, 'act-' + (g + 1), body + '\n');
    console.log('  wrote act-' + (g + 1) + ': ' + grp.label);
  }
}

// ---------- Pride and Prejudice (6 parts) ----------
async function processPrideAndPrejudice() {
  console.log('\n=== Pride and Prejudice ===');
  const bookId = 'pride_and_prejudice';
  const raw = await fetchText(SOURCES.pride_and_prejudice);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');
  const chapterRegex = /^Chapter\s+[IVXLC]+\.?/i;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].trim().match(chapterRegex);
    if (m) {
      const roman = m[0].replace(/^Chapter\s+/i, '').replace(/\.$/, '');
      const num = romanToNum(roman);
      markers.push({ index: i, num });
    }
  }
  const lastByChap = new Map();
  for (const m of markers) lastByChap.set(m.num, m);
  const uniqueChapters = Array.from(lastByChap.values()).sort((a, b) => a.num - b.num);
  const groups = [
    { label: 'Part 1: Ch. 1-10', chapters: [1,2,3,4,5,6,7,8,9,10] },
    { label: 'Part 2: Ch. 11-20', chapters: [11,12,13,14,15,16,17,18,19,20] },
    { label: 'Part 3: Ch. 21-30', chapters: [21,22,23,24,25,26,27,28,29,30] },
    { label: 'Part 4: Ch. 31-40', chapters: [31,32,33,34,35,36,37,38,39,40] },
    { label: 'Part 5: Ch. 41-50', chapters: [41,42,43,44,45,46,47,48,49,50] },
    { label: 'Part 6: Ch. 51-61', chapters: [51,52,53,54,55,56,57,58,59,60,61] }
  ];
  for (let g = 0; g < groups.length; g++) {
    const grp = groups[g];
    const firstChap = grp.chapters[0];
    const lastChap = grp.chapters[grp.chapters.length - 1];
    const startMarker = uniqueChapters.find(c => c.num === firstChap);
    const nextMarker = uniqueChapters.find(c => c.num === lastChap + 1);
    const startIdx = startMarker ? startMarker.index : 0;
    const endIdx = nextMarker ? nextMarker.index : lines.length;
    const body = lines.slice(startIdx, endIdx).join('\n').trim();
    await writeUnit(bookId, 'part-' + (g + 1), body + '\n');
    console.log('  wrote part-' + (g + 1) + ': ' + grp.label);
  }
}

// ---------- Hamlet (5 acts) ----------
async function processHamlet() {
  console.log('\n=== Hamlet ===');
  const bookId = 'hamlet';
  const raw = await fetchText(SOURCES.hamlet);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');
  const actRegex = /^ACT\s+[IVX]+$/i;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    const m = t.match(actRegex);
    if (m) {
      const roman = t.replace(/^ACT\s+/i, '');
      const num = romanToNum(roman);
      markers.push({ index: i, num });
    }
  }
  const lastByAct = new Map();
  for (const m of markers) lastByAct.set(m.num, m);
  const uniqueActs = Array.from(lastByAct.values()).sort((a, b) => a.num - b.num);
  const groups = [
    { label: 'Act I', chapters: [1] },
    { label: 'Act II', chapters: [2] },
    { label: 'Act III', chapters: [3] },
    { label: 'Act IV', chapters: [4] },
    { label: 'Act V', chapters: [5] }
  ];
  for (let g = 0; g < groups.length; g++) {
    const grp = groups[g];
    const firstChap = grp.chapters[0];
    const lastChap = grp.chapters[grp.chapters.length - 1];
    const startMarker = uniqueActs.find(c => c.num === firstChap);
    const nextMarker = uniqueActs.find(c => c.num === lastChap + 1);
    const startIdx = startMarker ? startMarker.index : 0;
    const endIdx = nextMarker ? nextMarker.index : lines.length;
    const body = lines.slice(startIdx, endIdx).join('\n').trim();
    await writeUnit(bookId, 'act-' + (g + 1), body + '\n');
    console.log('  wrote act-' + (g + 1) + ': ' + grp.label);
  }
}

// ---------- As I Lay Dying (5 parts) ----------
async function processAsILayDying() {
  console.log('\n=== As I Lay Dying ===');
  const bookId = 'as_i_lay_dying';
  const raw = await fetchText(SOURCES.as_i_lay_dying);
  const text = stripGutenberg(raw);
  const lines = text.split('\n');
  const markerRegex = /^\s*[A-Z][A-Z ]+\s*$/;
  const markers = [];
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i];
    if (markerRegex.test(t) && t.trim().length > 2 && t.trim().length < 30) {
      markers.push({ index: i, text: t.trim() });
    }
  }
  const lastByName = new Map();
  for (const m of markers) lastByName.set(m.text, m);
  const uniqueNames = Array.from(lastByName.values()).sort((a, b) => a.index - b.index);
  // Group into 5 parts
  const numSections = uniqueNames.length;
  const perPart = Math.ceil(numSections / 5);
  for (let g = 0; g < 5; g++) {
    const startIdx = g * perPart;
    const endIdx = Math.min((g + 1) * perPart, numSections);
    const startMarker = uniqueNames[startIdx];
    const endMarker = uniqueNames[endIdx - 1];
    const nextMarker = uniqueNames[endIdx];
    const bodyStart = startMarker ? startMarker.index : 0;
    const bodyEnd = nextMarker ? nextMarker.index : lines.length;
    const body = lines.slice(bodyStart, bodyEnd).join('\n').trim();
    await writeUnit(bookId, 'part-' + (g + 1), body + '\n');
    console.log('  wrote part-' + (g + 1) + ': sections ' + (startIdx + 1) + '-' + endIdx);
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
  await processFrederickDouglass();
  await processEthanFrome();
  await processGreatGatsby();
  await processScarletLetter();
  await processImportanceOfBeingEarnest();
  await processPrideAndPrejudice();
  await processHamlet();
  await processAsILayDying();
  console.log('\nDone. Text files written to public/book_closet/texts/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
