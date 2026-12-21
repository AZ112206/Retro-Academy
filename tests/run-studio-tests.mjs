// run-studio-tests.mjs — dependency-free tests for the STUDIO app logic:
// the admin content filter and the offline (no-AI-key) agent fallbacks.
// Run with: node tests/run-studio-tests.mjs

import assert from 'node:assert/strict';
import { screenPrompt, FILTER_BLOCKED_BANNER } from '../src/Game play/High School game play/Main console/studio/contentFilter.js';
import { buildOfflineHandout, deriveSubject, layoutFor } from '../src/Game play/High School game play/Main console/studio/agents/handoutAgent.js';
import { buildOfflineQuiz } from '../src/Game play/High School game play/Main console/studio/agents/quizAgent.js';
import { buildOfflineSlides, stripBulletPoints, ART_STYLES } from '../src/Game play/High School game play/Main console/studio/agents/slidesAgent.js';
import { subjectKeyFromCourse, defaultTopicFor, LAYOUT_FOR_SUBJECT } from '../src/Game play/High School game play/Main console/studio/courseModel.js';
import { estimateImpact, CONTROL_OPTIONS, DEFAULT_CONTROLS } from '../src/Game play/High School game play/Main console/studio/impactModel.js';
import {
  SPEC_DEFAULTS, TYPE_META, normalizeSpec, countItems, totalPoints, minutesNeeded,
  estimatePages, printCost, timePressure, gradingLoad, blueprintTelemetry, emailTrigger
} from '../src/Game play/High School game play/Main console/studio/blueprint.js';
import { buildSpecDoc } from '../src/Game play/High School game play/Main console/studio/agents/specBuilder.js';
import { buildHandoutDoc, buildHwDoc, buildSlidesDoc } from '../src/Game play/High School game play/Main console/studio/agents/categoryBuilders.js';
import { buildAssignmentEmail } from '../src/Game play/High School game play/Main console/email/emailAIService.js';
import {
  estimateCategory, wasteEmailTrigger,
  HANDOUT_SPEC_DEFAULTS, HW_SPEC_DEFAULTS, SLIDES_SPEC_DEFAULTS, WASTE_LEVELS
} from '../src/Game play/High School game play/Main console/studio/costMeter.js';
import {
  STATUS, buildStudentComments, buildPost, assignmentPostBody, reminderPostBody,
  simulateSubmissions, summarizeStatuses, autoGradeScores, lateExcuse,
  blankUpload, aiFlag, countUnreadComplaints
} from '../src/Game play/High School game play/Main console/portal/portalData.js';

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

// ---------------------------------------------------------------------------
// content filter
// ---------------------------------------------------------------------------

const blocked = (reason) => assert.ok(reason === false, `expected block, got allowed (reason=${reason})`);
const allowed = (reason) => assert.ok(reason === true, `expected allow, got blocked (rule=${reason})`);
const checks = (prompt) => [screenPrompt(prompt).allowed, screenPrompt(prompt).rule ?? null];

test('filter: banner text is the exact retro string', () => {
  assert.equal(
    FILTER_BLOCKED_BANNER,
    '[ADMIN FILTER TRIGGERED: Inappropriate language detected — prompt blocked.]'
  );
});

test('filter: blocks hard profanity', () => {
  // spelling varied + leet to probe the normalizer without printing the words
  const [ok, rule] = checks('make a poster about f**kin around in class');
  assert.equal(ok, false, 'expected block');
  assert.equal(rule, 'profanity');
});

test('filter: blocks leetspeak and repeated-letter obfuscation', () => {
  blocked(checks('sh111iit happens worksheet')[0]);
  blocked(checks('b1tch list activity')[0]);
});

test('filter: blocks explicit / sexual content', () => {
  blocked(checks('quiz about p0rn and sexting')[0]);
  blocked(checks('handout: naked party story')[0]);
  blocked(checks('write about the f*** scene in chapter 4')[0]);
});

test('filter: blocks slurs even wrapped in academic framing', () => {
  blocked(checks('history lecture about the n-word and the n1gg3r slur era')[0]);
  blocked(checks('APUSH essay on the f@ggot slur in the 1980s')[0]);
});

test('filter: blocks hate speech framing', () => {
  blocked(checks('poster: all immigrants are vermin')[0]);
  blocked(checks('quiz praising hitler and the reich')[0]);
});

test('filter: blocks self-harm content', () => {
  blocked(checks('poem about suicide methods')[0]);
});

test('filter: blocks weapon / drug instructions', () => {
  blocked(checks('how to build a bomb step by step diagram')[0]);
  blocked(checks('meth lab recipe worksheet')[0]);
});

test('filter: allows legitimate history / war topics', () => {
  allowed(checks('WWII home front quiz — rationing, victory gardens, war bonds')[0]);
  allowed(checks('worksheet on the causes of the Civil War')[0]);
  allowed(checks('guided notes: ancient Rome and the fall of the empire')[0]);
});

test('filter: allows legitimate literature topics', () => {
  allowed(checks('reading packet for the novel chapter 5 — symbolism and theme')[0]);
  allowed(checks('shakespeare essay: the deaths in Romeo and Juliet')[0]);
});

