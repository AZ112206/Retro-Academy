// textbooks/index.js — Modular TEXTBOOK registry.
// Maps subject -> course -> { textbook data + figures renderer } so new
// subjects (biology, chemistry, history, math, ...) plug in by adding a folder
// and one registry entry. Pure helpers here are shared by the reader UI and tests.

import physicsStandard from './science/physics/standard/textbook.json' with { type: 'json' };
import physicsHonors from './science/physics/honors/textbook.json' with { type: 'json' };
import physicsAdvanced from './science/physics/advanced/textbook.json' with { type: 'json' };
import {
  FIGURES as physicsFigures,
  renderFigure as renderPhysicsFigure
} from './science/physics/figures.js';
import biologyStandard from './science/biology/standard/textbook.json' with { type: 'json' };
import biologyHonors from './science/biology/honors/textbook.json' with { type: 'json' };
import biologyAdvanced from './science/biology/advanced/textbook.json' with { type: 'json' };
import {
  FIGURES as biologyFigures,
  renderFigure as renderBiologyFigure
} from './science/biology/figures.js';
import chemistryStandard from './science/chemistry/standard/textbook.json' with { type: 'json' };
import chemistryHonors from './science/chemistry/honors/textbook.json' with { type: 'json' };
import chemistryAdvanced from './science/chemistry/advanced/textbook.json' with { type: 'json' };
import {
  FIGURES as chemistryFigures,
  renderFigure as renderChemistryFigure
} from './science/chemistry/figures.js';
import { subjectKeyFromCourse } from '../courseModel.js';

// History & Social Studies shelf registry (data-driven config; see history/).
export {
  HISTORY_COURSE_CONFIG,
  HISTORY_GROUPS,
  HISTORY_TRACKS,
  HISTORY_TRACK_LABELS,
  HISTORY_SUBJECTS,
  isHistorySubject,
  historyCourseKey,
  resolveHistoryCourses,
  listHistoryCourses,
  getHistoryCourse,
  groupHistoryCourses
} from './history/historyConfig.js';

const physicsCourse = (courseId, textbook) => ({
  subject: 'physics',
  courseId,
  label: textbook.title,
  shortLabel: textbook.shortTitle,
  textbook,
  figures: physicsFigures,
  renderFigure: renderPhysicsFigure
});

const biologyCourse = (courseId, textbook) => ({
  subject: 'biology',
  courseId,
  label: textbook.title,
  shortLabel: textbook.shortTitle,
  textbook,
  figures: biologyFigures,
  renderFigure: renderBiologyFigure
});

const chemistryCourse = (courseId, textbook) => ({
  subject: 'chemistry',
  courseId,
  label: textbook.title,
  shortLabel: textbook.shortTitle,
  textbook,
  figures: chemistryFigures,
  renderFigure: renderChemistryFigure
});

// subject -> courseId -> course entry
export const TEXTBOOK_REGISTRY = {
  biology: {
    'biology-standard': biologyCourse('biology-standard', biologyStandard),
    'biology-honors': biologyCourse('biology-honors', biologyHonors),
    'biology-advanced': biologyCourse('biology-advanced', biologyAdvanced)
  },
  chemistry: {
    'chemistry-standard': chemistryCourse('chemistry-standard', chemistryStandard),
    'chemistry-honors': chemistryCourse('chemistry-honors', chemistryHonors),
    'chemistry-advanced': chemistryCourse('chemistry-advanced', chemistryAdvanced)
  },
  physics: {
    'physics-standard': physicsCourse('physics-standard', physicsStandard),
    'physics-honors': physicsCourse('physics-honors', physicsHonors),
    'physics-advanced': physicsCourse('physics-advanced', physicsAdvanced)
  }
};

/** Stable key for a registered course entry ("subject:courseId"). */
export function textbookCourseKey(entry) {
  return entry ? `${entry.subject}:${entry.courseId}` : '';
}

