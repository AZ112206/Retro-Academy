// run-classroom-tests.mjs — dependency-free tests for the BEV Classroom Live
// support modules: the shared live clock/block schedule, the whiteboard
// perception AI, and the hand-out copies plan.
// Run with: node tests/run-classroom-tests.mjs

import assert from 'node:assert/strict';
import {
  buildDayTimeline, resolveTimeline, timeLabelFor, tickMsFor, TICK_MS,
  SIM_SECONDS_PER_TICK, simSecondsPerRealSecond,
  dayNameFor, PERIOD_SLOT_TIMES, LUNCH_SPLIT_BY_WAVE
} from '../src/Game play/High School game play/Classroom/liveClock.js';
import {
  isAnnounced, isBoardBlank, blindsidedReaction, announcedReaction
} from '../src/Game play/High School game play/Classroom/perception.js';
import { sanitizeBoardHtml, plainTextFromHtml, isBoardHtmlBlank } from '../src/Game play/High School game play/Classroom/richBoard.js';
import { handOutPlan, STUDIO_STACK_SIZE, SYLLABUS_PAPER_PAGES } from '../src/Game play/High School game play/Classroom/handOutPlan.js';
import { appendDeskQueueEntry, nextDeskVersion, versionKeyForItem } from '../src/Game play/High School game play/Classroom/deskQueue.js';
import { buildSyllabusDeskItem, syllabusTitleFor } from '../src/Game play/High School game play/Main console/gradebook/syllabusPaper.js';
import { SPECIAL_STUDENTS } from './fixtures/students.mjs';
import { buildStudentPixelAppearance } from '../services/studentPixelAppearance.js';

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

const contractSchedule = {
  periodA: { name: 'AP History', sec: 'Sec #802', teaching: true },
  periodB: { name: 'Physics', sec: 'Sec #806', teaching: true },
  periodC: { name: 'Honors Civics', sec: 'Sec #810', teaching: true },
  periodD: { name: 'AP Government', sec: 'Sec #814', teaching: true },
  periodE: { name: 'US History', sec: 'Sec #818', teaching: true },
  periodF: { name: 'Spanish II', sec: 'Sec #822', teaching: true },
  periodG: { name: 'Creative Writing', sec: 'Sec #826', teaching: true }
};

function minuteOfHelper(timeLabel) {
  const match = /(\d+):(\d+)\s*(AM|PM)/i.exec(timeLabel);
  let hours = Number(match[1]);
  if (match[3] === 'PM' && hours !== 12) hours += 12;
  if (match[3] === 'AM' && hours === 12) hours = 0;
  return (hours * 60 + Number(match[2])) - (7 * 60 + 35);
}

// ---------------------------------------------------------------------------
// 1. Live clock / setup bell schedule (3c. HighSchoolScheduleStep, mirrored 1:1)
// ---------------------------------------------------------------------------

test('liveClock: the day grid mirrors the SETUP bell schedule 1:1', () => {
  const timeline = buildDayTimeline(contractSchedule, { dayName: 'Day 5', lunchWave: 'Wave 4' });
  // Day 5 sequence: A, C, D, B, G, E
  assert.deepEqual(timeline.sequence, ['A', 'C', 'D', 'B', 'G', 'E']);
  assert.equal(timeline.dayName, 'Day 5');
  // opening: HOMEROOM 7:35-7:50 then passing 7:50-7:55
  const homeroom = timeline.blocks[0];
  assert.equal(homeroom.kind, 'homeroom');
  assert.equal(homeroom.start, 0);
  assert.equal(timeLabelFor(homeroom.end), '07:50 AM');
  // slot 1 window: 7:55 AM - 8:45 AM = letter A's AP History block
  const slot1 = timeline.blocks[2];
  assert.equal(slot1.kind, 'block');
  assert.equal(slot1.letter, 'A');
  assert.equal(slot1.period, 1);
  assert.equal(slot1.label, 'P1 - AP History - Sec #802');
  assert.equal(timeLabelFor(slot1.start), '07:55 AM');
  assert.equal(timeLabelFor(slot1.end), '08:45 AM');
  // passing windows are exactly 5 minutes between slots
  const passing = timeline.blocks[3];
  assert.equal(passing.kind, 'passing');
  assert.equal(passing.end - passing.start, 5);
  // the LONG slot (10:40 - 12:40) carries the Wave 4 lunch split
  const longLunch = timeline.blocks.find((block) => block.kind === 'lunch');
  assert.ok(longLunch, 'the long slot has a lunch block');
  assert.equal(timeLabelFor(longLunch.start), '12:10 PM');
  assert.equal(timeLabelFor(longLunch.end), '12:40 PM');
  assert.ok(longLunch.label.includes('Wave 4'));
  // the day ends at the final bell, 2:30 PM
  assert.equal(timeline.dayLength, minuteOfHelper('2:30 PM'));
  assert.equal(timeLabelFor(timeline.dayLength), '02:30 PM');
});

