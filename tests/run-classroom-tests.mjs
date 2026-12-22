// run-classroom-tests.mjs — dependency-free tests for the BEV Classroom Live
// support modules: the shared live clock/block schedule, the whiteboard
// perception AI, and the hand-out copies plan.
// Run with: node tests/run-classroom-tests.mjs

import assert from 'node:assert/strict';
import {
  buildDayTimeline, resolveTimeline, timeLabelFor, tickMsFor, TICK_MS, PREBELL_MINUTES
} from '../src/Game play/High School game play/Classroom/liveClock.js';
import {
  isAnnounced, isBoardBlank, blindsidedReaction, announcedReaction
} from '../src/Game play/High School game play/Classroom/perception.js';
import { handOutPlan, STUDIO_STACK_SIZE } from '../src/Game play/High School game play/Classroom/handOutPlan.js';
import { SPECIAL_STUDENTS } from './fixtures/students.mjs';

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

const schedule = [
  { period: 1, label: 'P1 — Free', teaching: false },
  { period: 2, label: 'P2 — AP History', teaching: true },
  { period: 3, label: 'P3 — Honors Civics', teaching: true },
  { period: 4, label: 'P4 — AP Government', teaching: true },
  { period: 5, label: 'P5 — Dept Planning', teaching: false },
  { period: 6, label: 'P6 — US History', teaching: true },
  { period: 7, label: 'P7 — Study Hall', teaching: true },
  { period: 8, label: 'P8 — Free', teaching: false }
];

// ---------------------------------------------------------------------------
// 1. Live clock / block schedule
// ---------------------------------------------------------------------------

test('liveClock: timeline maps 8 blocks + 7 passing windows + prebell', () => {
  const timeline = buildDayTimeline(schedule);
  const blockSpans = timeline.blocks.filter((span) => span.kind === 'block');
  assert.equal(blockSpans.length, 8);
  assert.equal(timeline.blocks.filter((span) => span.kind === 'passing').length, 7);
  // 20 prebell + 8*45 blocks + 7*5 passing = 415 sim minutes
  assert.equal(timeline.dayLength, 20 + 8 * 45 + 7 * 5);
  assert.equal(blockSpans[0].period, 1);
  assert.equal(blockSpans[7].period, 8);
});

test('liveClock: phases walk PRE-BELL PREP → IN CLASS → BELL RINGS → day done', () => {
  const timeline = buildDayTimeline(schedule);
  const prebell = resolveTimeline(timeline, 0);
  assert.equal(prebell.phase, 'PRE-BELL PREP');
  assert.equal(prebell.period, null);

  // first block starts at minute 20 — a prep/free variant for P1
  const firstBlock = resolveTimeline(timeline, PREBELL_MINUTES);
  assert.equal(firstBlock.period, 1);
  assert.equal(firstBlock.phase, 'PREP / FREE');

  // P2 is a class block: P1 block + passing = 20 + 45 + 5 = minute 70
  const classBlock = resolveTimeline(timeline, 70);
  assert.equal(classBlock.period, 2);
  assert.equal(classBlock.phase, 'IN CLASS');
  assert.equal(classBlock.periodLabel, 'P2 — AP History');

  // passing window: first block ends at 20+45 = 65
  const passing = resolveTimeline(timeline, 65);
  assert.equal(passing.phase, 'BELL RINGS');
  assert.equal(passing.period, 2);

  // the day ends after all blocks + passing: 415 sim minutes
  const done = resolveTimeline(timeline, 415);
  assert.equal(done.dayDone, true);
  assert.equal(done.phase, 'BELL RINGS');
  const notYet = resolveTimeline(timeline, 414);
  assert.equal(notYet.dayDone, false);
});

test('liveClock: wall-clock labels format like a real morning', () => {
  assert.equal(timeLabelFor(0), '07:40 AM');
  assert.equal(timeLabelFor(32), '08:12 AM');
  assert.equal(timeLabelFor(PREBELL_MINUTES), '08:00 AM');
  const timeline = buildDayTimeline(schedule);
  assert.equal(resolveTimeline(timeline, timeline.dayLength).timeLabel, '02:35 PM');
});

test('liveClock: tick speeds freeze on PAUSE and halve at 2x', () => {
  assert.equal(tickMsFor('PAUSE'), null);
  assert.equal(tickMsFor(1), TICK_MS);
  assert.equal(tickMsFor(2), Math.round(TICK_MS / 2));
});

// ---------------------------------------------------------------------------
// 2. Whiteboard perception AI
// ---------------------------------------------------------------------------

const fakeStudents = SPECIAL_STUDENTS; // 12 deterministic fixture students

test('perception: a blank board never announces anything', () => {
  assert.equal(isBoardBlank({}), true);
  assert.equal(isBoardBlank({ agenda: '   ', announcements: '', dueSoons: null }), true);
  assert.equal(isAnnounced({}, { title: 'Unit 1 Quiz' }), false);
});

