// rubricModel.js — customizable rubric table data + defaults for the Spec
// Builder. Pure: defaults, shape normalization, and balance scoring.

export const RUBRIC_LEVELS = ['Exceeds', 'Meets', 'Developing', 'Missing'];

export const RUBRIC_LEVEL_LABELS = ['Exceeds', 'Meets', 'Developing', 'Missing'];

export const RUBRIC_DEFAULTS = {
  instructions: 'Grading rubric: each criterion is scored with the level that best fits the evidence. Partial levels allowed.',
  rows: [
    { key: 'r1', criterion: 'ACADEMIC ACCURACY', description: 'Facts, methods and vocabulary are correct.', points: 5 },
    { key: 'r2', criterion: 'EVIDENCE & PROCESS', description: 'Work shown; claims supported with specifics.', points: 4 },
    { key: 'r3', criterion: 'COMPLETENESS', description: 'Every part answered; nothing skipped.', points: 3 },
    { key: 'r4', criterion: 'PRESENTATION', description: 'Legible, organized, roughly on-topic.', points: 1 }
  ]
};

const clampNumber = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));

export function normalizeRubric(raw = {}) {
  const rows = Array.isArray(raw.rows)
    ? raw.rows.slice(0, 8).map((row, i) => ({
      key: row?.key || `r_${Date.now().toString(36)}_${i}`,
      criterion: String(row?.criterion || `CRITERION ${i + 1}`).slice(0, 60),
      description: String(row?.description || '').slice(0, 160),
      points: clampNumber(row?.points, 0, 100)
    }))
    : [];
  const rawLevels = Array.isArray(raw.levelLabels) ? raw.levelLabels : RUBRIC_LEVEL_LABELS;
  const levelLabels = [0, 1, 2, 3].map((i) => String(rawLevels[i] || RUBRIC_LEVEL_LABELS[i]).slice(0, 24));
  return {
    instructions: String(raw.instructions ?? RUBRIC_DEFAULTS.instructions).slice(0, 300),
    rows: rows.length ? rows : RUBRIC_DEFAULTS.rows.map((row) => ({ ...row })),
    levelLabels
  };
}

/** A rubric is "balanced" when no single criterion eats most of the grade. */
export function rubricBalance(rubricData) {
  const norm = normalizeRubric(rubricData);
  const total = norm.rows.reduce((sum, row) => sum + row.points, 0);
  if (total === 0) return { balanced: false, total, share: 0 };
  const biggest = Math.max(...norm.rows.map((row) => row.points));
  return { balanced: biggest / total <= 0.5, total, share: biggest / total, rows: norm.rows.length };
}
