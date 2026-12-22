// run-gradebook-tests.mjs — dependency-free test runner for the gradebook logic.
// Run with: npm test (or: node tests/run-gradebook-tests.mjs)

import assert from 'node:assert/strict';
import {
  LETTER_ROWS,
  autoBalanceWeights,
  autoBalanceWeightsAllQuarters,
  computeClassStats,
  computeStudentGrade,
  evaluateSyllabusImpact,
  fuzzyCategoryClass,
  letterColor,
  letterFor,
  normalizeCutoffs,
  standinClassStatsFor,
  standinGradeFor,
  totalWeight,
  weightFor
} from '../src/Game play/High School game play/Main console/gradebook/gradeCalculations.js';
import {
  CUSTOM_CHOICE,
  NEW_CATEGORY_PRESETS
} from '../src/Game play/High School game play/Main console/gradebook/categoryOptions.js';

const cutoffs = { 'A+': 97, A: 93, 'A-': 90, 'B+': 87, B: 83, 'B-': 80, 'C+': 77, C: 73, 'C-': 70, 'D+': 67, D: 63, 'D-': 60 };
const weights = (v) => ({ 1: v, 2: v, 3: v, 4: v });

const baselineSyllabus = {
  categories: [
    { id: 'c1', label: 'Attendance', weights: weights(15) },
    { id: 'c2', label: 'Participation', weights: weights(10) },
    { id: 'c3', label: 'Homework', weights: weights(20) },
    { id: 'c4', label: 'Quizzes', weights: weights(25) },
    { id: 'c5', label: 'Exams', weights: weights(30) }
  ],
  cutoffs,
  policies: { lateWork: '-10', dropLowest: 0 }
};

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

const roundAll = (impact) => ({
  rigor: Math.round(impact.rigor),
  morale: Math.round(impact.morale),
  parentRisk: Math.round(impact.parentRisk),
  failureRisk: Math.round(impact.failureRisk),
  adminScrutiny: Math.round(impact.adminScrutiny)
});

// ---------------------------------------------------------------------------
// 1. Category dropdown options
// ---------------------------------------------------------------------------

test('dropdown: presets are non-empty and unique', () => {
  assert.ok(NEW_CATEGORY_PRESETS.length >= 8);
  assert.equal(new Set(NEW_CATEGORY_PRESETS).size, NEW_CATEGORY_PRESETS.length);
});

test('dropdown: every preset name is recognized by the offline classifier', () => {
  NEW_CATEGORY_PRESETS.forEach((preset) => {
    const stripped = preset.replace(/&/g, ' ');
    assert.notEqual(fuzzyCategoryClass(stripped), null, `preset "${preset}" should classify offline`);
  });
});

test('dropdown: custom marker is distinct from every preset', () => {
  assert.equal(CUSTOM_CHOICE, '__custom__');
  assert.ok(!NEW_CATEGORY_PRESETS.includes(CUSTOM_CHOICE));
});

// ---------------------------------------------------------------------------
// 2. Fuzzy label classification (rename-driven impact)
// ---------------------------------------------------------------------------

test('classifier: clean names classify into the right band', () => {
  assert.equal(fuzzyCategoryClass('Homework'), 'mid');
  assert.equal(fuzzyCategoryClass('Classwork'), 'mid');
  assert.equal(fuzzyCategoryClass('Exams'), 'hard');
  assert.equal(fuzzyCategoryClass('Midtern'), 'hard');
  assert.equal(fuzzyCategoryClass('Attendance'), 'soft');
  assert.equal(fuzzyCategoryClass('Extra Credit'), 'mid');
});

test('classifier: misspellings and abbreviations still classify', () => {
  assert.equal(fuzzyCategoryClass('HomeWrk'), 'mid');
  assert.equal(fuzzyCategoryClass('homewrok'), 'mid');
  assert.equal(fuzzyCategoryClass('hwork'), 'mid');
  assert.equal(fuzzyCategoryClass('Atendence'), 'soft');
  assert.equal(fuzzyCategoryClass('Participaton'), 'soft');
  assert.equal(fuzzyCategoryClass('Classwrk'), 'mid');
  assert.equal(fuzzyCategoryClass('Xtra Credit'), 'mid');
  assert.equal(fuzzyCategoryClass('Exma'), 'hard');
  assert.equal(fuzzyCategoryClass('Tets'), 'hard');
  assert.equal(fuzzyCategoryClass('Behvior Grade'), 'soft');
});

test("classifier: genuinely unknown names stay unclassified (AI's job)", () => {
  assert.equal(fuzzyCategoryClass('Mystery Points'), null);
  assert.equal(fuzzyCategoryClass('Free Snacks'), null);
  assert.equal(fuzzyCategoryClass(''), null);
});