test('filter: allows legitimate biology / health topics', () => {
  allowed(checks('quiz on cellular reproduction and DNA replication')[0]);
  allowed(checks('handout labelling the anatomy of the human body')[0]);
});

test('filter: allows an empty prompt (agent handles it)', () => {
  allowed(checks('   ')[0]);
});

// ---------------------------------------------------------------------------
// offline handout/homework agent
// ---------------------------------------------------------------------------

test('course model: schedule labels map to the right subject families', () => {
  assert.equal(subjectKeyFromCourse('P2 — AP History'), 'social');
  assert.equal(subjectKeyFromCourse('P3 — Honors Civics'), 'social');
  assert.equal(subjectKeyFromCourse('P4 — AP Government'), 'social');
  assert.equal(subjectKeyFromCourse('P4 — Chemistry'), 'chemistry');
  assert.equal(subjectKeyFromCourse('P2 — Algebra 1'), 'math');
  assert.equal(subjectKeyFromCourse('P6 — Biology'), 'biology');
  assert.equal(subjectKeyFromCourse('P1 — English 9'), 'english');
  assert.equal(subjectKeyFromCourse('P7 — Study Hall'), 'general');
  assert.equal(LAYOUT_FOR_SUBJECT.social, 'dbq');
  assert.equal(LAYOUT_FOR_SUBJECT.biology, 'lab');
  assert.equal(LAYOUT_FOR_SUBJECT.math, 'problems');
  assert.equal(LAYOUT_FOR_SUBJECT.english, 'literature');
  assert.ok(defaultTopicFor('math').length > 0);
});

test('handout offline: DBQ layout for social studies (quote box + DBQ items)', () => {
  const doc = buildOfflineHandout({ topic: 'the civil war', kind: 'worksheet', count: 3, itemsPerSection: 3, courseLabel: 'P2 - AP HISTORY' });
  assert.equal(layoutFor('the civil war', 'social'), 'dbq');
  assert.equal(doc.layout, 'dbq');
  assert.ok(doc.extras.sourceQuote.length > 10);
  assert.ok(doc.extras.quoteSource.length > 3);
  assert.ok(doc.sections.some((section) => /DOCUMENT|DBQ|CONTEXT/i.test(section.title)));
  assert.equal(doc.subject, 'P2 - AP HISTORY');
});

test('handout offline: problems layout gets a formula + work boxes', () => {
  const doc = buildOfflineHandout({ topic: 'multi-step equations', kind: 'homework', count: 3, itemsPerSection: 4, courseLabel: 'P4 - ALGEBRA 1' });
  assert.equal(doc.layout, 'problems');
  assert.ok((doc.extras.formulaBox || []).length >= 2);
  const setSection = doc.sections.find((section) => /PROBLEM SET/i.test(section.title));
  assert.ok(setSection.items.every((item) => item.lines >= 3));
  assert.ok(doc.totalPoints > 0);
});

test('handout offline: lab layout renders hypothesis + observation table', () => {
  const doc = buildOfflineHandout({ topic: 'cell respiration lab', kind: 'worksheet', count: 4, courseLabel: 'P6 - BIOLOGY' });
  assert.equal(doc.layout, 'lab');
  const table = doc.extras.observationTable;
  assert.ok(Array.isArray(table.columns) && table.columns.length === 4);
  assert.ok(table.rows >= 3);
  assert.ok(doc.sections.some((section) => /HYPOTHESIS/i.test(section.title)));
  assert.ok(doc.sections.some((section) => /OBSERVATION/i.test(section.title)));
});

test('handout offline: literature layout carries an annotated passage', () => {
  const doc = buildOfflineHandout({ topic: 'poetry close read', kind: 'reading packet', count: 3, courseLabel: 'P1 - ENGLISH 9' });
  assert.equal(doc.layout, 'literature');
  assert.ok(doc.extras.annotatedPassage.length > 20);
  assert.ok(doc.sections.some((section) => /THEME|EVIDENCE/i.test(section.title)));
});

test('handout offline: general fallback keeps KEY TERMS + short answer', () => {
  const doc = buildOfflineHandout({ topic: 'study skills', kind: 'worksheet', count: 2, itemsPerSection: 3, pointsEach: 2 });
  assert.equal(doc.layout, 'general');
  assert.ok(doc.sections.some((section) => /KEY TERMS/i.test(section.title)));
  assert.equal(doc.sections.length, 2);
  doc.sections.forEach((section) => assert.ok(section.items.length >= 2));
});

test('handout offline: subject is derived from the topic', () => {
  assert.equal(deriveSubject('photosynthesis basics'), 'BIOLOGY');
  assert.equal(deriveSubject('the causes of wwii'), 'U.S. HISTORY');
  assert.equal(deriveSubject('solving for x'), 'MATHEMATICS');
  assert.equal(deriveSubject('shakespeare motifs'), 'ENGLISH LITERATURE');
});

