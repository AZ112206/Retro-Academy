// advanced-data.mjs — Advanced / AP Chemistry (18 chapters, 4 units, 36 sections).
import { unitsPart1 } from './a1.mjs';
import { unitsPart2 } from './a2.mjs';
import { unitsPart3 } from './a3.mjs';
import { unitsPart4 } from './a4.mjs';

export default {
  id: 'chemistry-advanced',
  title: 'Chemistry [Advanced]',
  shortTitle: 'CHEMISTRY',
  tagline: 'AP Chemistry: Atomic Models, Equilibrium, Thermodynamics & Electrochemistry',
  edition: 'ADVANCED / AP EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Advanced / AP',
  units: [...unitsPart1, ...unitsPart2, ...unitsPart3, ...unitsPart4]
};