test('naming affects live impact: renaming Exams to a soft name relaxes rigor', () => {
  const renamed = JSON.parse(JSON.stringify(baselineSyllabus));
  renamed.categories[4].label = 'Free Snacks';
  const before = roundAll(evaluateSyllabusImpact(baselineSyllabus));
  const after = roundAll(evaluateSyllabusImpact(renamed));
  assert.ok(after.rigor < before.rigor, `rigor should drop, ${before.rigor} -> ${after.rigor}`);
  assert.ok(after.morale > before.morale, `morale should rise, ${before.morale} -> ${after.morale}`);
});

test('naming affects live impact: renaming Exams to another hard name keeps rigor', () => {
  const renamed = JSON.parse(JSON.stringify(baselineSyllabus));
  renamed.categories[4].label = 'Big Tests';
  const before = roundAll(evaluateSyllabusImpact(baselineSyllabus));
  const after = roundAll(evaluateSyllabusImpact(renamed));
  assert.equal(after.rigor, before.rigor);
});

test('adding a custom unclassified category still moves every meter (mid default)', () => {
  const added = JSON.parse(JSON.stringify(baselineSyllabus));
  added.categories[0].weights = weights(5); // Attendance (soft) 15 -> 5
  added.categories.push({ id: 'x', label: 'Mystery Points', weights: weights(10) }); // mid +10, total stays 100
  const before = roundAll(evaluateSyllabusImpact(baselineSyllabus));
  const after = roundAll(evaluateSyllabusImpact(added));
  assert.ok(after.rigor > before.rigor, `soft weight replaced by mid should raise rigor, ${before.rigor} -> ${after.rigor}`);
  assert.ok(after.morale < before.morale, `morale should dip, ${before.morale} -> ${after.morale}`);
});

// ---------------------------------------------------------------------------
// 3. Weighting / cutoffs drive the impact preview
// ---------------------------------------------------------------------------

test('impact: scrolling weights without touching cutoffs moves the meters', () => {
  const scrolled = JSON.parse(JSON.stringify(baselineSyllabus));
  scrolled.categories[2].weights = weights(45); // Homework 20 -> 45
  scrolled.categories[4].weights = weights(5);  // Exams 30 -> 5
  const before = roundAll(evaluateSyllabusImpact(baselineSyllabus));
  const after = roundAll(evaluateSyllabusImpact(scrolled));
  assert.ok(after.rigor < before.rigor, 'shifting weight out of Exams lowers rigor');
  assert.ok(after.morale > before.morale, 'shifting weight into Homework raises morale');
});

test('impact: stricter cutoff ladder raises rigor and flags failure risk', () => {
  const strict = JSON.parse(JSON.stringify(baselineSyllabus));
  LETTER_ROWS.filter((row) => row.letter !== 'F').forEach((row) => {
    strict.cutoffs[row.letter] += 4;
  });
  const impact = evaluateSyllabusImpact(strict);
  assert.ok(impact.rigor > evaluateSyllabusImpact(baselineSyllabus).rigor);
  assert.ok(impact.flags.includes('HIGH FAILURE RISK'));
});

test('impact: lenient ladder flags grade inflation', () => {
  const lenient = JSON.parse(JSON.stringify(baselineSyllabus));
  LETTER_ROWS.filter((row) => row.letter !== 'F').forEach((row) => {
    lenient.cutoffs[row.letter] -= 15;
  });
  const impact = evaluateSyllabusImpact(lenient);
  assert.ok(impact.flags.includes('GRADE INFLATION RISK'));
});

test('failure risk: reacts to high-stakes wording and the ladder', () => {
  const heavy = JSON.parse(JSON.stringify(baselineSyllabus));
  heavy.categories[3].label = 'Final Exams'; // quiz weight (25x0.7) becomes final tier (25x1.0)
  heavy.categories[3].weights = weights(35); // also heavier
  heavy.categories[2].weights = weights(10); // homework 20 -> 10 keeps total 100
  heavy.categories[0].weights = weights(5);  // attendance relief reduced
  const heavyImpact = evaluateSyllabusImpact(heavy);
  const baselineImpact = evaluateSyllabusImpact(baselineSyllabus);
  assert.ok(heavyImpact.failureRisk > baselineImpact.failureRisk,
    `stakes + ladder should raise failure risk, ${baselineImpact.failureRisk.toFixed(0)} -> ${heavyImpact.failureRisk.toFixed(0)}`);

  const softened = JSON.parse(JSON.stringify(baselineSyllabus));
  softened.categories[1].weights = weights(45); // participation up
  softened.categories[3].weights = weights(10); // quizzes down
  softened.categories[4].weights = weights(10); // exams down
  assert.ok(evaluateSyllabusImpact(softened).failureRisk < baselineImpact.failureRisk,
    'soft categories should lower failure risk');
});

