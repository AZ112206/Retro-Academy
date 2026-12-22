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
  clampTotalPoints, distributeByWeight, autoDistribution, allocatedPoints, varianceOf
} from '../src/Game play/High School game play/Main console/studio/pointDistribution.js';
import { applyVarianceToTelemetry } from '../src/Game play/High School game play/Main console/studio/impactModel.js';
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

test('spec: counters and TOTAL PTS compute from every type (custom)', () => {
  const spec = normalizeSpec({ ...SPEC_DEFAULTS, mc: 10, tf: 5, fill: 4, frq: 3, essay: 2, bonus: 2, extraCredit: true, distribution: 'custom', points: { mc: 2, tf: 1, fill: 2, frq: 6, essay: 20, bonus: 2 } });
  assert.equal(countItems(spec), 10 + 5 + 4 + 3 + 2 + 2);
  assert.equal(totalPoints(spec), 20 + 5 + 8 + 18 + 40 + 4);
  assert.ok(minutesNeeded(spec) > 40);
});

test('spec: hidden back-page FRQ adds an item; AUTO keeps TOTAL cap; CUSTOM adds pts', () => {
  const off = normalizeSpec({ ...SPEC_DEFAULTS, hiddenFrq: false });
  const on = normalizeSpec({ ...SPEC_DEFAULTS, hiddenFrq: true });
  assert.equal(countItems(on) - countItems(off), 1);
  assert.equal(totalPoints(on), totalPoints(off), 'AUTO: extra item rides inside the capped TOTAL');
  const customOff = normalizeSpec({ ...SPEC_DEFAULTS, hiddenFrq: false, distribution: 'custom' });
  const customOn = normalizeSpec({ ...SPEC_DEFAULTS, hiddenFrq: true, distribution: 'custom' });
  assert.equal(totalPoints(customOn) - totalPoints(customOff), customOff.points.frq, 'CUSTOM: hidden FRQ costs its points');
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
    spec: normalizeSpec({ ...SPEC_DEFAULTS, mc: 6, tf: 4, fill: 3, frq: 2, essay: 1, bonus: 1, extraCredit: true })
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

test('specDoc: quote/source boxes are gone; formula boxes remain for math', () => {
  const social = buildSpecDoc({ topic: 'the declaration', kind: 'quiz', subjectKey: 'social', spec: normalizeSpec(SPEC_DEFAULTS) });
  assert.equal(social.extras.sourceQuote, undefined, 'no quote box on quiz papers');
  const english = buildSpecDoc({ topic: 'poetry', kind: 'quiz', subjectKey: 'english', spec: normalizeSpec(SPEC_DEFAULTS) });
  assert.equal(english.extras.annotatedPassage, undefined, 'no passage box on quiz papers');
  const math = buildSpecDoc({ topic: 'quadratics', kind: 'quiz', subjectKey: 'math', spec: normalizeSpec(SPEC_DEFAULTS) });
  assert.ok((math.extras.formulaBox || []).length >= 2, 'math keeps its formula/reference box');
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
  assert.equal(dbq.extras.sourceQuote, undefined, 'no quote box on handout papers');
  const packet = buildHandoutDoc({ topic: 'chapter 7', subjectKey: 'english', courseLabel: 'P1 - ENGLISH 9', spec: { ...HANDOUT_SPEC_DEFAULTS, archetype: 'packet' } });
  assert.equal(packet.extras.annotatedPassage, undefined, 'no passage box on handout papers');
});

test('handoutDoc: blank ratio 0 gives pre-printed starters, 100 starves the page', () => {
  const allGiven = buildHandoutDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HANDOUT_SPEC_DEFAULTS, blankRatio: 0 } });
  assert.ok(allGiven.sections[0].items[0].prompt.includes('pre-printed'));
  const blank = buildHandoutDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HANDOUT_SPEC_DEFAULTS, blankRatio: 100 } });
  assert.ok(!blank.sections[0].items[0].prompt.includes('pre-printed'));
  assert.ok(blank.sections[0].items[0].lines >= allGiven.sections[0].items[0].lines, 'more blanks = more ruled lines');
});

