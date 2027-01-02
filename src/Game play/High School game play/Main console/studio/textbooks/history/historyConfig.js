// historyConfig.js — single data-driven config for the History & Social Studies
// textbook shelf (Grade 9-12 blueprint). Pure JS so it can be imported by
// Node tests and by textbooks/index.js without a Vite glob.
//
// Expected on-disk layout for each track's textbook:
//   textbooks/history/<subject>/<track>/textbook.json
// When a textbook.json is added, historyData.js picks it up automatically and
// the Open Textbook / Build Assignment buttons enable themselves.

import {
  FIGURES as worldHistoryFigures,
  renderFigure as renderWorldHistoryFigure
} from './world_history/figures.js';
import {
  FIGURES as modernWorldHistoryFigures,
  renderFigure as renderModernWorldHistoryFigure
} from './modern_world_history/figures.js';
import {
  FIGURES as usHistoryFigures,
  renderFigure as renderUsHistoryFigure
} from './us_history/figures.js';
import {
  FIGURES as civicsFigures,
  renderFigure as renderCivicsFigure
} from '../civics/figures.js';

export const HISTORY_TRACKS = ['standard', 'honors', 'advanced'];

// Subject -> figure library. Other history subjects stay empty until authored.
const HISTORY_FIGURES = {
  world_history: { figures: worldHistoryFigures, render: renderWorldHistoryFigure },
  modern_world_history: { figures: modernWorldHistoryFigures, render: renderModernWorldHistoryFigure },
  us_history: { figures: usHistoryFigures, render: renderUsHistoryFigure },
  civics: { figures: civicsFigures, render: renderCivicsFigure }
};

export const HISTORY_TRACK_LABELS = {
  standard: 'STANDARD',
  honors: 'HONORS',
  advanced: 'ADVANCED'
};