test('impact: per-quarter weights are averaged, off-quarter weights are flagged', () => {
  const shifted = JSON.parse(JSON.stringify(baselineSyllabus));
  shifted.categories[0].weights = { 1: 40, 2: 0, 3: 0, 4: 0 }; // attendance heavy in Q1 only
  const impact = evaluateSyllabusImpact(shifted);
  assert.ok(impact.flags.includes('Q1 WEIGHTS NOT 100%')); // Q1 total is 125
});

// ---------------------------------------------------------------------------
// 4. Grade calculation rules
// ---------------------------------------------------------------------------

test('grades: weighted percent matches category math', () => {
  const assignments = [
    { id: 'a', title: 'Quiz', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 }
  ];
  const grade = computeStudentGrade({
    studentId: 's1',
    grades: { a: { s1: 7 } },
    assignments,
    syllabus: baselineSyllabus,
    quarter: 1
  });
  // Only Quizzes has data (25% weight): 70% in, weighted to 70.
  assert.ok(Math.abs(grade.percent - 70) < 0.001);
  assert.equal(grade.letter, 'C-'); // 70 sits exactly on the C- cutoff
});

test('grades: E is ignored, M counts zero, scores cap at max points', () => {
  const syllabus = { ...baselineSyllabus, categories: [{ id: 'q', label: 'Quizzes', weights: weights(100) }] };
  const assignments = [
    { id: 'a', title: 'Quiz 1', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 },
    { id: 'b', title: 'Quiz 2', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 }
  ];
  const grade = computeStudentGrade({
    studentId: 's1',
    grades: { a: { s1: 15 } },           // over max -> capped at 10 (100%)
    assignments, syllabus, quarter: 1
  });
  assert.equal(grade.percent, 100);

  const withMissing = computeStudentGrade({
    studentId: 's1',
    grades: { a: { s1: 'M' }, b: { s1: 10 } },
    assignments, syllabus, quarter: 1
  });
  assert.equal(withMissing.percent, 50); // M = 0, real = 10

  const withExcused = computeStudentGrade({
    studentId: 's1',
    grades: { a: { s1: 'E' }, b: { s1: 10 } },
    assignments, syllabus, quarter: 1
  });
  assert.equal(withExcused.percent, 100); // excused ignored entirely
});

test('grades: drop lowest removes the worst scores in a category', () => {
  const syllabus = { ...baselineSyllabus, categories: [{ id: 'q', label: 'Quizzes', weights: weights(100) }], policies: { lateWork: 'none', dropLowest: 2 } };
  const assignments = [
    { id: 'a', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 },
    { id: 'b', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 },
    { id: 'c', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 },
    { id: 'd', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 }
  ];
  const grade = computeStudentGrade({
    studentId: 's1',
    grades: { a: { s1: 0 }, b: { s1: 2 }, c: { s1: 9 }, d: { s1: 8 } },
    assignments, syllabus, quarter: 1
  });
  // drops 0 and 2 -> remaining 90% and 80% -> 85%
  assert.ok(Math.abs(grade.percent - 85) < 0.001);
});

test('grades: quarter scoping excludes other quarters', () => {
  const syllabus = { ...baselineSyllabus, categories: [{ id: 'q', label: 'Quizzes', weights: weights(100) }] };
  const assignments = [
    { id: 'a', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 },
    { id: 'b', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 2 }
  ];
  const q1Only = computeStudentGrade({
    studentId: 's1',
    grades: { a: { s1: 10 }, b: { s1: 0 } },
    assignments, syllabus, quarter: 1
  });
  assert.equal(q1Only.percent, 100); // Q2 assignment does not dilute Q1
});

test('grades: class stats are computed per class scope', () => {
  const assignments = [
    { id: 'a', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 }
  ];
  const grades = { a: { s1: 10, s2: 7, s3: 0 } };
  const students = [{ id: 's1' }, { id: 's2' }, { id: 's3' }];
  const stats = computeClassStats({ students, grades, assignments, syllabus: baselineSyllabus, quarter: 1 });
  // Quizzes-only data: 100%, 70%, 0% -> weighted avg (with only the 25% weight active) = 56.7
  assert.ok(Math.abs(stats.average - (100 + 70 + 0) / 3) < 0.01);
  assert.equal(stats.failingCount, 1); // only s3 falls below F cutoff
});

