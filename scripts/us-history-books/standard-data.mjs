// standard-data.mjs — Grade 11 U.S. History [Standard].
// Standard track skips Units 1–3 and starts at Unit 4 (1861 Civil War).
// Add Units 4–15 by importing u*-standard.mjs modules and appending to units.
import u4 from './u4-standard.mjs';
import u5 from './u5-standard.mjs';
import u6 from './u6-standard.mjs';
import u7 from './u7-standard.mjs';
import u8 from './u8-standard.mjs';
import u9 from './u9-standard.mjs';
import u10 from './u10-standard.mjs';
import u11 from './u11-standard.mjs';
import u12 from './u12-standard.mjs';
import u13 from './u13-standard.mjs';
import u14 from './u14-standard.mjs';
import u15 from './u15-standard.mjs';

export default {
  id: 'us_history-standard',
  title: 'U.S. History: Civil War to Present',
  shortTitle: 'U.S. HISTORY',
  tagline: 'Grade 11 · Units 4–15 · Starts at 1861 Civil War',
  edition: 'Retro Academy History · Grade 11',
  gradeBand: 'High School · Grade 11 · Standard',
  unitStart: 4,
  chapterStart: 11,
  units: [u4, u5, u6, u7, u8, u9, u10, u11, u12, u13, u14, u15]
};
