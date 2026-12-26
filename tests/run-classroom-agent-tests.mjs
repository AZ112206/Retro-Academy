// run-classroom-agent-tests.mjs — dependency-free tests for the classroomAgent:
// validator.js strict JSON contract + clamping, prompts.js injection, and
// index.js on a stubbed Ollama endpoint. No real network is touched.

import assert from 'node:assert/strict';
import {
  METER_KEYS, METER_CLAMP, FEELINGS,
  stripCodeFences, parseJSONReply, normalizeFeeling, normalizeMeterDelta,
  sanitizeClassReaction, sanitizeStudentReply, errorState
} from '../src/services/agents/classroomAgent/validator.js';
import {
  systemPrompt, buildWhiteboardPrompt, buildClassPromptPrompt,
  buildStudentMessagePrompt, buildHandOutPrompt, buildDriftPrompt
} from '../src/services/agents/classroomAgent/prompts.js';
import {
  reactToWhiteboard, reactToClassPrompt, reactToStudentMessage, reactToHandOut, reactToRoomDrift,
  errorLabel, clearInflight
} from '../src/services/agents/classroomAgent/index.js';
import { setAIMode, clearStatusCache, setLocalModel, setBaseURL } from '../src/services/localLLM.js';

let passed = 0;
let failed = 0;
const failures = [];

async function test(name, run) {
  try {
    await run();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    failures.push({ name, error });
    console.log(`FAIL  ${name} -> ${error.message}`);
  }
}

const STUDENTS = [
  { id: 's1', name: 'Alvin Smith', seat: 1, trait: 'Rebel', behavior: 40, attendanceStatus: 'P', feeling: 'bored' },
  { id: 's2', name: 'Sam Chen', seat: 8, trait: 'Overachiever', behavior: 90, attendanceStatus: 'P', feeling: 'focused' }
];

const chatResponse = (content) => ({ ok: true, json: async () => ({ message: { content } }) });
const withFetch = async (stub, run) => {
  const real = globalThis.fetch;
  globalThis.fetch = stub;
  try {
    return await run();
  } finally {
    globalThis.fetch = real;
  }
};

// --- validator ---------------------------------------------------------------

await test('validator: enums and clamp are exact', () => {
  assert.deepEqual(METER_KEYS, ['focus', 'noise', 'morale', 'trust', 'panic']);
  assert.equal(METER_CLAMP, 6);
  assert.deepEqual(FEELINGS, ['focused', 'confused', 'annoyed', 'hyped', 'bored', 'nervous', 'skeptical']);
});

await test('validator: stripCodeFences + parseJSONReply clean markdown fences', () => {
  assert.equal(stripCodeFences('```json\n{"a":1}\n```'), '{"a":1}');
  assert.deepEqual(parseJSONReply('```json\n{"reply":"hi"}\n```'), { reply: 'hi' });
  assert.equal(parseJSONReply('prose, not json'), null);
  assert.equal(parseJSONReply('[1,2,3]'), null, 'arrays are not valid reply objects');
});

await test('validator: normalizeFeeling falls back safely', () => {
  assert.equal(normalizeFeeling(' Annoyed '), 'annoyed');
  assert.equal(normalizeFeeling('hyper'), 'focused');
  assert.equal(normalizeFeeling(undefined, 'bored'), 'bored');
});

await test('validator: normalizeMeterDelta clamps every key to -6..+6 and zero-fills', () => {
  assert.deepEqual(normalizeMeterDelta({ focus: 50, noise: -99, morale: 3, trust: 'x', panic: undefined }), {
    focus: 6, noise: -6, morale: 3, trust: 0, panic: 0
  });
  assert.deepEqual(normalizeMeterDelta(null), { focus: 0, noise: 0, morale: 0, trust: 0, panic: 0 });
});

await test('validator: sanitizeClassReaction enforces ids, bubbles, dedupe and feelings', () => {
  const clean = sanitizeClassReaction({
    reactions: [
      { studentId: 's1', bubble: '  No phones? Rough.  ', feeling: 'annoyed' },
      { studentId: 's1', bubble: 'duplicate', feeling: 'bored' },
      { studentId: 'ghost', bubble: 'not in roster', feeling: 'confused' },
      { studentId: 's2', bubble: '   ', feeling: 'hyped' },
      { studentId: 's2', bubble: 'Finally, notes!', feeling: 'nope' }
    ],
    meterDelta: { focus: 20, noise: -20, morale: 1 }
  }, { allowedIds: ['s1', 's2'] });
  assert.equal(clean.reactions.length, 2);
  assert.equal(clean.reactions[0].studentId, 's1');
  assert.equal(clean.reactions[0].bubble, 'No phones? Rough.');
  assert.equal(clean.reactions[0].feeling, 'annoyed');
  assert.equal(clean.reactions[1].studentId, 's2');
  assert.equal(clean.reactions[1].feeling, 'focused', 'unknown feeling normalizes');
  assert.equal(clean.meterDelta.focus, 6);
  assert.equal(clean.meterDelta.noise, -6);
  assert.equal(sanitizeClassReaction({ reactions: [] }), null);
  assert.equal(sanitizeClassReaction({ reactions: [{ studentId: 's1', bubble: 'x' }] }, { allowedIds: ['s2'] }), null);
  assert.equal(sanitizeClassReaction('garbage'), null);
});