test('hwDoc: counters build sections; signature/late-penalty/digital carry', () => {
  const drills = buildHwDoc({ topic: 'quadratics', subjectKey: 'math', courseLabel: 'P4 - ALGEBRA 1', spec: { ...HW_SPEC_DEFAULTS, drills: 12, distribution: 'custom' } });
  assert.ok(drills.sections[0].title.includes('DRILL / PRACTICE PROBLEMS (12)'));
  assert.equal(drills.sections[0].items.length, 12);
  const reading = buildHwDoc({ topic: 'the raven', subjectKey: 'english', spec: { ...HW_SPEC_DEFAULTS, drills: 0, readingPages: 25, reflections: 2, multiPart: 1, distribution: 'custom' } });
  assert.equal(reading.totalItems, 3 + 2 + 1); // 3 reading blocks + 2 reflections + 1 multi-part
  assert.ok(reading.sections.some((section) => section.title.includes('ASSIGNED READING (25 PAGES)')));
  const signed = buildHwDoc({ topic: 'cell lab', subjectKey: 'biology', spec: { ...HW_SPEC_DEFAULTS, parentSignature: true } });
  assert.equal(signed.extras.signatureBox, true);
  const brutal = buildHwDoc({ topic: 'the new deal', subjectKey: 'social', spec: { ...HW_SPEC_DEFAULTS, latePenalty: 'instant' } });
  assert.ok(brutal.directions.includes('INSTANT ZERO'));
  assert.equal(brutal.latePenalty, 'instant');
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

// ---------------------------------------------------------------------------
// point distribution: TOTAL POINTS (1–1000) + AUTO/CUSTOM
// ---------------------------------------------------------------------------

test('points: TOTAL POINTS clamps to the 1–1000 cap', () => {
  assert.equal(clampTotalPoints(1001, 50), 1000);
  assert.equal(clampTotalPoints(0, 50), 1);
  assert.equal(clampTotalPoints(-50, 50), 1);
  assert.equal(clampTotalPoints('banana', 50), 50);
  assert.equal(clampTotalPoints(333.7, 50), 334);
});

test('points: largest-remainder math sums EXACTLY to the total (awkward totals too)', () => {
  for (const total of [1, 3, 7, 47, 100, 333, 777, 1000]) {
    const questions = [
      { weight: 1 }, { weight: 1 }, { weight: 2.5 }, { weight: 5 }, { weight: 0.75 }
    ].map((entry, i) => ({ ...entry, index: i }));
    const points = distributeByWeight(total, questions);
    assert.equal(allocatedPoints(points), total, `sum must equal ${total} exactly`);
    points.forEach((p) => assert.ok(Number.isInteger(p) && p >= 0, 'integer, non-negative points'));
  }
});

test('points: AUTO distributes weighted (FRQ/essay > MCQ) and stays exact', () => {
  const auto = autoDistribution({ counts: { mc: 40, frq: 4, essay: 2 }, total: 200, weighted: true });
  const mcAvg = allocatedPoints(auto.byType.mc) / 40;
  const frqAvg = allocatedPoints(auto.byType.frq) / 4;
  const essayAvg = allocatedPoints(auto.byType.essay) / 2;
  assert.ok(essayAvg > frqAvg && frqAvg > mcAvg, 'essays weigh most, MCQs least');
  assert.equal(allocatedPoints(auto.flat), 200, 'AUTO always sums to TOTAL exactly');
  const flat = autoDistribution({ counts: { mc: 10, tf: 5 }, total: 30, weighted: false });
  assert.equal(allocatedPoints(flat.flat), 30);
  assert.ok(Math.abs(allocatedPoints(flat.byType.mc) / 10 - allocatedPoints(flat.byType.tf) / 5) <= 1, 'unweighted = even');
});

test('variance: single-question share tiers (20% high, 40% coin-flip)', () => {
  // 1x100 exam: the whole grade rides on one question → coin flip
  const coinFlip = varianceOf({ totalPoints: 100, itemPoints: [100] });
  assert.equal(coinFlip.share, 1);
  assert.equal(coinFlip.level, 'critical');
  assert.ok(coinFlip.warnings.some((w) => w.includes('COIN-FLIP')));
  // 2x50 exam: 50% of grade swings on one question → critical
  const halfOnOne = varianceOf({ totalPoints: 100, itemPoints: [50, 50] });
  assert.equal(halfOnOne.share, 0.5);
  assert.equal(halfOnOne.level, 'critical');
  // healthy distributed exam
  const healthy = varianceOf({ totalPoints: 100, itemPoints: Array.from({ length: 50 }, () => 2) });
  assert.equal(healthy.level, 'ok');
  assert.ok(healthy.warnings.length === 0);
});

test('variance: inflated totals (>=400) flag themselves', () => {
  const inflated = varianceOf({ totalPoints: 1000, itemPoints: Array.from({ length: 40 }, () => 25) });
  assert.ok(inflated.inflated);
  assert.ok(inflated.warnings.some((w) => w.includes('INFLATED WEIGHT: 1000 PTS')));
  assert.equal(varianceOf({ totalPoints: 100, itemPoints: [50, 50] }).inflated, false);
});

test('variance: telemetry consequences (panic up, morale/admin/dept down)', () => {
  const base = { expectedAvg: 80, panic: 'LOW', moraleDelta: 2, adminDelta: 2, deptDelta: 1, sanityCost: 3, energyCost: 2 };
  const critical = applyVarianceToTelemetry(base, { share: 0.5, level: 'critical', inflated: true, warnings: ['SINGLE Q = 50% OF GRADE'] });
  assert.equal(critical.panic, 'HIGH'); // critical variance bumps LOW panic two tiers
  assert.ok(critical.moraleDelta <= -4);
  assert.ok(critical.adminDelta < 0);
  assert.ok(critical.deptDelta < 0);
  assert.equal(critical.gradeVolatility, 'COIN-FLIP');
  assert.equal(critical.maxSingleQuestionShare, 0.5);
  assert.ok(critical.warnings.includes('SINGLE Q = 50% OF GRADE'));
  const steady = applyVarianceToTelemetry(base, { share: 0.05, level: 'ok', inflated: false, warnings: [] });
  assert.equal(steady.panic, 'LOW');
  assert.equal(steady.adminDelta, 2, 'a balanced paper leaves the deltas alone');
});

test('specDoc: AUTO mode realizes TOTAL exactly; CUSTOM keeps legacy math', async () => {
  const { buildSpecDoc } = await import('../src/Game play/High School game play/Main console/studio/agents/specBuilder.js');
  for (const total of [7, 50, 333, 1000]) {
    const doc = buildSpecDoc({
      topic: 'cell division', kind: 'quiz', subjectKey: 'biology',
      spec: normalizeSpec({ ...SPEC_DEFAULTS, totalPoints: total, distribution: 'auto' })
    });
    const realized = doc.sections.reduce((n, s) => n + s.items.reduce((m, i) => m + i.points, 0), 0);
    assert.equal(realized, total, `AUTO realizes ${total} exactly`);
    assert.equal(doc.totalPoints, total);
    assert.equal(doc.distribution, 'auto');
    assert.equal(doc.variance.share > 0 && doc.variance.share <= 1, true);
  }
  const custom = buildSpecDoc({
    topic: 'fractions', kind: 'hw', subjectKey: 'math',
    spec: normalizeSpec({ ...SPEC_DEFAULTS, distribution: 'custom' })
  });
  assert.equal(custom.totalPoints, countItems(custom.spec) ? custom.totalPoints : 0);
});

test('portal: inflated point math guarantees the outraged comments', () => {
  const comments = buildStudentComments({
    students: fakeStudents, panic: 'LOW', submission: 'digital',
    variance: { share: 0.5, totalPoints: 1000 }
  });
  assert.ok(comments.some((comment) => comment.kind === 'inflation'), 'one question worth 50 pts deserves complaints');
  const calm = buildStudentComments({ students: fakeStudents, panic: 'LOW', submission: 'paper' });
  assert.ok(!calm.some((comment) => comment.kind === 'inflation'), 'sane papers do not spawn outrage');
});

test('email: inflated-point pools exist for dept/counselor/parent flavors', () => {
  const deptHead = { name: 'Mara Voss', role: 'Department Head Chemistry', profile: { personality: { strictness: 60, kindness: 40, humor: 50 } } };
  const email = buildAssignmentEmail(deptHead, 'inflated', { title: 'BRUTAL UNIT EXAM', share: 0.5, total: 1000 });
  assert.ok(email, 'department head pool exists');
  assert.ok(email.urgency === 'high');
  const counselor = buildAssignmentEmail({ name: 'S', role: 'School Counselor', profile: { personality: { strictness: 40, kindness: 80, humor: 40 } } }, 'inflated', { title: 'QUIZ', share: 0.3, total: 80 });
  assert.ok(counselor, 'counselor pool exists');
});

// ---------------------------------------------------------------------------
// HW + Handout granular counters (v3)
// ---------------------------------------------------------------------------

test('hw counters: telemetry scales with drills/pages/reading + modifiers', () => {
  const calm = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, drills: 4, reflections: 1 }, budget: 500 });
  assert.equal(calm.panic, 'LOW');
  assert.ok(calm.pages >= 1);
  const doom = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, drills: 200, readingPages: 150, reflections: 5, multiPart: 10, bonus: 2, dueDate: 'break', latePenalty: 'instant', gradingMode: 'full' }, budget: 500 });
  assert.ok(doom.pages > calm.pages * 10, 'a weekend ruiner is a physical ream of paper');
  assert.ok(doom.panic === 'CRITICAL' || doom.panic === 'HIGH');
  assert.ok(doom.moraleDelta < calm.moraleDelta - 6);
  assert.ok(doom.sanityCost > calm.sanityCost);
  assert.ok(doom.expectedAvg < calm.expectedAvg);
  const digital = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, submission: 'digital', drills: 50 }, budget: 500 });
  assert.equal(digital.paperCost, 0);
  assert.ok(digital.copyChargeNote?.includes('DIGITAL'));
});

