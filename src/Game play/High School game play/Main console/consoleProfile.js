// consoleProfile.js — bridges the Teacher Set Up snapshot to the Main Console
// gameplay data. Reads only props MainConsole already receives (playerAvatar
// carries teacherProfile.contractSchedule + lunch wave). Pure + testable:
// same save → same schedule and the same per-period student rosters.

import { DEFAULT_SCHEDULE } from './attendance/schedule.js';
import { subjectKeyFromCourse } from './studio/courseModel.js';
import { presetsForSubject, SUBJECT_SYLLABUS_CATEGORIES } from './gradebook/categoryOptions.js';
import { generateRoster } from '../../../../services/studentGenerator.js';

const LETTER_PERIODS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

// deterministic per-section seed: FNV-1a over the section key
function seedFromKey(key) {
  let hash = 2166136261;
  const text = String(key || '');
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// mulberry32 PRNG so the roster generator can be re-seeded deterministically
function mulberry32(seed) {
  let state = seed >>> 0;
  return function random() {
    state = (state + 0x6D2B79F5) >>> 0;
    let out = Math.imul(state ^ (state >>> 15), 1 | state);
    out = (out + Math.imul(out ^ (out >>> 7), 61 | out)) ^ out;
    return ((out ^ (out >>> 14)) >>> 0) / 4294967296;
  };
}

/** Per-seeding stats so the SAME save always shows the SAME kids per class. */
function seedRoster(rosterKey, size) {
  return generateRoster(size, mulberry32(seedFromKey(rosterKey)));
}

/** Reshape a contract slot into the DEFAULT_SCHEDULE entry shape. */
function slotToEntry(period, letter, slot) {
  const base = { period, letter };
  if (!slot) return { ...base, label: `P${period} — Free`, teaching: false };
  if (slot.isLunch) return { ...base, label: `P${period} — Lunch Wave`, teaching: false };
  if (slot.isPrep) {
    return {
      ...base,
      label: `P${period} — PREP: ${String(slot.name || 'Planning').toUpperCase()}`,
      teaching: false
    };
  }
  const level = slot.level || 'Standard';
  const sec = slot.sec || 'Sec #000';
  return {
    ...base,
    label: `P${period} - ${slot.name || 'Class'}${level && level !== 'Standard' ? ` [${level}]` : ''}${sec ? ` - ${sec}` : ''}`,
    teaching: true,
    courseName: slot.name || 'Class',
    level,
    sec,
    grade: slot.grade || ''
  };
}

/**
 * Build the console profile from Teacher Set Up props.
 * @returns {{ derived: boolean, schedule: Array, periodRosters: Object|null, subjects: Object, fallbackStudents: Array|null }}
 */
export function deriveConsoleProfile({ playerAvatar = null } = {}) {
  const contract = playerAvatar?.contractSchedule || null;
  const teacherName = playerAvatar?.name || playerAvatar?.rosterName || 'Teacher';
  if (!contract || typeof contract !== 'object') {
    return { derived: false, schedule: DEFAULT_SCHEDULE, periodRosters: null, subjects: {}, fallbackStudents: null };
  }

  const schedule = [];
  LETTER_PERIODS.forEach((letter, index) => {
    const slot = contract[`period${letter}`] || null;
    schedule.push(slotToEntry(index + 1, letter, slot));
  });
  // period 8: rotating lunch / free close
  schedule.push({ period: 8, letter: 'H', label: 'P8 — Free', teaching: false });

  const periodRosters = {};
  const subjects = {};
  schedule.forEach((entry) => {
    if (!entry.teaching) return;
    const rosterKey = `${teacherName}|P${entry.period}|${entry.label}`;
    const size = 18 + (seedFromKey(rosterKey) % 7); // 18..24 students
    const students = seedRoster(rosterKey, size).map((student, studentIndex) => ({
      ...student,
      id: `${entry.letter}-${entry.sec || 'S'}-${studentIndex + 1}-${student.name.replace(/\s+/g, '')}`,
      className: entry.courseName || 'Class',
      classGrade: entry.level || 'Standard',
      sectionCode: entry.sec || null,
      rosterLabel: `${entry.courseName || 'Class'} | ${entry.sec || 'Sec #000'} | Period ${entry.letter}`,
      sectionTeacherName: teacherName
    }));
    periodRosters[entry.period] = students;
    subjects[entry.period] = subjectKeyFromCourse(entry.courseName || entry.label);
  });

  return { derived: true, schedule, periodRosters, subjects, fallbackStudents: null };
}

/** School header text per school type (papers print it at the top). */
export function schoolHeaderFromType(schoolType) {
  const type = String(schoolType || '').toLowerCase();
  if (type.includes('elementary')) return 'RETRO ELEMENTARY SCHOOL';
  if (type.includes('middle')) return 'RETRO MIDDLE SCHOOL';
  return 'RETRO HIGH SCHOOL';
}

// ---------------------------------------------------------------------------
// Per-subject seed assignment templates + per-subject syllabus defaults, so
// each player-built class seeds realistic graded work and a matching syllabus.
// ---------------------------------------------------------------------------

const SEED_TEMPLATES_BY_SUBJECT = {
  social: [
    { title: (c) => `${c} | Unit Check-In`, category: 'Quizzes', maxPoints: 20 },
    { title: (c) => `DBQ: ${c}`, category: 'Classwork / Handouts', maxPoints: 25 },
    { title: (c) => `HW: ${c} Reading`, category: 'Homework', maxPoints: 10 }
  ],
  math: [
    { title: (c) => `${c} | Problem Set 1`, category: 'Problem Sets', maxPoints: 20 },
    { title: (c) => `${c} | Skill Quiz`, category: 'Quizzes', maxPoints: 15 },
    { title: (c) => `HW: ${c} Practice`, category: 'Homework', maxPoints: 10 }
  ],
  chemistry: [
    { title: (c) => `${c} | Unit Quiz`, category: 'Quizzes', maxPoints: 20 },
    { title: (c) => `${c} Lab Report`, category: 'Lab Reports', maxPoints: 25 },
    { title: (c) => `HW: ${c} Worksheet`, category: 'Homework', maxPoints: 10 }
  ],
  physics: [
    { title: (c) => `${c} | Unit Quiz`, category: 'Quizzes', maxPoints: 20 },
    { title: (c) => `${c} Lab Report`, category: 'Lab Reports', maxPoints: 25 },
    { title: (c) => `HW: ${c} Problem Set`, category: 'Problem Sets', maxPoints: 10 }
  ],
  biology: [
    { title: (c) => `${c} | Unit Quiz`, category: 'Quizzes', maxPoints: 20 },
    { title: (c) => `${c} Lab Report`, category: 'Lab Reports', maxPoints: 25 },
    { title: (c) => `HW: ${c} Worksheet`, category: 'Homework', maxPoints: 10 }
  ],
  english: [
    { title: (c) => `${c} | Reading Quiz`, category: 'Quizzes', maxPoints: 20 },
    { title: (c) => `${c} Essay`, category: 'Essays / Writing', maxPoints: 40 },
    { title: (c) => `HW: ${c} Annotations`, category: 'Annotations / Drafts', maxPoints: 10 }
  ],
  worldlang: [
    { title: (c) => `${c} | Vocab Quiz`, category: 'Quizzes', maxPoints: 20 },
    { title: (c) => `${c} Conjugation Drill`, category: 'Conjugation Drills', maxPoints: 15 },
    { title: (c) => `HW: ${c} Translation`, category: 'Translations', maxPoints: 10 }
  ],
  general: [
    { title: (c) => `${c} | Unit Quiz`, category: 'Quizzes', maxPoints: 20 },
    { title: (c) => `${c} | Project`, category: 'Projects / Presentations', maxPoints: 30 },
    { title: (c) => `HW: ${c} Practice`, category: 'Homework', maxPoints: 10 }
  ]
};

const FALLBACK_SEED_TEMPLATES = [
  { title: (c) => `${c} | Unit Check-In`, category: 'Quizzes', maxPoints: 20 },
  { title: (c) => `${c} | Project`, category: 'Projects / Presentations', maxPoints: 30 },
  { title: (c) => `HW: ${c} Practice`, category: 'Homework', maxPoints: 10 }
];

/** Seed assignments for one teaching period, titled from the real course name. */
export function buildSeedAssignmentsForPeriod(entry, periodIndex = 0) {
  const course = (entry && (entry.courseName || String(entry.label || '').replace(/^P\d+ - /, ''))) || 'Class';
  const templates = (SEED_TEMPLATES_BY_SUBJECT[subjectKeyFromCourse(entry && entry.courseName)] || FALLBACK_SEED_TEMPLATES).slice(0, 2 + (periodIndex % 2));
  return templates.map((template, i) => ({
    id: `asg_p${entry && entry.period ? entry.period : periodIndex}_${i}`,
    title: template.title(course),
    category: template.category,
    maxPoints: template.maxPoints,
    period: entry && entry.period ? entry.period : periodIndex,
    day: 1,
    quarter: 1
  }));
}

export const TEACHING_PERIODS_OF = (schedule) => (schedule || DEFAULT_SCHEDULE).filter((entry) => entry.teaching).map((entry) => entry.period);

const DEFAULT_SYLLABUS_BASE = {
  cutoffs: { 'A+': 97, A: 93, 'A-': 90, 'B+': 87, B: 83, 'B-': 80, 'C+': 77, C: 73, 'C-': 70, 'D+': 67, D: 63, 'D-': 60 },
  policies: { lateWork: '-10', dropLowest: 0 }
};

/** Per-subject default syllabus (weights preserved; subject-exclusive labels). */
export function buildInitialSyllabusFor(entry) {
  const presets = presetsForSubject(subjectKeyFromCourse(entry && entry.courseName));
  if (!presets || presets.length < 4) return { categories: DEFAULT_SYLLABUS_CATEGORIES, ...DEFAULT_SYLLABUS_BASE };
  const subject = subjectKeyFromCourse(entry && entry.courseName);
  const family = (subject === 'chemistry' || subject === 'physics' || subject === 'biology') ? 'science'
    : ['social', 'math', 'english', 'worldlang'].includes(subject) ? subject : null;
  const exclusive = family ? SUBJECT_SYLLABUS_CATEGORIES[family] : null;

  const pick = (label) => presets.includes(label);
  const rows = [
    { id: 'cat_att', label: pick('Participation / Binder Checks') ? 'Participation / Binder Checks' : 'Participation', w: 10 },
    // subject-exclusive category replaces the generic Classwork slot
    { id: 'cat_ex', label: exclusive ? exclusive[0] : (pick('Classwork / Handouts') ? 'Classwork / Handouts' : 'Classwork'), w: 15 },
    { id: 'cat_hw', label: 'Homework', w: 20 },
    { id: 'cat_quiz', label: 'Quizzes', w: 25 },
    { id: 'cat_exam', label: pick('Exams / Tests') ? 'Exams / Tests' : 'Exams', w: 30 }
  ];
  return {
    categories: rows.map((row) => ({ id: row.id, label: row.label, weights: { 1: row.w, 2: row.w, 3: row.w, 4: row.w } })),
    ...DEFAULT_SYLLABUS_BASE
  };
}

const DEFAULT_SYLLABUS_CATEGORIES = [
  { id: 'cat_att', label: 'Attendance', weights: { 1: 15, 2: 15, 3: 15, 4: 15 } },
  { id: 'cat_part', label: 'Participation', weights: { 1: 10, 2: 10, 3: 10, 4: 10 } },
  { id: 'cat_hw', label: 'Homework', weights: { 1: 20, 2: 20, 3: 20, 4: 20 } },
  { id: 'cat_quiz', label: 'Quizzes', weights: { 1: 25, 2: 25, 3: 25, 4: 25 } },
  { id: 'cat_exam', label: 'Exams', weights: { 1: 30, 2: 30, 3: 30, 4: 30 } }
];

/** Syllabus map keyed by period for a schedule (subject-aware when derived). */
export function buildInitialSyllabi(schedule = null) {
  return Object.fromEntries(
    (schedule || DEFAULT_SCHEDULE).map((entry) => [entry.period, buildInitialSyllabusFor(entry)])
  );
}
