// run-textbook-agent-tests.mjs — dependency-free tests for the textbookAgent:
// validator.js (LLM JSON contract, hallucinated-id rejection, keyword fallback),
// prompts.js (compact real-section index injection), and index.js on a stubbed
// Ollama endpoint. No real network is touched.

import assert from 'node:assert/strict';
import physicsTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/physics/textbook.json' with { type: 'json' };
import {
  buildSectionIndex, parseJSONReply, sanitizeSectionMatch, keywordSectionMatch, emptyMatch,
  wantsQuestions, requestedQuestionCount, sanitizeQuestions, sanitizeAskResult,
  offlineQuestions, offlineAnswer, findTextbookSectionById
} from '../src/services/agents/textbookAgent/validator.js';
import {
  systemPrompt, buildSearchPrompt, formatSectionLine, askSystemPrompt, questionsSystemPrompt,
  buildAnswerPrompt, buildQuestionsPrompt
} from '../src/services/agents/textbookAgent/prompts.js';
import { findTextbookSection, askTextbook } from '../src/services/agents/textbookAgent/index.js';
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

const reset = () => {
  setAIMode('local');
  setLocalModel('qwen2.5:3b');
  setBaseURL('http://localhost:11434');
  clearStatusCache();
};

// --- validator ---------------------------------------------------------------

await test('validator: buildSectionIndex returns lightweight real sections', () => {
  const index = buildSectionIndex(physicsTextbook);
  assert.equal(index.length, 24);
  const newton = index.find((row) => row.id === 'sec-3-2');
  assert.equal(newton.sectionNumber, '3.2');
  assert.equal(newton.title, "Newton's Three Laws of Motion");
  assert.ok(newton.vocab.includes("Newton's second law"));
  assert.ok(newton.formulas.includes('Newton’s Second Law'));
  assert.deepEqual(Object.keys(newton).sort(), ['formulas', 'id', 'sectionNumber', 'title', 'vocab']);
  assert.deepEqual(buildSectionIndex(null), []);
});

await test('validator: parseJSONReply cleans fences and rejects non-objects', () => {
  assert.deepEqual(parseJSONReply('```json\n{"sectionId":"sec-3-2"}\n```'), { sectionId: 'sec-3-2' });
  assert.equal(parseJSONReply('prose, not json'), null);
  assert.equal(parseJSONReply('[1,2,3]'), null, 'arrays are not valid reply objects');
});

await test('validator: sanitizeSectionMatch keeps real ids, dedupes and filters hallucinations', () => {
  const clean = sanitizeSectionMatch({
    sectionId: 'sec-3-2',
    matchedSectionIds: ['sec-3-2', 'sec-6-1', 'sec-99-9', 'ghost', 'sec-3-1', 'sec-4-2', 'sec-5-1', 'sec-7-1'],
    reason: '  Matches the section that defines   Newton\'s second law.  '
  }, { textbook: physicsTextbook });
  assert.equal(clean.sectionId, 'sec-3-2');
  assert.deepEqual(clean.matchedSectionIds, ['sec-3-2', 'sec-6-1', 'sec-3-1', 'sec-4-2', 'sec-5-1'], 'capped at 5 real ids');
  assert.equal(clean.reason, "Matches the section that defines Newton's second law.");
});

await test('validator: sanitizeSectionMatch rejects hallucinated ids and promotes a real runner-up', () => {
  const allFake = sanitizeSectionMatch({
    sectionId: 'sec-42-7',
    matchedSectionIds: ['chapter-9', 'sec-999'],
    reason: 'Made up.'
  }, { textbook: physicsTextbook });
  assert.equal(allFake, null);

  const promoted = sanitizeSectionMatch({
    sectionId: 'sec-42-7',
    matchedSectionIds: ['sec-2-2', 'sec-1-2'],
    reason: 'Projectile motion.'
  }, { textbook: physicsTextbook });
  assert.equal(promoted.sectionId, 'sec-2-2', 'first real id becomes the primary match');
  assert.deepEqual(promoted.matchedSectionIds, ['sec-2-2', 'sec-1-2']);

  assert.equal(sanitizeSectionMatch('not json', { textbook: physicsTextbook }), null);
  assert.equal(sanitizeSectionMatch({ sectionId: 'sec-3-2' }, { textbook: null }), null);
});

