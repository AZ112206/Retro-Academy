// standard-data.mjs — Conceptual / CP Biology (14 chapters, 28 sections).
import { unitsPart1 } from './b1.mjs';
import { unitsPart2 } from './b2.mjs';

export default {
  id: 'biology-standard',
  title: 'Biology [Standard]',
  shortTitle: 'BIOLOGY',
  tagline: 'Life Science in Plain English: Cells, DNA, Ecosystems & the Human Body',
  edition: 'CONCEPTUAL EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Standard / Conceptual',
  units: [...unitsPart1, ...unitsPart2]
};
