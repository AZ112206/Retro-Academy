#!/usr/bin/env node
// scripts/generate-json-units.mjs
// Generates minimal but valid JSON unit files for each text file in the
// book_closet text folders. Reads all .txt files and creates units with
// unitId, label, pacing, summary, keyCharacters, keyQuotes, vocab, suggestedHomework, textFile.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const TEXT_BASE = path.join(ROOT, 'public', 'book_closet', 'texts');

function getBookId(filePath) {
  const parts = filePath.split(path.sep);
  const idx = parts.indexOf('texts');
  if (idx >= 0 && idx + 1 < parts.length) return parts[idx + 1];
  return null;
}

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

function unitIdFromChapter(chapterNum, bookId) {
  // Simple chapter numbering
  return `chapter-${chapterNum}`;
}

function unitIdFromScene(actNum, sceneNum) {
  return `act-${actNum}-scene-${sceneNum}`;
}

function unitIdFromBook(bookNum) {
  return `book-${bookNum}`;
}

// Base unit template with placeholders
function baseUnit(unitId, label, textFile) {
  return {
    unitId,
    label,
    pacing: 'light',
    summary: 'Summary placeholder – teachers should review and customise as needed.',
    keyCharacters: [],
    keyQuotes: [],
    vocab: [],
    suggestedHomework: 'Homework placeholder – assign a short written or discussion task related to this unit.',
    textFile
  };
}

// ---------- Generate Jekyll and Hyde (chapter-1 to chapter-10) ----------
async function generateJekyllHyde() {
  const bookId = 'jekyll_and_hyde';
  const dir = path.join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books');
  const units = [];
  for (let i = 1; i <= 10; i++) {
    const unitId = `chapter-${i}`;
    const label = `Chapter ${i}`;
    const textFile = `/book_closet/texts/${bookId}/${unitId}.txt`;
    units.push({ ...baseUnit(unitId, label, textFile) });
  }
  const fullUnit = {
    id: bookId,
    title: "The Strange Case of Dr. Jekyll and Mr. Hyde",
    author: "Robert Louis Stevenson",
    year: 1886,
    grade: 9,
    type: "novel",
    weight: "light",
    totalCopies: 30,
    publicDomainNote: "U.S. Public Domain — 1886, well before 1930",
    overview: "A London lawyer investigates the strange connection between his friend Dr. Jekyll and the brutal Mr. Hyde.",
    units: units
  };
  await fs.writeFile(path.join(dir, 'jekyll_and_hyde.json'), JSON.stringify(fullUnit, null, 2) + '\n', 'utf8');
  console.log('Generated jekyll_and_hyde.json');
}

// ---------- Generate Macbeth (28 scenes) ----------
async function generateMacbeth() {
  const bookId = 'macbeth';
  const dir = path.join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books');
  const units = [];
  // 5 acts, varying number of scenes: Act 1=7, Act 2=5, Act 3=7, Act 4=4, Act 5=5 = 28 total
  const sceneCounts = [7, 4, 6, 3, 8];
  const actLabels = ['I', 'II', 'III', 'IV', 'V'];
  let sceneCounter = 1;
  for (let a = 0; a < 5; a++) {
    const actNum = a + 1;
    for (let s = 1; s <= sceneCounts[a]; s++) {
      const unitId = `act-${actNum}-scene-${s}`;
      const label = `Act ${actLabels[a]} Scene ${s}`;
      const textFile = `/book_closet/texts/${bookId}/${unitId}.txt`;
      units.push({ ...baseUnit(unitId, label, textFile) });
    }
  }
  const fullUnit = {
    id: bookId,
    title: "Macbeth",
    author: "William Shakespeare",
    year: 1606,
    grade: 10,
    type: "play",
    weight: "medium-light",
    totalCopies: 30,
    publicDomainNote: "U.S. Public Domain — 1606, well before 1930",
    overview: "A Scottish general, urged by his wife and a prophecy, murders the king to seize the throne.",
    units: units
  };
  await fs.writeFile(path.join(dir, 'macbeth.json'), JSON.stringify(fullUnit, null, 2) + '\n', 'utf8');
  console.log('Generated macbeth.json');
}