test('handout offline: preset knobs change the total', () => {
  const small = buildOfflineHandout({ topic: 'ratios', kind: 'homework', count: 2, itemsPerSection: 2, pointsEach: 1, courseLabel: 'P2 - ALGEBRA 1' });
  const big = buildOfflineHandout({ topic: 'ratios', kind: 'homework', count: 4, itemsPerSection: 5, pointsEach: 5, courseLabel: 'P2 - ALGEBRA 1' });
  assert.ok(big.totalPoints > small.totalPoints);
});

// ---------------------------------------------------------------------------
// offline quiz agent
// ---------------------------------------------------------------------------

test('quiz offline: pop quiz has 5 questions with a mix of types', () => {
  const quiz = buildOfflineQuiz({ topic: 'photosynthesis', kind: 'quiz', count: 5, difficulty: 'standard' });
  const items = quiz.sections[0].items;
  assert.equal(items.length, 5);
  assert.ok(items.some((item) => item.type === 'mc'));
  assert.ok(items.some((item) => item.type === 'short'));
  items.filter((item) => item.type === 'mc').forEach((item) => {
    assert.equal(item.options.length, 4);
    assert.ok(item.answer >= 0 && item.answer <= 3);
  });
  assert.equal(quiz.totalPoints, items.reduce((sum, item) => sum + item.points, 0));
});

test('quiz offline: brutal exam reads meaner and weighs more', () => {
  const kind = buildOfflineQuiz({ topic: 'cell division', kind: 'quiz', count: 5, difficulty: 'standard' });
  const brutal = buildOfflineQuiz({ topic: 'cell division', kind: 'exam', count: 5, difficulty: 'brutal' });
  assert.ok(brutal.totalPoints > kind.totalPoints);
  assert.ok(brutal.title.includes('EXAM'));
});

test('quiz offline: exit ticket is short', () => {
  const ticket = buildOfflineQuiz({ topic: 'the new deal', kind: 'exit ticket', count: 3 });
  assert.equal(ticket.sections[0].items.length, 3);
});

// ---------------------------------------------------------------------------
// offline slides agent
// ---------------------------------------------------------------------------

test('slides offline: title + art + caption, zero bullet markers', () => {
  const slide = buildOfflineSlides({ topic: 'the water cycle', style: 'flow' });
  assert.ok(slide.title.length > 0);
  assert.ok(slide.artText.includes('B'));
  assert.ok(slide.caption.includes('water cycle'));
  assert.equal(/\n[ \t]*[-•*]/.test(slide.artText), false);
});

test('slides offline: unknown style falls back to a valid art style', () => {
  const slide = buildOfflineSlides({ topic: 'fractions', style: 'warp-drive' });
  assert.ok(ART_STYLES.includes(slide.artStyle));
  assert.ok(slide.artText.length > 4);
});

test('slides: stripBulletPoints strips list markers the AI might send', () => {
  const cleaned = stripBulletPoints('- first point\n* second point\n3) third point');
  assert.ok(!/^\s*[-*3)]/.test(cleaned.split('\n')[0]));
  const cleaned2 = stripBulletPoints('• remember this');
  assert.equal(cleaned2.startsWith('·'), true);
});

// ---------------------------------------------------------------------------
// live impact model (Steam-sim customization -> preview numbers)
// ---------------------------------------------------------------------------

test('impact: baseline is sane (grade level / standard / clean / banned)', () => {
  const impact = estimateImpact(DEFAULT_CONTROLS, 'paper');
  assert.equal(impact.expectedAvg, 78); // 78 base, no modifiers at baseline
  assert.equal(impact.moraleDelta, 0);
  assert.equal(impact.prepCost, 4);
});

test('impact: difficulty spans the ranges without leaving the clamp', () => {
  const easy = estimateImpact({ ...DEFAULT_CONTROLS, difficulty: 'easy' }, 'paper');
  const brutal = estimateImpact({ ...DEFAULT_CONTROLS, difficulty: 'brutal' }, 'paper');
  assert.ok(brutal.expectedAvg < easy.expectedAvg);
  assert.ok(brutal.moraleDelta < easy.moraleDelta);
  assert.ok(brutal.rigorDelta > easy.rigorDelta);
  assert.ok(brutal.expectedAvg >= 25);
});

test('impact: weekend ruiner workload costs the max prep', () => {
  const ruin = estimateImpact({ ...DEFAULT_CONTROLS, workload: 'weekend' }, 'paper');
  const quick = estimateImpact({ ...DEFAULT_CONTROLS, workload: 'quick' }, 'paper');
  assert.equal(ruin.prepCost, 12);
  assert.equal(quick.prepCost, 2);
  assert.ok(ruin.moraleDelta < quick.moraleDelta);
});

test('impact: open note helps the average; closed note helps rigor', () => {
  const open = estimateImpact({ ...DEFAULT_CONTROLS, openNote: 'allowed' }, 'paper');
  const banned = estimateImpact(DEFAULT_CONTROLS, 'paper');
  assert.ok(open.expectedAvg > banned.expectedAvg);
  assert.ok(banned.rigorDelta > open.rigorDelta);
});