test('grades: a course with zero graded work stands in as 100% (A) for every student', () => {
  // The engine contract: nothing graded in the course -> the raw grade is null,
  // never 0% or NaN — the UI maps that null to the Day 1 stand-in.
  const emptyGrade = computeStudentGrade({
    studentId: 's1',
    grades: {},
    assignments: [], // no graded assignments in this course yet
    syllabus: baselineSyllabus,
    quarter: 1
  });
  assert.equal(emptyGrade.percent, null);

  // The stand-in: everyone starts the semester at 100 until the teacher creates
  // and grades real work.
  const standin = standinGradeFor(true, emptyGrade);
  assert.equal(standin.percent, 100);
  assert.equal(standin.letter, 'A');
  assert.equal(standin.noWork, true);
  assert.ok(letterColor(standin.letter) !== letterColor('—'), 'the Day 1 letter is a real colored A');
  // With work present, the raw grade passes through untouched — scores drive
  // the grade from then on, not the stand-in.
  const earned = computeStudentGrade({
    studentId: 's1',
    grades: { a: { s1: 9 } },
    assignments: [{ id: 'a', category: 'Quizzes', maxPoints: 10, period: 2, quarter: 1 }],
    syllabus: baselineSyllabus,
    quarter: 1
  });
  assert.equal(standinGradeFor(false, earned).percent, earned.percent);
  // Class stats get the same treatment: 100% avg / 100% passing / 0 failing on Day 1.
  const standinStats = standinClassStatsFor(true, { average: null, passingRate: null, failingCount: 0, gradedCount: 0 });
  assert.equal(standinStats.average, 100);
  assert.equal(standinStats.passingRate, 100);
  assert.equal(standinClassStatsFor(false, { average: 72, passingRate: 90, failingCount: 2, gradedCount: 10 }).average, 72);
});

// ---------------------------------------------------------------------------
// 5. Weights / balance helpers
// ---------------------------------------------------------------------------

test('weights: autoBalance fixes the selected quarter without touching others', () => {
  const categories = [
    { id: '1', label: 'Homework', weights: { 1: 80, 2: 10, 3: 10, 4: 10 } },
    { id: '2', label: 'Quizzes', weights: { 1: 60, 2: 30, 3: 30, 4: 30 } }
  ];
  const balanced = autoBalanceWeights(categories, 1);
  assert.equal(totalWeight(balanced, 1), 100);
  assert.ok(Math.abs(weightFor(balanced[0], 1) - 57) <= 1);
  assert.equal(totalWeight(balanced, 2), 40); // Q2 untouched
  assert.equal(totalWeight(balanced, 1) + 0, 100);
});

test('weights: autoBalanceAllQuarters copies one weight plan to Q1-Q4', () => {
  const categories = [
    { id: '1', label: 'Homework', weights: { 1: 80, 2: 10, 3: 10, 4: 10 } },
    { id: '2', label: 'Quizzes', weights: { 1: 60, 2: 30, 3: 30, 4: 30 } }
  ];
  const balanced = autoBalanceWeightsAllQuarters(categories);
  [1, 2, 3, 4].forEach((q) => {
    assert.equal(totalWeight(balanced, q), 100);
    assert.equal(weightFor(balanced[0], q), weightFor(balanced[0], 1));
  });
});

test('weights: totalWeight per quarter uses the per-quarter map', () => {
  const categories = [{ id: '1', label: 'Exams', weights: { 1: 100, 2: 0, 3: 0, 4: 0 } }];
  assert.equal(totalWeight(categories, 1), 100);
  assert.equal(totalWeight(categories, 4), 0);
  assert.equal(weightFor(categories[0], 3), 0);
});

// ---------------------------------------------------------------------------
// 6. Letter ladder + scale helpers
// ---------------------------------------------------------------------------

test('scale: letterFor walks the full A+..F ladder', () => {
  assert.equal(letterFor(98, cutoffs), 'A+');
  assert.equal(letterFor(93, cutoffs), 'A');
  assert.equal(letterFor(89, cutoffs), 'B+');
  assert.equal(letterFor(70, cutoffs), 'C-');
  assert.equal(letterFor(63, cutoffs), 'D');
  assert.equal(letterFor(61, cutoffs), 'D-');
  assert.equal(letterFor(45, cutoffs), 'F');
  assert.equal(letterFor(null, cutoffs), '—');
});

test('scale: normalizeCutoffs fills the full ladder from partial data', () => {
  const full = normalizeCutoffs({ A: 95, B: 85 });
  assert.equal(full.A, 95);
  assert.equal(full.B, 85);
  assert.equal(full['A+'], 97);
  assert.equal(full['D-'], 60);
});

test('scale: letter colors match pass bands', () => {
  assert.equal(letterColor('A+'), '#39FF14');
  assert.equal(letterColor('B-'), '#39FF14');
  assert.equal(letterColor('C+'), '#f6d365');
  assert.equal(letterColor('F'), '#ff5a5a');
  assert.equal(letterColor('—'), '#555');
});

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`\nFAIL: ${name}\n${error.stack}`));
  process.exit(1);
}
