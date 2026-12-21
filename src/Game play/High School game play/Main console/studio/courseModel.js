// courseModel.js — maps a Period/Course label ("P3 — Honors Civics", "P4 —
// Chemistry") to a subject family used for STUDIO's subject-aware document
// layouts, and per-subject default topics when the player doesn't type one.

export const SUBJECT_KEYS = ['social', 'math', 'chemistry', 'physics', 'biology', 'english', 'worldlang', 'general'];

// Layouts used by the paper preview + offline agent templates.
export const LAYOUT_FOR_SUBJECT = {
  social: 'dbq',          // primary source box + DBQ + timeline/context
  math: 'problems',       // formula/constant box + show-your-work
  chemistry: 'problems',  // constants box + problem set
  physics: 'problems',    // formula box + problem set
  biology: 'lab',         // HYPOTHESIS -> MATERIALS -> PROCEDURE -> OBSERVATION TABLE
  english: 'literature',  // annotated passage + theme/evidence + essay lines
  general: 'general'      // KEY TERMS + short answer fallback
};

const COURSE_MATCHERS = [
  ['worldlang', /spanish|french|german|latin|chinese|japanese|japanese|italian|world lang|language 1|mandarin|arabic|russian/],
  ['social', /history|civics|government|social studies|geography|economics|law|psyc|sociolog/],
  ['math', /algebra|geometry|calculus|pre-?calc|trig|math|statistics|numbers/],
  ['chemistry', /chemis/],
  ['physics', /physics|astronom/],
  ['biology', /biolog|anatom|physiolog|health|environment|earth science|life science/],
  ['english', /english|literature|language arts|reading|composition|writing|ela|journalism|drama/]
];

/** Which subject family is this Period/Course label teaching? */
export function subjectKeyFromCourse(courseLabel) {
  const lower = String(courseLabel || '').toLowerCase();
  for (const [key, matcher] of COURSE_MATCHERS) {
    if (matcher.test(lower)) return key;
  }
  return 'general';
}

export function layoutForCourse(courseLabel) {
  return LAYOUT_FOR_SUBJECT[subjectKeyFromCourse(courseLabel)] || 'general';
}

// Subjects with a lab bench — the HANDOUT tool's LAB SHEET archetype
// (quick preset + layout chip) exists only for these.
export const SCIENCE_SUBJECTS = ['biology', 'chemistry', 'physics'];

export function isScienceSubject(subjectKey) {
  return SCIENCE_SUBJECTS.includes(String(subjectKey));
}

const COURSE_TOPICS = {
  social: 'Primary Source Analysis: The Declaration in Practice',
  math: 'Multi-Step Equations — Practice Set',
  chemistry: 'Atomic Structure & Periodic Trends',
  physics: 'Forces, Motion & F = ma Problems',
  biology: 'Cell Respiration Observation Lab',
  english: 'Theme + Evidence: Short Passage Close Read',
  worldlang: 'Daily Conjugation & Translation Drill',
  general: 'Chapter Review Check-In'
};

export function defaultTopicFor(subjectKey) {
  return COURSE_TOPICS[subjectKey] || COURSE_TOPICS.general;
}

export const SUBJECT_TAG = {
  social: 'SOCIAL STUDIES / DBQ',
  math: 'MATHEMATICS',
  chemistry: 'CHEMISTRY',
  physics: 'PHYSICS',
  biology: 'SCIENCE LAB',
  english: 'ENGLISH / LITERATURE',
  worldlang: 'WORLD LANGUAGES',
  general: 'GENERAL ACADEMIC'
};