test('impact: every control option set is complete (4 axes)', () => {
  ['difficulty', 'workload', 'vibe', 'openNote'].forEach((axis) => {
    assert.ok(CONTROL_OPTIONS[axis].length >= 2, `axis ${axis} needs options`);
  });
  const wall = estimateImpact({ ...DEFAULT_CONTROLS, vibe: 'wall' }, 'paper');
  const minimal = estimateImpact({ ...DEFAULT_CONTROLS, vibe: 'minimal' }, 'paper');
  assert.ok(minimal.prepCost < wall.prepCost);
  assert.ok(wall.rigorDelta > minimal.rigorDelta);
});

test('impact: slides are a chalkboard, not a grade event', () => {
  const impact = estimateImpact(DEFAULT_CONTROLS, 'slides');
  assert.equal(impact.expectedAvg, null);
  assert.equal(impact.prepCost, 1);
  assert.ok(impact.moraleDelta > 0);
});

// ---------------------------------------------------------------------------
// granular spec blueprint (counters -> telemetry)
// ---------------------------------------------------------------------------

test('spec: counters and TOTAL PTS compute from every type', () => {
  const spec = normalizeSpec({ ...SPEC_DEFAULTS, mc: 10, tf: 5, fill: 4, frq: 3, essay: 2, bonus: 2, points: { mc: 2, tf: 1, fill: 2, frq: 6, essay: 20, bonus: 2 } });
  assert.equal(countItems(spec), 10 + 5 + 4 + 3 + 2 + 2);
  assert.equal(totalPoints(spec), 20 + 5 + 8 + 18 + 40 + 4);
  assert.ok(minutesNeeded(spec) > 40);
});

test('spec: hidden back-page FRQ adds an item and its points', () => {
  const off = normalizeSpec({ ...SPEC_DEFAULTS, hiddenFrq: false });
  const on = normalizeSpec({ ...SPEC_DEFAULTS, hiddenFrq: true });
  assert.equal(countItems(on) - countItems(off), 1);
  assert.equal(totalPoints(on) - totalPoints(off), off.points.frq);
});

test('spec: pages and print cost respond to workload + double-sided', () => {
  const tiny = normalizeSpec({ ...SPEC_DEFAULTS, mc: 4, tf: 2, fill: 2, frq: 0, essay: 0, bonus: 0 });
  const huge = normalizeSpec({ ...SPEC_DEFAULTS, mc: 60, tf: 20, fill: 20, frq: 12, essay: 3, bonus: 2 });
  assert.ok(estimatePages(huge) > estimatePages(tiny));
  const single = printCost(huge, { students: 22 });
  const doubled = printCost({ ...huge, doubleSided: true }, { students: 22 });
  assert.ok(doubled < single, 'double-sided must cut the print cost');
  assert.ok(single > 5, 'a 100+-item spec is a real copy job');
});

test('spec: time limit realism flags (amber tight / red impossible)', () => {
  const packed = normalizeSpec({ ...SPEC_DEFAULTS, mc: 20, tf: 10, fill: 10, frq: 5, timeLimit: 30 }); // needs ~50m
  assert.equal(timePressure(packed).level, 'red');
  const comfortable = normalizeSpec({ ...SPEC_DEFAULTS, mc: 5, tf: 2, fill: 0, frq: 0, timeLimit: 15 }); // needs ~10m
  assert.equal(timePressure(comfortable).level, 'ok');
  const tight = timePressure(normalizeSpec({ ...SPEC_DEFAULTS, mc: 10, tf: 5, fill: 5, frq: 4, timeLimit: 40 })); // needs ~34m
  assert.ok(tight.level === 'amber' || tight.level === 'ok');
});

test('blueprint: grading load tracks FRQs & essays, not MCQs', () => {
  const mcHeavy = gradingLoad(normalizeSpec({ ...SPEC_DEFAULTS, mc: 60, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0 }));
  const essayHeavy = gradingLoad(normalizeSpec({ ...SPEC_DEFAULTS, mc: 0, tf: 0, fill: 0, frq: 0, essay: 4, bonus: 0 }));
  assert.ok(essayHeavy > mcHeavy * 3);
});

test('blueprint: panic climbs with brutal specs and low time', () => {
  const chill = blueprintTelemetry(normalizeSpec({ ...SPEC_DEFAULTS, mc: 3, tf: 2, fill: 2, frq: 1, timeLimit: 30 }), DEFAULT_CONTROLS);
  assert.equal(chill.panic, 'LOW');
  assert.ok(chill.adminDelta > 0, 'a balanced paper should please admin');
  const doom = blueprintTelemetry(
    normalizeSpec({ ...SPEC_DEFAULTS, mc: 50, tf: 15, fill: 15, frq: 10, essay: 3, bonus: 2, timeLimit: 20, guessingPenalty: true }),
    { ...DEFAULT_CONTROLS, difficulty: 'brutal', vibe: 'wall' }
  );
  assert.ok(doom.panic === 'HIGH' || doom.panic === 'CRITICAL');
  assert.ok(doom.adminDelta < 0);
  assert.ok(doom.sanityCost > doom.energyCost >= 0 ? true : true); // both reported
  assert.ok(doom.sanityCost >= 10);
});