await test('validator: sanitizeSectionMatch trims a long reason and fills a missing one', () => {
  const clean = sanitizeSectionMatch({ sectionId: 'sec-2-2', reason: 'x'.repeat(500) }, { textbook: physicsTextbook });
  assert.equal(clean.reason.length, 180);
  const noReason = sanitizeSectionMatch({ sectionId: 'sec-2-2' }, { textbook: physicsTextbook });
  assert.ok(noReason.reason.length > 0);
  assert.deepEqual(noReason.matchedSectionIds, ['sec-2-2']);
});

await test('validator: keyword fallback maps natural Newton query to the real section', () => {
  const result = keywordSectionMatch({ query: "where do we teach Newton's second law?", textbook: physicsTextbook });
  assert.equal(result.sectionId, 'sec-3-2');
  assert.equal(result.matchedSectionIds[0], 'sec-3-2');
  assert.ok(result.matchedSectionIds.includes('sec-6-1'), 'momentum form is a runner-up');
  assert.ok(result.reason.includes('Sec. 3.2'));
  assert.ok(result.reason.includes("Newton's Three Laws of Motion"));
});

await test('validator: keyword fallback maps projectile motion formula to Sec. 2.2', () => {
  const result = keywordSectionMatch({ query: 'projectile motion formula', textbook: physicsTextbook });
  assert.equal(result.sectionId, 'sec-2-2');
  assert.equal(result.matchedSectionIds[0], 'sec-2-2');
  assert.ok(result.matchedSectionIds.length <= 3);
});

await test('validator: keyword fallback returns no section for empty or nonsense queries', () => {
  assert.deepEqual(keywordSectionMatch({ query: '   ', textbook: physicsTextbook }), {
    sectionId: null, matchedSectionIds: [], reason: ''
  });
  const nonsense = keywordSectionMatch({ query: 'zzqxv blorptastic', textbook: physicsTextbook });
  assert.equal(nonsense.sectionId, null);
  assert.deepEqual(nonsense.matchedSectionIds, []);
  assert.deepEqual(Object.keys(emptyMatch()).sort(), ['matchedSectionIds', 'reason', 'sectionId']);
});

// --- prompts ---------------------------------------------------------------

await test('prompts: system prompt enforces real ids and strict JSON', () => {
  const prompt = systemPrompt();
  assert.ok(prompt.includes('strict JSON only'));
  assert.ok(prompt.includes('Never invent'));
  assert.ok(prompt.includes('ONLY'));
});

await test('prompts: search prompt injects query, real index and JSON schema', () => {
  const prompt = buildSearchPrompt({ query: "where do we teach Newton's second law?", textbook: physicsTextbook });
  assert.ok(prompt.includes('where do we teach Newton\'s second law?'));
  assert.ok(prompt.includes('[id: sec-3-2] Sec. 3.2 — Newton\'s Three Laws of Motion'));
  assert.ok(prompt.includes("Newton's second law"), 'injects vocab terms');
  assert.ok(prompt.includes('Newton’s Second Law'), 'injects formula names');
  assert.ok(prompt.includes('"sectionId"') && prompt.includes('"matchedSectionIds"') && prompt.includes('"reason"'));
  assert.ok(!prompt.includes('[id: sec-99-9]'));
  assert.equal(prompt.split('\n').filter((line) => line.startsWith('- [id: ')).length, 24, 'every real section is indexed');
  const line = formatSectionLine({ id: 'sec-x', sectionNumber: '9.9', title: 'Test', vocab: [], formulas: [] });
  assert.equal(line, '- [id: sec-x] Sec. 9.9 — Test');
});