test('perception: the board announces the topic it names', () => {
  const board = { agenda: 'Warm-up, notes, QUIZ on the water cycle', announcements: '', dueSoons: '' };
  assert.equal(isAnnounced(board, { title: 'The Water Cycle Quiz' }), true);
  assert.equal(isAnnounced({ agenda: 'Reading check on ch. 7' }, { title: 'Reading Packet: Chapter 7' }), true, 'keyword route');
  // topic-word route: board shares a 4+ letter word with the title
  assert.equal(
    isAnnounced({ agenda: 'Water cycle deep dive' }, { title: 'The Water Cycle Worksheet' }),
    true,
    'topic word match counts as announced'
  );
  assert.equal(
    isAnnounced({ agenda: 'Binder organization day' }, { title: 'Long Division Drill' }),
    false,
    'unrelated board + unrelated paper = unannounced'
  );
});

test('perception: blindsided blank-board hand-out panics about 1/3 of the room', () => {
  const reaction = blindsidedReaction(fakeStudents, { focus: 60, noise: 20, panic: 10 }, () => 0.5);
  const flagged = Object.keys(reaction.statuses).length;
  assert.ok(flagged >= 3 && flagged <= 6, `~1/3 of 12 desks flagged, got ${flagged}`);
  assert.ok(Object.values(reaction.statuses).every((status) => status === 'panic' || status === 'raised'));
  assert.ok(Object.keys(reaction.thoughts).length === flagged);
  assert.ok(reaction.meterDeltas.panic > 0);
  assert.ok(reaction.meterDeltas.noise > 0);
  assert.ok(reaction.meterDeltas.morale < 0 && reaction.meterDeltas.trust < 0);
  assert.ok(Object.values(reaction.thoughts).some((quip) => /quiz|test|graded|board|pencil/i.test(quip)));
});

test('perception: an announced hand-out keeps the room calm', () => {
  const reaction = announcedReaction(fakeStudents, {}, () => 0.5);
  assert.ok(Object.values(reaction.statuses).every((status) => status === 'focused'));
  assert.ok(reaction.meterDeltas.focus > 0);
  assert.ok(reaction.meterDeltas.noise < 0);
  assert.ok(reaction.meterDeltas.panic <= 0);
});

// ---------------------------------------------------------------------------
// 3. HAND OUT copies plan
// ---------------------------------------------------------------------------

const quizItem = {
  toolKey: 'quiz',
  kindLabel: 'QUIZ',
  title: 'Unit 1 Quiz',
  doc: { title: 'UNIT TEST: vocab', spec: { quizKind: 'quiz', mc: 5, tf: 2, fill: 2, frq: 1, essay: 0, bonus: 0, multiPart: 0, timeLimit: 15, totalPoints: 20, points: { mc: 2, tf: 1, fill: 2, frq: 8, essay: 20, bonus: 2, multiPart: 6 } } }
};
const hwItem = {
  toolKey: 'hw',
  kindLabel: 'HOMEWORK',
  title: 'HW: fractions',
  doc: { title: 'HW: fractions', spec: { ...{}, submission: 'paper', drills: 5 }, submission: 'paper' }
};
const hwDigital = {
  toolKey: 'hw',
  kindLabel: 'HOMEWORK',
  title: 'Digital HW',
  doc: { title: 'HW: digital', spec: { submission: 'digital', drills: 5 }, submission: 'digital' }
};
const slidesItem = {
  toolKey: 'slides',
  kindLabel: 'SLIDES',
  title: 'DECK',
  doc: { title: 'DECK', slideCount: 5 }
};

test('handOut: a paper stack for a big roster demands extra copies at real cost', () => {
  const plan = handOutPlan(hwItem, 24);
  assert.equal(plan.handout, true);
  assert.equal(plan.digital, false);
  assert.equal(plan.studentsCovered, STUDIO_STACK_SIZE);
  assert.equal(plan.extraCopies, 2);
  assert.ok(plan.extraCost > 0, 'extra sheets are charged');
  assert.equal(plan.extraCost, plan.extraCopies * plan.pages * 0.07);
});

test('handOut: small classes ride the already-printed stack for free', () => {
  const plan = handOutPlan(hwItem, 18);
  assert.equal(plan.extraCopies, 0);
  assert.equal(plan.extraCost, 0);
});

test('handOut: digital tasks and decks are not copy-jobs', () => {
  const digital = handOutPlan(hwDigital, 30);
  assert.equal(digital.handout, true);
  assert.equal(digital.digital, true);
  assert.equal(digital.extraCost, 0, 'digital hands out free');
  const slides = handOutPlan(slidesItem, 22);
  assert.equal(slides.handout, false, 'a deck projects, it does not stack');
  const empty = handOutPlan(null, 22);
  assert.equal(empty.handout, false);
});

test('handOut: double-sided runs cost less per extra copy', () => {
  const single = handOutPlan({ ...hwItem, doc: { ...hwItem.doc, spec: { ...hwItem.doc.spec } } }, 30);
  const double = handOutPlan({ ...hwItem, doc: { ...hwItem.doc, spec: { ...hwItem.doc.spec, doubleSided: true } } }, 30);
  assert.ok(double.extraCost < single.extraCost, '2-sided cuts the extra run');
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