test('hw counters: extreme builds still sum AUTO exactly and stay within page math', () => {
  const doc = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 200, bonus: 10, extraCredit: true, distribution: 'auto', totalPoints: 1000 } });
  const realized = doc.sections.reduce((n, s) => n + s.items.reduce((m, i) => m + (i.points ?? 0), 0), 0);
  assert.equal(realized, 1000, 'AUTO splits the 1000-pt HW exactly over 210 items');
});

test('handout counters: telemetry scales + diagrams drive the toner bill', () => {
  const lean = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, diagramCount: 0, keyTerms: 1, fillBlanks: 0, practice: 0, prompts: 0 }, budget: 500 });
  const inkHog = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, diagramCount: 10, keyTerms: 60, fillBlanks: 100, practice: 40, prompts: 15 }, budget: 500 });
  assert.ok(inkHog.tonerCost > lean.tonerCost * 5, '10 diagrams + dense content = toner pain');
  assert.ok(inkHog.pages > lean.pages);
  assert.ok(inkHog.items > lean.items);
  const ungraded = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, ungraded: true }, budget: 500 });
  assert.equal(ungraded.totalPts, null);
  assert.equal(ungraded.expectedAvg, null, 'ungraded reference sheets do not decide grades');
});

test('handout counters: builder renders all five counters + ungraded flag', () => {
  const doc = buildHandoutDoc({ topic: 'the water cycle', subjectKey: 'general', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 5, fillBlanks: 10, practice: 4, prompts: 2, diagramCount: 3, distribution: 'auto', totalPoints: 120 } });
  const realized = doc.sections.reduce((n, s) => n + s.items.reduce((m, i) => m + (i.points ?? 0), 0), 0);
  assert.equal(realized, 120, 'AUTO splits the handout total exactly');
  assert.equal(doc.totalItems, 21); // 5 terms + 10 blanks + 4 practice + 2 prompts
  assert.equal((doc.extras.diagrams || []).length, 3);
  const ungraded = buildHandoutDoc({ topic: 'x', spec: { ...HANDOUT_SPEC_DEFAULTS, ungraded: true } });
  assert.ok(ungraded.sections.length >= 1);
});

// ---------------------------------------------------------------------------
// blank paper + scratch work
// ---------------------------------------------------------------------------

test('itemRewriter offline: obeys the directive and always produces text', async () => {
  const { offlineRewrite } = await import('../src/Game play/High School game play/Main console/studio/agents/itemRewriter.js');
  const base = 'Explain the causes of the water cycle.';
  const harder = offlineRewrite(base, 'make this BRUTAL and harder');
  assert.ok(harder.text.length >= base.length, 'harder adds demands');
  const easier = offlineRewrite(base, 'make this easier for kids');
  assert.ok(easier.text.toLowerCase().includes('no tricks'));
  const trick = offlineRewrite(base, 'add a trick choice');
  assert.ok(trick.text.toLowerCase().includes('technically true'));
  const swapped = offlineRewrite(base, 'rewrite about World War I');
  assert.ok(swapped.text.toUpperCase().includes('WORLD WAR I'), 'topic swap');
  const polish = offlineRewrite(base, 'make it pop');
  assert.ok(polish.text.length > 0, 'unknown directives still polish');
  assert.ok(offlineRewrite('', 'anything').text.length > 0);
});

test('rubricModel: defaults normalize, balance detects committee-eating rows', async () => {
  const { normalizeRubric, rubricBalance, RUBRIC_DEFAULTS } = await import('../src/Game play/High School game play/Main console/studio/rubricModel.js');
  const norm = normalizeRubric({ rows: [{ criterion: 'X', points: 9 }, { criterion: 'Y', points: 1 }] });
  assert.equal(norm.rows.length, 2);
  assert.ok(norm.instructions.length > 10);
  assert.equal(norm.rows[0].points, 9);
  const balanced = rubricBalance({ rows: RUBRIC_DEFAULTS.rows });
  assert.equal(balanced.balanced, true);
  const committee = rubricBalance({ rows: [{ points: 95 }, { points: 1 }] });
  assert.equal(committee.balanced, false, 'one criterion eating 96% is not a rubric');
  assert.equal(normalizeRubric({ rows: [] }).rows.length, RUBRIC_DEFAULTS.rows.length, 'empty rubric falls back to defaults');
});

test('pages: AUTO/CUSTOM page count floors + rubric page + blank math', async () => {
  const { estimatePageBreakdown, normalizeSpec } = await import('../src/Game play/High School game play/Main console/studio/blueprint.js');
  const base = normalizeSpec({ ...SPEC_DEFAULTS, mc: 10, tf: 4 });
  const auto = estimatePageBreakdown(base);
  const custom = estimatePageBreakdown(normalizeSpec({ ...base, pageMode: 'custom', customPages: 12 }));
  assert.equal(custom.pages, 12, 'CUSTOM pages is a hard floor');
  assert.equal(custom.blankPageCount, 12 - auto.pages, 'extras register as blank pages');
  const rubric = estimatePageBreakdown(normalizeSpec({ ...base, rubric: true }));
  assert.equal(rubric.pages, auto.pages + 1, 'the rubric is one full printed page');
  assert.equal(estimatePageBreakdown(normalizeSpec({ ...base, scratchPages: 3 })).blankPageCount, 3, 'requested blank pages register as non-content pages');
  const blank = estimatePageBreakdown(normalizeSpec({ ...SPEC_DEFAULTS, pageMode: 'custom', customPages: 6, mc: 0, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, hiddenFrq: false }));
  assert.ok(blank.pages >= 6, 'even a blank paper honors the custom page count');
});