// --- index (stubbed Ollama) ------------------------------------------------

await test('index: offline mode never calls fetch and returns keyword fallback', async () => {
  reset();
  setAIMode('offline');
  let calls = 0;
  const result = await withFetch(async () => { calls += 1; return chatResponse('{}'); }, () => (
    findTextbookSection({ query: 'projectile motion formula', textbook: physicsTextbook })
  ));
  assert.equal(calls, 0);
  assert.equal(result.sectionId, 'sec-2-2');
  assert.equal(result.source, 'fallback');
  assert.ok(Array.isArray(result.matchedSectionIds));
  assert.ok(result.reason.length > 0);
});

await test('index: LLM success sanitizes fenced JSON and filters hallucinated ids', async () => {
  reset();
  let body = null;
  const result = await withFetch(async (url, init) => {
    body = JSON.parse(init.body);
    return chatResponse('```json\n{"sectionId":"sec-3-2","matchedSectionIds":["sec-3-2","sec-6-1","sec-77-7"],"reason":"Sec. 3.2 defines Newton\'s second law with F_net = ma."}\n```');
  }, () => findTextbookSection({ query: "where do we teach Newton's second law?", textbook: physicsTextbook }));

  assert.equal(result.sectionId, 'sec-3-2');
  assert.deepEqual(result.matchedSectionIds, ['sec-3-2', 'sec-6-1'], 'hallucinated sec-77-7 is dropped');
  assert.equal(result.source, 'llm');
  assert.equal(result.reason, "Sec. 3.2 defines Newton's second law with F_net = ma.");
  assert.equal(body.model, 'qwen2.5:3b');
  assert.equal(body.format, 'json');
  assert.equal(body.options.think, false, 'shared client keeps think:false');
  assert.ok(body.messages[1].content.includes("Newton's second law"));
  assert.ok(body.messages[1].content.includes('[id: sec-3-2]'));
});

await test('index: invalid JSON or all-hallucinated ids fall back to keyword match', async () => {
  reset();
  const invalid = await withFetch(async () => chatResponse('not json at all'), () => (
    findTextbookSection({ query: 'projectile motion formula', textbook: physicsTextbook })
  ));
  assert.equal(invalid.source, 'fallback');
  assert.equal(invalid.sectionId, 'sec-2-2');

  const hallucinated = await withFetch(async () => chatResponse('{"sectionId":"sec-9-9-9","matchedSectionIds":["fake-1"],"reason":"Nope."}'), () => (
    findTextbookSection({ query: "where do we teach Newton's second law?", textbook: physicsTextbook })
  ));
  assert.equal(hallucinated.source, 'fallback');
  assert.equal(hallucinated.sectionId, 'sec-3-2');
});

await test('index: dead server or timeout falls back to keyword match', async () => {
  reset();
  const dead = await withFetch(async () => { throw new Error('ECONNREFUSED'); }, () => (
    findTextbookSection({ query: 'projectile motion formula', textbook: physicsTextbook })
  ));
  assert.equal(dead.source, 'fallback');
  assert.equal(dead.sectionId, 'sec-2-2');

  const aborted = await withFetch(async () => {
    const error = new Error('aborted');
    error.name = 'AbortError';
    throw error;
  }, () => findTextbookSection({ query: "where do we teach Newton's second law?", textbook: physicsTextbook }));
  assert.equal(aborted.source, 'fallback');
  assert.equal(aborted.sectionId, 'sec-3-2');
});