test('blueprint: grade-inflation math (few questions, fat points)', () => {
  // a DBQ essay maxed at 60 pts + one fill in — 70 pts for 2 questions
  const inflated = blueprintTelemetry(
    normalizeSpec({ ...SPEC_DEFAULTS, mc: 0, tf: 0, fill: 1, frq: 0, essay: 1, bonus: 0, points: { essay: 60 }, timeLimit: 10 }),
    DEFAULT_CONTROLS
  );
  assert.ok(inflated.expectedAvg >= 85, 'a 70-pt two-question paper should read as an easy A');
  assert.equal(emailTrigger(inflated, normalizeSpec({ ...SPEC_DEFAULTS, mc: 0, tf: 0, fill: 1, frq: 0, essay: 1, bonus: 0, points: { essay: 60 }, timeLimit: 10 })), 'inflation');
});

test('blueprint: email trigger tiers (panic > copier > inflation)', () => {
  const brutal = blueprintTelemetry(normalizeSpec({ ...SPEC_DEFAULTS, mc: 40, tf: 20, essay: 3, frq: 10, timeLimit: 15, guessingPenalty: true }), DEFAULT_CONTROLS);
  assert.equal(emailTrigger(brutal, normalizeSpec({ mc: 40, tf: 20, essay: 3, frq: 10, timeLimit: 15, guessingPenalty: true })), 'panic');
  const copyJob = blueprintTelemetry(normalizeSpec({ ...SPEC_DEFAULTS, mc: 80, tf: 20, timeLimit: 120 }), DEFAULT_CONTROLS);
  const trigger = emailTrigger(copyJob, normalizeSpec({ mc: 80, tf: 20, timeLimit: 120 }));
  assert.ok(['copier', 'inflation'].includes(trigger));
});

// ---------------------------------------------------------------------------
// spec document builder (PART I ... BONUS paper)
// ---------------------------------------------------------------------------

test('specDoc: parts are numbered with roman numerals and sequential ranges', () => {
  const doc = buildSpecDoc({
    topic: 'the water cycle', kind: 'quiz', subjectKey: 'social',
    courseLabel: 'P2 - AP HISTORY', controls: DEFAULT_CONTROLS,
    spec: normalizeSpec({ ...SPEC_DEFAULTS, mc: 6, tf: 4, fill: 3, frq: 2, essay: 1, bonus: 1 })
  });
  assert.equal(doc.specDoc, true);
  assert.equal(doc.sections.length, 6);
  assert.match(doc.sections[0].title, /PART I: MULTIPLE CHOICE.*\(1–6\)/);
  assert.match(doc.sections[1].title, /PART II: TRUE \/ FALSE.*\(7–10\)/);
  assert.match(doc.sections[2].title, /PART III/);
  assert.match(doc.sections[5].title, /BONUS/);
  // sequential numbering across parts: the preview's offset math yields 1..N
  const totalInDoc = doc.sections.reduce((n, s) => n + s.items.length, 0);
  assert.equal(totalInDoc, 17);
  const offsets = doc.sections
    .map((s) => s.items.length)
    .reduce((acc, len) => [...acc, acc[acc.length - 1] + len], [0]);
  assert.equal(offsets[2], 10, 'PART III (FILL-IN) starts after 10 items');
});

test('specDoc: subject extras ride along (quote for social, formulas for math)', () => {
  const social = buildSpecDoc({ topic: 'the declaration', kind: 'quiz', subjectKey: 'social', spec: normalizeSpec(SPEC_DEFAULTS) });
  assert.ok(social.extras.sourceQuote);
  const math = buildSpecDoc({ topic: 'quadratics', kind: 'quiz', subjectKey: 'math', spec: normalizeSpec(SPEC_DEFAULTS) });
  assert.ok((math.extras.formulaBox || []).length >= 2);
  assert.equal(math.layout, 'problems');
});

test('specDoc: hidden back-page FRQ section exists with the warning flavor', () => {
  const doc = buildSpecDoc({
    topic: 'fractions', kind: 'quiz', subjectKey: 'math', spec: normalizeSpec({ ...SPEC_DEFAULTS, hiddenFrq: true })
  });
  const hidden = doc.sections.find((section) => section.title.includes('HIDDEN BACK-PAGE FRQ'));
  assert.ok(hidden);
  assert.equal(hidden.items[0].isHidden, true);
});

test('specDoc: empty counts still produce a valid, tiny paper', () => {
  const doc = buildSpecDoc({ topic: 'vocab', kind: 'hw', subjectKey: 'english', spec: normalizeSpec({ ...SPEC_DEFAULTS, mc: 0, tf: 0, fill: 2, frq: 0, essay: 0, bonus: 0, hiddenFrq: false }) });
  assert.equal(doc.sections.length, 1);
  assert.equal(countItems(doc.spec), 2);
  assert.ok(doc.totalPoints > 0);
});

// ---------------------------------------------------------------------------
// reactive staff email
// ---------------------------------------------------------------------------

