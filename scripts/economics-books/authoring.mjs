// authoring.mjs — tiny helpers shared by Grade 12 Economics unit modules.

/** Formula helper matching MathFormula.jsx schema. */
export const F = (id, name, equation, latex, variables) => ({
  id,
  name,
  equation,
  latex,
  variables
});

/** Section helper. `facts` = key facts, `vocab` = [term, definition] pairs,
 *  `figures` = figure ids, `sources` = primary source objects, `extra` = optional fields (`paragraphs`, `formulas`). */
export const S = (title, facts, vocab, figures, sources, extra = {}) => ({
  title,
  facts,
  vocab,
  formulas: [],
  figures,
  primarySources: sources,
  ...extra
});

/** Chapter helper. */
export const C = (title, essentialQuestion, reviewQuestions, sections) => ({
  title,
  essentialQuestion,
  reviewQuestions,
  sections
});

/** Review questions helper. Optional fields are omitted when not supplied. */
export const R = ({
  vocabCheck,
  timelineOrder,
  visualAnalysis,
  sourceAnalysis,
  checkUnderstanding,
  discussion,
  writingPrompt
}) => ({
  vocabCheck,
  ...(timelineOrder ? { timelineOrder } : null),
  ...(visualAnalysis ? { visualAnalysis } : null),
  ...(sourceAnalysis ? { sourceAnalysis } : null),
  checkUnderstanding,
  discussion,
  ...(writingPrompt ? { writingPrompt } : null)
});

/** Lightweight inline primary source helper. Strictly { title, type, hook }. */
export const P = (title, type, hook) => ({
  title,
  type,
  hook
});