await test('index: empty query or missing textbook returns an empty fallback without fetch', async () => {
  reset();
  let calls = 0;
  const result = await withFetch(async () => { calls += 1; return chatResponse('{}'); }, () => (
    findTextbookSection({ query: '   ', textbook: physicsTextbook })
  ));
  assert.equal(calls, 0);
  assert.deepEqual(result, { sectionId: null, matchedSectionIds: [], reason: '', source: 'fallback' });

  const noBook = await findTextbookSection({ query: 'newton', textbook: null });
  assert.equal(noBook.sectionId, null);
  assert.equal(noBook.source, 'fallback');
});

// --- ASK THE BOOK: question generation + askTextbook --------------------

await test('validator: wantsQuestions detects quiz intent and requestedQuestionCount clamps', () => {
  assert.equal(wantsQuestions('make 2 quiz questions on momentum'), true);
  assert.equal(wantsQuestions('give me test questions for this section'), true);
  assert.equal(wantsQuestions("where do we teach Newton's second law?"), false);
  assert.equal(wantsQuestions(''), false);
  assert.equal(requestedQuestionCount('make 2 quiz questions on momentum'), 2);
  assert.equal(requestedQuestionCount('give me three test questions'), 3);
  assert.equal(requestedQuestionCount('make 9 quiz questions on momentum'), 3, 'capped at 3');
  assert.equal(requestedQuestionCount('make a quiz question'), 2, 'default count');
  assert.equal(requestedQuestionCount('pop quiz on waves', 1), 1);
});

await test('validator: sanitizeQuestions keeps valid questions, drops hallucinated and caps at 3', () => {
  const raw = [
    { id: 'q-phys-sec-3-2-1', type: 'multiple_choice', prompt: 'Which law is F = ma?', choices: ['First', 'Second', 'Third', 'Zeroth'], answer: 'B) Second', sectionId: 'sec-3-2' },
    { type: 'multiple_choice', prompt: 'Which law is inertia?', choices: ['A) First', 'B) Second', 'C) Third'], answer: 'First', sectionId: 'sec-3-2' },
    { type: 'multiple_choice', prompt: 'No choices here', choices: ['only one'], answer: 'x', sectionId: 'sec-3-2' },
    { type: 'short_answer', prompt: 'State Newton 2', answer: 'F = ma', sectionId: 'sec-99-9' },
    { type: 'short_answer', prompt: '', answer: 'F = ma', sectionId: 'sec-3-2' },
    { type: 'short_answer', prompt: 'Extra question', answer: 'F = ma', sectionId: 'sec-3-2', id: 'bad id!' }
  ];
  const clean = sanitizeQuestions(raw, { textbook: physicsTextbook, subject: 'physics' });
  assert.equal(clean.length, 3, 'capped at MAX_QUESTIONS, hallucinations dropped');
  assert.equal(clean[0].id, 'q-phys-sec-3-2-1');
  assert.equal(clean[0].type, 'multiple_choice');
  assert.equal(clean[0].choices.length, 4);
  assert.ok(clean[0].choices.every((choice) => /^[A-D]\) /.test(choice)), 'choices get letter prefixes');
  assert.equal(clean[0].answer, 'B) Second');
  assert.equal(clean[1].answer, 'A) First', 'plain answer maps to its lettered choice');
  assert.equal(clean[2].type, 'short_answer', 'MC with <2 choices becomes short_answer');
  assert.equal(clean[2].choices, undefined);
  assert.ok(clean.every((question) => question.sectionId === 'sec-3-2'));
  assert.deepEqual(sanitizeQuestions('nope', { textbook: physicsTextbook }), []);
});

await test('validator: sanitizeAskResult requires a real section and keeps clean questions', () => {
  const ok = sanitizeAskResult({
    sectionId: 'sec-3-2',
    matchedSectionIds: ['sec-3-2', 'sec-6-1'],
    reason: 'Newton laws',
    answer: 'F = ma.',
    questions: [{ type: 'short_answer', prompt: 'State the second law.', answer: 'F = ma', sectionId: 'sec-3-2' }]
  }, { textbook: physicsTextbook, subject: 'physics' });
  assert.equal(ok.sectionId, 'sec-3-2');
  assert.equal(ok.answer, 'F = ma.');
  assert.equal(ok.questions.length, 1);
  const noSection = sanitizeAskResult({
    sectionId: 'sec-99-9',
    questions: [{ type: 'short_answer', prompt: 'Q?', answer: 'A', sectionId: 'sec-3-2' }]
  }, { textbook: physicsTextbook });
  assert.equal(noSection, null, 'hallucinated primary section rejects the reply');
  assert.equal(sanitizeAskResult({ sectionId: 'sec-3-2' }, { textbook: null }), null);
});

