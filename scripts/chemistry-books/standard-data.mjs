// standard-data.mjs — Conceptual / CP Chemistry (14 chapters, 28 sections).
import { unitsPart1 } from './c1.mjs';
import { unitsPart2 } from './c2.mjs';

export default {
  id: 'chemistry-standard',
  title: 'Chemistry [Standard]',
  shortTitle: 'CHEMISTRY',
  tagline: 'Everyday Chemistry: Matter, Atoms, Reactions & the World Around You',
  edition: 'CONCEPTUAL EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Standard / Conceptual',
  units: [...unitsPart1, ...unitsPart2]
};
