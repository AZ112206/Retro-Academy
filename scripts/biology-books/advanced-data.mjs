// advanced-data.mjs — Advanced / AP Biology (18 chapters, 4 units, 36 sections).
import { unitsPart1 } from './a1.mjs';
import { unitsPart2 } from './a2.mjs';
import { unitsPart3 } from './a3.mjs';
import { unitsPart4 } from './a4.mjs';

export default {
  id: 'biology-advanced',
  title: 'Biology [Advanced]',
  shortTitle: 'BIOLOGY',
  tagline: 'AP Biology: Experimental Analysis, Molecular Systems, Evolution & Ecology',
  edition: 'ADVANCED / AP EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Advanced / AP',
  units: [...unitsPart1, ...unitsPart2, ...unitsPart3, ...unitsPart4]
};