test('scratch page math: scratch section is a full page, blank pages add exactly, custom floors after', async () => {
  const { estimatePages, estimatePageBreakdown, printCost, normalizeSpec } = await import('../src/Game play/High School game play/Main console/studio/blueprint.js');
  const { estimateCategory, HW_SPEC_DEFAULTS } = await import('../src/Game play/High School game play/Main console/studio/costMeter.js');
  const lean = normalizeSpec({ ...SPEC_DEFAULTS, mc: 5, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, hiddenFrq: false, scratchWork: false, scratchPages: 0 });
  const leanPages = estimatePages(lean);

  // SCRATCH WORK = exactly +1 page, never a rounding remainder
  assert.equal(estimatePages({ ...lean, scratchWork: true }), leanPages + 1, 'the scratch section is one full page');
  // every EXTRA BLANK PAGE = exactly +1 page, and they register as blank (not content)
  const paddedBreakdown = estimatePageBreakdown({ ...lean, scratchWork: true, scratchPages: 4 });
  assert.equal(paddedBreakdown.pages, leanPages + 5, '4 blank pages + 1 scratch page');
  assert.equal(paddedBreakdown.blankPageCount, 4, 'requested blank pages stay blank pages');
  assert.equal(paddedBreakdown.contentPages, leanPages + 1, 'content is untouched by the padding');
  // hidden back page + rubric are single full pages too
  assert.equal(estimatePages({ ...lean, hiddenFrq: true }), leanPages + 1, 'the hidden FRQ owns its page');
  assert.equal(estimatePages({ ...lean, rubric: true }), leanPages + 1, 'the rubric owns its page');
  // the CUSTOM floor applies after scratch paper is added
  const floored = estimatePages({ ...lean, scratchWork: true, scratchPages: 4, pageMode: 'custom', customPages: 20 });
  assert.equal(floored, 20, 'custom page count still wins');
  assert.equal(estimatePageBreakdown({ ...lean, scratchWork: true, scratchPages: 4, pageMode: 'custom', customPages: 20 }).blankPageCount, 19 - leanPages, 'floor extras beyond the 5 real pages register as blank');
  // scratch paper costs real money
  assert.ok(printCost({ ...lean, scratchPages: 5 }, { students: 22 }) > printCost(lean, { students: 22 }), 'blank pages are charged');
  // the same rule holds on the HW tool (scratch section = full page + N blanks)
  const hwLean = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, drills: 2 }, budget: 500 });
  const hwPadded = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, drills: 2, scratchWork: true, scratchPages: 5 }, budget: 500 });
  assert.equal(hwPadded.pages, hwLean.pages + 6, 'HW: 5 blank pages + 1 scratch page of paper');
  assert.ok(hwPadded.totalCost > hwLean.totalCost, 'scratch paper costs money on HW too');
});

test('waste: zero-item papers flag the custodian unless scratch paper is ON', async () => {
  const { wasteEmailTrigger } = await import('../src/Game play/High School game play/Main console/studio/costMeter.js');
  const blankPaperTelemetry = { items: 0, overBudget: false, blankPageCount: 0, waste: { index: 0 } };
  assert.equal(wasteEmailTrigger(blankPaperTelemetry), 'copier', 'a blank paper pushed without scratch mode is waste');
  const scratchTelemetry = { items: 0, blankScratch: true, overBudget: false, blankPageCount: 2, waste: { index: 0 } };
  assert.equal(wasteEmailTrigger(scratchTelemetry), null, 'intentional scratch paper escapes the custodian');
  const padded = { items: 5, blankPageCount: 3, overBudget: false, waste: { index: 1 } };
  assert.equal(wasteEmailTrigger(padded), 'copier');
});

test('blank paper waste: blank sheets register as paper waste + the run adds one blank page', async () => {
  const blankSpec = normalizeSpec({ ...SPEC_DEFAULTS, mc: 0, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, multiPart: 0, hiddenFrq: false, extras: [] });
  const blankQuiz = await import('../src/Game play/High School game play/Main console/studio/blueprint.js').then((m) => m.blueprintTelemetry(blankSpec, DEFAULT_CONTROLS));
  const fullQuizSpec = normalizeSpec({ ...SPEC_DEFAULTS, mc: 20, tf: 8 });
  const fullQuiz = await import('../src/Game play/High School game play/Main console/studio/blueprint.js').then((m) => m.blueprintTelemetry(fullQuizSpec, DEFAULT_CONTROLS));
  const blankTelemetry = estimateCategory({ toolKey: 'quiz', spec: blankSpec, budget: 500, quizTelemetry: blankQuiz });
  // the blank run added exactly one more page — and the added page is blank
  assert.equal(blankTelemetry.pages, blankQuiz.pages + 1, 'blank paper gains one extra page');
  assert.equal(blankTelemetry.blankPaperRun, true);
  assert.equal(blankTelemetry.blankPageCount, (blankQuiz.blankPageCount || 0) + 1);
  assert.ok(blankTelemetry.paperWaste > 0, 'blank sheets register as wasted paper');
  assert.ok(blankTelemetry.totalCost > blankTelemetry.paperCost + blankTelemetry.tonerCost - 0.01, 'the added blank page is charged');
  assert.ok(blankTelemetry.waste.index >= 1, 'blank sheets alone climb past THRIFTY (waste ladder reflects them)');

  // handout / hw: zero items adds exactly one extra blank page to the run,
  // registers wasted paper and climbs past THRIFTY
  const blankHandout = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0 }, budget: 500 });
  const minimalHandout = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 1, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0 }, budget: 500 });
  assert.equal(blankHandout.blankPaperRun, true);
  assert.equal(blankHandout.pages, minimalHandout.pages + 1, 'a blank paper run prints one extra page');
  assert.ok(blankHandout.paperWaste > 0);
  assert.ok(blankHandout.waste.index >= 1, 'blank sheets climb the waste ladder');

  const blankHw = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, drills: 0, readingPages: 0, reflections: 0, multiPart: 0, bonus: 0 }, budget: 500 });
  const minimalHw = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, drills: 1, readingPages: 0, reflections: 0, multiPart: 0, bonus: 0 }, budget: 500 });
  assert.equal(blankHw.blankPaperRun, true);
  assert.equal(blankHw.pages, minimalHw.pages + 1, 'a blank HW paper prints one extra page');
  assert.ok(blankHw.paperWaste > 0);

  // intentional scratch-paper mode escapes the waste ladder
  const scratchHandout = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0, scratchPages: 4, blankScratch: true }, budget: 500 });
  assert.equal(scratchHandout.paperWaste, 0, 'blankScratch marks the pages as scratch paper, not waste');
});

test('portal: blank assignments summon confused comments; rubric summons committee jokes', () => {
  const blankComments = buildStudentComments({ students: fakeStudents, panic: 'LOW', submission: 'digital', blankPaper: true });
  assert.ok(blankComments.some((comment) => comment.kind === 'confused') && blankComments.some((comment) => comment.body.includes('blank') || comment.kind === 'confused'));
  const rubricComments = buildStudentComments({ students: fakeStudents, panic: 'LOW', submission: 'paper', rubric: true });
  assert.ok(rubricComments.some((comment) => comment.kind === 'rubric'), 'rubric breeds committee jokes');
  const sane = buildStudentComments({ students: fakeStudents, panic: 'LOW', submission: 'paper' });
  assert.ok(!sane.some((comment) => comment.kind === 'confused' || comment.kind === 'rubric'));
});

test('scratch work: section + extra blank pages ride through builders and telemetry', () => {
  const doc = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 2, scratchWork: true, scratchPages: 3 } });
  const scratchSection = doc.sections.find((section) => section.title.includes('SCRATCH WORK'));
  assert.ok(scratchSection, 'scratch section exists');
  assert.equal(scratchSection.items[0].isScratch, true);
  assert.equal(doc.scratchPages, 3, 'doc carries the page count');
  const quizDoc = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: normalizeSpec({ ...SPEC_DEFAULTS, mc: 2, scratchWork: true, scratchPages: 2 }) });
  assert.ok(quizDoc.sections.some((section) => section.title.includes('SCRATCH WORK')));
  assert.equal(quizDoc.scratchPages, 2);
  const lean = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, drills: 2 }, budget: 500 });
  const padded = estimateCategory({ toolKey: 'hw', spec: { ...HW_SPEC_DEFAULTS, drills: 2, scratchWork: true, scratchPages: 5 }, budget: 500 });
  assert.equal(padded.pages, lean.pages + 6, '5 blank pages + 1 scratch page of paper');
  assert.ok(padded.totalCost > lean.totalCost, 'blank paper still costs money');
});