await test('validator: offlineQuestions builds grounded questions from real section content', () => {
  const section = findTextbookSectionById(physicsTextbook, 'sec-6-1');
  assert.ok(section);
  const questions = offlineQuestions({ section, textbook: physicsTextbook, count: 2, subject: 'physics' });
  assert.equal(questions.length, 2);
  questions.forEach((question) => {
    assert.ok(/^q-phys-sec-6-1-\d+$/.test(question.id));
    assert.equal(question.sectionId, 'sec-6-1');
    assert.ok(question.prompt.length > 5);
    assert.ok(question.answer.length > 0);
    if (question.type === 'multiple_choice') {
      assert.equal(question.choices.length, 4);
      assert.ok(question.choices.includes(question.answer));
    }
  });
  assert.equal(findTextbookSectionById(physicsTextbook, 'ghost'), null);
  assert.deepEqual(offlineQuestions({ section: null, textbook: physicsTextbook }), []);
  assert.ok(offlineAnswer(section).includes('Sec. 6.1'));
  assert.ok(offlineQuestions({ section, textbook: physicsTextbook, count: 9 }).length <= 3, 'capped at 3');
});

await test('prompts: answer + question prompts stay focused on ONE real section', () => {
  const section = findTextbookSectionById(physicsTextbook, 'sec-6-1');
  const answerPrompt = buildAnswerPrompt({ query: 'what is momentum?', section });
  assert.ok(answerPrompt.includes('what is momentum?'));
  assert.ok(answerPrompt.includes('Section id: sec-6-1'));
  assert.ok(answerPrompt.includes('Key facts:'));
  assert.ok(answerPrompt.includes('Vocab:'));
  assert.ok(answerPrompt.includes('Formulas:'));
  assert.ok(answerPrompt.includes('"answer"'));
  assert.ok(!answerPrompt.includes('Section id: sec-3-2'), 'only the one section is injected');

  const qPrompt = buildQuestionsPrompt({ query: 'make 2 quiz questions on momentum', section, count: 2, subject: 'physics' });
  assert.ok(qPrompt.includes('Write 2 concise quiz questions'));
  assert.ok(qPrompt.includes('Section id: sec-6-1'));
  assert.ok(qPrompt.includes('"sectionId":"sec-6-1"'));
  assert.ok(qPrompt.includes('q-phys-sec-6-1-'));
  assert.ok(qPrompt.includes('"choices"'));
  assert.ok(qPrompt.includes('short_answer'));
  assert.ok(!qPrompt.includes('Section id: sec-3-2'));
  assert.ok(buildQuestionsPrompt({ query: 'x', section, count: 9 }).includes('Write 3 concise'));
  const ask = askSystemPrompt();
  assert.ok(ask.includes('strict JSON only'));
  assert.ok(ask.includes('Never invent'));
  assert.ok(questionsSystemPrompt().includes('Never invent'));
});

