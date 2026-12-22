// run-console-profile-tests.mjs — tests for the Teacher Set Up → console bridge:
// contract schedule derivation, deterministic per-period rosters, syllabus defaults.
// Run with: node tests/run-console-profile-tests.mjs

import assert from 'node:assert/strict';
import {
  deriveConsoleProfile,
  buildInitialSyllabusFor,
  schoolHeaderFromType,
  classGroupKey,
  linkedPeriodsFor
} from '../src/Game play/High School game play/Main console/consoleProfile.js';
import { subjectKeyFromCourse } from '../src/Game play/High School game play/Main console/studio/courseModel.js';
import { presetsForSubject, SUBJECT_SYLLABUS_CATEGORIES } from '../src/Game play/High School game play/Main console/gradebook/categoryOptions.js';

let passed = 0;
let failed = 0;
const failures = [];

function test(name, run) {
  try {
    run();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    failures.push({ name, error });
    console.log(`FAIL  ${name} -> ${error.message}`);
  }
}

const CONTRACT = {
  periodA: { name: 'AP History', grade: '11th', level: 'AP', sec: 'Sec #001' },
  periodB: { name: 'Honors Civics', grade: '10th', level: 'Honors', sec: 'Sec #002' },
  periodC: { isPrep: true, name: 'Teacher Prep / Study Hall' },
  periodD: { isLunch: true, name: 'Lunch Wave 2' },
  periodE: { name: 'Chemistry', grade: '10th', level: 'Standard', sec: 'Sec #003' }
};

const AVATAR = { name: 'Alex Zhu', contractSchedule: CONTRACT };

// ---------------------------------------------------------------------------
// schedule derivation
// ---------------------------------------------------------------------------

test('schedule: contract slots map letters → periods with real course labels', () => {
  const { schedule, derived } = deriveConsoleProfile({ playerAvatar: AVATAR });
  assert.equal(derived, true);
  assert.equal(schedule.length, 9, 'eight slots + HOMEROOM (P9)');
  // CLASS ORDER: homeroom first, then the slots, free last
  assert.equal(schedule[0].isHomeroom, true, 'HOMEROOM leads the day');
  assert.equal(schedule[0].period, 9);
  assert.equal(schedule[0].attending, true);
  assert.equal(schedule[1].period, 1);
  assert.match(schedule[1].label, /AP History/);
  assert.equal(schedule[1].teaching, true);
  assert.equal(schedule[1].courseName, 'AP History');
});

test('schedule: prep and lunch slots are non-teaching with labels', () => {
  const { schedule } = deriveConsoleProfile({ playerAvatar: AVATAR });
  const prep = schedule.find((entry) => entry.period === 3);
  assert.equal(prep.teaching, false);
  assert.match(prep.label, /STUDY HALL/i);
  assert.equal(prep.attending, true, 'study hall takes roll');
  const lunch = schedule.find((entry) => entry.period === 4);
  assert.equal(lunch.teaching, false);
  assert.match(lunch.label, /Lunch/i);
  assert.equal(schedule[7].teaching, false, 'period 8 is free');
});

test('schedule: standalone boot falls back to DEFAULT_SCHEDULE untouched', () => {
  const { schedule, derived, periodRosters } = deriveConsoleProfile({});
  assert.equal(derived, false);
  assert.match(schedule[1].label, /AP History/); // old hardcoded labels survive
  assert.equal(periodRosters, null);
});

// ---------------------------------------------------------------------------
// per-period rosters
// ---------------------------------------------------------------------------

test('rosters: teaching periods get 18–24 students with real course labels', () => {
  const { schedule, periodRosters } = deriveConsoleProfile({ playerAvatar: AVATAR });
  const p1 = periodRosters[1];
  assert.ok(p1.length >= 18 && p1.length <= 24);
  assert.ok(p1.every((student) => student.className === 'AP History'));
  assert.ok(p1[0].rosterLabel.includes('AP History'));
  assert.ok(p1[0].rosterLabel.includes('Period A'));
  // STUDY HALL now takes attendance (roster for roll call) but stays ungraded
  assert.ok(periodRosters[3] && periodRosters[3].length >= 18 && periodRosters[3].length <= 24, 'prep/study hall gets an attendance roster');
  assert.ok(schedule.find((entry) => entry.period === 3).attending === true, 'prep is attending');
  assert.ok(periodRosters[9] && periodRosters[9].length >= 18, 'HOMEROOM gets an attendance roster');
  assert.equal(schedule.find((entry) => entry.period === 9).teaching, false, 'homeroom never grades (still non-teaching)');
  assert.ok(periodRosters[4] === undefined, 'lunch period has no roster');
});