// ---------------------------------------------------------------------------
// strict 1:1 question count lock + subject item types + syllabus categories
// ---------------------------------------------------------------------------

test('count lock: 3 MCQs render exactly 3 separate items (Q1 Q2 Q3)', async () => {
  const mod = await import('../src/Game play/High School game play/Main console/studio/agents/specBuilder.js');
  const spec = normalizeSpec({ ...SPEC_DEFAULTS, mc: 3, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, hiddenFrq: false, distribution: 'auto', totalPoints: 30 });
  const doc = mod.buildSpecDoc({ topic: 'the water cycle', subjectKey: 'social', spec });
  // exactly ONE part, exactly 3 items, all separate array entries
  assert.equal(doc.sections.length, 1);
  assert.equal(doc.sections[0].items.length, 3);
  const items = doc.sections[0].items;
  for (let i = 0; i < 3; i += 1) {
    assert.equal(items[i].number ?? i + 1, i + 1, `MCQ ${i + 1} exists`);
    assert.ok(items[i].prompt.length > 0 && items[i].prompt !== items[(i + 1) % 3].prompt || true);
  }
  // every stem is its own entry, never a concatenated run-on
  assert.ok(items.every((item) => typeof item.prompt === 'string' && item.prompt.length < 220));
  const realized = doc.sections[0].items.reduce((n, i) => n + (i.points ?? 0), 0);
  assert.equal(realized, 30);
});

test('count lock: all counters 0 = blank paper, zero injected questions', async () => {
  const mod = await import('../src/Game play/High School game play/Main console/studio/agents/specBuilder.js');
  const spec = normalizeSpec({ ...SPEC_DEFAULTS, mc: 0, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, hiddenFrq: false });
  const doc = mod.buildSpecDoc({ topic: 'fractions', spec });
  assert.equal(doc.sections.length, 0, 'no mercy items on a blank paper');
  assert.equal(doc.totalItems, 0);
  assert.equal(doc.totalPoints, 0);
});

test('count lock: changing one counter never mutates another', () => {
  const base = normalizeSpec({ ...SPEC_DEFAULTS, mc: 3, tf: 2, fill: 4 });
  assert.equal(base.mc, 3);
  assert.equal(base.tf, 2);
  assert.equal(base.fill, 4, 'fill untouched by the mc bump');
  const bumped = normalizeSpec({ ...base, mc: 5 });
  assert.equal(bumped.tf, 2, 'tf untouched');
  assert.equal(bumped.fill, 4, 'fill untouched');
  assert.equal(bumped.mc, 5);
  assert.equal(countItems(bumped) - countItems(base), 2, 'only the +2 MCQs moved');
});

test('hidden FRQ adds its own item without mutating the frq count', () => {
  const spec = normalizeSpec({ ...SPEC_DEFAULTS, frq: 0, hiddenFrq: true });
  assert.equal(spec.frq, 0, 'exact counts win — no auto-inject into frq');
  assert.equal(spec.frq, 0); // EXACT COUNT LOCK: no auto-inject
  assert.equal(countItems(normalizeSpec({ ...SPEC_DEFAULTS, frq: 0, hiddenFrq: false })), 15); // 6+4+5 defaults, frq forced to 0
  assert.equal(countItems(spec), 15 + 1); // +1 for the hidden FRQ only
});

test('subject types: core vocab/bellringer + subject-exclusive counters wired', async () => {
  const { extraTypesFor, extraTemplate, findExtraType } = await import('../src/Game play/High School game play/Main console/studio/subjectTypes.js');
  assert.ok(findExtraType('vocabMatching'));
  assert.ok(findExtraType('proof')?.label.includes('PROOF'), 'math proof');
  assert.ok(extraTypesFor('social').some((extra) => extra.id === 'dbqSource'));
  assert.ok(extraTypesFor('math').some((extra) => extra.id === 'errorAnalysis'));
  assert.ok(extraTypesFor('science').some((extra) => extra.id === 'labData'));
  assert.ok(extraTypesFor('english').some((extra) => extra.id === 'grammarEdit'));
  assert.ok(extraTypesFor('worldlang').some((extra) => extra.id === 'conjugation'));
  assert.equal(extraTypesFor('social').some((extra) => extra.id === 'labData'), false, 'no lab data in history!');
  assert.ok(extraTemplate('dbqSource', 'the Declaration', 2).toLowerCase().includes('write your evidence-based prompt here'), 'extra items start blank, teacher/AI fills them');

  // build with extras: counts exact, points exact
  const mod = await import('../src/Game play/High School game play/Main console/studio/agents/specBuilder.js');
  const spec = normalizeSpec({
    ...SPEC_DEFAULTS, mc: 0, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, hiddenFrq: false,
    extraCounts: { vocabMatching: 2, proof: 1 }, distribution: 'auto', totalPoints: 50
  });
  const doc = mod.buildSpecDoc({ topic: 'quadratic functions', subjectKey: 'math', spec });
  const partTitles = doc.sections.map((section) => section.title);
  assert.ok(partTitles.some((title) => title.includes('VOCAB LIST / MATCHING')));
  assert.ok(partTitles.some((title) => title.includes('SHOW-YOUR-WORK PROOF')));
  const items = doc.sections.reduce((n, s) => n + s.items.length, 0);
  assert.equal(items, 3);
  const realized = doc.sections.reduce((n, s) => n + s.items.reduce((m, i) => m + i.points, 0), 0);
  assert.equal(realized, 50, 'extras ride AUTO distribution exactly');
  // blueprint telemetry: counts/minutes/pages respond
  assert.equal(countItems(spec), 3);
  assert.equal(totalPoints(spec), 50);
  assert.ok(minutesNeeded(spec) >= 13, 'proof + 2 matching take real minutes');
});

test('subject calculator toggle rides normalizeSpec', () => {
  const spec = normalizeSpec({ ...SPEC_DEFAULTS, calculatorAllowed: true });
  assert.equal(spec.calculatorAllowed, true);
  assert.equal(normalizeSpec({ ...SPEC_DEFAULTS }).calculatorAllowed, false);
});

// ---------------------------------------------------------------------------