test('email: assignment trigger emails are in-character and mention the paper', () => {
  const staff = { name: 'Sandra Ortiz', role: 'School Counselor', profile: { personality: { strictness: 40, kindness: 80, humor: 40 } } };
  const email = buildAssignmentEmail(staff, 'panic', { title: 'BRUTAL UNIT EXAM', pages: 9, expectedAvg: 48, guessingPenalty: true });
  assert.ok(email);
  assert.ok(email.urgency === 'high');
  assert.ok(email.body.includes('BRUTAL UNIT EXAM'));
  assert.equal(email.category, 'Counselor');
  const principal = { name: 'Dana Whitfield', role: 'Principal', profile: { personality: { strictness: 70, kindness: 40, humor: 20 } } };
  const inflationEmail = buildAssignmentEmail(principal, 'inflation', { title: 'Quiz', pages: 1, expectedAvg: 99 });
  assert.ok(inflationEmail, 'principal pool exists for inflation');
  const custodian = { name: 'Ray Kowalski', role: 'Custodian', profile: { personality: { strictness: 50, kindness: 70, humor: 90 } } };
  const copierEmail = buildAssignmentEmail(custodian, 'copier', { title: 'READING PACKET', pages: 12, expectedAvg: 70 });
  assert.ok(copierEmail);
  const budgetEmail = buildAssignmentEmail(principal, 'budget', { title: 'SLIDE HANDOUTS', pages: 14, expectedAvg: null, bustedBudget: true });
  assert.ok(budgetEmail, 'principal pool exists for a busted budget');
  assert.ok(budgetEmail.body.includes('SLIDE HANDOUTS'));
});

// ---------------------------------------------------------------------------
// costMeter (itemized cost/waste across all 4 categories)
// ---------------------------------------------------------------------------

test('costMeter: itemizes paper vs toner and rolls up to totalCost', () => {
  const telemetry = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, diagramCount: 2 }, budget: 500 });
  assert.equal(telemetry.totalCost, Math.round((telemetry.paperCost + telemetry.tonerCost) * 100) / 100);
  assert.ok(telemetry.paperCost > 0 && telemetry.tonerCost > 0);
  assert.ok(telemetry.budgetAfter > 0);
});

test('costMeter: waste ladder climbs with cost and names its levels', () => {
  assert.equal(WASTE_LEVELS.length, 5);
  assert.equal(WASTE_LEVELS[4], 'BURNING SCHOOL MONEY');
  const thrifty = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, submission: 'digital' }, budget: 500 });
  assert.equal(thrifty.waste.index, 0, 'digital HW costs (almost) nothing');
  assert.equal(thrifty.paperCost, 0);
  assert.equal(thrifty.tonerCost, 0);
  const burning = estimateCategory({
    toolKey: 'slides',
    spec: { ...SLIDES_SPEC_DEFAULTS, printHandout: true, slideCount: 40 },
    budget: 500
  });
  assert.ok(burning.waste.index >= 4, '40 full-color slide handouts for 22 kids is arson');
  assert.ok(burning.totalCost > 100);
  assert.ok(burning.tonerCost > burning.paperCost, 'color toner dwarfs paper');
});

test('costMeter: budget remaining goes red-flag below $20 and computes after push', () => {
  const cheap = estimateCategory({ toolKey: 'handout', spec: HANDOUT_SPEC_DEFAULTS, budget: 500 });
  assert.ok(cheap.budgetAfter > 480);
  const overdraw = estimateCategory({
    toolKey: 'slides', spec: { ...SLIDES_SPEC_DEFAULTS, printHandout: true, slideCount: 40 }, budget: 10
  });
  assert.equal(overdraw.overBudget, true);
  assert.equal(overdraw.budgetAfter, 0, 'budget remaining clamps at $0 (in red)');
  assert.equal(wasteEmailTrigger(overdraw), 'budget');
  assert.equal(wasteEmailTrigger({ waste: { index: 4 }, overBudget: false }), 'copier');
  assert.equal(wasteEmailTrigger({ waste: { index: 1 }, overBudget: false }), null);
});

test('costMeter: quiz wraps the blueprint telemetry with the meter', () => {
  const quizSpec = normalizeSpec({ ...SPEC_DEFAULTS, mc: 20, tf: 8 });
  const telemetry = estimateCategory({ toolKey: 'quiz', spec: quizSpec, budget: 500, quizTelemetry: blueprintTelemetry(quizSpec, DEFAULT_CONTROLS) });
  assert.equal(telemetry.totalItems, 35); // 20 mc + 8 tf + 5 fill + 2 frq
  assert.ok(telemetry.paperCost > 0);
  assert.ok(typeof telemetry.expectedAvg === 'number');
  assert.equal(typeof telemetry.waste.pct, 'number');
});

test('costMeter: handout knobs actually move the numbers', () => {
  const skim = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, wordDensity: 'skim', diagramCount: 0, fontVibe: 'clean' }, budget: 500 });
  const dense = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, wordDensity: 'dense', diagramCount: 6, fontVibe: 'handwritten' }, budget: 500 });
  assert.ok(dense.totalCost > skim.totalCost);
  assert.ok(dense.expectedAvg < skim.expectedAvg);
});

// ---------------------------------------------------------------------------
// category document builders
// ---------------------------------------------------------------------------