await test('validator: sanitizeStudentReply needs a reply and normalizes the rest', () => {
  const clean = sanitizeStudentReply('```json\n{"reply":"  Ok, got it.  ","feeling":"nervous","meterDelta":{"trust":9}}\n```');
  assert.equal(clean.reply, 'Ok, got it.');
  assert.equal(clean.feeling, 'nervous');
  assert.equal(clean.meterDelta.trust, 6);
  assert.equal(sanitizeStudentReply({ reply: '   ' }), null);
  assert.equal(sanitizeStudentReply(null), null);
});

await test('validator: errorState produces the structured retryable shape', () => {
  assert.deepEqual(errorState('unreachable'), { ok: false, error: 'unreachable' });
  assert.equal(errorState('nope').error, 'malformed');
});

// --- prompts ---------------------------------------------------------------

await test('prompts: whiteboard prompt injects period, meters, board, profiles and rules', () => {
  const prompt = buildWhiteboardPrompt({
    boardText: 'NO PHONES. Agenda: quiz Friday',
    previousBoardText: 'Agenda: quiz Friday',
    students: STUDENTS,
    periodInfo: { period: 2, label: 'P2 - AP History', phase: 'IN CLASS' },
    meters: { focus: 60, noise: 25, morale: 65, trust: 60, panic: 10 }
  });
  assert.ok(prompt.includes('Period 2'));
  assert.ok(prompt.includes('AP History'));
  assert.ok(prompt.includes('FOCUS 60') && prompt.includes('NOISE 25') && prompt.includes('PANIC 10'));
  assert.ok(prompt.includes('NO PHONES'));
  assert.ok(prompt.includes('Alvin Smith') && prompt.includes('[id: s1]'));
  assert.ok(prompt.includes('front row') && prompt.includes('attendance: P'));
  assert.ok(prompt.includes('"reactions"') && prompt.includes('meterDelta'));
  assert.ok(/2-3/.test(prompt));
  assert.ok(systemPrompt().includes('18 words max'));
});

await test('prompts: class/student/handout prompts carry the right payload', () => {
  const cls = buildClassPromptPrompt({ promptText: 'Phones in the bin!', boardText: '', students: STUDENTS, periodInfo: {}, meters: {} });
  assert.ok(cls.includes('Phones in the bin!'));
  assert.ok(cls.includes('(BLANK — nothing written)'));
  assert.ok(/3-4/.test(cls));
  const stu = buildStudentMessagePrompt({ student: STUDENTS[0], messageText: 'Eyes up front', boardText: 'Warm-up', periodInfo: {}, meters: {} });
  assert.ok(stu.includes('Eyes up front'));
  assert.ok(stu.includes('Rebel'));
  assert.ok(stu.includes('"reply"') && !stu.includes('"reactions"'));
  const ho = buildHandOutPrompt({ assignment: { title: 'Unit 3 Quiz', kind: 'QUIZ', points: 25, announced: false }, boardText: '', students: STUDENTS, periodInfo: {}, meters: {} });
  assert.ok(ho.includes('Unit 3 Quiz') && ho.includes('QUIZ') && ho.includes('25 pts'));
  assert.ok(ho.includes('did NOT warn'));
});

await test('prompts: drift prompt injects board, drifted students and ids', () => {
  const prompt = buildDriftPrompt({
    boardText: 'NO PHONES. Lab safety quiz Friday',
    students: STUDENTS,
    drifted: [{ id: 's1', name: 'Alvin Smith', status: 'offtask' }],
    periodInfo: { period: 2, label: 'P2 - AP History' },
    meters: { focus: 60, noise: 25, morale: 65, trust: 60, panic: 10 }
  });
  assert.ok(prompt.includes('Alvin Smith') && prompt.includes('[id: s1]') && prompt.includes('offtask'));
  assert.ok(prompt.includes('NO PHONES'));
  assert.ok(prompt.includes('WHITEBOARD'));
  assert.ok(prompt.includes('"reactions"'));
});

// --- index (stubbed Ollama) ------------------------------------------------

const reset = () => {
  clearInflight();
  setAIMode('offline');
  setLocalModel('qwen3.5:4b');
  setBaseURL('http://localhost:11434');
  clearStatusCache();
};

await test('index: offline mode never calls fetch and returns not_local', async () => {
  reset();
  let calls = 0;
  const result = await withFetch(async () => { calls += 1; return chatResponse('{}'); }, () => (
    reactToWhiteboard({ boardText: 'x', students: STUDENTS, periodInfo: {}, meters: {} })
  ));
  assert.deepEqual(result, { ok: false, error: 'not_local' });
  assert.equal(calls, 0);
});

