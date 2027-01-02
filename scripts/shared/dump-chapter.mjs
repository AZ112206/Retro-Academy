// dump-chapter.mjs — prints the source material for one chapter/track so a prose author
// can expand it. Usage: node scripts/shared/dump-chapter.mjs <us|world|modern> <track> <chapterNumber>
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const DIRS = { us: 'us_history', world: 'world_history', modern: 'modern_world_history' };
const [book, track, chapterArg] = process.argv.slice(2);
if (!DIRS[book] || !track || !chapterArg) { console.error('usage: dump-chapter.mjs <us|world|modern> <track> <chapterNumber>'); process.exit(2); }
const root = join('src', 'Game play', 'High School game play', 'Main console', 'studio', 'textbooks', 'history', DIRS[book]);
const tb = JSON.parse(readFileSync(join(root, track, 'textbook.json'), 'utf8'));
for (const unit of tb.units) for (const ch of unit.chapters) {
  if (ch.chapterNumber !== Number(chapterArg)) continue;
  console.log(JSON.stringify({
    book, track, unit: { unitNumber: unit.unitNumber, title: unit.title },
    chapter: { chapterNumber: ch.chapterNumber, title: ch.title, essentialQuestion: ch.essentialQuestion },
    sections: ch.sections.map((s) => ({
      sectionNumber: s.sectionNumber,
      title: s.title,
      keyFacts: s.keyFacts,
      vocab: s.vocab.map((v) => `${v.term} :: ${v.definition}`),
      figureIds: s.figureIds,
      primarySources: s.primarySources
    }))
  }, null, 1));
  process.exit(0);
}
console.error('chapter not found'); process.exit(1);