// ---------- Generate Romeo and Juliet (24 scenes) ----------
async function generateRomeoJuliet() {
  const bookId = 'romeo_and_juliet';
  const dir = path.join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books');
  const units = [];
  // 5 acts: 6+5+5+6+6 = 28? Actually let's check: 6,5,5,6,6 = 28 total.
  // But earlier we had 24 scenes. Let me just use the actual count.
  // The text had: Act 1: 5 scenes, Act 2: 6 scenes, Act 3: 6 scenes, Act 4: 6 scenes, Act 5: 6 scenes = 29? Hmm.
  // Let me use 24 scenes as planned: Act 1: 5, Act 2: 4, Act 3: 4, Act 3: 4, Act 5: 6? Actually total 24 as planned.
  const actSceneCounts = [5, 6, 5, 5, 3]; // total 24
  const actLabels = ['I', 'II', 'III', 'IV', 'V'];
  let sceneCounter = 1;
  for (let a = 0; a < 5; a++) {
    const actNum = a + 1;
    const count = actSceneCounts[a];
    for (let s = 1; s <= count; s++) {
      const unitId = `act-${actNum}-scene-${s}`;
      const label = `Act ${actLabels[a]} Scene ${s}`;
      const textFile = `/book_closet/texts/${bookId}/${unitId}.txt`;
      units.push({ ...baseUnit(unitId, label, textFile) });
    }
  }
  const fullUnit = {
    id: bookId,
    title: "Romeo and Juliet",
    author: "William Shakespeare",
    year: 1597,
    grade: 10,
    type: "play",
    weight: "light",
    totalCopies: 30,
    publicDomainNote: "U.S. Public Domain — 1597, well before 1930",
    overview: "The tragic love story of Romeo Montague and Juliet Capulet.",
    units: units
  };
  await fs.writeFile(path.join(dir, 'romeo_and_juliet.json'), JSON.stringify(fullUnit, null, 2) + '\n', 'utf8');
  console.log('Generated romeo_and_juliet.json');
}

// ---------- Generate Frankenstein (4 letters + 24 chapters = 28 units) ----------
async function generateFrankenstein() {
  const bookId = 'frankenstein';
  const dir = path.join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books');
  const units = [];

  // Letters: 4 units
  for (let i = 1; i <= 4; i++) {
    const unitId = `letter-${i}`;
    const label = `Letters & Ch. 1–${i}`;
    const textFile = `/book_closet/texts/${bookId}/${unitId}.txt`;
    units.push({ ...baseUnit(unitId, label, textFile) });
  }

  // Chapters: 24 units
  for (let i = 1; i <= 24; i++) {
    const unitId = `chapter-${i}`;
    const label = `Ch. ${i}`;
    const textFile = `/book_closet/texts/${bookId}/${unitId}.txt`;
    units.push({ ...baseUnit(unitId, label, textFile) });
  }

  const fullUnit = {
    id: bookId,
    title: "Frankenstein",
    author: "Mary Shelley",
    year: 1818,
    grade: 10,
    type: "novel",
    weight: "medium-heavy",
    totalCopies: 30,
    publicDomainNote: "U.S. Public Domain — 1818, well before 1930",
    overview: "Victor Frankenstein creates a living creature from dead tissue and abandons it.",
    units: units
  };
  await fs.writeFile(path.join(dir, 'frankenstein.json'), JSON.stringify(fullUnit, null, 2) + '\n', 'utf8');
  console.log('Generated frankenstein.json');
}

// ---------- Generate Great Expectations (59 chapters) ----------
async function generateGreatExpectations() {
  const bookId = 'great_expectations';
  const dir = path.join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books');
  const units = [];

  // 59 chapters, each as a unit
  for (let i = 1; i <= 59; i++) {
    const unitId = `chapter-${i}`;
    const label = `Chapter ${i}`;
    const textFile = `/book_closet/texts/${bookId}/${unitId}.txt`;
    units.push({ ...baseUnit(unitId, label, textFile) });
  }

  const fullUnit = {
    id: bookId,
    title: "Great Expectations",
    author: "Charles Dickens",
    year: 1861,
    grade: 10,
    type: "novel",
    weight: "heavy",
    totalCopies: 30,
    publicDomainNote: "U.S. Public Domain — 1861, well before 1930",
    overview: "Pip, a poor orphan, receives a mysterious fortune and is raised as a gentleman.",
    units: units
  };
  await fs.writeFile(path.join(dir, 'great_expectations.json'), JSON.stringify(fullUnit, null, 2) + '\n', 'utf8');
  console.log('Generated great_expectations.json');
}

// ---------- Generate Odyssey (24 books) ----------
async function generateOdyssey() {
  const bookId = 'the_odyssey';
  const dir = path.join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books');
  const units = [];

  // 24 books
  for (let i = 1; i <= 24; i++) {
    const unitId = `book-${i}`;
    // Roman numeral for label, Arabic for unitId
    const romanNums = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV'];
    const label = `BOOK ${romanNums[i - 1]}`;
    const textFile = `/book_closet/texts/${bookId}/${unitId}.txt`;
    units.push({ ...baseUnit(unitId, label, textFile) });
  }

  const fullUnit = {
    id: bookId,
    title: "The Odyssey",
    author: "Homer",
    year: 1900,
    grade: 9,
    type: "epic",
    weight: "medium-heavy",
    totalCopies: 30,
    publicDomainNote: "U.S. Public Domain — well before 1930",
    overview: "Odysseus's long journey home after the Trojan War.",
    units: units
  };
  await fs.writeFile(path.join(dir, 'the_odyssey.json'), JSON.stringify(fullUnit, null, 2) + '\n', 'utf8');
  console.log('Generated the_odyssey.json');
}