test('rosters: deterministic — the same save always shows the same kids', () => {
  const first = deriveConsoleProfile({ playerAvatar: AVATAR });
  const second = deriveConsoleProfile({ playerAvatar: AVATAR });
  const names1 = first.periodRosters[1].map((s) => s.name).join('|');
  const names2 = second.periodRosters[1].map((s) => s.name).join('|');
  assert.equal(names1, names2);
  assert.notEqual(first.periodRosters[1].map((s) => s.name).join('|'), first.periodRosters[5] && '', 'rosters differ across classes');
  // different teacher name → different rosters
  const other = deriveConsoleProfile({ playerAvatar: { name: 'A. Teacher', contractSchedule: CONTRACT } });
  assert.notEqual(other.periodRosters[1].map((s) => s.name).join('|'), names1);
});

// ---------------------------------------------------------------------------
// subject alignment
// ---------------------------------------------------------------------------

test('subjects: per-period subject keys drive studio layouts', () => {
  const { subjects } = deriveConsoleProfile({ playerAvatar: AVATAR });
  assert.equal(subjects[1], 'social', 'AP History → social');
  assert.equal(subjects[2], 'social', 'Honors Civics → social');
  assert.equal(subjects[5], 'chemistry', 'Chemistry → chemistry family');
});

// ---------------------------------------------------------------------------
// syllabi per subject
// ---------------------------------------------------------------------------

test('syllabus defaults: subject-exclusive weights per course', () => {
  const chem = buildInitialSyllabusFor({ courseName: 'Chemistry' });
  const labels = chem.categories.map((cat) => cat.label);
  assert.ok(labels.includes('Labs / Practicals'), 'chem syllabus includes a science-exclusive category');
  assert.ok(chem.categories.reduce((sum, cat) => sum + cat.weights['1'], 0) === 100, 'weights total 100');
  const history = buildInitialSyllabusFor({ courseName: 'AP History' });
  assert.ok(history.categories.map((cat) => cat.label).some((label) => label.length > 0));
  assert.ok(!history.categories.map((cat) => cat.label).includes('Lab Reports'), 'no labs in history syllabus!');
});

// ---------------------------------------------------------------------------
// linked syllabi (same class name + type)
// ---------------------------------------------------------------------------

test('linked syllabi: same class name + level share a group, section and period ignored', () => {
  const schedule = [
    { period: 1, label: 'P1 - World History [Advanced] - Sec #001', teaching: true, courseName: 'World History', level: 'Advanced', sec: 'Sec #001' },
    { period: 2, label: 'P2 - World History [Standard] - Sec #002', teaching: true, courseName: 'World History', level: 'Standard', sec: 'Sec #002' },
    { period: 3, label: 'P3 - World History [Advanced] - Sec #003', teaching: true, courseName: 'World History', level: 'Advanced', sec: 'Sec #003' },
    { period: 4, label: 'P4 - Chemistry [Honors] - Sec #004', teaching: true, courseName: 'Chemistry', level: 'Honors', sec: 'Sec #004' },
    { period: 5, label: 'P5 — STUDY HALL (E)', teaching: false, attending: true }
  ];
  assert.equal(classGroupKey(schedule[0]), classGroupKey(schedule[2]), 'same name + level links');
  assert.notEqual(classGroupKey(schedule[0]), classGroupKey(schedule[1]), 'different level stays separate');
  assert.equal(classGroupKey(schedule[4]), null, 'non-teaching entries never link');
  const linked = linkedPeriodsFor(schedule, 1).map((entry) => entry.period);
  assert.deepEqual(linked, [1, 3]);
  assert.deepEqual(linkedPeriodsFor(schedule, 2).map((entry) => entry.period), [2]);
});

test('linked syllabi: label fallback parses DEFAULT_SCHEDULE-style entries', () => {
  const a = { period: 2, label: 'P2 — AP History', teaching: true };
  const b = { period: 4, label: 'P4 — AP History', teaching: true };
  const c = { period: 6, label: 'P6 — US History', teaching: true };
  assert.equal(classGroupKey(a), classGroupKey(b));
  assert.notEqual(classGroupKey(a), classGroupKey(c));
});

// ---------------------------------------------------------------------------
// school header
// ---------------------------------------------------------------------------

test('paper header: school-type aware', () => {
  assert.equal(schoolHeaderFromType('High'), 'RETRO HIGH SCHOOL');
  assert.equal(schoolHeaderFromType('Middle'), 'RETRO MIDDLE SCHOOL');
  assert.equal(schoolHeaderFromType('Elementary'), 'RETRO ELEMENTARY SCHOOL');
  assert.equal(schoolHeaderFromType(null), 'RETRO HIGH SCHOOL', 'standalone boots keep the old header');
});

test('subject model: course-name detection matches contract-style labels', () => {
  assert.equal(subjectKeyFromCourse('Algebra I'), 'math');
  assert.equal(subjectKeyFromCourse('Spanish II'), 'worldlang');
  assert.equal(subjectKeyFromCourse('Earth Science'), 'biology');
  assert.ok(SUBJECT_SYLLABUS_CATEGORIES.worldlang.includes('Listening Checks'), 'worldlang syllabus set exists');
});

// ---------------------------------------------------------------------------

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