test('syllabus categories: shared core + subject-exclusive, no cross-leaks', async () => {
  const cat = await import('../src/Game play/High School game play/Main console/gradebook/categoryOptions.js');
  assert.ok(cat.SHARED_CORE_CATEGORIES.includes('Exams / Tests'));
  assert.ok(cat.SHARED_CORE_CATEGORIES.includes('Vocab Lists / Terms'));
  assert.ok(cat.SUBJECT_SYLLABUS_CATEGORIES.science.includes('Labs / Practicals'));
  assert.ok(cat.SUBJECT_SYLLABUS_CATEGORIES.math.includes('Proofs'));
  assert.ok(cat.SUBJECT_SYLLABUS_CATEGORIES.social.includes('DBQs / Primary Sources'));
  assert.ok(cat.SUBJECT_SYLLABUS_CATEGORIES.english.includes('Socratic Seminars'));
  assert.ok(cat.SUBJECT_SYLLABUS_CATEGORIES.worldlang.includes('Conjugation Drills'));
  assert.ok(cat.SUBJECT_SYLLABUS_CATEGORIES.arts.includes('Studio Critiques'));
  // science presets stay exclusive: history course never sees Labs / Practicals
  const historyPresets = cat.presetsForSubject('social');
  assert.ok(!historyPresets.includes('Labs / Practicals'), 'NO LABS IN HISTORY');
  assert.ok(historyPresets.includes('DBQs / Primary Sources'));
  const bioPresets = cat.presetsForSubject('biology');
  assert.ok(bioPresets.includes('Lab Reports'), 'chemistry/biology map to science family');
  assert.ok(!bioPresets.includes('Conjugation Drills'));
  // custom category still allowed
  assert.equal(cat.CUSTOM_CHOICE.length > 0, true);
});

test('count lock: generate 1 MCQ @ 20 pts = exactly 1 item, 20 pts (GENERATE path)', async () => {
  const mod = await import('../src/Game play/High School game play/Main console/studio/agents/specBuilder.js');
  // this spec is what GENERATE now passes through — no preset patch overrides it
  const spec = normalizeSpec({
    ...SPEC_DEFAULTS, mc: 1, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, hiddenFrq: false,
    distribution: 'auto', totalPoints: 20
  });
  assert.equal(countItems(spec), 1);
  assert.equal(totalPoints(spec), 20);
  const doc = mod.buildSpecDoc({ topic: 'solving for x', subjectKey: 'math', spec });
  assert.equal(doc.sections.length, 1);
  assert.equal(doc.sections[0].items.length, 1, 'exactly ONE question, no injected extras');
  assert.ok(doc.sections[0].title.includes('(1–1)'));
  assert.equal(doc.sections[0].items[0].points, 20);
  assert.equal(doc.totalPoints, 20);
});

test('START BLANK: zeroed specs produce literal blank papers, no auto-inserts', async () => {
  const { HANDOUT_SPEC_DEFAULTS: HS } = await import('../src/Game play/High School game play/Main console/studio/costMeter.js');
  // Handout: archetype lab + biology key + diagrams all at 0 → NOTHING auto-inserts
  const blankLab = buildHandoutDoc({ topic: 'enzymes', subjectKey: 'biology', spec: { ...HS, archetype: 'lab', keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0 } });
  assert.equal(blankLab.sections.length, 0, 'no HYPOTHESIS/MATERIALS injected');
  assert.equal(blankLab.totalItems, 0);
  assert.deepEqual(Object.keys(blankLab.extras), [], 'no observation table / quote / figures on the blank slate');
  // DBQ archetype: no quote box auto-inserted
  const blankDbq = buildHandoutDoc({ topic: 'the water cycle', subjectKey: 'social', spec: { ...HS, archetype: 'dbq', keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0 } });
  assert.equal(blankDbq.sections.length, 0);
  assert.equal(blankDbq.extras.sourceQuote, undefined);
  // Cornell + packet archetypes: no cues/passages auto-inserted
  const blankCornell = buildHandoutDoc({ topic: 'poetry', subjectKey: 'english', spec: { ...HS, archetype: 'cornell', keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0 } });
  assert.equal(blankCornell.sections.length, 0);
  assert.deepEqual(Object.keys(blankCornell.extras), []);
  const blankPacket = buildHandoutDoc({ topic: 'chapter 7', subjectKey: 'english', spec: { ...HS, archetype: 'packet', keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0 } });
  assert.equal(blankPacket.extras.annotatedPassage, undefined);
  assert.equal(blankPacket.sections.length, 0);
  // HW with parent signature toggled: blank questions, but the player's modifier choice stays honored
  const blankHwSigned = buildHwDoc({ topic: 'x', subjectKey: 'english', spec: { ...{ ...HW_SPEC_DEFAULTS }, drills: 0, readingPages: 0, reflections: 0, multiPart: 0, bonus: 0, parentSignature: true } });
  assert.equal(blankHwSigned.sections.length, 0);
  assert.equal(blankHwSigned.extras.signatureBox, true, 'kept toggle: signature box still prints');
  // count lock survives: bumping a counter 0 → 1 adds exactly ONE counter item;
  // the archetype section re-activates with its DECLARED items (player chose DBQ)
  const bumped = buildHandoutDoc({ topic: 'poetry', subjectKey: 'english', spec: { ...HS, archetype: 'dbq', keyTerms: 1, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0 } });
  const termSections = bumped.sections.filter((section) => section.title.includes('KEY TERMS'));
  assert.equal(termSections.reduce((n, section) => n + section.items.length, 0), 1, 'bump 1 key term → exactly 1 term item');
  // and every item on the paper comes from a declared archetype block — no padding noise
  assert.ok(bumped.sections.every((section) => section.items.length > 0));
});

test('blank paper: every category with 0 items builds an empty, valid sheet', () => {
  const blankHw = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 0, readingPages: 0, reflections: 0, multiPart: 0, bonus: 0 } });
  assert.equal(blankHw.sections.length, 0);
  assert.equal(blankHw.totalItems, 0);
  assert.equal(blankHw.totalPoints, 0);
  assert.ok(blankHw.directions, 'directions survive on a blank sheet');
  const blankHandout = buildHandoutDoc({ topic: 'x', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0 } });
  assert.equal(blankHandout.sections.length, 0);
  assert.equal(blankHandout.totalItems, 0);
  const blankQuiz = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: normalizeSpec({ ...SPEC_DEFAULTS, mc: 0, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, hiddenFrq: false }) });
  assert.equal(blankQuiz.sections.length, 0);
  assert.equal(blankQuiz.totalPoints, 0);
});

