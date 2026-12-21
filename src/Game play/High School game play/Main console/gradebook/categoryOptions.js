// categoryOptions.js — the dropdown choices offered by the syllabus maker's
// add-category picker. Kept out of the JSX so tests can import them directly.

// Every entry is known to the offline vocabulary classifier (gradeCalculations.js),
// so choosing any of these classifies instantly, before the AI ever fires.
export const NEW_CATEGORY_PRESETS = [
  'Homework',
  'Classwork',
  'Quizzes',
  'Labs',
  'Projects',
  'Essays & Papers',
  'Presentations',
  'Group Work',
  'Notes & Portfolio',
  'Extra Credit'
];

// The special dropdown value that switches the picker into free-text entry.
export const CUSTOM_CHOICE = '__custom__';

export function isNewCategoryPreset(value) {
  return NEW_CATEGORY_PRESETS.includes(value) || value === CUSTOM_CHOICE;
}
