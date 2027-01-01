// standard-data.mjs — Grade 11 U.S. History [Standard].
// Standard track skips Units 1–3 and starts at Unit 4 (1861 Civil War).
// Add Units 4–15 by importing u*-standard.mjs modules and appending to units.
import u4 from './u4-standard.mjs';

export default {
  id: 'us_history-standard',
  title: 'U.S. History: Civil War to Present',
  shortTitle: 'U.S. HISTORY',
  tagline: 'Grade 11 · Units 4–15 · Starts at 1861 Civil War',
  edition: 'Retro Academy History · Grade 11',
  gradeBand: 'High School · Grade 11 · Standard',
  unitStart: 4,
  chapterStart: 11,
  units: [u4]
};
