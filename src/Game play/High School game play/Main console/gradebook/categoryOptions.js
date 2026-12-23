// categoryOptions.js — the dropdown choices offered by the syllabus maker's
// add-category picker. Kept out of the JSX so tests can import them directly.

// Every entry is known to the offline vocabulary classifier (gradeCalculations.js),
// so choosing any of these classifies instantly, before the AI ever fires.
// Broad, realistic SHARED CORE categories — available to every class.
export const SHARED_CORE_CATEGORIES = [
  'Exams / Tests',
  'Quizzes',
  'Homework',
  'Classwork / Handouts',
  'Vocab Lists / Terms',
  'Bell Ringers / Exit Tickets',
  'Projects / Presentations',
  'Group Work / Discussions',
  'Participation',
  'Binder Checks',
  'Attendance'
];

// SUBJECT-EXCLUSIVE categories — never show Labs in History or English!
export const SUBJECT_SYLLABUS_CATEGORIES = {
  science: ['Labs / Practicals', 'Lab Reports', 'Field Observations', 'Safety Checks'],
  math: ['Problem Sets', 'Proofs', 'Timed Drills', 'Error Analysis'],
  social: ['DBQs / Primary Sources', 'Research Essays', 'Map / Timeline Checks', 'Current Events'],
  english: ['Essays / Writing', 'Reading Logs', 'Socratic Seminars', 'Annotations / Drafts', 'Grammar / Mechanics'],
  worldlang: ['Speaking / Oral', 'Listening Checks', 'Translations', 'Conjugation Drills', 'Cultural Projects'],
  arts: ['Studio Critiques', 'Portfolios', 'Performances / Demos', 'Rehearsals / Practice Logs'],
  general: ['Class Projects', 'Study Skills Check-Ins']
};

export const NEW_CATEGORY_PRESETS = [
  ...SHARED_CORE_CATEGORIES,
  'Labs',
  'Essays & Papers',
  'Notes & Portfolio',
  'Extra Credit'
];

/** Which subject family owns this courseModel subject key (science/arts map). */
export function subjectFamilyFor(subjectKey) {
  if (['chemistry', 'physics', 'biology'].includes(subjectKey)) return 'science';
  if (['social', 'math', 'english', 'worldlang'].includes(subjectKey)) return subjectKey;
  if (subjectKey === 'general') return 'arts';
  return 'arts';
}

/** Shared core + subject-exclusive presets for one course's subject. */
export function presetsForSubject(subjectKey) {
  const family = subjectFamilyFor(subjectKey);
  return [...SHARED_CORE_CATEGORIES, ...(SUBJECT_SYLLABUS_CATEGORIES[family] || [])];
}

// The special dropdown value that switches the picker into free-text entry.
export const CUSTOM_CHOICE = '__custom__';

export function isNewCategoryPreset(value) {
  return NEW_CATEGORY_PRESETS.includes(value) || value === CUSTOM_CHOICE;
}

// Every dropdown preset across all subjects. A typed custom name that matches
// one of these (ignoring case, spacing and punctuation) behaves exactly like
// choosing that preset from the dropdown.
export const ALL_CATEGORY_PRESETS = [...new Set([
  ...SHARED_CORE_CATEGORIES,
  ...Object.values(SUBJECT_SYLLABUS_CATEGORIES).flat(),
  ...NEW_CATEGORY_PRESETS
])];

export function normalizeCategoryText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\band\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const PRESET_BY_NORMALIZED = Object.fromEntries(
  ALL_CATEGORY_PRESETS.map((preset) => [normalizeCategoryText(preset), preset])
);

// Common names that map onto an existing preset.
const PRESET_ALIASES = {
  attendance: 'Attendance',
  participation: 'Participation',
  'binder check': 'Binder Checks',
  binder: 'Binder Checks',
  homework: 'Homework',
  classwork: 'Classwork / Handouts',
  handouts: 'Classwork / Handouts',
  'extra credit': 'Extra Credit',
  exams: 'Exams / Tests',
  tests: 'Exams / Tests',
  quiz: 'Quizzes',
  projects: 'Projects / Presentations',
  'group work': 'Group Work / Discussions'
};

/** The preset that matches typed text, or null when it is a truly custom name. */
export function matchCategoryPreset(value) {
  const normalized = normalizeCategoryText(value);
  if (!normalized) return null;
  return PRESET_BY_NORMALIZED[normalized] || PRESET_ALIASES[normalized] || null;
}

/** Typed names equal to a preset resolve to that preset's canonical label. */
export function resolveCustomCategoryLabel(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return '';
  return matchCategoryPreset(trimmed) || trimmed;
}