test('liveClock: day rotation walks the setup Day 1-7 patterns', () => {
  assert.equal(dayNameFor(1), 'Day 1');
  assert.equal(dayNameFor(8), 'Day 1', 'pattern cycles every 7 school days');
  const t1 = buildDayTimeline(contractSchedule, { dayName: 'Day 1', lunchWave: 'Wave 1' });
  const t2 = buildDayTimeline(contractSchedule, { dayName: 'Day 2', lunchWave: 'Wave 1' });
  assert.deepEqual(t1.sequence, ['A', 'B', 'G', 'D', 'E', 'F']);
  assert.deepEqual(t2.sequence, ['B', 'C', 'A', 'E', 'F', 'G']);
  // the six slot windows match the setup's exact rows
  assert.equal(PERIOD_SLOT_TIMES[0], '7:55 AM - 8:45 AM');
  assert.equal(PERIOD_SLOT_TIMES[5], '1:40 PM - 2:30 PM');
  // lunch splits differ per wave inside the long slot
  const w3 = buildDayTimeline(contractSchedule, { dayName: 'Day 3', lunchWave: 'Wave 3' });
  const w3Lunch = w3.blocks.find((block) => block.kind === 'lunch');
  assert.equal(timeLabelFor(w3Lunch.start), '11:40 AM', 'Wave 3 lunch sits mid-block');
  assert.ok(LUNCH_SPLIT_BY_WAVE['Wave 2'].length === 3, 'Wave 2 = class, lunch, class');
});

test('liveClock: phases walk HOMEROOM → IN CLASS → BELL RINGS → LUNCH → day done', () => {
  const timeline = buildDayTimeline(contractSchedule, { dayName: 'Day 5', lunchWave: 'Wave 4' });
  const homeroom = resolveTimeline(timeline, 0);
  assert.equal(homeroom.phase, 'HOMEROOM');
  assert.equal(homeroom.timeLabel, '07:35 AM');

  // 7:55 = minute 20 → letter A in class
  const slot1 = resolveTimeline(timeline, 20);
  assert.equal(slot1.phase, 'IN CLASS');
  assert.equal(slot1.period, 1);
  assert.equal(slot1.periodLabel, 'P1 - AP History - Sec #802');

  // 8:45-8:50 passing = BELL RINGS
  const passing = resolveTimeline(timeline, 70);
  assert.equal(passing.phase, 'BELL RINGS');

  // Wave 4: lunch 12:10-12:40 → minutes 275-305
  const lunch = resolveTimeline(timeline, 280);
  assert.equal(lunch.phase, 'LUNCH');

  // the day is done after 2:30 PM (minute 415)
  assert.equal(resolveTimeline(timeline, 414).dayDone, false);
  assert.equal(resolveTimeline(timeline, 415).dayDone, true);

  // study hall (prep) takes roll: 'STUDY HALL' phase, period kept for roll call
  const studyHall = buildDayTimeline({ periodB: { name: 'Prep', isPrep: true } }, { dayName: 'Day 2', lunchWave: 'Wave 1' });
  const prepResolve = resolveTimeline(studyHall, 20);
  assert.equal(prepResolve.phase, 'STUDY HALL');
  assert.equal(prepResolve.period, 2, 'study hall keeps its period key for attendance');
  // a letter without a contract slot reads as PREP / FREE (nothing scheduled)
  const freeSlot = buildDayTimeline({}, { dayName: 'Day 2', lunchWave: 'Wave 1' });
  const freeResolve = resolveTimeline(freeSlot, 20);
  assert.equal(freeResolve.phase, 'PREP / FREE');
});

test('liveClock: wall-clock labels format like a real morning', () => {
  assert.equal(timeLabelFor(0), '07:35 AM');
  assert.equal(timeLabelFor(37), '08:12 AM');
  assert.equal(timeLabelFor(20), '07:55 AM');
});

test('liveClock: tick speeds freeze on PAUSE, run 1000ms at 1x and 500ms at 2x', () => {
  assert.equal(tickMsFor('PAUSE'), null);
  assert.equal(tickMsFor(0), null);
  assert.equal(TICK_MS, 1000);
  assert.equal(tickMsFor(1), TICK_MS, '1x = one tick every real second');
  assert.equal(tickMsFor(2), 500, '2x ticks twice as fast');
  assert.equal(tickMsFor(3), TICK_MS, 'no 3x speed: an unknown speed falls back to 1x');
});