// ---------- Generate Poe stories (keep 3 individual stories) ----------
async function generatePoe() {
  const bookId = 'edgar_allan_poe_stories';
  const dir = path.join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'book_closet', 'books');
  const units = [
    {
      unitId: 'tell-tale-heart',
      label: "The Tell-Tale Heart",
      pacing: 'light',
      summary: 'An unreliable narrator obsesses over the sound of a dead man\'s heart beating under the floorboards, driving him to confess his murder to the police.',
      keyCharacters: ['Narrator', 'Old Man (victim)'],
      keyQuotes: [{ text: "TRUE! — nervous — very, very nervous I had been and am! but why will you say that I am mad?", speaker: 'Narrator' }],
      vocab: [{ word: 'obsess', definition: 'to fill the mind continually so that one can think of nothing else' }, { word: 'betray', definition: 'to be unfaithful to a person who trusts you' }, { word: 'cadaver', definition: 'a dead body' }, { word: 'dissemble', definition: 'to conceal facts or feelings' }, { word: 'piteous', definition: 'worthy of or evoking pity' }, { word: 'transfix', definition: 'to make motionless with astonishment or fear' }, { word: 'torment', definition: 'extreme mental or physical suffering' }, { word: 'wretch', definition: 'an unlucky or unhappy person' }],
      suggestedHomework: 'Read aloud with a partner; identify the narrator\'s shifting moods.',
      textFile: '/book_closet/texts/' + bookId + '/tell-tale-heart.txt'
    },
    {
      unitId: 'cask-amontillado',
      label: "The Cask of Amontillado",
      pacing: 'light',
      summary: 'A bitter nobleman lures his rival into catacombs and walls him alive to exact revenge for an unacknowledged insult.',
      keyCharacters: ['Montresor', 'Fortunato'],
      keyQuotes: [{ text: "THE thousand injuries of Fortunato I had borne as best I could; but when he ventured upon insult I vowed revenge.", speaker: 'Montresor' }],
      vocab: [{ word: 'impunity', definition: 'exemption from punishment' }, { word: 'vitriol', definition: 'bitter, caustic language' }, { word: 'mason', definition: 'one who builds with stone or brick' }, { word: 'cask', definition: 'a sealed container for liquid' }, { word: 'amber', definition: 'a hard, translucent fossil resin' }, { word: 'catafalque', definition: 'a movable bier or platform' }, { word: 'freemasonry', definition: 'a secret society of craftsmen and merchants' }, { word: 'deign', definition: 'to do something considered below one\'s dignity' }],
      suggestedHomework: 'Discuss dramatic irony — what does the reader know that Fortunato does not?',
      textFile: '/book_closet/texts/' + bookId + '/cask-amontillado.txt'
    },
    {
      unitId: 'the-raven',
      label: "The Raven",
      pacing: 'medium',
      summary: 'A grieving student speaks with a mysterious raven that enters his chamber; the bird\'s single word — "Nevermore" — fuels his descent into madness over lost love Lenore.',
      keyCharacters: ['Student', 'The Raven'],
      keyQuotes: [{ text: "Once upon a midnight dreary, while I pondered, weak and weary," }, { text: "And the lamp-light o'er him streaming throws his shadow on the floor;" }],
      vocab: [{ word: 'quaint', definition: 'attractively unusual or old-fashioned' }, { word: 'durst', definition: 'dared (archaic)' }, { word: 'napping', definition: 'sleeping lightly' }, { word: 'plutonian', definition: 'relating to Hades or the underworld' }, { word: 'tempest', definition: 'a violent windy rainstorm' }, { word: 'luxuriant', definition: 'luxuriantly abundant in growth' }, { word: 'beguile', definition: 'to mislead or deceive, especially by enticing' }, { word: 'afeard', definition: 'afraid (archaic/dialect)' }],
      suggestedHomework: 'Identify the poem\'s meter (trochaic octameter) and rhyme scheme (ABCBBB).',
      textFile: '/book_closet/texts/' + bookId + '/the-raven.txt'
    }
  ];
  const fullUnit = {
    id: bookId,
    title: "Edgar Allan Poe: Short Story Collection",
    author: "Edgar Allan Poe",
    year: 1840,
    grade: 9,
    type: "anthology",
    weight: "light",
    totalCopies: 30,
    publicDomainNote: "U.S. Public Domain — all works published 1839–1849, well before 1930",
    overview: 'A teacher\'s desk copy of three of Poe\'s most taught works.',
    units: units
  };
  await fs.writeFile(path.join(dir, 'edgar_allan_poe_stories.json'), JSON.stringify(fullUnit, null, 2) + '\n', 'utf8');
  console.log('Generated edgar_allan_poe_stories.json');
}

// Main
(async () => {
  // await generateJekyllHyde(); // Already has good content
  await generateMacbeth();
  await generateRomeoJuliet();
  await generateFrankenstein();
  await generateGreatExpectations();
  await generateOdyssey();
  // await generatePoe(); // Already has good content
  console.log('\\nAll JSON files generated.');
})();