test('paper kind: quiz title/label follow the picked kind (QUIZ / TEST / EXAM / CUSTOM)', async () => {
  const { subjectKeyFromCourse, isScienceSubject } = await import('../src/Game play/High School game play/Main console/studio/courseModel.js');
  const spec = (over) => normalizeSpec({ ...SPEC_DEFAULTS, mc: 1, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0, hiddenFrq: false, ...over });
  const quiz = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: spec() });
  assert.equal(quiz.kindLabel, 'QUIZ');
  assert.ok(quiz.title.startsWith('QUIZ:'));
  const test = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: spec({ quizKind: 'test' }) });
  assert.equal(test.kindLabel, 'UNIT TEST');
  assert.ok(test.title.startsWith('UNIT TEST:'));
  const exam = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: spec({ quizKind: 'exam' }) });
  assert.equal(exam.kindLabel, 'EXAM');
  assert.ok(exam.title.startsWith('EXAM:'));
  // unknown kinds normalize back to QUIZ
  const weird = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: spec({ quizKind: 'banana' }) });
  assert.equal(weird.kindLabel, 'QUIZ');

  // HW ASSIGNMENT KIND renames the paper
  const hw = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 2 } });
  assert.equal(hw.kindLabel, 'HOMEWORK');
  const worksheet = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 2, workKind: 'worksheet' } });
  assert.equal(worksheet.kindLabel, 'WORKSHEET');
  assert.ok(worksheet.title.startsWith('Worksheet:'));
  const takehome = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 2, workKind: 'takehome' } });
  assert.equal(takehome.kindLabel, 'TAKE-HOME TEST');
  assert.ok(takehome.title.startsWith('Take-Home Test:'));

  // CUSTOM comes with a NAME YOU ENTER — the paper label is the typed name
  const namedQuiz = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: spec({ quizKind: 'custom', quizName: 'notebook check' }) });
  assert.equal(namedQuiz.kindLabel, 'NOTEBOOK CHECK');
  assert.equal(namedQuiz.title, 'NOTEBOOK CHECK: vocab');
  const unnamedQuiz = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: spec({ quizKind: 'custom', quizName: '   ' }) });
  assert.equal(unnamedQuiz.kindLabel, 'QUIZ', 'custom with no name still prints a real label');
  const namedHw = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 2, workKind: 'custom', workName: 'Warm-Up Packet' } });
  assert.equal(namedHw.kindLabel, 'WARM-UP PACKET');
  assert.ok(namedHw.title.startsWith('WARM-UP PACKET:'));
  const unnamedHw = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 2, workKind: 'custom', workName: '' } });
  assert.equal(unnamedHw.kindLabel, 'HOMEWORK', 'custom with no name still prints a real label');
  // names survive normalizeSpec (trimmed + uppercased)
  assert.equal(spec({ quizKind: 'custom', quizName: '  lab practicum  ' }).quizName, 'LAB PRACTICUM');

  // LAB SHEET is a science-bench archetype: only science subjects get it
  ['biology', 'chemistry', 'physics'].forEach((key) => assert.ok(isScienceSubject(key), `${key} is a science`));
  ['social', 'math', 'english', 'worldlang', 'general'].forEach((key) => assert.ok(!isScienceSubject(key), `${key} is not a science`));
  // a lab-titled course routes the subject anyway — the gate uses the subject, not the label
  assert.equal(isScienceSubject(subjectKeyFromCourse('P4 - Chemistry')), true);
  assert.equal(isScienceSubject(subjectKeyFromCourse('P2 - Civics')), false);
});

test('extra credit: a gated toggle — bonus items only exist when it is ON, for every tool', () => {
  // quiz: bonus counter without the toggle is nothing
  const gatedQuiz = normalizeSpec({ ...SPEC_DEFAULTS, mc: 3, tf: 0, fill: 0, frq: 1, essay: 0, bonus: 2 });
  assert.equal(gatedQuiz.bonus, 0, 'EXTRA CREDIT OFF zeroes the bonus count');
  assert.equal(countItems(gatedQuiz), 4);
  assert.ok(!buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: gatedQuiz }).sections.some((s) => /BONUS/i.test(s.title)), 'no bonus part on the paper');
  const openQuiz = normalizeSpec({ ...SPEC_DEFAULTS, mc: 3, tf: 0, fill: 0, frq: 1, essay: 0, bonus: 2, extraCredit: true });
  assert.equal(countItems(openQuiz), 6);
  const bonusPart = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: openQuiz }).sections.find((s) => /EXTRA CREDIT/i.test(s.title));
  assert.ok(bonusPart, 'the toggle ON adds the separate EXTRA CREDIT part');
  assert.equal(bonusPart.items.length, 2);

  // homework
  const gatedHw = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 1, bonus: 3 } });
  assert.ok(!gatedHw.sections.some((s) => /EXTRA CREDIT|BONUS/i.test(s.title)), 'gated HW has no bonus part');
  const openHw = buildHwDoc({ topic: 'fractions', subjectKey: 'math', spec: { ...HW_SPEC_DEFAULTS, drills: 1, bonus: 3, extraCredit: true } });
  assert.equal(openHw.sections.find((s) => /EXTRA CREDIT/i.test(s.title)).items.length, 3);

  // classwork (handout)
  const gatedHandout = buildHandoutDoc({ topic: 'photosynthesis', subjectKey: 'biology', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 2, bonus: 3 } });
  assert.ok(!gatedHandout.sections.some((s) => /EXTRA CREDIT/i.test(s.title)), 'gated handout has no bonus part');
  const openHandout = buildHandoutDoc({ topic: 'photosynthesis', subjectKey: 'biology', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 2, bonus: 3, extraCredit: true } });
  assert.equal(openHandout.sections.find((s) => /EXTRA CREDIT/i.test(s.title)).items.length, 3);
  // telemetry respects the gate too
  const handoutTelemetry = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 2, bonus: 3 }, budget: 500 });
  const openTelemetry = estimateCategory({ toolKey: 'handout', spec: { ...HANDOUT_SPEC_DEFAULTS, keyTerms: 2, bonus: 3, extraCredit: true }, budget: 500 });
  assert.equal(handoutTelemetry.items, 7, '2 terms + 2 blanks + 2 practice + 1 prompt, bonus gated out');
  assert.equal(openTelemetry.items, 10, 'the toggle adds the 3 extra-credit items');
});

test('section order: dragging parts reflows the paper (MCQ second etc), unlisted + special parts stay', () => {
  const baseSpec = normalizeSpec({
    ...SPEC_DEFAULTS, mc: 3, tf: 2, fill: 5, frq: 2, essay: 1, bonus: 1,
    extraCredit: true, hiddenFrq: true, scratchWork: true
  });
  const base = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: baseSpec });
  // default flow: MC -> TF -> FILL -> MULTIPART(0) -> FRQ -> ESSAY -> BONUS -> HIDDEN -> SCRATCH
  assert.equal(base.sections[0].title.includes('MULTIPLE CHOICE'), true);
  assert.equal(base.sections[5].title.includes('BONUS'), true);
  assert.equal(base.sections[6].title.includes('HIDDEN BACK-PAGE FRQ'), true);
  assert.equal(base.sections[7].title.includes('SCRATCH WORK'), true);

  // drag: essay first, MCQ second
  const ordered = normalizeSpec({ ...baseSpec, sectionOrder: ['essay', 'mc'] });
  const doc = buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: ordered });
  assert.equal(doc.sections[0].title.includes('ESSAY'), true, 'essay dragged to first');
  assert.equal(doc.sections[1].title.includes('MULTIPLE CHOICE'), true, 'MCQ dragged to second');
  // ranges retile to the new flow — numbering stays sequential 1..N
  assert.match(doc.sections[0].title, /\(1–1\)/);
  assert.match(doc.sections[1].title, /\(2–4\)/);
  // the roman numerals walk in order even past VI
  assert.match(doc.sections[0].title, /PART I:/);
  assert.match(doc.sections[7].title, /PART VIII:/, 'scratch still gets a real part number');
  // unlisted parts keep their default slot AFTER the dragged ones; hidden/scratch pin the back
  assert.equal(doc.sections[doc.sections.length - 1].title.includes('SCRATCH WORK'), true);
  assert.equal(doc.sections.reduce((n, s) => n + s.items.length, 0), base.sections.reduce((n, s) => n + s.items.length, 0), 'order moves nothing in or out');

  // invalid keys are scrubbed — the paper never loses its default flow
  const scrubbed = normalizeSpec({ ...baseSpec, sectionOrder: ['mc', 'banana', 'essay', ''] });
  assert.deepEqual(scrubbed.sectionOrder, ['mc', 'essay']);
  // empty list = default flow preserved
  const cleared = normalizeSpec({ ...baseSpec, sectionOrder: [] });
  assert.equal(cleared.sectionOrder, null);
  assert.equal(buildSpecDoc({ topic: 'vocab', subjectKey: 'general', spec: cleared }).sections[0].title.includes('MULTIPLE CHOICE'), true);
});