test('liveClock: pacing is 10 in-game seconds per real second at 1x and 20 at 2x', () => {
  assert.equal(SIM_SECONDS_PER_TICK, 10);
  assert.equal(simSecondsPerRealSecond(1), 10, '1x = 10 in-game seconds per real second');
  assert.equal(simSecondsPerRealSecond(2), 20, '2x = 20 in-game seconds per real second');
  assert.equal(simSecondsPerRealSecond('PAUSE'), 0, 'PAUSE freezes the clock');
  // a full 50-minute class period takes ~5 real minutes at 1x, ~2.5 at 2x
  assert.equal((50 * 60) / simSecondsPerRealSecond(1), 300);
  assert.equal((50 * 60) / simSecondsPerRealSecond(2), 150);
  // 10-second ticks land on every minute boundary without skipping one
  for (let seconds = 0; seconds <= 50 * 60; seconds += SIM_SECONDS_PER_TICK) {
    assert.equal(timeLabelFor(seconds / 60).length, 8, 'clean HH:MM AM/PM readout');
  }
});

// ---------------------------------------------------------------------------
// 2. Whiteboard perception AI
// ---------------------------------------------------------------------------

const fakeStudents = SPECIAL_STUDENTS; // 12 deterministic fixture students

test('perception: a blank board never announces anything', () => {
  assert.equal(isBoardBlank({}), true);
  assert.equal(isBoardBlank({ agenda: '   ', announcements: '', dueSoons: null }), true);
  // the rich board is blank when its PLAIN TEXT is empty, however fancy the markup
  assert.equal(isBoardHtmlBlank('<b><i>  </i></b><ul></ul>'), true);
  assert.equal(isAnnounced({ html: '<b>   </b>' }, { title: 'Unit 1 Quiz' }), false);
});

test('perception: the board announces the topic it names (rich text stripped first)', () => {
  const board = { html: '<b>Warm-up</b>, notes, <span style="color: #ff6f5e">QUIZ on the water cycle</span>' };
  assert.equal(isAnnounced(board, { title: 'The Water Cycle Quiz' }), true);
  assert.equal(isAnnounced({ html: 'Reading check on ch. 7' }, { title: 'Reading Packet: Chapter 7' }), true, 'keyword route');
  // topic-word route: the board shares a 4+ letter word with the title
  assert.equal(
    isAnnounced({ html: '<h2>Water cycle deep dive</h2>' }, { title: 'The Water Cycle Worksheet' }),
    true,
    'topic word match counts as announced'
  );
  assert.equal(
    isAnnounced({ html: '<b>Binder organization day</b>' }, { title: 'Long Division Drill' }),
    false,
    'unrelated board + unrelated paper = unannounced'
  );
});

test('perception: legacy three-field boards still read', () => {
  assert.equal(isAnnounced({ agenda: 'notes, QUIZ today' }, { title: 'Unit 1 Quiz' }), true);
});

test('perception: blindsided blank-board hand-out panics about 1/3 of the room', () => {
  const reaction = blindsidedReaction(fakeStudents, { focus: 60, noise: 20, panic: 10 }, () => 0.5);
  const flagged = Object.keys(reaction.statuses).length;
  assert.ok(flagged >= 3 && flagged <= 6, `~1/3 of 12 desks flagged, got ${flagged}`);
  assert.ok(Object.values(reaction.statuses).every((status) => status === 'panic' || status === 'raised'));
  assert.equal(Object.keys(reaction.thoughts).length, 0, 'no hardcoded sample dialogue — AI writes bubbles');
  assert.ok(reaction.meterDeltas.panic > 0);
  assert.ok(reaction.meterDeltas.noise > 0);
  assert.ok(reaction.meterDeltas.morale < 0 && reaction.meterDeltas.trust < 0);
});

test('perception: an announced hand-out keeps the room calm', () => {
  const reaction = announcedReaction(fakeStudents, {}, () => 0.5);
  assert.ok(Object.values(reaction.statuses).every((status) => status === 'focused'));
  assert.ok(reaction.meterDeltas.focus > 0);
  assert.ok(reaction.meterDeltas.noise < 0);
  assert.ok(reaction.meterDeltas.panic <= 0);
  assert.equal(Object.keys(reaction.thoughts).length, 0, 'no hardcoded sample dialogue — AI writes bubbles');
});