await test('validator: sanitizeQuestions fills a missing sectionId from the single sent section and honors limit', () => {
  const attached = sanitizeQuestions(
    [{ type: 'short_answer', prompt: 'Define impulse.', answer: 'Force x time' }],
    { textbook: physicsTextbook, subject: 'physics', defaultSectionId: 'sec-6-1' }
  );
  assert.equal(attached.length, 1);
  assert.equal(attached[0].sectionId, 'sec-6-1');

  const hallucinated = sanitizeQuestions(
    [{ type: 'short_answer', prompt: 'Fake.', answer: 'x', sectionId: 'sec-99-9' }],
    { textbook: physicsTextbook, subject: 'physics', defaultSectionId: 'sec-6-1' }
  );
  assert.deepEqual(hallucinated, [], 'an explicit fake id is still dropped');

  const four = [1, 2, 3, 4].map((n) => ({ type: 'short_answer', prompt: `Question ${n}?`, answer: 'x', sectionId: 'sec-6-1' }));
  assert.equal(sanitizeQuestions(four, { textbook: physicsTextbook, limit: 1 }).length, 1);
});

await test('index: askTextbook offline lookup answers from the real section without fetch', async () => {
  reset();
  setAIMode('offline');
  let calls = 0;
  const result = await withFetch(async () => { calls += 1; return chatResponse('{}'); }, () => (
    askTextbook({ query: "where do we teach Newton's second law?", textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(calls, 0);
  assert.equal(result.sectionId, 'sec-3-2');
  assert.equal(result.source, 'fallback');
  assert.equal(result.questionIntent, false);
  assert.deepEqual(result.questions, []);
  assert.ok(result.answer.includes("Newton's Three Laws of Motion"));
});

await test('index: askTextbook offline generates quiz questions from the matched section', async () => {
  reset();
  setAIMode('offline');
  let calls = 0;
  const result = await withFetch(async () => { calls += 1; return chatResponse('{}'); }, () => (
    askTextbook({ query: 'make 2 quiz questions on momentum', textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(calls, 0);
  assert.equal(result.sectionId, 'sec-6-1');
  assert.equal(result.source, 'fallback');
  assert.equal(result.questionIntent, true);
  assert.equal(result.questions.length, 2);
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-6-1'));
  assert.ok(result.questions.every((question) => /^q-phys-sec-6-1-/.test(question.id)));
  assert.ok(result.answer.includes('Sec. 6.1'));
});

await test('index: askTextbook offline prefers the active section for "this section" requests', async () => {
  reset();
  setAIMode('offline');
  const result = await askTextbook({
    query: 'give me test questions for this section',
    textbook: physicsTextbook,
    activeSectionId: 'sec-3-2',
    subject: 'physics'
  });
  assert.equal(result.sectionId, 'sec-3-2');
  assert.equal(result.questions.length, 2);
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-3-2'));
});

await test('index: askTextbook LLM routes first, then generates questions from ONLY that section', async () => {
  reset();
  const bodies = [];
  const replies = [
    JSON.stringify({
      sectionId: 'sec-3-2',
      matchedSectionIds: ['sec-3-2', 'sec-6-1', 'sec-77-7'],
      reason: "Sec. 3.2 defines Newton's second law."
    }),
    '```json\n' + JSON.stringify({
      questions: [
        { id: 'q-phys-sec-3-2-1', type: 'multiple_choice', prompt: 'Which law is F = ma?', choices: ['A) First', 'B) Second', 'C) Third', 'D) None'], answer: 'B) Second', sectionId: 'sec-3-2' },
        { type: 'short_answer', prompt: 'State Newton 2', answer: 'F = ma' },
        { id: 'q-phys-sec-77-7-1', type: 'short_answer', prompt: 'Fake question', answer: 'Fake', sectionId: 'sec-77-7' }
      ]
    }) + '\n```'
  ];
  const result = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(replies[bodies.length - 1] ?? '{}');
  }, () => askTextbook({
    query: 'make 2 quiz questions on newton second law',
    textbook: physicsTextbook,
    subject: 'physics'
  }));

  assert.equal(bodies.length, 2, 'one routing call, one focused question call');
  assert.ok(bodies[0].messages[1].content.includes('[id: sec-3-2]'), 'route uses the compact section index');
  assert.ok(bodies[0].messages[1].content.length < 8000, 'routing prompt stays compact');
  assert.ok(bodies[1].messages[1].content.length < 3000, 'question prompt carries only the one section');
  assert.ok(bodies[1].messages[1].content.includes('Section id: sec-3-2'));
  assert.ok(!bodies[1].messages[1].content.includes('Section id: sec-6-1'), 'questions see only the matched section');
  [0, 1].forEach((index) => {
    assert.equal(bodies[index].model, 'qwen2.5:3b');
    assert.equal(bodies[index].format, 'json');
    assert.equal(bodies[index].options.think, false);
  });
  assert.equal(result.source, 'llm');
  assert.equal(result.sectionId, 'sec-3-2');
  assert.equal(result.questionIntent, true);
  assert.equal(result.questions.length, 2, 'missing id filled from the sent section, fake id dropped, capped at 2');
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-3-2'));
  assert.ok(result.answer.includes('Sec. 3.2'));
  assert.ok(!result.matchedSectionIds.includes('sec-77-7'));
});

await test('index: askTextbook LLM lookup routes then answers in 1-2 sentences, no questions', async () => {
  reset();
  const bodies = [];
  const replies = [
    JSON.stringify({ sectionId: 'sec-3-2', matchedSectionIds: ['sec-3-2', 'sec-6-1'], reason: 'Newton laws.' }),
    JSON.stringify({ answer: 'F_net = ma.', questions: [{ prompt: 'Extra', answer: 'x', sectionId: 'sec-3-2' }] })
  ];
  const lookup = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(replies[bodies.length - 1] ?? '{}');
  }, () => askTextbook({ query: "where do we teach Newton's second law?", textbook: physicsTextbook, subject: 'physics' }));

  assert.equal(bodies.length, 2);
  assert.ok(bodies[1].messages[1].content.includes('Answer the teacher question'));
  assert.ok(bodies[1].messages[1].content.includes('Section id: sec-3-2'));
  assert.ok(!bodies[1].messages[1].content.includes('Section id: sec-6-1'));
  assert.equal(lookup.source, 'llm');
  assert.equal(lookup.answer, 'F_net = ma.');
  assert.deepEqual(lookup.questions, [], 'lookup intent never returns questions');
});

await test('index: askTextbook skips routing for "this section" and invalid JSON falls back', async () => {
  reset();
  const bodies = [];
  const thisSection = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(JSON.stringify({
      questions: [{ id: 'q-phys-sec-3-2-1', type: 'short_answer', prompt: 'State inertia.', answer: 'Objects keep constant velocity.', sectionId: 'sec-3-2' }]
    }));
  }, () => askTextbook({
    query: 'make quiz questions for this section',
    textbook: physicsTextbook,
    activeSectionId: 'sec-3-2',
    subject: 'physics'
  }));
  assert.equal(bodies.length, 1, 'active section needs no routing call');
  assert.ok(bodies[0].messages[1].content.includes('Section id: sec-3-2'));
  assert.equal(thisSection.sectionId, 'sec-3-2');
  assert.equal(thisSection.questions.length, 1);
  assert.equal(thisSection.source, 'llm');

  const invalid = await withFetch(async () => chatResponse('not json at all'), () => (
    askTextbook({ query: 'make 2 quiz questions on momentum', textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(invalid.source, 'fallback');
  assert.equal(invalid.sectionId, 'sec-6-1');
  assert.equal(invalid.questions.length, 2);

  const dead = await withFetch(async () => { throw new Error('ECONNREFUSED'); }, () => (
    askTextbook({ query: 'make 2 quiz questions on momentum', textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(dead.source, 'fallback');
  assert.equal(dead.questions.length, 2);

  const empty = await askTextbook({ query: '   ', textbook: physicsTextbook });
  assert.deepEqual(empty, { sectionId: null, matchedSectionIds: [], reason: '', answer: '', questions: [], questionIntent: false, source: 'fallback' });
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