await test('index: whiteboard success sanitizes fenced JSON and filters unknown ids', async () => {
  reset();
  setAIMode('local');
  let body = null;
  const result = await withFetch(async (url, init) => {
    body = JSON.parse(init.body);
    return chatResponse('```json\n{"reactions":[{"studentId":"s1","bubble":"No phones? rough.","feeling":"annoyed"},{"studentId":"ghost","bubble":"x","feeling":"bored"}],"meterDelta":{"focus":99,"noise":-99,"morale":2}}\n```');
  }, () => reactToWhiteboard({ boardText: 'NO PHONES', students: STUDENTS, periodInfo: { period: 1, label: 'P1 - History' }, meters: { focus: 60 } }));
  assert.equal(result.ok, true);
  assert.equal(result.reactions.length, 1);
  assert.equal(result.reactions[0].studentId, 's1');
  assert.equal(result.reactions[0].feeling, 'annoyed');
  assert.equal(result.meterDelta.focus, 6);
  assert.equal(result.meterDelta.noise, -6);
  assert.equal(result.meterDelta.morale, 2);
  assert.equal(body.model, 'qwen3.5:4b');
  assert.equal(body.format, 'json');
  assert.equal(body.options.think, false, 'shared client keeps think:false');
  assert.ok(body.messages[1].content.includes('NO PHONES'));
});

await test('index: malformed JSON and dead server return structured errors + exact notice', async () => {
  reset();
  setAIMode('local');
  const malformed = await withFetch(async () => chatResponse('not json at all'), () => (
    reactToClassPrompt({ promptText: 'Quiet!', students: STUDENTS, periodInfo: {}, meters: {} })
  ));
  assert.deepEqual(malformed, { ok: false, error: 'malformed' });
  assert.equal(errorLabel(malformed.error), 'Classroom AI unavailable (qwen3.5:4b) - check Ollama');

  const dead = await withFetch(async () => { throw new Error('ECONNREFUSED'); }, () => (
    reactToHandOut({ assignment: { title: 'HW' }, students: STUDENTS, periodInfo: {}, meters: {} })
  ));
  assert.deepEqual(dead, { ok: false, error: 'unreachable' });
  assert.equal(errorLabel('unreachable'), 'Classroom AI unavailable (qwen3.5:4b) - check Ollama');
});

await test('index: room drift writes bubbles for the drifted students only', async () => {
  reset();
  setAIMode('local');
  const result = await withFetch(async () => chatResponse('{"reactions":[{"studentId":"s1","bubble":"No phones? Rough.","feeling":"annoyed"},{"studentId":"s2","bubble":"not drifted","feeling":"focused"}],"meterDelta":{"noise":-2}}'), () => (
    reactToRoomDrift({
      boardText: 'NO PHONES',
      students: STUDENTS,
      drifted: [{ id: 's1', name: 'Alvin Smith', status: 'offtask' }],
      periodInfo: {}, meters: {}
    })
  ));
  assert.equal(result.ok, true);
  assert.equal(result.reactions.length, 1, 'only drifted students keep a bubble');
  assert.equal(result.reactions[0].studentId, 's1');
  assert.equal(result.meterDelta.noise, -2);
  const empty = await reactToRoomDrift({ boardText: 'x', students: STUDENTS, drifted: [] });
  assert.deepEqual(empty, { ok: false, error: 'empty' });
});

await test('index: student message returns reply/feeling, and overlapping calls are ignored', async () => {
  reset();
  setAIMode('local');
  const reply = await withFetch(async () => chatResponse('{"reply":"Fine, phone away.","feeling":"annoyed","meterDelta":{"noise":-2}}'), () => (
    reactToStudentMessage({ student: STUDENTS[0], messageText: 'Phone away', boardText: '', periodInfo: {}, meters: {} })
  ));
  assert.equal(reply.ok, true);
  assert.equal(reply.reply, 'Fine, phone away.');
  assert.equal(reply.feeling, 'annoyed');
  assert.equal(reply.meterDelta.noise, -2);

  // in-flight guard: a second call for the same trigger while the first is
  // still waiting on Ollama gets { busy: true } and never touches fetch again.
  clearInflight();
  let release = null;
  let calls = 0;
  const first = withFetch(() => new Promise((resolve) => {
    calls += 1;
    release = () => resolve(chatResponse('{"reactions":[{"studentId":"s1","bubble":"ok","feeling":"focused"}]}'));
  }), async () => {
    const pending = reactToClassPrompt({ promptText: 'Do now', students: STUDENTS, periodInfo: {}, meters: {} });
    const second = await reactToClassPrompt({ promptText: 'Do now again', students: STUDENTS, periodInfo: {}, meters: {} });
    assert.equal(second.ok, false);
    assert.equal(second.error, 'busy');
    assert.equal(errorLabel('busy'), '', 'busy is silent');
    release();
    return pending;
  });
  const firstResult = await first;
  assert.equal(firstResult.ok, true);
  assert.equal(calls, 1, 'only one model request for the overlapping trigger');
  reset();
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