// ---------------------------------------------------------------------------
// 2b. Rich-board sanitizer
// ---------------------------------------------------------------------------

test('richBoard: scripts/frames die with their contents, handlers die with attributes', () => {
  const sanitized = sanitizeBoardHtml('<b>Agenda</b><script>alert(1)</script><iframe src="x"></iframe>');
  assert.equal(sanitized, '<b>Agenda</b>', 'script/iframe vanish entirely');
  assert.equal(sanitizeBoardHtml('<b onmouseover="alert(1)">hi</b>'), '<b>hi</b>', 'event handlers stripped');
  assert.equal(sanitizeBoardHtml('<a href="javascript:alert(1)">x</a>'), 'x', 'non-allowlisted tags + hrefs stripped');
  assert.equal(
    sanitizeBoardHtml('<img src=x onerror=alert(1)>'),
    '',
    'void non-allowlisted tags stripped'
  );
});

test('richBoard: allowed formatting + dry-erase colors survive sanitization', () => {
  const src = '<b>bold</b> <i>it</i> <u>un</u><ul><li>step</li></ul><h2>Title</h2>'
    + '<span style="color: #ff6f5e; onmouseover: 1" onclick="steal()">red words</span>'
    + '<div style="text-align: center; width: 999px">centered</div>';
  const sanitized = sanitizeBoardHtml(src);
  assert.ok(sanitized.includes('<b>bold</b>') && sanitized.includes('<i>it</i>') && sanitized.includes('<u>un</u>'));
  assert.ok(sanitized.includes('<ul><li>step</li></ul>'), 'lists kept');
  assert.ok(sanitized.includes('<h2>Title</h2>'), 'headings kept');
  assert.ok(/<span style="color:\s*#ff6f5e">red words<\/span>/.test(sanitized), 'marker colors kept, handlers gone');
  assert.ok(/<div style="text-align:\s*center">centered<\/div>/.test(sanitized), 'alignment kept, junk style gone');
  // the perception layer reads the STRIPPED plain text
  assert.equal(plainTextFromHtml(sanitized), 'bold it un step Title red words centered');
  assert.equal(isBoardHtmlBlank(sanitized), false);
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

test('handOut: a published syllabus snapshots its own paper stack and copy cost', () => {
  const draft = {
    categories: [{ id: 'c1', label: 'Exams', weights: { 1: 100, 2: 100, 3: 100, 4: 100 } }],
    cutoffs: { 'A+': 97, A: 93, 'A-': 90, 'B+': 87, B: 83, 'B-': 80, 'C+': 77, C: 73, 'C-': 70, 'D+': 67, D: 63, 'D-': 60 },
    policies: { lateWork: 'zero', dropLowest: 0 }
  };
  const item = buildSyllabusDeskItem({ draft, period: 1, periodLabel: 'P1 - AP History', schoolType: 'High' });
  assert.equal(item.toolKey, 'syllabus');
  assert.equal(item.versionKey, 'syllabus:P1');
  assert.equal(item.title, syllabusTitleFor('P1 - AP History'));
  assert.equal(item.doc.syllabus.categories[0].weights[4], 100);
  assert.equal(item.doc.schoolHeader, 'RETRO HIGH SCHOOL');

  const plan = handOutPlan(item, 28);
  assert.equal(plan.handout, true);
  assert.equal(plan.digital, false);
  assert.equal(plan.pages, SYLLABUS_PAPER_PAGES);
  assert.equal(plan.extraCopies, 6);
  assert.ok(Math.abs(plan.extraCost - 6 * SYLLABUS_PAPER_PAGES * 0.07) < 1e-9);
});

// ---------------------------------------------------------------------------
// 3b. Append-only versioned desk queue (all paper types)
// ---------------------------------------------------------------------------

let uidTick = 0;
const uidFactory = () => `desk_test_${uidTick++}`;

test('deskQueue: repeat placements append updated versions to the right, never replace', () => {
  const first = { versionKey: 'studio:quiz:1', toolKey: 'quiz', kindLabel: 'QUIZ', title: 'Unit 1 Quiz v1', doc: { title: 'Unit 1 Quiz v1', totalItems: 5 } };
  const step1 = appendDeskQueueEntry([], first, 1, uidFactory);
  assert.equal(step1.version, 1);
  assert.equal(step1.queue.length, 1);
  assert.equal(step1.entry.item.version, 1);
  assert.equal(step1.entry.item.updated, false);

  const updated = { ...first, title: 'Unit 1 Quiz v2', doc: { title: 'Unit 1 Quiz v2', totalItems: 7 } };
  const step2 = appendDeskQueueEntry(step1.queue, updated, 1, uidFactory);
  assert.equal(step2.version, 2);
  assert.equal(step2.queue.length, 2);
  assert.equal(step2.queue[0].item.title, 'Unit 1 Quiz v1', 'older version untouched');
  assert.equal(step2.queue[1].item.title, 'Unit 1 Quiz v2', 'newest version appended to the right');
  assert.equal(step2.queue[1].item.updated, true);
  assert.notEqual(step2.queue[0].uid, step2.queue[1].uid);
  assert.equal(nextDeskVersion(step2.queue, 'studio:quiz:1', 1), 3);
});

test('deskQueue: syllabus versions are keyed per period and snapshots stay independent', () => {
  const draft1 = { categories: [{ id: 'a', label: 'Homework', weights: { 1: 100, 2: 100, 3: 100, 4: 100 } }], cutoffs: {}, policies: {} };
  const draft2 = { categories: [{ id: 'a', label: 'Exams', weights: { 1: 100, 2: 100, 3: 100, 4: 100 } }], cutoffs: {}, policies: {} };
  const p1v1 = buildSyllabusDeskItem({ draft: draft1, period: 1, periodLabel: 'P1 - AP History' });
  const step1 = appendDeskQueueEntry([], p1v1, 1, uidFactory);
  const p1v2 = buildSyllabusDeskItem({ draft: draft2, period: 1, periodLabel: 'P1 - AP History' });
  const step2 = appendDeskQueueEntry(step1.queue, p1v2, 1, uidFactory);
  assert.equal(versionKeyForItem(p1v2, 1), 'syllabus:P1');
  assert.equal(step2.version, 2);
  assert.equal(step2.queue[0].item.doc.syllabus.categories[0].label, 'Homework');
  assert.equal(step2.queue[1].item.doc.syllabus.categories[0].label, 'Exams');

  // A different period's syllabus starts its own V1 queue.
  const p3v1 = buildSyllabusDeskItem({ draft: draft2, period: 3, periodLabel: 'P3 - AP History' });
  const step3 = appendDeskQueueEntry(step2.queue, p3v1, 3, uidFactory);
  assert.equal(step3.version, 1);
  assert.equal(step3.queue.length, 3);
});

// ---------------------------------------------------------------------------
// 4. Avatar design parity with the School Directory (Set Up)
// ---------------------------------------------------------------------------

const SKIN_ALL = [
  '#8B5A3C', '#6F432B', '#55301F', '#D39A73', '#B97D57', '#9A6142',
  '#F3D9C7', '#EBC4AF', '#D9AA8D', '#F0D2B3', '#D9B089', '#C28F69',
  '#D7AC7E', '#BE8C5E', '#9A6945', '#E3BF9D', '#C68F69', '#8C5D40'
];

test('design parity: classroom students carry the DIRECTORY pixel appearance', () => {
  // deterministic: the same roster + seat always draws the same kid
  const a = buildStudentPixelAppearance('P2 - AP History', 3);
  const b = buildStudentPixelAppearance('P2 - AP History', 3);
  assert.deepEqual(a, b, 'the same save renders the same kid');

  // the exact fields PixelAvatar renders (what the directory feeds it)
  const required = ['gender', 'hairStyle', 'hairColor', 'skinTone', 'faceShape', 'eyeShape',
    'eyeColor', 'browStyle', 'noseShape', 'mouthStyle', 'lipColor', 'topColor', 'bottomColor', 'shoeColor'];
  required.forEach((key) => assert.ok(a[key], `appearance carries ${key}`));

  // the values come from the directory's palettes, not the old emoji/label system
  const hairStyles = ['Side Part', 'Crop', 'Waves', 'Slick Back', 'Fade', 'Long Straight', 'Curly Long', 'Ponytail', 'Bun', 'Braids'];
  assert.ok(hairStyles.includes(a.hairStyle), `directory hair style, got "${a.hairStyle}"`);
  assert.ok(['Oval', 'Round', 'Square', 'Heart'].includes(a.faceShape));
  const skinTones = SKIN_ALL;
  assert.ok(skinTones.includes(a.skinTone), `directory skin tone, got "${a.skinTone}"`);
  const wardrobe = ['#1F3A5F', '#2D6A4F', '#7A3E2B', '#5B3F8C', '#6E4B2A', '#3C3C3C', '#9A2D2D', '#E8E1D4'];
  assert.ok(wardrobe.includes(a.topColor), `directory wardrobe, got "${a.topColor}"`);
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