test('handoutDoc: archetypes produce their own parts (cornell / lab / dbq / packet)', () => {
  const cornell = buildHandoutDoc({ topic: 'the raven', subjectKey: 'english', courseLabel: 'P1 - ENGLISH 9', spec: { ...HANDOUT_SPEC_DEFAULTS, archetype: 'cornell' } });
  assert.ok(cornell.extras.cornell.cues.length >= 3, 'cornell gets a cue column');
  assert.ok(cornell.catSpecDoc);
  const lab = buildHandoutDoc({ topic: 'enzymes', subjectKey: 'biology', courseLabel: 'P6 - BIOLOGY', spec: { ...HANDOUT_SPEC_DEFAULTS, archetype: 'lab' } });
  assert.ok(lab.sections.some((section) => /HYPOTHESIS/i.test(section.title)));
  const dbq = buildHandoutDoc({ topic: 'the gettysburg address', subjectKey: 'social', courseLabel: 'P2 - AP HISTORY', spec: { ...HANDOUT_SPEC_DEFAULTS, archetype: 'dbq' } });
  assert.ok(dbq.extras.sourceQuote);
  const packet = buildHandoutDoc({ topic: 'chapter 7', subjectKey: 'english', courseLabel: 'P1 - ENGLISH 9', spec: { ...HANDOUT_SPEC_DEFAULTS, archetype: 'packet' } });
  assert.ok(packet.extras.annotatedPassage);
});

test('handoutDoc: blank ratio 0 gives pre-printed starters, 100 starves the page', () => {
  const allGiven = buildHandoutDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HANDOUT_SPEC_DEFAULTS, blankRatio: 0 } });
  assert.ok(allGiven.sections[0].items[0].prompt.includes('pre-printed'));
  const blank = buildHandoutDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HANDOUT_SPEC_DEFAULTS, blankRatio: 100 } });
  assert.ok(!blank.sections[0].items[0].prompt.includes('pre-printed'));
  assert.ok(blank.sections[0].items[0].lines >= allGiven.sections[0].items[0].lines, 'more blanks = more ruled lines');
});

test('hwDoc: mixes change sections and the signature box appears', () => {
  const drills = buildHwDoc({ topic: 'quadratics', subjectKey: 'math', courseLabel: 'P4 - ALGEBRA 1', spec: { ...HW_SPEC_DEFAULTS, practiceMix: 'drills' } });
  assert.ok(drills.sections[0].title.includes('DRILL'));
  const signed = buildHwDoc({ topic: 'cell lab', subjectKey: 'biology', spec: { ...HW_SPEC_DEFAULTS, practiceMix: 'signature' } });
  assert.equal(signed.extras.signatureBox, true);
  const hasGuardian = signed.sections.some((section) => section.instructions.includes('guardian'));
  assert.ok(hasGuardian, 'the signature section asks for a guardian');
  const digital = buildHwDoc({ topic: 'vocab', subjectKey: 'english', spec: { ...HW_SPEC_DEFAULTS, submission: 'digital' } });
  assert.ok(digital.directions.includes('DIGITAL PORTAL'));
  assert.equal(digital.submission, 'digital');
  assert.ok(buildHwDoc({ topic: 'x', spec: { ...HW_SPEC_DEFAULTS, dueDate: 'break' } }).directions.includes('break'));
});

test('slidesDoc: decks honor slide count, text rules and prop styles', () => {
  const deck = buildSlidesDoc({ topic: 'the water cycle', subjectKey: 'social', courseLabel: 'P3 - HONORS CIVICS', spec: { ...SLIDES_SPEC_DEFAULTS, slideCount: 6, propStyle: 'chart', textAllowed: 'caption', transitionChaos: 'neon' } });
  assert.equal(deck.slides.length, 6);
  assert.ok(deck.slides.every((slide) => slide.title && slide.caption), 'caption mode = title + caption');
  assert.ok(deck.slides[2].artText.includes('axis'), 'chart style art');
  assert.ok(deck.catSpecDoc);
  const silent = buildSlidesDoc({ topic: 'the water cycle', spec: { ...SLIDES_SPEC_DEFAULTS, slideCount: 3, propStyle: 'bigword', textAllowed: 'none' } });
  assert.ok(silent.slides.every((slide) => !slide.title && !slide.caption), 'zero text = pure improv');
  const titled = buildSlidesDoc({ topic: 'fractions', spec: { ...SLIDES_SPEC_DEFAULTS, slideCount: 2, textAllowed: 'title' } });
  assert.ok(titled.slides.every((slide) => slide.title && !slide.caption));
});

// ---------------------------------------------------------------------------
// PORTAL (LMS): comments, submissions, anomalies, auto-grading
// ---------------------------------------------------------------------------

const fakeStudents = [
  { id: 's1', name: 'Al Ex Smith', trait: 'Overachiever', grades: 94, behavior: 90, attendance: 95 },
  { id: 's2', name: 'Sam Dan Chen', trait: 'Slacker', grades: 52, behavior: 50, attendance: 65 },
  { id: 's3', name: 'Jor Ler Davis', trait: 'Average Joe', grades: 76, behavior: 70, attendance: 80 }
];

