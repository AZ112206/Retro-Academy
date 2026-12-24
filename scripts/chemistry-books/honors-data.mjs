// honors-data.mjs — Honors Chemistry (20 chapters, 6 units, 40 sections).
import { unitsPart1 } from './h1.mjs';
import { unitsPart2 } from './h2.mjs';
import { unitsPart3 } from './h3.mjs';

export default {
  id: 'chemistry-honors',
  title: 'Chemistry [Honors]',
  shortTitle: 'CHEMISTRY',
  tagline: 'Matter, Bonding, Stoichiometry & Equilibrium: A Full High-School Chemistry Course',
  edition: 'EXPANDED EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Honors',
  units: [...unitsPart1, ...unitsPart2, ...unitsPart3]
};