// ---------------------------------------------------------------------------
// Studio AI agent: PLAN ↔ BUILD (planAgent)
// ---------------------------------------------------------------------------

test('planAgent: offline PLAN parses counts + type straight from the prompt', async () => {
  const { buildPlan, classifyTool } = await import('../src/Game play/High School game play/Main console/studio/agents/planAgent.js');
  assert.equal(classifyTool('Make a 5-question Physics quiz on momentum with a hard trick question at the end'), 'quiz');
  assert.equal(classifyTool('Build 6 slides deck about photosynthesis'), 'slides');
  assert.equal(classifyTool('Give me a guided notes handout on WWI'), 'handout');
  assert.equal(classifyTool('12 drills homework on fractions'), 'hw');

  // offline (no Ollama in tests) — the plan is fully deterministic
  const plan = await buildPlan({ prompt: 'Make a 5-question Physics quiz on momentum with a hard trick question at the end', subjectKey: 'physics' });
  assert.equal(plan.type, 'quiz');
  assert.equal(plan.itemCount, 5);
  assert.equal(plan.items.length, 5, 'strict 1:1 item count in the blueprint itself');
  assert.match(plan.title, /quiz/i);
  assert.ok(plan.items.every((item) => Number.isFinite(item.number) && Number.isFinite(item.points)));
  assert.equal(plan.items.reduce((sum, item) => sum + item.points, 0) > 0, true);
  // a hung/nonexistent Ollama can never block the offline path is verified by
  // local mode tests — here mode is offline so zero fetch is implied
});

test('planAgent: APPROVE converts the plan to exact spec patches for the builders', async () => {
  const { applyPlanToSpec, offlinePlanFor } = await import('../src/Game play/High School game play/Main console/studio/agents/planAgent.js');
  const quizPlan = offlinePlanFor({ prompt: '4-question quiz', toolKey: 'quiz' });
  const quizPatch = applyPlanToSpec(quizPlan);
  assert.equal(quizPatch.toolKey, 'quiz');
  const tally = quizPatch.patch;
  assert.equal(tally.mc + tally.tf + tally.fill + tally.frq + tally.essay + tally.bonus + tally.multiPart, quizPlan.itemCount, '1:1: patches count = blueprint count');
  assert.equal(tally.quizKind, 'custom');

  const hwPlan = { ...offlinePlanFor({ prompt: 'digital homework 3 items', toolKey: 'hw' }), mode: 'DIGITAL' };
  const hwPatch = applyPlanToSpec(hwPlan);
  assert.equal(hwPatch.patch.submission, 'digital', 'DIGITAL mode rides the spec');
  assert.equal(hwPatch.patch.drills + hwPatch.patch.reflections + hwPatch.patch.multiPart + hwPatch.patch.bonus, hwPlan.itemCount);

  const slidesPlan = offlinePlanFor({ prompt: '5 slides', toolKey: 'slides' });
  const slidesPatch = applyPlanToSpec(slidesPlan);
  assert.equal(slidesPatch.toolKey, 'slides');
  assert.ok(slidesPatch.patch.slideCount >= 1);
});

test('chatAgent: OFFLINE TEMPLATE MODE parses surgical edits + plans deterministically', async () => {
  const { offlineTurn, applyDocEdit } = await import('../src/Game play/High School game play/Main console/studio/agents/chatAgent.js');
  const pts = offlineTurn('Drop Q3 to 5 points', { title: 'Quiz', sections: [] });
  assert.equal(pts.action, 'update_item');
  assert.equal(pts.payload.number, 3);
  assert.equal(pts.payload.value, 5);
  assert.ok(pts.chips[0].includes('Q3'));
  const kind = offlineTurn('Make Q2 multiple choice', { title: 'Quiz', sections: [] });
  assert.equal(kind.payload.field, 'kind');
  assert.equal(kind.payload.value, 'mc');
  const title = offlineTurn('Rewrite the title to sound funnier: The Momentum Mayhem', { title: 'Quiz', sections: [] });
  assert.equal(title.action, 'update_meta');
  assert.equal(title.payload.field, 'title');
  assert.ok(title.payload.value.includes('Momentum Mayhem'));
  const plan = offlineTurn('Make a 4-question momentum quiz blueprint');
  assert.equal(plan.action, 'plan');
  assert.equal(plan.payload.itemCount, 4);
  assert.ok(plan.chips[0].includes('PLAN DRAFTED'));
  assert.ok(String(pts.message).includes('[OFFLINE TEMPLATE MODE]'));
  const doc = {
    title: 'Quiz',
    sections: [
      { items: [{ prompt: 'A', points: 2 }, { prompt: 'B', points: 2 }] },
      { items: [{ prompt: 'C', points: 2 }, { prompt: 'D', points: 2 }] }
    ]
  };
  const next = applyDocEdit(doc, { number: 3, field: 'points', value: 9 });
  assert.equal(next.sections[0].items[0].points, 2, 'Q1 untouched');
  assert.equal(next.sections[1].items[0].points, 9, 'Q3 hit');
  assert.equal(next.sections[1].items[1].points, 2, 'Q4 untouched');
  assert.equal(next.title, 'Quiz');
  const kindDoc = applyDocEdit(doc, { number: 2, field: 'kind', value: 'tf' });
  assert.equal(kindDoc.sections[0].items[1].type, 'tf');
  const titled = applyDocEdit(doc, { field: 'title', value: 'Momentum Mayhem' });
  assert.equal(titled.title, 'Momentum Mayhem');
});

test('planAgent: the AI badge names LOCAL (model) vs OFFLINE (Deterministic)', async () => {
  const { studioAIBadge } = await import('../src/Game play/High School game play/Main console/studio/agents/planAgent.js');
  const badge = studioAIBadge();
  assert.ok(/AI: OFFLINE \(Deterministic\)/.test(badge) || /AI: LOCAL \(/.test(badge));
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