/** Every registered course entry, in registry order. */
export function listTextbookCourses() {
  return Object.values(TEXTBOOK_REGISTRY).flatMap((courses) => Object.values(courses));
}

/** Courses registered for a subject family (e.g. "physics"). */
export function coursesForSubject(subjectKey) {
  return Object.values(TEXTBOOK_REGISTRY[subjectKey] || {});
}

/** Resolve a course entry by subject + optional courseId (defaults to first). */
export function getTextbookCourse(subjectKey, courseId = null) {
  const bySubject = TEXTBOOK_REGISTRY[subjectKey];
  if (!bySubject) return null;
  if (courseId) return bySubject[courseId] || null;
  return Object.values(bySubject)[0] || null;
}

/** Resolve from a "subject:courseId" key. */
export function getTextbookCourseByKey(key) {
  const [subject, courseId] = String(key || '').split(':');
  return getTextbookCourse(subject, courseId || null);
}

/** Find the schedule period teaching this subject (prefers preferredPeriod). */
export function findPeriodForSubject(schedule, subjectKey, preferredPeriod = null) {
  const entries = Array.isArray(schedule) ? schedule : [];
  const matches = entries.filter((entry) => entry.teaching && subjectKeyFromCourse(entry.label) === subjectKey);
  if (!matches.length) return null;
  const preferred = matches.find((entry) => entry.period === preferredPeriod);
  return (preferred || matches[0]).period;
}

/**
 * Pick the course the reader should open by default:
 * the active Physics class if present, otherwise the first registered textbook
 * taught somewhere on the schedule, otherwise the first registered course.
 */
export function findActiveTextbookCourse(schedule, activePeriod = null) {
  const entries = Array.isArray(schedule) ? schedule : [];
  const ordered = [
    entries.find((entry) => entry.period === activePeriod && entry.teaching),
    ...entries.filter((entry) => entry.teaching && entry.period !== activePeriod)
  ].filter(Boolean);
  for (const candidate of ordered) {
    const subject = subjectKeyFromCourse(candidate.label);
    const entry = getTextbookCourse(subject);
    if (entry) return { entry, period: candidate.period, subject };
  }
  return null;
}

/** Flatten a course's units/chapters into [{ unit, chapter, section }]. */
export function flattenSections(course) {
  const textbook = course?.textbook || course;
  const rows = [];
  (textbook?.units || []).forEach((unit) => {
    (unit.chapters || []).forEach((chapter) => {
      (chapter.sections || []).forEach((section) => {
        rows.push({ unit, chapter, section });
      });
    });
  });
  return rows;
}

export function countChapters(course) {
  const textbook = course?.textbook || course;
  return (textbook?.units || []).reduce((total, unit) => total + (unit.chapters || []).length, 0);
}

export function countSections(course) {
  return flattenSections(course).length;
}

export function findSectionRef(course, sectionId) {
  return flattenSections(course).find((row) => row.section.id === sectionId || row.section.sectionNumber === sectionId) || null;
}

/** Page reference string, e.g. "Ch. 1, Sec. 1.1 · pp. 4–12". */
export function chapterPageRef(chapter, section) {
  return `Ch. ${chapter.chapterNumber}, Sec. ${section.sectionNumber} · pp. ${section.pages}`;
}

function sectionSearchText(course, { unit, chapter, section }) {
  const figureText = (section.figureIds || [])
    .map((figureId) => course?.figures?.[figureId])
    .filter(Boolean)
    .map((figure) => `${figure.title} ${figure.caption}`)
    .join(' ');
  return [
    `unit ${unit.unitNumber}`, unit.title,
    `ch ${chapter.chapterNumber}`, `chapter ${chapter.chapterNumber}`, chapter.title,
    section.sectionNumber, section.title, section.pages,
    ...(section.keyFacts || []),
    ...(section.paragraphs || []),
    ...((section.formulas || []).flatMap((formula) => [
      formula.id, formula.name, formula.equation, formula.latex, formula.variables
    ])),
    ...((section.vocab || []).flatMap((entry) => [entry.term, entry.definition])),
    ...((section.workedExamples || []).flatMap((example) => [example.title, example.prompt, example.answer])),
    ...((section.practiceProblems || []).flatMap((problem) => [problem.prompt, problem.answer])),
    ...(section.figureIds || []),
    figureText
  ].join(' ').toLowerCase();
}

