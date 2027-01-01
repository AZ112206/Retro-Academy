// authoring.mjs — tiny helpers shared by the World History unit data files.
// Keeps each unit module focused on content instead of JSON plumbing.

/** Section helper. `facts` = key facts, `vocab` = [term, definition] pairs,
 *  `figures` = figure ids, `sources` = primary source objects, `extra` = optional fields. */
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

/** Primary source helper. `extra` can carry advanced-only fields such as `hipp`. */
export const P = (title, author, date, excerpt, question, extra = {}) => ({
  title,
  author,
  date,
  excerpt,
  question,
  ...extra
});