// Prepared in display order: group -> course -> track.
export const HISTORY_COURSE_CONFIG = [
  // Grade 9 — World History (9 units)
  {
    grade: 9, group: 'world_history', groupTitle: 'GRADE 9 — WORLD HISTORY',
    subject: 'world_history', shortLabel: 'WORLD HIST', track: 'standard',
    courseId: 'world_history-standard', unitCount: 9, unitNote: 'FOUNDATIONS TO 1500',
    title: 'World History: Foundations to 1500',
    tagline: 'Grade 9 · 9 Units · Standard Track',
    edition: 'Retro Academy History · Grade 9',
    dataFile: 'world_history/standard/textbook.json'
  },
  {
    grade: 9, group: 'world_history', groupTitle: 'GRADE 9 — WORLD HISTORY',
    subject: 'world_history', shortLabel: 'WORLD HIST', track: 'honors',
    courseId: 'world_history-honors', unitCount: 9, unitNote: 'FOUNDATIONS TO 1500 · HONORS',
    title: 'World History: Foundations to 1500 — Honors',
    tagline: 'Grade 9 · 9 Units · Honors Track',
    edition: 'Retro Academy History · Grade 9 Honors',
    dataFile: 'world_history/honors/textbook.json'
  },
  {
    grade: 9, group: 'world_history', groupTitle: 'GRADE 9 — WORLD HISTORY',
    subject: 'world_history', shortLabel: 'WORLD HIST', track: 'advanced',
    courseId: 'world_history-advanced', unitCount: 9, unitNote: 'FOUNDATIONS TO 1500 · ADVANCED',
    title: 'World History: Foundations to 1500 — Advanced',
    tagline: 'Grade 9 · 9 Units · Advanced Track',
    edition: 'Retro Academy History · Grade 9 Advanced',
    dataFile: 'world_history/advanced/textbook.json'
  },

  // Grade 10 — Modern World History (10 units)
  {
    grade: 10, group: 'modern_world_history', groupTitle: 'GRADE 10 — MODERN WORLD HISTORY',
    subject: 'modern_world_history', shortLabel: 'MODERN WORLD', track: 'standard',
    courseId: 'modern_world_history-standard', unitCount: 10, unitNote: '1500 TO PRESENT',
    title: 'Modern World History: 1500 to Present',
    tagline: 'Grade 10 · 10 Units · Standard Track',
    edition: 'Retro Academy History · Grade 10',
    dataFile: 'modern_world_history/standard/textbook.json'
  },
  {
    grade: 10, group: 'modern_world_history', groupTitle: 'GRADE 10 — MODERN WORLD HISTORY',
    subject: 'modern_world_history', shortLabel: 'MODERN WORLD', track: 'honors',
    courseId: 'modern_world_history-honors', unitCount: 10, unitNote: '1500 TO PRESENT · HONORS',
    title: 'Modern World History: 1500 to Present — Honors',
    tagline: 'Grade 10 · 10 Units · Honors Track',
    edition: 'Retro Academy History · Grade 10 Honors',
    dataFile: 'modern_world_history/honors/textbook.json'
  },
  {
    grade: 10, group: 'modern_world_history', groupTitle: 'GRADE 10 — MODERN WORLD HISTORY',
    subject: 'modern_world_history', shortLabel: 'MODERN WORLD', track: 'advanced',
    courseId: 'modern_world_history-advanced', unitCount: 10, unitNote: '1500 TO PRESENT · ADVANCED',
    title: 'Modern World History: 1500 to Present — Advanced',
    tagline: 'Grade 10 · 10 Units · Advanced Track',
    edition: 'Retro Academy History · Grade 10 Advanced',
    dataFile: 'modern_world_history/advanced/textbook.json'
  },

  // Grade 11 — U.S. History (15 units; Standard starts at Unit 4 / 1861)
  {
    grade: 11, group: 'us_history', groupTitle: 'GRADE 11 — U.S. HISTORY',
    subject: 'us_history', shortLabel: 'U.S. HISTORY', track: 'standard',
    courseId: 'us_history-standard', unitCount: 15, unitStart: 4,
    unitNote: 'STARTS AT UNIT 4 · 1861 CIVIL WAR',
    title: 'U.S. History: Civil War to Present',
    tagline: 'Grade 11 · Units 4–15 · Starts at 1861 Civil War',
    edition: 'Retro Academy History · Grade 11',
    dataFile: 'us_history/standard/textbook.json'
  },
  {
    grade: 11, group: 'us_history', groupTitle: 'GRADE 11 — U.S. HISTORY',
    subject: 'us_history', shortLabel: 'U.S. HISTORY', track: 'honors',
    courseId: 'us_history-honors', unitCount: 15,
    unitNote: 'PRE-1491 → PRESENT · HONORS',
    title: 'U.S. History: Pre-1491 to Present — Honors',
    tagline: 'Grade 11 · 15 Units · Pre-1491 to Present',
    edition: 'Retro Academy History · Grade 11 Honors',
    dataFile: 'us_history/honors/textbook.json'
  },
  {
    grade: 11, group: 'us_history', groupTitle: 'GRADE 11 — U.S. HISTORY',
    subject: 'us_history', shortLabel: 'U.S. HISTORY', track: 'advanced',
    courseId: 'us_history-advanced', unitCount: 15,
    unitNote: 'PRE-1491 → PRESENT · ADVANCED',
    title: 'U.S. History: Pre-1491 to Present — Advanced',
    tagline: 'Grade 11 · 15 Units · Pre-1491 to Present',
    edition: 'Retro Academy History · Grade 11 Advanced',
    dataFile: 'us_history/advanced/textbook.json'
  },

  // Grade 12 — Civics & Government (Semester 1, 6 units)
  {
    grade: 12, group: 'civics', groupTitle: 'GRADE 12 — CIVICS & GOVERNMENT',
    subject: 'civics', shortLabel: 'CIVICS', track: 'standard', semester: 'SEMESTER 1',
    courseId: 'civics-standard', unitCount: 6, unitNote: 'SEMESTER 1 · 6 UNITS',
    title: 'Civics & Government',
    tagline: 'Grade 12 · Semester 1 · Standard Track',
    edition: 'Retro Academy History · Grade 12 Civics',
    dataFile: 'civics/standard/textbook.json'
  },
  {
    grade: 12, group: 'civics', groupTitle: 'GRADE 12 — CIVICS & GOVERNMENT',
    subject: 'civics', shortLabel: 'CIVICS', track: 'honors', semester: 'SEMESTER 1',
    courseId: 'civics-honors', unitCount: 6, unitNote: 'SEMESTER 1 · 6 UNITS · HONORS',
    title: 'Civics & Government — Honors',
    tagline: 'Grade 12 · Semester 1 · Honors Track',
    edition: 'Retro Academy History · Grade 12 Civics Honors',
    dataFile: 'civics/honors/textbook.json'
  },
  {
    grade: 12, group: 'civics', groupTitle: 'GRADE 12 — CIVICS & GOVERNMENT',
    subject: 'civics', shortLabel: 'CIVICS', track: 'advanced', semester: 'SEMESTER 1',
    courseId: 'civics-advanced', unitCount: 6, unitNote: 'SEMESTER 1 · 6 UNITS · ADVANCED',
    title: 'Civics & Government — Advanced',
    tagline: 'Grade 12 · Semester 1 · Advanced Track',
    edition: 'Retro Academy History · Grade 12 Civics Advanced',
    dataFile: 'civics/advanced/textbook.json'
  },

  // Grade 12 — Economics (Semester 2, 10 units)
  {
    grade: 12, group: 'economics', groupTitle: 'GRADE 12 — ECONOMICS (MICRO & MACRO)',
    subject: 'economics', shortLabel: 'ECONOMICS', track: 'standard', semester: 'SEMESTER 2',
    courseId: 'economics-standard', unitCount: 10, unitNote: 'SEMESTER 2 · 10 UNITS · MICRO & MACRO',
    title: 'Economics: Micro & Macro',
    tagline: 'Grade 12 · Semester 2 · Standard Track',
    edition: 'Retro Academy History · Grade 12 Economics',
    dataFile: 'economics/standard/textbook.json'
  },
  {
    grade: 12, group: 'economics', groupTitle: 'GRADE 12 — ECONOMICS (MICRO & MACRO)',
    subject: 'economics', shortLabel: 'ECONOMICS', track: 'honors', semester: 'SEMESTER 2',
    courseId: 'economics-honors', unitCount: 10, unitNote: 'SEMESTER 2 · 10 UNITS · HONORS',
    title: 'Economics: Micro & Macro — Honors',
    tagline: 'Grade 12 · Semester 2 · Honors Track',
    edition: 'Retro Academy History · Grade 12 Economics Honors',
    dataFile: 'economics/honors/textbook.json'
  },
  {
    grade: 12, group: 'economics', groupTitle: 'GRADE 12 — ECONOMICS (MICRO & MACRO)',
    subject: 'economics', shortLabel: 'ECONOMICS', track: 'advanced', semester: 'SEMESTER 2',
    courseId: 'economics-advanced', unitCount: 10, unitNote: 'SEMESTER 2 · 10 UNITS · ADVANCED',
    title: 'Economics: Micro & Macro — Advanced',
    tagline: 'Grade 12 · Semester 2 · Advanced Track',
    edition: 'Retro Academy History · Grade 12 Economics Advanced',
    dataFile: 'economics/advanced/textbook.json'
  }
];