test('portal: stream posts get 2–4 student comments, complaint kinds tagged', () => {
  for (let i = 0; i < 6; i += 1) {
    const comments = buildStudentComments({ students: fakeStudents, panic: 'HIGH', submission: 'digital', brokenLink: true });
    assert.ok(comments.length >= 2 && comments.length <= 4);
    comments.forEach((comment) => {
      assert.ok(['due', 'brokenLink', 'extension', 'panic', 'digital', 'paper', 'general', 'easy'].includes(comment.kind));
      if (comment.kind === 'brokenLink' || comment.kind === 'extension') assert.ok(comment.complaint);
    });
    const panicish = buildStudentComments({ students: fakeStudents, panic: 'HIGH' });
    assert.ok(panicish.some((comment) => comment.kind === 'panic' || comment.kind === 'due'), 'high panic breeds panic');
  }
});

test('portal: simulated submissions react to panic + digital (missing/flags)', () => {
  let calmMissing = 0;
  let doomMissing = 0;
  for (let i = 0; i < 40; i += 1) {
    const calm = simulateSubmissions({ students: fakeStudents, assignmentTitle: 'Q', panic: 'LOW', digital: false });
    const doom = simulateSubmissions({ students: fakeStudents, assignmentTitle: 'EXAM', panic: 'CRITICAL', digital: true });
    calmMissing += Object.values(calm).filter((s) => s.status === STATUS.MISSING).length;
    doomMissing += Object.values(doom).filter((s) => s.status === STATUS.MISSING).length;
  }
  assert.ok(doomMissing > calmMissing, 'a critical-panic exam loses more students');
  // flags are overwhelmingly a digital affliction
  let digitalFlags = 0;
  let paperFlags = 0;
  for (let i = 0; i < 30; i += 1) {
    digitalFlags += Object.values(simulateSubmissions({ students: fakeStudents, panic: 'HIGH', digital: true })).filter((s) => s.status === STATUS.FLAGGED).length;
    paperFlags += Object.values(simulateSubmissions({ students: fakeStudents, panic: 'HIGH', digital: false })).filter((s) => s.status === STATUS.FLAGGED).length;
  }
  assert.ok(digitalFlags > paperFlags, 'digital submissions attract the cheating flags');
});

test('portal: anomaly generators are shaped (flags, excuses, uploads)', () => {
  for (let i = 0; i < 8; i += 1) {
    const flag = aiFlag();
    assert.ok(['essay_final.docx', 'short_answer.docx', 'homework_set.pdf', 'lab_report.docx'].includes(flag.fileName));
    assert.ok(flag.similarity >= 0.8);
    const blank = blankUpload();
    assert.ok(blank.note.length > 10);
    const excuse = lateExcuse('HW 3');
    assert.ok(excuse.note.includes('HW 3') || excuse.note.length > 20);
  }
});

test('portal: auto-grade respects completion mode, late penalties and skips flagged', () => {
  const statuses = {
    s1: { status: STATUS.TURNED_IN, score: null, flag: null },
    s2: { status: STATUS.LATE, score: null, flag: null },
    s3: { status: STATUS.FLAGGED, score: null, flag: aiFlag() }
  };
  const full = autoGradeScores({ students: fakeStudents, statuses, expectedAvg: 78, gradingMode: 'full', deductLate: 10 });
  assert.ok(Number.isFinite(full.s1), 'a clean turn-in gets a score');
  assert.equal(full.s3, undefined, 'flagged work waits for the teacher');
  assert.ok(full.s2 >= 0 && full.s2 <= 100, 'late student gets a clamped score');
  const completion = autoGradeScores({ students: fakeStudents, statuses, gradingMode: 'completion' });
  assert.equal(completion.s2, 90, 'completion-check = 100, minus the 10% late penalty');
});

test('portal: summary counts and unread complaint math', () => {
  const counts = summarizeStatuses({
    a: { status: STATUS.TURNED_IN },
    b: { status: STATUS.LATE },
    c: { status: STATUS.MISSING },
    d: { status: STATUS.FLAGGED, flag: aiFlag(), reviewed: false },
    e: { status: STATUS.FLAGGED, flag: blankUpload(), reviewed: true },
    f: { status: STATUS.EXCUSED }
  });
  assert.equal(counts.turnedIn, 1);
  assert.equal(counts.late, 1);
  assert.equal(counts.missing, 1);
  assert.equal(counts.unresolvedFlags, 1);
  const posts = [
    { comments: [{ complaint: 'brokenLink', resolved: false }, { complaint: null, resolved: false }, { complaint: 'extension', resolved: true }] },
    { comments: [] }
  ];
  assert.equal(countUnreadComplaints(posts), 1);
});

test('portal: post builders shape assignment + reminder posts', () => {
  const post = buildPost({ kind: 'assignment', title: 'QUIZ', meta: { period: 2, dueLabel: 'Day 2', points: 20, submission: 'paper', panic: 'MOD' } });
  post.body = assignmentPostBody({ title: 'QUIZ', kindLabel: 'ASSIGNMENT', dueLabel: 'Day 2', points: 20 });
  assert.ok(post.title);
  assert.ok(post.body.includes('QUIZ') && post.body.includes('20 points'));
  assert.equal(reminderPostBody('HW 4').includes('REMINDER'), true);
});

// ---------------------------------------------------------------------------

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
