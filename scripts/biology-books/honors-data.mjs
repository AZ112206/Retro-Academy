// honors-data.mjs — Honors Biology (20 chapters, 6 units, 40 sections).
import { unitsPart1 } from './h1.mjs';
import { unitsPart2 } from './h2.mjs';
import { unitsPart3 } from './h3.mjs';
import { unitsPart4 } from './h4.mjs';

export default {
  id: 'biology-honors',
  title: 'Biology [Honors]',
  shortTitle: 'BIOLOGY',
  tagline: 'Cells, Genetics, Evolution & Ecology: A Full High-School Biology Course',
  edition: 'EXPANDED EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Honors',
  units: [...unitsPart1, ...unitsPart2, ...unitsPart3, ...unitsPart4]
};
