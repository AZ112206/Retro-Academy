// advanced-data.mjs — Advanced Biology (24 chapters, 12 units, 48 sections).
import { unitsPart1 } from './a1.mjs';
import { unitsPart2 } from './a2.mjs';
import { unitsPart3 } from './a3.mjs';
import { unitsPart4 } from './a4.mjs';
import { unitsPart5 } from './a5.mjs';
import { unitsPart6 } from './a6.mjs';

export default {
  id: 'biology-advanced',
  title: 'Biology [Advanced]',
  shortTitle: 'BIOLOGY',
  tagline: 'Advanced Biology: Quantitative Systems, Molecular Mechanisms & Ecology',
  edition: 'ADVANCED EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Advanced',
  units: [...unitsPart1, ...unitsPart2, ...unitsPart3, ...unitsPart4, ...unitsPart5, ...unitsPart6]
};