/** Ordered course groups derived from the single config array. */
export const HISTORY_GROUPS = HISTORY_COURSE_CONFIG.reduce((groups, entry) => {
  if (!groups.some((group) => group.id === entry.group)) {
    groups.push({
      id: entry.group,
      title: entry.groupTitle,
      grade: entry.grade,
      semester: entry.semester || null,
      unitCount: entry.unitCount
    });
  }
  return groups;
}, []);

export const HISTORY_SUBJECTS = [...new Set(HISTORY_COURSE_CONFIG.map((entry) => entry.subject))];

export function isHistorySubject(subject) {
  return HISTORY_SUBJECTS.includes(String(subject || '').toLowerCase());
}

export function historyCourseKey(course) {
  return course ? `${course.subject}:${course.courseId}` : '';
}

function normalizeDataPath(path) {
  return String(path || '').replace(/^\.\//, '');
}

/** Turn one config entry + optional textbook.json data into a course object. */
export function toHistoryCourse(entry, textbook = null) {
  const hasTextbook = Boolean(textbook && Array.isArray(textbook.units));
  const resolved = hasTextbook ? textbook : null;
  const figureSet = HISTORY_FIGURES[entry.subject] || null;
  return {
    subject: entry.subject,
    courseId: entry.courseId,
    label: resolved?.title || entry.title,
    shortLabel: entry.shortLabel,
    track: entry.track,
    grade: entry.grade,
    group: entry.group,
    groupTitle: entry.groupTitle,
    semester: entry.semester || null,
    unitCount: entry.unitCount,
    unitNote: entry.unitNote || '',
    dataFile: entry.dataFile,
    hasTextbook,
    textbook: resolved || {
      title: entry.title,
      shortTitle: entry.title,
      tagline: entry.tagline,
      edition: entry.edition,
      track: entry.track,
      units: []
    },
    figures: figureSet ? figureSet.figures : {},
    renderFigure: (figureId) => (figureSet ? figureSet.render(figureId, entry.track) : '')
  };
}

/**
 * Merge on-disk textbook data (keyed by dataFile path) with the config.
 * Any course without data still returns a safe placeholder course object.
 */
export function resolveHistoryCourses(textbookByFile = {}) {
  const normalized = {};
  Object.entries(textbookByFile || {}).forEach(([path, data]) => {
    normalized[normalizeDataPath(path)] = data;
  });
  return HISTORY_COURSE_CONFIG.map((entry) => toHistoryCourse(entry, normalized[entry.dataFile] || null));
}

/** Placeholder-only course list (no disk data) — safe for pure/Node callers. */
export function listHistoryCourses() {
  return resolveHistoryCourses({});
}

export function getHistoryCourse(courseId, subject = null) {
  const config = HISTORY_COURSE_CONFIG.find((entry) => entry.courseId === courseId && (!subject || entry.subject === subject));
  return config ? toHistoryCourse(config, null) : null;
}

/** Group resolved courses by their config group, keeping config order. */
export function groupHistoryCourses(courses = []) {
  return HISTORY_GROUPS.map((group) => ({
    ...group,
    courses: courses.filter((course) => course.group === group.id)
  })).filter((group) => group.courses.length > 0);
}