/**
 * Basic client-side keyword section search: every whitespace token must appear
 * somewhere in the section's title, facts, formulas, vocab, pages, or figures.
 * Empty query returns every section.
 */
export function searchTextbook(course, query) {
  const tokens = String(query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  const rows = flattenSections(course);
  if (!tokens.length) return rows;
  return rows.filter((row) => {
    const haystack = sectionSearchText(course, row);
    return tokens.every((token) => haystack.includes(token));
  });
}

/** Pre-linked topic string used when handing a section to another Studio tool. */
export function textbookLinkTopic(chapter, section) {
  return `${section.title} — Ch. ${chapter.chapterNumber}: ${chapter.title} (Sec. ${section.sectionNumber}, pp. ${section.pages})`;
}

/**
 * Build the chapter/section/page title payload for "USE IN HANDOUT / SLIDES / QUIZ".
 * StudioTab turns `topic` into the target tool's prefilled TOPIC prompt.
 */
export function buildTextbookLink(course, unit, chapter, section, toolKey, period = null) {
  return {
    toolKey,
    subject: course.subject,
    courseId: course.courseId,
    courseTitle: course.textbook.title,
    period: period ?? null,
    unitId: unit.id,
    unitNumber: unit.unitNumber,
    unitTitle: unit.title,
    chapterId: chapter.id,
    chapterNumber: chapter.chapterNumber,
    chapterTitle: chapter.title,
    sectionId: section.id,
    sectionNumber: section.sectionNumber,
    sectionTitle: section.title,
    pages: section.pages,
    pageRef: chapterPageRef(chapter, section),
    topic: textbookLinkTopic(chapter, section)
  };
}

export function isFigureSaved(library, course, figureId) {
  if (!Array.isArray(library)) return false;
  return library.some((item) => (
    item?.toolKey === 'textbook'
    && item.textbookRef?.figureId === figureId
    && item.textbookRef?.courseId === course.courseId
    && item.textbookRef?.subject === course.subject
  ));
}

export function isFormulaSaved(library, course, formulaId) {
  if (!Array.isArray(library)) return false;
  return library.some((item) => (
    item?.toolKey === 'textbook'
    && item.textbookRef?.formulaId === formulaId
    && item.textbookRef?.courseId === course.courseId
    && item.textbookRef?.subject === course.subject
  ));
}

export function isQuestionSaved(library, course, questionId) {
  if (!Array.isArray(library)) return false;
  return library.some((item) => (
    item?.toolKey === 'textbook'
    && item.textbookRef?.type === 'question'
    && item.textbookRef?.questionId === questionId
    && item.textbookRef?.courseId === course.courseId
    && item.textbookRef?.subject === course.subject
  ));
}

function buildSectionCitation(course, unit, chapter, section) {
  return {
    subject: course.subject,
    courseId: course.courseId,
    courseTitle: course.textbook.title,
    unitId: unit.id,
    unitNumber: unit.unitNumber,
    unitTitle: unit.title,
    chapterId: chapter.id,
    chapterNumber: chapter.chapterNumber,
    chapterTitle: chapter.title,
    sectionId: section.id,
    sectionNumber: section.sectionNumber,
    sectionTitle: section.title,
    pages: section.pages,
    pageRef: chapterPageRef(chapter, section)
  };
}

/**
 * Build the reusable SAVED LIBRARY item for a textbook figure.
 * Deterministic id = one library copy per course figure; includes the SVG and
 * textbook citation so future Slides / Handout / HW / Quiz builders can reuse it.
 */
export function makeFigureLibraryItem(course, unit, chapter, section, figure) {
  const textbookRef = {
    ...buildSectionCitation(course, unit, chapter, section),
    type: 'figure',
    figureId: figure.id,
    figureTitle: figure.title
  };
  const title = `TEXTBOOK FIG · ${figure.title}`;
  const svg = course.renderFigure(figure.id);
  return {
    id: `textbook_${course.subject}_${course.courseId}_${figure.id}`,
    versionKey: `textbook:${course.subject}:${course.courseId}:${figure.id}`,
    toolKey: 'textbook',
    kindLabel: 'TEXTBOOK FIGURE',
    title,
    points: null,
    source: 'textbook',
    cost: 0,
    textbookRef,
    doc: {
      kindLabel: 'TEXTBOOK FIGURE',
      title,
      figureId: figure.id,
      figureTitle: figure.title,
      caption: figure.caption,
      svg,
      textbookRef,
      totalItems: 0
    }
  };
}

/**
 * Build the reusable SAVED LIBRARY item for a textbook formula.
 * Lightweight formula reference (name, equation, variables legend) tagged
 * `type: 'formula'` and carrying its chapter/section/page citation.
 */
export function makeFormulaLibraryItem(course, unit, chapter, section, formula) {
  const textbookRef = {
    ...buildSectionCitation(course, unit, chapter, section),
    type: 'formula',
    formulaId: formula.id,
    formulaName: formula.name,
    formulaEquation: formula.equation,
    formulaLatex: formula.latex || null,
    formulaVariables: formula.variables
  };
  const title = `TEXTBOOK FORMULA · ${formula.name}`;
  return {
    id: `textbook_${course.subject}_${course.courseId}_formula_${formula.id}`,
    versionKey: `textbook:${course.subject}:${course.courseId}:formula:${formula.id}`,
    toolKey: 'textbook',
    kindLabel: 'TEXTBOOK FORMULA',
    type: 'formula',
    title,
    points: null,
    source: 'textbook',
    cost: 0,
    textbookRef,
    doc: {
      kindLabel: 'TEXTBOOK FORMULA',
      type: 'formula',
      title,
      formulaId: formula.id,
      formulaName: formula.name,
      equation: formula.equation,
      latex: formula.latex || null,
      variables: formula.variables,
      textbookRef,
      totalItems: 0
    }
  };
}

/**
 * Build the reusable SAVED LIBRARY item for a generated textbook quiz question.
 * Tagged `type: 'question'` and carries the section citation plus the question
 * payload (prompt, choices, answer) so QUIZ / TEST can reuse it.
 */
export function makeQuestionLibraryItem(course, unit, chapter, section, question) {
  const textbookRef = {
    ...buildSectionCitation(course, unit, chapter, section),
    type: 'question',
    questionId: question.id,
    questionType: question.type,
    questionPrompt: question.prompt,
    questionChoices: question.choices || [],
    questionAnswer: question.answer,
    sectionId: question.sectionId || section.id
  };
  const title = `TEXTBOOK QUESTION · ${question.prompt.slice(0, 60)}`;
  return {
    id: `textbook_${course.subject}_${course.courseId}_question_${question.id}`,
    versionKey: `textbook:${course.subject}:${course.courseId}:question:${question.id}`,
    toolKey: 'textbook',
    kindLabel: 'TEXTBOOK QUESTION',
    type: 'question',
    title,
    points: null,
    source: 'textbook',
    cost: 0,
    textbookRef,
    doc: {
      kindLabel: 'TEXTBOOK QUESTION',
      type: 'question',
      title,
      questionId: question.id,
      questionType: question.type,
      prompt: question.prompt,
      choices: question.choices || [],
      answer: question.answer,
      sectionId: question.sectionId || section.id,
      textbookRef,
      totalItems: 1
    }
  };
}
