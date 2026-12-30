// run-textbook-agent-tests.mjs — dependency-free tests for the textbookAgent:
// validator.js (LLM JSON contract, hallucinated-id rejection, keyword fallback),
// prompts.js (compact real-section index injection), and index.js on a stubbed
// Ollama endpoint. No real network is touched.

import assert from 'node:assert/strict';
import physicsTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/physics/honors/textbook.json' with { type: 'json' };
import standardTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/physics/standard/textbook.json' with { type: 'json' };
import advancedTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/physics/advanced/textbook.json' with { type: 'json' };
import legacyHonorsTextbook from '../scripts/physics-books/legacy-honors.json' with { type: 'json' };
import bioStandardTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/biology/standard/textbook.json' with { type: 'json' };
import bioHonorsTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/biology/honors/textbook.json' with { type: 'json' };
import bioAdvancedTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/biology/advanced/textbook.json' with { type: 'json' };
import chemStandardTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/chemistry/standard/textbook.json' with { type: 'json' };
import chemHonorsTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/chemistry/honors/textbook.json' with { type: 'json' };
import chemAdvancedTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/chemistry/advanced/textbook.json' with { type: 'json' };
import {
  listTextbookCourses, getTextbookCourse, flattenSections, countChapters
} from '../src/Game play/High School game play/Main console/studio/textbooks/index.js';
import {
  buildSectionIndex, parseJSONReply, sanitizeSectionMatch, keywordSectionMatch, keywordTopicMatch, emptyMatch,
  wantsQuestions, requestedQuestionCount, extractQuestionCount, sanitizeQuestions, sanitizeAskResult,
  offlineQuestions, offlineAnswer, findTextbookSectionById,
  wantsPlan, requestedDuration, wantsFormula, wantsFigure,
  offlinePlan, sanitizePlan, sanitizeSectionFormulas, sanitizeSectionFigureIds
} from '../src/services/agents/textbookAgent/validator.js';
import {
  systemPrompt, buildSearchPrompt, formatSectionLine, askSystemPrompt, questionsSystemPrompt,
  buildAnswerPrompt, buildQuestionsPrompt, chatSystemPrompt, buildChatPrompt,
  planSystemPrompt, buildPlanPrompt
} from '../src/services/agents/textbookAgent/prompts.js';
import { findTextbookSection, askTextbook, resolveAskMode } from '../src/services/agents/textbookAgent/index.js';
import { setAIMode, clearStatusCache, setLocalModel, setBaseURL, TEXTBOOK_AGENT_MODEL, generateRaw } from '../src/services/localLLM.js';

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
  setLocalModel('qwen3.5:4b');
  setBaseURL('http://localhost:11434');
  clearStatusCache();
};

// --- validator ---------------------------------------------------------------

await test('validator: buildSectionIndex returns lightweight real sections', () => {
  const index = buildSectionIndex(physicsTextbook);
  assert.equal(index.length, 40);
  const newton = index.find((row) => row.id === 'sec-5-2');
  assert.equal(newton.sectionNumber, '5.2');
  assert.equal(newton.title, "Newton's Three Laws of Motion");
  assert.ok(newton.vocab.includes("Newton's second law"));
  assert.ok(newton.formulas.includes('Newton’s Second Law'));
  assert.deepEqual(Object.keys(newton).sort(), ['formulas', 'id', 'sectionNumber', 'title', 'vocab']);
  assert.deepEqual(buildSectionIndex(null), []);
});

await test('validator: parseJSONReply cleans fences and rejects non-objects', () => {
  assert.deepEqual(parseJSONReply('```json\n{"sectionId":"sec-5-2"}\n```'), { sectionId: 'sec-5-2' });
  assert.equal(parseJSONReply('prose, not json'), null);
  assert.equal(parseJSONReply('[1,2,3]'), null, 'arrays are not valid reply objects');
});

await test('validator: sanitizeSectionMatch keeps real ids, dedupes and filters hallucinations', () => {
  const clean = sanitizeSectionMatch({
    sectionId: 'sec-5-2',
    matchedSectionIds: ['sec-5-2', 'sec-11-1', 'sec-99-9', 'ghost', 'sec-5-1', 'sec-7-1', 'sec-9-1', 'sec-14-1'],
    reason: '  Matches the section that defines   Newton\'s second law.  '
  }, { textbook: physicsTextbook });
  assert.equal(clean.sectionId, 'sec-5-2');
  assert.deepEqual(clean.matchedSectionIds, ['sec-5-2', 'sec-11-1', 'sec-5-1', 'sec-7-1', 'sec-9-1'], 'capped at 5 real ids');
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
    matchedSectionIds: ['sec-4-1', 'sec-3-1'],
    reason: 'Projectile motion.'
  }, { textbook: physicsTextbook });
  assert.equal(promoted.sectionId, 'sec-4-1', 'first real id becomes the primary match');
  assert.deepEqual(promoted.matchedSectionIds, ['sec-4-1', 'sec-3-1']);

  assert.equal(sanitizeSectionMatch('not json', { textbook: physicsTextbook }), null);
  assert.equal(sanitizeSectionMatch({ sectionId: 'sec-5-2' }, { textbook: null }), null);
});

await test('validator: sanitizeSectionMatch trims a long reason and fills a missing one', () => {
  const clean = sanitizeSectionMatch({ sectionId: 'sec-4-1', reason: 'x'.repeat(500) }, { textbook: physicsTextbook });
  assert.equal(clean.reason.length, 180);
  const noReason = sanitizeSectionMatch({ sectionId: 'sec-4-1' }, { textbook: physicsTextbook });
  assert.ok(noReason.reason.length > 0);
  assert.deepEqual(noReason.matchedSectionIds, ['sec-4-1']);
});

await test('validator: keyword fallback maps natural Newton query to the real section', () => {
  const result = keywordSectionMatch({ query: "where do we teach Newton's second law?", textbook: physicsTextbook });
  assert.equal(result.sectionId, 'sec-5-2');
  assert.equal(result.matchedSectionIds[0], 'sec-5-2');
  assert.ok(result.matchedSectionIds.length >= 1, 'best section is always listed first');
  assert.ok(result.reason.includes('Sec. 5.2'));
  assert.ok(result.reason.includes("Newton's Three Laws of Motion"));
});

await test('validator: keyword fallback maps projectile motion formula to Sec. 2.2', () => {
  const result = keywordSectionMatch({ query: 'projectile motion formula', textbook: physicsTextbook });
  assert.equal(result.sectionId, 'sec-4-1');
  assert.equal(result.matchedSectionIds[0], 'sec-4-1');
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
  assert.ok(prompt.includes('[id: sec-5-2] Sec. 5.2 — Newton\'s Three Laws of Motion'));
  assert.ok(prompt.includes("Newton's second law"), 'injects vocab terms');
  assert.ok(prompt.includes('Newton’s Second Law'), 'injects formula names');
  assert.ok(prompt.includes('"sectionId"') && prompt.includes('"matchedSectionIds"') && prompt.includes('"reason"'));
  assert.ok(!prompt.includes('[id: sec-99-9]'));
  assert.equal(prompt.split('\n').filter((line) => line.startsWith('- [id: ')).length, 40, 'every real section is indexed');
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
  assert.equal(result.sectionId, 'sec-4-1');
  assert.equal(result.source, 'fallback');
  assert.ok(Array.isArray(result.matchedSectionIds));
  assert.ok(result.reason.length > 0);
});

await test('index: LLM success sanitizes fenced JSON and filters hallucinated ids', async () => {
  reset();
  let body = null;
  const result = await withFetch(async (url, init) => {
    body = JSON.parse(init.body);
    return chatResponse('```json\n{"sectionId":"sec-5-2","matchedSectionIds":["sec-5-2","sec-11-1","sec-77-7"],"reason":"Sec. 3.2 defines Newton\'s second law with F_net = ma."}\n```');
  }, () => findTextbookSection({ query: "where do we teach Newton's second law?", textbook: physicsTextbook }));

  assert.equal(result.sectionId, 'sec-5-2');
  assert.deepEqual(result.matchedSectionIds, ['sec-5-2', 'sec-11-1'], 'hallucinated sec-77-7 is dropped');
  assert.equal(result.source, 'llm');
  assert.equal(result.reason, "Sec. 3.2 defines Newton's second law with F_net = ma.");
  assert.equal(body.model, 'qwen3.5:4b', 'textbookAgent uses its own fast model');
  assert.equal(body.format, 'json');
  assert.equal(body.options.think, false, 'shared client keeps think:false');
  assert.equal(body.think, false, 'textbookAgent sends top-level think:false');
  assert.ok(body.messages[1].content.includes("Newton's second law"));
  assert.ok(body.messages[1].content.includes('[id: sec-5-2]'));
});

await test('index: invalid JSON or all-hallucinated ids fall back to keyword match', async () => {
  reset();
  const invalid = await withFetch(async () => chatResponse('not json at all'), () => (
    findTextbookSection({ query: 'projectile motion formula', textbook: physicsTextbook })
  ));
  assert.equal(invalid.source, 'fallback');
  assert.equal(invalid.sectionId, 'sec-4-1');

  const hallucinated = await withFetch(async () => chatResponse('{"sectionId":"sec-9-9-9","matchedSectionIds":["fake-1"],"reason":"Nope."}'), () => (
    findTextbookSection({ query: "where do we teach Newton's second law?", textbook: physicsTextbook })
  ));
  assert.equal(hallucinated.source, 'fallback');
  assert.equal(hallucinated.sectionId, 'sec-5-2');
});

await test('index: dead server or timeout falls back to keyword match', async () => {
  reset();
  const dead = await withFetch(async () => { throw new Error('ECONNREFUSED'); }, () => (
    findTextbookSection({ query: 'projectile motion formula', textbook: physicsTextbook })
  ));
  assert.equal(dead.source, 'fallback');
  assert.equal(dead.sectionId, 'sec-4-1');

  const aborted = await withFetch(async () => {
    const error = new Error('aborted');
    error.name = 'AbortError';
    throw error;
  }, () => findTextbookSection({ query: "where do we teach Newton's second law?", textbook: physicsTextbook }));
  assert.equal(aborted.source, 'fallback');
  assert.equal(aborted.sectionId, 'sec-5-2');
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
  assert.equal(requestedQuestionCount('make 9 quiz questions on momentum'), 9, 'allows up to 10');
  assert.equal(requestedQuestionCount('make a quiz question'), 3, 'default count');
  assert.equal(requestedQuestionCount('pop quiz on waves', 1), 1);
  assert.equal(extractQuestionCount('make 5 quiz questions'), 5);
  assert.equal(extractQuestionCount('five quiz questions on momentum'), 5);
  assert.equal(extractQuestionCount('make 12 quiz questions'), 10, 'clamped at 10');
  assert.equal(extractQuestionCount('make a quiz question'), 3, 'defaults to 3');
  assert.equal(extractQuestionCount('give me zero quiz questions'), 3, 'zero is invalid, falls back to 3');
});

await test('validator: sanitizeQuestions keeps valid questions, drops hallucinated and caps at 3', () => {
  const raw = [
    { id: 'q-phys-sec-5-2-1', type: 'multiple_choice', prompt: 'Which law is F = ma?', choices: ['First', 'Second', 'Third', 'Zeroth'], answer: 'B) Second', sectionId: 'sec-5-2' },
    { type: 'multiple_choice', prompt: 'Which law is inertia?', choices: ['A) First', 'B) Second', 'C) Third'], answer: 'First', sectionId: 'sec-5-2' },
    { type: 'multiple_choice', prompt: 'No choices here', choices: ['only one'], answer: 'x', sectionId: 'sec-5-2' },
    { type: 'short_answer', prompt: 'State Newton 2', answer: 'F = ma', sectionId: 'sec-99-9' },
    { type: 'short_answer', prompt: '', answer: 'F = ma', sectionId: 'sec-5-2' },
    { type: 'short_answer', prompt: 'Extra question', answer: 'F = ma', sectionId: 'sec-5-2', id: 'bad id!' }
  ];
  const clean = sanitizeQuestions(raw, { textbook: physicsTextbook, subject: 'physics' });
  assert.equal(clean.length, 4, 'hallucinated and empty items dropped, allow up to 10');
  assert.equal(clean[0].id, 'q-phys-sec-5-2-1');
  assert.equal(clean[0].type, 'multiple_choice');
  assert.equal(clean[0].choices.length, 4);
  assert.ok(clean[0].choices.every((choice) => /^[A-D]\) /.test(choice)), 'choices get letter prefixes');
  assert.equal(clean[0].answer, 'B) Second');
  assert.equal(clean[1].answer, 'A) First', 'plain answer maps to its lettered choice');
  assert.equal(clean[2].type, 'short_answer', 'MC with <2 choices becomes short_answer');
  assert.equal(clean[2].choices, undefined);
  assert.ok(clean.every((question) => question.sectionId === 'sec-5-2'));
  assert.deepEqual(sanitizeQuestions('nope', { textbook: physicsTextbook }), []);
});

await test('validator: sanitizeAskResult requires a real section and keeps clean questions', () => {
  const ok = sanitizeAskResult({
    sectionId: 'sec-5-2',
    matchedSectionIds: ['sec-5-2', 'sec-11-1'],
    reason: 'Newton laws',
    answer: 'F = ma.',
    questions: [{ type: 'short_answer', prompt: 'State the second law.', answer: 'F = ma', sectionId: 'sec-5-2' }]
  }, { textbook: physicsTextbook, subject: 'physics' });
  assert.equal(ok.sectionId, 'sec-5-2');
  assert.equal(ok.answer, 'F = ma.');
  assert.equal(ok.questions.length, 1);
  const noSection = sanitizeAskResult({
    sectionId: 'sec-99-9',
    questions: [{ type: 'short_answer', prompt: 'Q?', answer: 'A', sectionId: 'sec-5-2' }]
  }, { textbook: physicsTextbook });
  assert.equal(noSection, null, 'hallucinated primary section rejects the reply');
  assert.equal(sanitizeAskResult({ sectionId: 'sec-5-2' }, { textbook: null }), null);
});

await test('validator: offlineQuestions builds grounded questions from real section content', () => {
  const section = findTextbookSectionById(physicsTextbook, 'sec-11-1');
  assert.ok(section);
  const questions = offlineQuestions({ section, textbook: physicsTextbook, count: 2, subject: 'physics' });
  assert.equal(questions.length, 2);
  questions.forEach((question) => {
    assert.ok(/^q-phys-sec-11-1-\d+$/.test(question.id));
    assert.equal(question.sectionId, 'sec-11-1');
    assert.ok(question.prompt.length > 5);
    assert.ok(question.answer.length > 0);
    if (question.type === 'multiple_choice') {
      assert.equal(question.choices.length, 4);
      assert.ok(question.choices.includes(question.answer));
    }
  });
  assert.equal(findTextbookSectionById(physicsTextbook, 'ghost'), null);
  assert.deepEqual(offlineQuestions({ section: null, textbook: physicsTextbook }), []);
  assert.ok(offlineAnswer(section).includes('Sec. 11.1'));
  assert.equal(offlineQuestions({ section, textbook: physicsTextbook, count: 9 }).length, 9, 'can build up to the requested count');
});

await test('prompts: answer + question prompts stay focused on ONE real section', () => {
  const section = findTextbookSectionById(physicsTextbook, 'sec-11-1');
  const answerPrompt = buildAnswerPrompt({ query: 'what is momentum?', section });
  assert.ok(answerPrompt.includes('what is momentum?'));
  assert.ok(answerPrompt.includes('Section id: sec-11-1'));
  assert.ok(answerPrompt.includes('Key facts:'));
  assert.ok(answerPrompt.includes('Vocab:'));
  assert.ok(answerPrompt.includes('Formulas:'));
  assert.ok(answerPrompt.includes('"answer"'));
  assert.ok(!answerPrompt.includes('Section id: sec-5-2'), 'only the one section is injected');

  const qPrompt = buildQuestionsPrompt({ query: 'make 2 quiz questions on momentum', section, count: 2, subject: 'physics' });
  assert.ok(qPrompt.includes('Write 2 concise quiz questions'));
  assert.ok(qPrompt.includes('Section id: sec-11-1'));
  assert.ok(qPrompt.includes('"sectionId":"sec-11-1"'));
  assert.ok(qPrompt.includes('q-phys-sec-11-1-'));
  assert.ok(qPrompt.includes('"choices"'));
  assert.ok(qPrompt.includes('short_answer'));
  assert.ok(!qPrompt.includes('Section id: sec-5-2'));
  assert.ok(buildQuestionsPrompt({ query: 'x', section, count: 9 }).includes('Write 9 concise'));
  const fivePrompt = buildQuestionsPrompt({ query: '5 quiz questions', section, count: 5 });
  assert.ok(fivePrompt.includes('You MUST return EXACTLY 5 questions in the "questions" array. Do not return fewer than 5.'));
  const ask = askSystemPrompt();
  assert.ok(ask.includes('strict JSON only'));
  assert.ok(ask.includes('Never invent'));
  assert.ok(questionsSystemPrompt().includes('Never invent'));
});

await test('validator: sanitizeQuestions fills a missing sectionId from the single sent section and honors limit', () => {
  const attached = sanitizeQuestions(
    [{ type: 'short_answer', prompt: 'Define impulse.', answer: 'Force x time' }],
    { textbook: physicsTextbook, subject: 'physics', defaultSectionId: 'sec-11-1' }
  );
  assert.equal(attached.length, 1);
  assert.equal(attached[0].sectionId, 'sec-11-1');

  const hallucinated = sanitizeQuestions(
    [{ type: 'short_answer', prompt: 'Fake.', answer: 'x', sectionId: 'sec-99-9' }],
    { textbook: physicsTextbook, subject: 'physics', defaultSectionId: 'sec-11-1' }
  );
  assert.deepEqual(hallucinated, [], 'an explicit fake id is still dropped');

  const four = [1, 2, 3, 4].map((n) => ({ type: 'short_answer', prompt: `Question ${n}?`, answer: 'x', sectionId: 'sec-11-1' }));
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
  assert.equal(result.sectionId, 'sec-5-2');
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
  assert.equal(result.sectionId, 'sec-11-1');
  assert.equal(result.source, 'fallback');
  assert.equal(result.questionIntent, true);
  assert.equal(result.questions.length, 2);
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-11-1'));
  assert.ok(result.questions.every((question) => /^q-phys-sec-11-1-/.test(question.id)));
  assert.ok(result.answer.includes('Sec. 11.1'));
});

await test('index: askTextbook offline prefers the active section for "this section" requests', async () => {
  reset();
  setAIMode('offline');
  const result = await askTextbook({
    query: 'give me test questions for this section',
    textbook: physicsTextbook,
    activeSectionId: 'sec-5-2',
    subject: 'physics'
  });
  assert.equal(result.sectionId, 'sec-5-2');
  assert.equal(result.questions.length, 3, 'no count given -> default 3');
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-5-2'));
});

await test('index: askTextbook LLM routes first, then generates questions from ONLY that section', async () => {
  reset();
  const bodies = [];
  const replies = [
    JSON.stringify({
      sectionId: 'sec-5-2',
      matchedSectionIds: ['sec-5-2', 'sec-11-1', 'sec-77-7'],
      reason: "Sec. 3.2 defines Newton's second law."
    }),
    '```json\n' + JSON.stringify({
      questions: [
        { id: 'q-phys-sec-5-2-1', type: 'multiple_choice', prompt: 'Which law is F = ma?', choices: ['A) First', 'B) Second', 'C) Third', 'D) None'], answer: 'B) Second', sectionId: 'sec-5-2' },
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
  assert.ok(bodies[0].messages[1].content.includes('[id: sec-5-2]'), 'route uses the compact section index');
  assert.ok(bodies[0].messages[1].content.length < 12000, 'routing prompt stays compact');
  assert.ok(bodies[1].messages[1].content.length < 3000, 'question prompt carries only the one section');
  assert.ok(bodies[1].messages[1].content.includes('Section id: sec-5-2'));
  assert.ok(bodies[1].messages[1].content.includes('Real practice problems from this section'));
  assert.ok(bodies[1].messages[1].content.includes('Track: honors'));
  assert.ok(!bodies[1].messages[1].content.includes('Section id: sec-11-1'), 'questions see only the matched section');
  [0, 1].forEach((index) => {
    assert.equal(bodies[index].model, 'qwen3.5:4b');
    assert.equal(bodies[index].format, 'json');
    assert.equal(bodies[index].options.think, false);
    assert.equal(bodies[index].think, false);
  });
  assert.equal(result.source, 'llm');
  assert.equal(result.sectionId, 'sec-5-2');
  assert.equal(result.questionIntent, true);
  assert.equal(result.questions.length, 2, 'missing id filled from the sent section, fake id dropped, capped at 2');
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-5-2'));
  assert.ok(result.answer.includes('Sec. 5.2'));
  assert.ok(!result.matchedSectionIds.includes('sec-77-7'));
});

await test('index: askTextbook chat lookup answers from the topic-matched section, no questions', async () => {
  reset();
  const bodies = [];
  const lookup = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(JSON.stringify({ answer: 'F_net = ma.', questions: [{ prompt: 'Extra', answer: 'x', sectionId: 'sec-5-2' }] }));
  }, () => askTextbook({ query: "where do we teach Newton's second law?", textbook: physicsTextbook, subject: 'physics' }));

  assert.equal(bodies.length, 1, 'topic match skips routing and makes one focused answer call');
  assert.ok(bodies[0].messages[1].content.includes('Answer the teacher question'));
  assert.ok(bodies[0].messages[1].content.includes('Section id: sec-5-2'));
  assert.ok(!bodies[0].messages[1].content.includes('Section id: sec-11-1'));
  assert.equal(lookup.mode, 'chat');
  assert.equal(lookup.source, 'llm');
  assert.equal(lookup.sectionId, 'sec-5-2');
  assert.equal(lookup.answer, 'F_net = ma.');
  assert.deepEqual(lookup.questions, [], 'chat never returns questions');
});

await test('index: askTextbook skips routing for "this section" and invalid JSON falls back', async () => {
  reset();
  const bodies = [];
  const thisSection = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(JSON.stringify({
      questions: [{ id: 'q-phys-sec-5-2-1', type: 'short_answer', prompt: 'State inertia.', answer: 'Objects keep constant velocity.', sectionId: 'sec-5-2' }]
    }));
  }, () => askTextbook({
    query: 'make quiz questions for this section',
    textbook: physicsTextbook,
    activeSectionId: 'sec-5-2',
    subject: 'physics'
  }));
  assert.equal(bodies.length, 1, 'active section needs no routing call');
  assert.ok(bodies[0].messages[1].content.includes('Section id: sec-5-2'));
  assert.equal(thisSection.sectionId, 'sec-5-2');
  assert.equal(thisSection.questions.length, 3, 'default 3: 1 model question topped up with 2 deterministic ones');
  assert.equal(thisSection.source, 'llm');

  const invalid = await withFetch(async () => chatResponse('not json at all'), () => (
    askTextbook({ query: 'make 2 quiz questions on momentum', textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(invalid.source, 'fallback');
  assert.equal(invalid.sectionId, 'sec-11-1');
  assert.equal(invalid.questions.length, 2);

  const dead = await withFetch(async () => { throw new Error('ECONNREFUSED'); }, () => (
    askTextbook({ query: 'make 2 quiz questions on momentum', textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(dead.source, 'fallback');
  assert.equal(dead.questions.length, 2);

  const empty = await askTextbook({ query: '   ', textbook: physicsTextbook });
  assert.deepEqual(empty, {
    mode: 'chat',
    sectionId: null,
    matchedSectionIds: [],
    reason: '',
    answer: '',
    questions: [],
    formulas: [],
    figureIds: [],
    plan: null,
    questionIntent: false,
    source: 'fallback'
  });
});

// --- CHAT / PLAN / ACT modes ------------------------------------------------

await test('index: CHAT hello and thanks go to the model — no hardcoded placeholder replies', async () => {
  reset();
  const bodies = [];
  const stub = async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(JSON.stringify({ reply: 'Hi! Good to see you. Want to work on a section or chat?' }));
  };
  const hello = await withFetch(stub, () => askTextbook({ query: 'hello', mode: 'chat', textbook: physicsTextbook, activeSectionId: 'sec-5-2' }));
  assert.equal(bodies.length, 1, 'hello uses the model');
  assert.equal(hello.mode, 'chat');
  assert.equal(hello.source, 'llm');
  assert.equal(hello.sectionId, null, 'never forces a section lookup on casual chat');
  assert.deepEqual(hello.questions, []);
  assert.equal(hello.plan, null);
  assert.equal(hello.questionIntent, false);
  assert.ok(!/Hey there, teacher! I am at the textbook desk/.test(hello.answer), 'old placeholder is gone');
  assert.ok(hello.answer.includes('Hi!'));
  assert.ok(!bodies[0].messages[1].content.includes('Section id:'), 'casual greeting sends no section');

  const thanks = await withFetch(stub, () => askTextbook({ query: 'thanks', mode: 'chat', textbook: physicsTextbook }));
  assert.equal(bodies.length, 2, 'thanks also uses the model');
  assert.equal(thanks.source, 'llm');
  assert.equal(thanks.sectionId, null);
});

await test('validator: keywordTopicMatch separates real topics from follow-ups and asset words', () => {
  assert.equal(keywordTopicMatch({ query: 'explain momentum simply', textbook: physicsTextbook }).sectionId, 'sec-11-1');
  assert.equal(keywordTopicMatch({ query: 'make 2 quiz questions on momentum', textbook: physicsTextbook }).sectionId, 'sec-11-1');
  assert.equal(keywordTopicMatch({ query: 'explain it more simply', textbook: physicsTextbook }).sectionId, null);
  assert.equal(keywordTopicMatch({ query: 'show me a diagram', textbook: physicsTextbook }).sectionId, null);
  assert.equal(keywordTopicMatch({ query: 'key formula recap', textbook: physicsTextbook }).sectionId, null);
  assert.equal(keywordTopicMatch({ query: 'plan a 45m lesson', textbook: physicsTextbook }).sectionId, null);
  assert.equal(keywordTopicMatch({ query: '   ', textbook: physicsTextbook }).sectionId, null);
});

await test('index: CHAT follow-up uses the active section and sends the last 6 history turns', async () => {
  reset();
  const bodies = [];
  const history = [
    { role: 'user', content: 'turn one user' },
    { role: 'assistant', content: 'turn one reply' },
    { role: 'user', content: 'turn two user' },
    { role: 'assistant', content: 'turn two reply' },
    { role: 'user', content: 'what is Newtons second law?' },
    { role: 'assistant', content: 'F = ma relates net force, mass, and acceleration.' },
    { role: 'user', content: 'turn four user' },
    { role: 'assistant', content: 'turn four reply' }
  ];
  const reply = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(JSON.stringify({
      reply: 'Push harder and the cart speeds up faster — that is F = ma.',
      sectionId: 'sec-99-9',
      questions: [{ prompt: 'Hallucinated?', answer: 'x', sectionId: 'sec-99-9' }]
    }));
  }, () => askTextbook({
    query: 'explain it more simply',
    mode: 'chat',
    textbook: physicsTextbook,
    activeSectionId: 'sec-5-2',
    history,
    subject: 'physics'
  }));

  assert.equal(bodies.length, 1);
  const promptText = bodies[0].messages[1].content;
  assert.ok(promptText.includes('Conversation so far:'));
  assert.ok(promptText.includes('turn four user'));
  assert.ok(promptText.includes('explain it more simply'));
  assert.ok(promptText.includes('Section id: sec-5-2'));
  assert.ok(!promptText.includes('turn one user'), 'history is capped to the last 6 turns');
  assert.equal(bodies[0].messages[0].content.includes('warm'), true);
  assert.equal(reply.source, 'llm');
  assert.equal(reply.sectionId, 'sec-5-2', 'hallucinated sectionId from chat reply is ignored');
  assert.deepEqual(reply.questions, [], 'CHAT never surfaces quiz JSON');
  assert.deepEqual(reply.formulas, []);
  assert.ok(reply.answer.includes('F = ma'));
});

await test('index: CHAT topic beats active section; unknown topic falls back to the active section', async () => {
  reset();
  setAIMode('offline');
  const topic = await askTextbook({ query: 'explain momentum simply', mode: 'chat', textbook: physicsTextbook, activeSectionId: 'sec-2-1', subject: 'physics' });
  assert.equal(topic.sectionId, 'sec-11-1');
  assert.deepEqual(topic.questions, []);
  assert.ok(topic.answer.includes('Impulse & Momentum'));

  const followUp = await askTextbook({ query: 'explain it more simply', mode: 'chat', textbook: physicsTextbook, activeSectionId: 'sec-5-2', subject: 'physics' });
  assert.equal(followUp.sectionId, 'sec-5-2');
  assert.ok(followUp.answer.includes("Newton's Three Laws of Motion"));
});

await test('validator: wantsPlan, requestedDuration, wantsFormula, wantsFigure', () => {
  assert.equal(wantsPlan('plan a 45m lesson'), true);
  assert.equal(wantsPlan('make a lesson plan for momentum'), true);
  assert.equal(wantsPlan('make 2 quiz questions'), false);
  assert.equal(requestedDuration('plan a 45m lesson'), 45);
  assert.equal(requestedDuration('plan a 30 minute class'), 30);
  assert.equal(requestedDuration('plan a 5m lesson'), 10, 'clamped low');
  assert.equal(requestedDuration('plan a 300m lesson'), 120, 'clamped high');
  assert.equal(requestedDuration('plan a lesson'), 45, 'default');
  assert.equal(wantsFormula('key formula recap'), true);
  assert.equal(wantsFigure('show me a diagram'), true);
  assert.equal(wantsFigure('make questions'), false);
});

await test('validator: offlinePlan builds 4 canonical timed steps that sum to the duration', () => {
  const section = findTextbookSectionById(physicsTextbook, 'sec-11-1');
  const plan = offlinePlan({ section, duration: 45 });
  assert.equal(plan.sectionId, 'sec-11-1');
  assert.equal(plan.duration, 45);
  assert.ok(plan.title.includes('Sec. 11.1'));
  assert.deepEqual(plan.steps.map((step) => step.name), ['Warm-Up', 'Concept & Formulas', 'Practice', 'Exit Ticket']);
  assert.equal(plan.steps.reduce((sum, step) => sum + step.minutes, 0), 45);
  assert.ok(plan.steps.every((step) => step.minutes > 0 && step.detail.length > 10));
  const custom = offlinePlan({ section, duration: 30 });
  assert.equal(custom.steps.reduce((sum, step) => sum + step.minutes, 0), 30);
  assert.equal(offlinePlan({ section: null }), null);
});

await test('validator: sanitizePlan validates shape, strips fake sectionId and normalizes steps', () => {
  const valid = sanitizePlan({
    title: 'Newton in 30 minutes',
    duration: 30,
    sectionId: 'sec-5-2',
    steps: [
      { name: 'Warm-Up', minutes: 5, detail: 'Ask about inertia.' },
      { name: 'Concept & Formulas', minutes: 10, detail: 'Teach F = ma.' },
      { name: 'Practice', minutes: 10, detail: 'Solve two problems.' },
      { name: 'Exit Ticket', minutes: 5, detail: 'One question check.' }
    ]
  }, { textbook: physicsTextbook, fallbackSectionId: 'sec-11-1', duration: 45 });
  assert.equal(valid.sectionId, 'sec-5-2');
  assert.equal(valid.title, 'Newton in 30 minutes');
  assert.equal(valid.duration, 30);
  assert.deepEqual(valid.steps.map((step) => step.minutes), [5, 10, 10, 5]);
  assert.equal(valid.steps[1].detail, 'Teach F = ma.');

  const stripped = sanitizePlan({
    title: 'Fake',
    duration: 40,
    sectionId: 'sec-99-9',
    steps: [{ name: 'Warm-Up', minutes: 4, detail: 'Real warm up detail.' }]
  }, { textbook: physicsTextbook, fallbackSectionId: 'sec-5-2', duration: 45 });
  assert.equal(stripped.sectionId, 'sec-5-2', 'hallucinated sectionId is stripped to the real sent section');
  assert.equal(stripped.duration, 40);
  assert.equal(stripped.steps.length, 4, 'missing steps are filled with canonical 4');
  assert.deepEqual(stripped.steps.map((step) => step.name), ['Warm-Up', 'Concept & Formulas', 'Practice', 'Exit Ticket']);
  assert.equal(stripped.steps.reduce((sum, step) => sum + step.minutes, 0), 40);
  assert.equal(stripped.steps[0].detail, 'Real warm up detail.');
  assert.ok(stripped.steps[1].detail.length > 10, 'missing step details come from the real section');

  const noFallback = sanitizePlan({ sectionId: 'sec-99-9', steps: [] }, { textbook: physicsTextbook, fallbackSectionId: null });
  assert.equal(noFallback, null, 'no real section survives without a real fallback');
  assert.equal(sanitizePlan('not json', { textbook: physicsTextbook, fallbackSectionId: 'sec-5-2' }), null);
});

await test('prompts: chat and plan prompts inject section content, history or duration', () => {
  const section = findTextbookSectionById(physicsTextbook, 'sec-11-1');
  assert.ok(chatSystemPrompt().includes('Never invent'));
  const chatPrompt = buildChatPrompt({
    query: 'explain it more simply',
    section,
    history: [{ role: 'user', content: 'what is impulse?' }, { role: 'assistant', content: 'Force times time.' }]
  });
  assert.ok(chatPrompt.includes('Conversation so far:'));
  assert.ok(chatPrompt.includes('Teacher: what is impulse?'));
  assert.ok(chatPrompt.includes('Book: Force times time.'));
  assert.ok(chatPrompt.includes('explain it more simply'));
  assert.ok(chatPrompt.includes('Section id: sec-11-1'));
  assert.ok(chatPrompt.includes('"reply"'));
  const general = buildChatPrompt({ query: 'tell me a joke', section: null, history: [] });
  assert.ok(general.includes('No textbook section was matched'));
  assert.ok(!general.includes('Section id:'));

  assert.ok(planSystemPrompt().includes('4 timed steps'));
  assert.ok(planSystemPrompt().includes('strict JSON only'));
  const planPrompt = buildPlanPrompt({ query: 'plan a 30m lesson on momentum', section, duration: 30 });
  assert.ok(planPrompt.includes('Make a 30-minute lesson plan'));
  assert.ok(planPrompt.includes('plan a 30m lesson on momentum'));
  assert.ok(planPrompt.includes('Section id: sec-11-1'));
  assert.ok(planPrompt.includes('Warm-Up') && planPrompt.includes('Concept & Formulas'));
  assert.ok(planPrompt.includes('Practice') && planPrompt.includes('Exit Ticket'));
  assert.ok(planPrompt.includes('"duration":30'));
  assert.ok(planPrompt.includes('"sectionId":"sec-11-1"'));
});

await test('index: PLAN offline makes a grounded 4-step plan with zero fetch', async () => {
  reset();
  setAIMode('offline');
  let calls = 0;
  const result = await withFetch(async () => { calls += 1; return chatResponse('{}'); }, () => (
    askTextbook({ query: 'plan a 45m lesson on momentum', mode: 'plan', textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(calls, 0);
  assert.equal(result.mode, 'plan');
  assert.equal(result.source, 'fallback');
  assert.equal(result.sectionId, 'sec-11-1');
  assert.equal(result.plan.sectionId, 'sec-11-1');
  assert.equal(result.plan.duration, 45);
  assert.deepEqual(result.plan.steps.map((step) => step.name), ['Warm-Up', 'Concept & Formulas', 'Practice', 'Exit Ticket']);
  assert.equal(result.plan.steps.reduce((sum, step) => sum + step.minutes, 0), 45);
  assert.ok(result.answer.includes('Sec. 11.1'));
  assert.deepEqual(result.questions, []);
});

await test('index: PLAN LLM strips hallucinated plan sectionId and keeps canonical steps', async () => {
  reset();
  const bodies = [];
  const replies = [
    JSON.stringify({ sectionId: 'sec-5-2', matchedSectionIds: ['sec-5-2'], reason: 'Newton laws.' }),
    '```json\n' + JSON.stringify({
      title: 'Newton Laws in 30',
      duration: '30 min',
      sectionId: 'sec-88-8',
      steps: [
        { name: 'Do Now', minutes: 5, detail: 'Recall inertia with a quick demo.' },
        { name: 'Mini-Lecture', minutes: 10, detail: 'Teach F = ma with a cart.' },
        { name: 'Pair Practice', minutes: 10, detail: 'Students solve two F = ma tasks.' },
        { name: 'Wrap-Up Check', minutes: 5, detail: 'One-question exit ticket.' }
      ]
    }) + '\n```'
  ];
  const result = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(replies[bodies.length - 1] ?? '{}');
  }, () => askTextbook({ query: 'plan a 30m lesson on newton second law', mode: 'plan', textbook: physicsTextbook, subject: 'physics' }));

  assert.equal(bodies.length, 2, 'one routing call, one plan call');
  assert.ok(bodies[1].messages[1].content.includes('Make a 30-minute lesson plan'));
  assert.ok(bodies[1].messages[1].content.includes('Section id: sec-5-2'));
  assert.ok(!bodies[1].messages[1].content.includes('Section id: sec-11-1'));
  assert.equal(result.source, 'llm');
  assert.equal(result.sectionId, 'sec-5-2');
  assert.equal(result.plan.sectionId, 'sec-5-2', 'fake sec-88-8 is stripped');
  assert.equal(result.plan.duration, 30);
  assert.equal(result.plan.title, 'Newton Laws in 30');
  assert.deepEqual(result.plan.steps.map((step) => step.name), ['Warm-Up', 'Concept & Formulas', 'Practice', 'Exit Ticket']);
  assert.equal(result.plan.steps.reduce((sum, step) => sum + step.minutes, 0), 30);
  assert.equal(result.plan.steps[0].detail, 'Recall inertia with a quick demo.');
  assert.deepEqual(result.questions, []);
});

await test('index: PLAN invalid JSON falls back to the offline plan', async () => {
  reset();
  const result = await withFetch(async () => chatResponse('not json'), () => (
    askTextbook({ query: 'plan a 45m lesson on momentum', mode: 'plan', textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(result.source, 'fallback');
  assert.equal(result.sectionId, 'sec-11-1');
  assert.equal(result.plan.duration, 45);
  assert.equal(result.plan.steps.length, 4);
});

await test('index: ACT offline formulas and figures come from the active section only', async () => {
  reset();
  setAIMode('offline');
  const formulas = await askTextbook({ query: 'key formula recap', mode: 'act', textbook: physicsTextbook, activeSectionId: 'sec-5-2', subject: 'physics' });
  assert.equal(formulas.mode, 'act');
  assert.equal(formulas.sectionId, 'sec-5-2');
  assert.deepEqual(formulas.questions, [], 'formula request needs no questions');
  assert.equal(formulas.formulas.length, 3);
  assert.ok(formulas.formulas.every((formula) => formula.sectionId === 'sec-5-2'));
  assert.ok(formulas.formulas.every((formula) => formula.name && formula.equation));
  assert.ok(formulas.answer.includes('Sec. 5.2') && formulas.answer.toLowerCase().includes('formula'));

  const figures = await askTextbook({ query: 'show me a diagram', mode: 'act', textbook: physicsTextbook, activeSectionId: 'sec-4-1', subject: 'physics' });
  assert.equal(figures.sectionId, 'sec-4-1');
  assert.deepEqual(figures.figureIds, ['projectile-motion']);
  assert.deepEqual(figures.formulas, []);
  assert.deepEqual(figures.questions, [], 'figure request needs no questions');

  const noFigures = await askTextbook({ query: 'show me a diagram', mode: 'act', textbook: physicsTextbook, activeSectionId: 'sec-1-2', subject: 'physics' });
  assert.equal(noFigures.sectionId, 'sec-1-2');
  assert.deepEqual(noFigures.figureIds, []);
  assert.ok(noFigures.questions.length > 0, 'missing assets fall back to quiz questions');
});

await test('validator: sanitizeSectionFormulas and sanitizeSectionFigureIds clean section assets', () => {
  const section = findTextbookSectionById(physicsTextbook, 'sec-18-1');
  const formulas = sanitizeSectionFormulas(section);
  assert.ok(formulas.length >= 3);
  assert.ok(formulas.every((formula) => formula.sectionId === 'sec-18-1' && formula.id && formula.name && formula.equation));
  assert.deepEqual(sanitizeSectionFormulas(null), []);
  const messy = sanitizeSectionFormulas({ id: 'sec-x', formulas: [{ id: '', name: 'Bad', equation: '' }, { id: 'f1', name: ' Good ', equation: ' y = mx ', latex: 'y=mx', variables: ' m ' }] });
  assert.deepEqual(messy, [{ id: 'f1', name: 'Good', equation: 'y = mx', latex: 'y=mx', variables: 'm', sectionId: 'sec-x' }]);
  assert.deepEqual(sanitizeSectionFigureIds({ id: 'sec-x', figureIds: ['fig-a', '', null, 'fig-b'] }), ['fig-a', 'fig-b']);
  assert.deepEqual(sanitizeSectionFigureIds(null), []);
});

await test('index: ACT LLM drops hallucinated question sections and falls back when model fails', async () => {
  reset();
  const bodies = [];
  const replies = [
    JSON.stringify({ sectionId: 'sec-5-2', matchedSectionIds: ['sec-5-2', 'sec-11-1'], reason: 'Newton laws.' }),
    JSON.stringify({
      questions: [
        { id: 'q-phys-sec-5-2-1', type: 'multiple_choice', prompt: 'Which law is F = ma?', choices: ['First', 'Second', 'Third', 'None'], answer: 'B) Second', sectionId: 'sec-5-2' },
        { type: 'short_answer', prompt: 'State inertia.', answer: 'Objects keep constant velocity.' },
        { id: 'q-phys-sec-77-7-1', type: 'short_answer', prompt: 'Fake question', answer: 'Fake', sectionId: 'sec-77-7' }
      ]
    })
  ];
  const result = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(replies[bodies.length - 1] ?? '{}');
  }, () => askTextbook({ query: 'make 2 quiz questions on newton second law', mode: 'act', textbook: physicsTextbook, subject: 'physics' }));

  assert.equal(bodies.length, 2);
  assert.equal(result.mode, 'act');
  assert.equal(result.source, 'llm');
  assert.equal(result.sectionId, 'sec-5-2');
  assert.equal(result.questionIntent, true);
  assert.equal(result.questions.length, 2, 'fake section dropped, missing id filled, capped at 2');
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-5-2'));
  assert.deepEqual(result.formulas, [], 'question request needs no formulas');
  assert.deepEqual(result.figureIds, []);
  assert.ok(result.answer.includes('Sec. 5.2'));

  const dead = await withFetch(async () => { throw new Error('ECONNREFUSED'); }, () => (
    askTextbook({ query: 'make 2 quiz questions on momentum', mode: 'act', textbook: physicsTextbook, subject: 'physics' })
  ));
  assert.equal(dead.mode, 'act');
  assert.equal(dead.source, 'fallback');
  assert.equal(dead.sectionId, 'sec-11-1');
  assert.equal(dead.questions.length, 2);
  assert.ok(dead.questions.every((question) => question.sectionId === 'sec-11-1'));
});

await test('index: resolveAskMode maps explicit modes and infers legacy queries', () => {
  assert.equal(resolveAskMode('chat', 'make 2 quiz questions'), 'chat');
  assert.equal(resolveAskMode('plan', 'hello'), 'plan');
  assert.equal(resolveAskMode('act', 'what is momentum'), 'act');
  assert.equal(resolveAskMode(null, 'hello'), 'chat');
  assert.equal(resolveAskMode(null, 'plan a 45m lesson'), 'plan');
  assert.equal(resolveAskMode(null, 'make 2 quiz questions on momentum'), 'act');
});

await test('index: CHAT non-course question answers conversationally with no section context', async () => {
  reset();
  const bodies = [];
  const result = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(JSON.stringify({ reply: 'Paris is the capital of France.', sectionId: 'sec-5-2' }));
  }, () => askTextbook({
    query: 'what is the capital of France?',
    mode: 'chat',
    textbook: physicsTextbook,
    activeSectionId: 'sec-5-2',
    subject: 'physics'
  }));

  assert.equal(bodies.length, 1);
  const promptText = bodies[0].messages[1].content;
  assert.ok(promptText.includes('No textbook section was matched'), 'general chat sends no section');
  assert.ok(!promptText.includes('Section id:'), 'no section detail leaks into general chat');
  assert.equal(result.mode, 'chat');
  assert.equal(result.sectionId, null, 'non-course question never claims a section');
  assert.deepEqual(result.matchedSectionIds, []);
  assert.deepEqual(result.questions, []);
  assert.ok(result.answer.includes('Paris'));
  assert.equal(result.source, 'llm');
});

await test('index: CHAT non-course question with model dead returns a friendly fallback, not a section answer', async () => {
  reset();
  const dead = await withFetch(async () => { throw new Error('ECONNREFUSED'); }, () => (
    askTextbook({ query: 'how do I make a cake?', mode: 'chat', textbook: physicsTextbook, activeSectionId: 'sec-5-2', subject: 'physics' })
  ));
  assert.equal(dead.source, 'fallback');
  assert.equal(dead.sectionId, null);
  assert.ok(dead.answer.includes('local model'), 'shows a model error, not a canned chat line');
  assert.ok(!/happy to chat|Name a topic|Hey there/.test(dead.answer), 'no placeholder prose');
  assert.ok(!dead.answer.includes('Sec.'), 'does not answer with a section');
});

await test('index: CHAT keeps course questions grounded and hello in PLAN mode gets a chat reply, not a plan', async () => {
  reset();
  setAIMode('offline');
  const course = await askTextbook({ query: 'what is force?', mode: 'chat', textbook: physicsTextbook, activeSectionId: 'sec-11-1', subject: 'physics' });
  assert.equal(course.sectionId, 'sec-5-1', 'topic match wins over the active section');
  assert.ok(course.answer.includes('Types of Forces'));

  reset();
  let calls = 0;
  const bodies = [];
  const helloPlan = await withFetch(async (url, init) => {
    calls += 1;
    bodies.push(JSON.parse(init.body));
    return chatResponse(JSON.stringify({ reply: 'Hello! What are we teaching today?' }));
  }, () => (
    askTextbook({ query: 'hello', mode: 'plan', textbook: physicsTextbook, activeSectionId: 'sec-5-2', subject: 'physics' })
  ));
  assert.equal(calls, 1, 'hello uses the model, not a local placeholder');
  assert.equal(helloPlan.source, 'llm');
  assert.equal(helloPlan.sectionId, null);
  assert.equal(helloPlan.plan, null);
  assert.ok(helloPlan.answer.includes('Hello!'));
  assert.ok(!bodies[0].messages[1].content.includes('Section id:'), 'no section forced into a greeting');
  assert.ok(!/Hey there|Name a topic/.test(helloPlan.answer));
});

await test('index: askTextbook respects an aborted signal for STOP', async () => {
  reset();
  let calls = 0;
  const controller = new AbortController();
  controller.abort();
  const result = await withFetch(async () => { calls += 1; return chatResponse('{}'); }, () => (
    askTextbook({ query: 'explain momentum', mode: 'chat', textbook: physicsTextbook, activeSectionId: 'sec-11-1', signal: controller.signal })
  ));
  assert.equal(calls, 0);
  assert.equal(result.aborted, true);
  assert.equal(result.mode, 'chat');
});

await test('validator: keyword match ignores request filler and noise-only queries', () => {
  assert.equal(keywordSectionMatch({ query: 'this makes no sense zzz', textbook: physicsTextbook }).sectionId, null);
  assert.equal(keywordSectionMatch({ query: 'what is the capital of France?', textbook: physicsTextbook }).sectionId, null);
  assert.equal(keywordSectionMatch({ query: 'how do I make a cake?', textbook: physicsTextbook }).sectionId, null);
  assert.equal(keywordSectionMatch({ query: 'who wrote Hamlet?', textbook: physicsTextbook }).sectionId, null);
  assert.equal(keywordSectionMatch({ query: 'what is momentum?', textbook: physicsTextbook }).sectionId, 'sec-11-1');
});

await test('index: router skips the model when the query has no course keyword overlap', async () => {
  reset();
  let calls = 0;
  const stub = async () => { calls += 1; return chatResponse('{"sectionId":"sec-18-1"}'); };
  const result = await withFetch(stub, () => findTextbookSection({ query: 'what is the capital of France?', textbook: physicsTextbook }));
  assert.equal(calls, 0, 'no model call for a non-course query');
  assert.equal(result.sectionId, null);
  assert.equal(result.source, 'fallback');
});

await test('index: router rejects an LLM section that is not a plausible keyword match', async () => {
  reset();
  const result = await withFetch(async () => chatResponse(JSON.stringify({
    sectionId: 'sec-18-1',
    matchedSectionIds: ['sec-18-1'],
    reason: 'Ohm law.'
  })), () => findTextbookSection({ query: 'what is force?', textbook: physicsTextbook }));
  assert.equal(result.sectionId, 'sec-5-1', 'hallucinated Ohm\'s Law redirect is rejected');
  assert.equal(result.source, 'fallback');
});

await test('index: non-course PLAN and ACT never redirect to the open section', async () => {
  reset();
  setAIMode('offline');
  const plan = await askTextbook({ query: 'plan a lesson on the cold war', mode: 'plan', textbook: physicsTextbook, activeSectionId: 'sec-18-1', subject: 'physics' });
  assert.equal(plan.sectionId, null);
  assert.equal(plan.plan, null);
  assert.ok(plan.answer.length > 0);
  assert.ok(!/Name a topic|Hey there/.test(plan.answer), 'no fixed placeholder prose');
  assert.ok(!plan.answer.includes('Ohm'));

  const act = await askTextbook({ query: 'make 2 quiz questions about the french revolution', mode: 'act', textbook: physicsTextbook, activeSectionId: 'sec-18-1', subject: 'physics' });
  assert.equal(act.sectionId, null);
  assert.deepEqual(act.questions, []);
  assert.ok(!act.answer.includes('Ohm'));

  const recaps = await askTextbook({ query: 'key formula recap', mode: 'act', textbook: physicsTextbook, activeSectionId: 'sec-18-1', subject: 'physics' });
  assert.equal(recaps.sectionId, 'sec-18-1', 'no-topic request still uses the open section');
  assert.ok(recaps.formulas.length > 0);
});

await test('index: asking for 5 quiz questions returns exactly 5 validated questions', async () => {
  reset();
  setAIMode('offline');
  const result = await askTextbook({
    query: 'make 5 quiz questions on momentum',
    mode: 'act',
    textbook: physicsTextbook,
    subject: 'physics'
  });
  assert.equal(result.mode, 'act');
  assert.equal(result.sectionId, 'sec-11-1');
  assert.equal(result.questions.length, 5, 'exactly 5 questions returned');
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-11-1'));
  assert.ok(result.questions.every((question) => question.prompt && question.answer && question.id));
  assert.equal(new Set(result.questions.map((question) => question.id)).size, 5, 'question ids are unique');
});

await test('index: short model reply is topped up to the exact requested count', async () => {
  reset();
  const bodies = [];
  const replies = [
    JSON.stringify({ sectionId: 'sec-11-1', matchedSectionIds: ['sec-11-1'], reason: 'Momentum.' }),
    JSON.stringify({
      questions: [
        { id: 'q-phys-sec-11-1-1', type: 'short_answer', prompt: 'Define momentum.', answer: 'Mass times velocity.', sectionId: 'sec-11-1' },
        { id: 'q-phys-sec-11-1-2', type: 'short_answer', prompt: 'State impulse.', answer: 'Force times time.', sectionId: 'sec-11-1' }
      ]
    })
  ];
  const result = await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse(replies[bodies.length - 1] ?? '{}');
  }, () => askTextbook({
    query: 'make 5 quiz questions on momentum',
    mode: 'act',
    textbook: physicsTextbook,
    subject: 'physics'
  }));

  assert.equal(bodies.length, 2);
  assert.ok(bodies[1].messages[1].content.includes('You MUST return EXACTLY 5 questions in the "questions" array. Do not return fewer than 5.'));
  assert.equal(bodies[1].model, 'qwen3.5:4b');
  assert.equal(bodies[1].think, false);
  assert.equal(result.questions.length, 5, '2 model questions + 3 deterministic top-up questions');
  assert.ok(result.questions.every((question) => question.sectionId === 'sec-11-1'));
  assert.equal(new Set(result.questions.map((question) => question.prompt.toLowerCase())).size, 5, 'no duplicate prompts');
});

await test('localLLM: textbook model wiring is scoped and leaves the shared default alone', async () => {
  reset();
  assert.equal(TEXTBOOK_AGENT_MODEL, 'qwen3.5:4b');
  const bodies = [];
  await withFetch(async (url, init) => {
    bodies.push(JSON.parse(init.body));
    return chatResponse('ok');
  }, async () => {
    await generateRaw({ system: 's', prompt: 'p' });
    await generateRaw({ system: 's', prompt: 'p', model: TEXTBOOK_AGENT_MODEL, think: false });
  });
  assert.equal(bodies[0].model, 'qwen3.5:4b', 'shared default is unchanged');
  assert.equal('think' in bodies[0], false, 'shared callers keep their existing request shape');
  assert.equal(bodies[1].model, 'qwen3.5:4b');
  assert.equal(bodies[1].think, false);
});

await test('prompts: CHAT, PLAN, and ACT keep the teacher-prep persona and ban tutor filler', () => {
  const texts = [chatSystemPrompt(), planSystemPrompt(), questionsSystemPrompt(), askSystemPrompt()];
  texts.forEach((text) => {
    assert.ok(text.includes('High-School Teacher Prep Assistant'), 'persona is teacher prep assistant');
    assert.ok(text.includes('fellow teacher'), 'speaks to a fellow teacher');
    assert.ok(text.includes('tutor'), 'tutor persona is explicitly banned');
    assert.ok(text.includes('Never quiz the teacher'), 'quizzing the teacher is banned');
    assert.ok(/study-buddy/i.test(text), 'study-buddy filler is explicitly banned');
    assert.ok(text.includes('Never invent'), 'grounding rule stays');
    assert.ok(text.includes('strict JSON only'));
  });
  const chat = chatSystemPrompt();
  assert.ok(chat.includes('Great job!') || chat.includes('Never use study-buddy'), 'explicit study-buddy phrase ban');
  assert.ok(chat.includes('You\'ve got this!'));
  assert.ok(planSystemPrompt().includes('classroom-ready'));
  assert.ok(questionsSystemPrompt().includes('ready-to-assign'));
});

await test('physics tracks: registry registers Standard, Honors, and Advanced with shared figures', () => {
  const courses = listTextbookCourses().filter((course) => course.subject === 'physics');
  assert.deepEqual(courses.map((course) => course.courseId), ['physics-standard', 'physics-honors', 'physics-advanced']);
  assert.deepEqual(courses.map((course) => course.label), ['Physics [Standard]', 'Physics [Honors]', 'Physics [Advanced]']);
  assert.equal(courses[0].textbook, standardTextbook);
  assert.equal(courses[1].textbook, physicsTextbook);
  assert.equal(courses[2].textbook, advancedTextbook);
  assert.equal(courses[0].figures, courses[1].figures, 'all tracks share science/physics/figures.js');
  assert.equal(courses[1].figures, courses[2].figures);
  assert.equal(typeof courses[0].renderFigure, 'function');
  assert.equal(courses[0].renderFigure('projectile-motion'), courses[2].renderFigure('projectile-motion'));
  assert.deepEqual(courses.map((course) => course.textbook.track), ['standard', 'honors', 'advanced']);
  assert.deepEqual(courses.map((course) => countChapters(course)), [14, 20, 20]);
  assert.equal(getTextbookCourse('physics', 'physics-honors').textbook, physicsTextbook);
});

await test('physics tracks: every chapter title matches the required list', () => {
  const expected = {
    standard: ['Introduction to Physics & Measurements', 'Motion in One Dimension (Speed & Velocity)', 'Acceleration & Gravity', "Forces & Newton's Laws of Motion", 'Gravity, Weight & Orbits', 'Work, Energy & Simple Machines', 'Momentum & Collisions', 'Thermal Energy & Heat', 'Waves & Wave Properties', 'Sound', 'Light & the Electromagnetic Spectrum', 'Static Electricity', "Simple Electric Circuits (Ohm's Law)", 'Magnetism & Intro to Modern/Nuclear Physics'],
    honors: ['Introduction to Physics, Units & Vectors', 'Motion in One Dimension', 'Acceleration & Free Fall', 'Motion in Two Dimensions & Projectiles', "Forces & Newton's Laws of Motion", 'Friction & Inclined Planes', 'Circular & Rotational Motion', "Newton's Law of Gravitation & Orbits", 'Work, Energy & Power', 'Simple Machines & Efficiency', 'Momentum, Impulse & Collisions', 'Fluids & Pressure', 'Thermal Energy, Heat & Thermodynamics', 'Harmonic Motion & Mechanical Waves', 'Sound & Resonance', 'Light, Mirrors & Lenses (Optics)', "Static Electricity & Coulomb's Law", 'Electric Current & Circuits', 'Magnetism & Electromagnetism', 'Quantum Nature of Light, The Atom & Nuclear Physics'],
    advanced: ['Systems, Modeling & Experimental Analysis', '1D Kinematics & Motion Representations', '2D Kinematics, Relative Motion & Vectors', 'Multi-Force Systems, Dedicated FBDs, Friction & Inclined Planes', 'Coupled Systems, Pulleys & Atwood Machines (Symbolic)', 'Non-Uniform Circular Motion, Banked Curves & Kepler\'s Laws', 'Work-Energy Theorem, Variable Forces, Springs & Conservative Systems', 'Impulse, Center of Mass, 1D/2D Elastic & Inelastic Collisions', 'Torque, Static Equilibrium, Rotational Dynamics & Angular Momentum', 'Simple Harmonic Motion (Springs, Pendulums & Damping)', 'Standing Waves, Resonance, Beats & Quantitative Doppler Effect', 'Fluid Statics (Density, Pressure, Pascal\'s Principle & Buoyancy)', 'Fluid Dynamics (Continuity & Bernoulli\'s Principle)', 'Kinetic Theory, Ideal Gas Law, PV Diagrams & Heat Engines', 'Electrostatics, Electric Fields, Gauss (Conceptual) & Capacitors', 'Compound Circuits, Simultaneous Kirchhoff\'s Loops & RC Circuits (Intro)', 'Magnetic Forces, Faraday/Lenz Induction & Electromagnetism', 'Geometric Optics: Reflection, Refraction, Mirrors & Lenses', 'Wave Optics: Interference, Diffraction & Thin Films', 'Modern Physics: Quantum, Atomic & Nuclear Physics']
  };
  const textbooks = { standard: standardTextbook, honors: physicsTextbook, advanced: advancedTextbook };
  for (const [track, textbook] of Object.entries(textbooks)) {
    const titles = textbook.units.flatMap((unit) => unit.chapters.map((chapter) => chapter.title));
    assert.deepEqual(titles, expected[track], `${track} chapter list must match exactly`);
  }
});

await test('physics tracks: every section meets its workedExamples and practiceProblems quotas', () => {
  const specs = {
    standard: { track: 'standard', facts: [3, 4], formulas: [1, 5], vocab: [3, 9], examples: [1, 1], problems: [2, 3], allowedTypes: ['multiple_choice', 'short_answer'], allowedDiff: ['easy', 'medium'], requiredTypes: ['multiple_choice', 'short_answer'] },
    honors: { track: 'honors', facts: [4, 4], formulas: [2, 7], vocab: [4, 10], examples: [1, 2], problems: [3, 4], allowedTypes: ['multiple_choice', 'calculation', 'short_answer'], allowedDiff: ['easy', 'medium', 'hard'], requiredTypes: ['multiple_choice', 'calculation', 'short_answer'] },
    advanced: { track: 'advanced', facts: [4, 5], formulas: [3, 8], vocab: [4, 10], examples: [2, 2], problems: [4, 5], allowedTypes: ['multiple_choice', 'calculation', 'short_answer', 'frq'], allowedDiff: ['easy', 'medium', 'hard'], requiredTypes: ['multiple_choice', 'calculation', 'frq'] }
  };
  const courses = Object.fromEntries(listTextbookCourses().filter((course) => course.subject === 'physics').map((course) => [course.courseId.replace('physics-', ''), course]));
  const frqCategories = new Set();
  for (const [track, spec] of Object.entries(specs)) {
    const rows = flattenSections(courses[track]);
    const sectionCount = rows.length;
    assert.equal(sectionCount, { standard: 28, honors: 40, advanced: 38 }[track]);
    for (const { section } of rows) {
      const where = `${track} ${section.id}`;
      const checkRange = (value, [min, max], label) => {
        assert.ok(value >= min && value <= max, `${where} ${label} ${value} not in ${min}..${max}`);
      };
      checkRange(section.keyFacts.length, spec.facts, 'keyFacts');
      checkRange(section.formulas.length, spec.formulas, 'formulas');
      checkRange(section.vocab.length, spec.vocab, 'vocab');
      checkRange((section.workedExamples || []).length, spec.examples, 'workedExamples');
      checkRange((section.practiceProblems || []).length, spec.problems, 'practiceProblems');
      for (const example of section.workedExamples || []) {
        assert.match(example.id, new RegExp(`^ex-phys-${track}-\\d+-\\d+-\\d+$`), `${where} example id`);
        assert.ok(example.title && example.prompt && example.answer, `${where} example fields`);
        assert.ok(Array.isArray(example.steps) && example.steps.length >= 2, `${where} example steps`);
      }
      const types = new Set();
      for (const problem of section.practiceProblems || []) {
        assert.match(problem.id, new RegExp(`^pp-phys-${track}-\\d+-\\d+-\\d+$`), `${where} practice id`);
        assert.ok(spec.allowedTypes.includes(problem.type), `${where} type ${problem.type}`);
        assert.ok(spec.allowedDiff.includes(problem.difficulty), `${where} difficulty ${problem.difficulty}`);
        assert.ok(problem.prompt && problem.answer && problem.solution, `${where} problem fields`);
        types.add(problem.type);
        if (problem.type === 'multiple_choice') {
          assert.equal(problem.choices.length, 4, `${where} MC choices`);
          assert.match(problem.answer, /^[A-D]\)/, `${where} MC answer`);
          assert.ok(problem.choices.includes(problem.answer), `${where} MC answer in choices`);
        } else {
          assert.equal('choices' in problem, false, `${where} non-MC omits choices`);
        }
        if (problem.type === 'frq') {
          const match = problem.prompt.match(/FRQ — ([^:]+):/);
          assert.ok(match, `${where} FRQ label`);
          frqCategories.add(match[1]);
        }
      }
      for (const required of spec.requiredTypes) {
        assert.ok(types.has(required), `${where} missing problem type ${required}`);
      }
    }
  }
  assert.deepEqual([...frqCategories].sort(), ['Experimental Design', 'Mathematical Routines', 'Qualitative/Quantitative Translation', 'Translation Between Representations']);
});

await test('physics tracks: honors keeps every legacy section as its foundation', () => {
  const legacyTitles = legacyHonorsTextbook.units.flatMap((unit) => unit.chapters.flatMap((chapter) => chapter.sections.map((section) => section.title)));
  const honorsTitles = physicsTextbook.units.flatMap((unit) => unit.chapters.flatMap((chapter) => chapter.sections.map((section) => section.title)));
  for (const title of legacyTitles) assert.ok(honorsTitles.includes(title), `legacy section "${title}" is preserved`);
  const legacySection = legacyHonorsTextbook.units[0].chapters[0].sections[0];
  const kept = physicsTextbook.units.flatMap((unit) => unit.chapters.flatMap((chapter) => chapter.sections)).find((section) => section.title === legacySection.title);
  assert.ok(kept.keyFacts.includes(legacySection.keyFacts[0]), 'legacy key facts are preserved');
});

await test('prompts: ACT passes 2–3 real section practice problems as track style examples', () => {
  const honorsSec = findTextbookSectionById(physicsTextbook, 'sec-11-1');
  assert.ok(honorsSec.practiceProblems.length >= 2);
  const honorsPrompt = buildQuestionsPrompt({ query: 'make 2 quiz questions', section: honorsSec, count: 2, subject: 'physics', textbook: physicsTextbook });
  assert.ok(honorsPrompt.includes('Track: honors'));
  assert.ok(honorsPrompt.includes('Real practice problems from this section'));
  const exampleLines = honorsPrompt.split('\n').filter((line) => line.startsWith('- ['));
  assert.ok(exampleLines.length >= 2 && exampleLines.length <= 3, 'between 2 and 3 practice examples');
  assert.ok(exampleLines[0].includes(honorsSec.practiceProblems[0].prompt.slice(0, 40)));

  const standardSec = flattenSections(getTextbookCourse('physics', 'physics-standard'))[0].section;
  const standardPrompt = buildQuestionsPrompt({ query: 'make 2 quiz questions', section: standardSec, count: 2, subject: 'physics', textbook: standardTextbook });
  assert.ok(standardPrompt.includes('Track: standard'));

  const advancedSec = flattenSections(getTextbookCourse('physics', 'physics-advanced')).map((row) => row.section).find((section) => section.practiceProblems.some((problem) => problem.type === 'frq'));
  const advancedPrompt = buildQuestionsPrompt({ query: 'make 2 quiz questions', section: advancedSec, count: 2, subject: 'physics', textbook: advancedTextbook });
  assert.ok(advancedPrompt.includes('Track: advanced'));
  assert.ok(advancedPrompt.includes('frq'));
  assert.ok(advancedPrompt.split('\n').filter((line) => line.startsWith('- [')).length <= 3);
});

await test('biology tracks: registry registers Standard, Honors, and Advanced with shared figures', () => {
  const courses = listTextbookCourses().filter((course) => course.subject === 'biology');
  assert.deepEqual(courses.map((course) => course.courseId), ['biology-standard', 'biology-honors', 'biology-advanced']);
  assert.deepEqual(courses.map((course) => course.label), ['Biology [Standard]', 'Biology [Honors]', 'Biology [Advanced]']);
  assert.equal(courses[0].textbook, bioStandardTextbook);
  assert.equal(courses[1].textbook, bioHonorsTextbook);
  assert.equal(courses[2].textbook, bioAdvancedTextbook);
  assert.equal(courses[0].figures, courses[1].figures, 'all tracks share science/biology/figures.js');
  assert.equal(courses[1].figures, courses[2].figures);
  assert.equal(typeof courses[0].renderFigure, 'function');
  assert.equal(courses[0].renderFigure('dna-double-helix'), courses[2].renderFigure('dna-double-helix'));
  assert.deepEqual(courses.map((course) => course.textbook.track), ['standard', 'honors', 'advanced']);
  assert.deepEqual(courses.map((course) => countChapters(course)), [16, 20, 24]);
  assert.equal(getTextbookCourse('biology', 'biology-honors').textbook, bioHonorsTextbook);
  assert.deepEqual(Object.keys(courses[0].figures), ['plant-vs-animal-cell', 'cell-membrane-bilayer', 'mitosis-stages', 'dna-double-helix', 'punnett-square-monohybrid', 'energy-pyramid', 'enzyme-activation-energy', 'cladogram-basic', 'bio-std-sci-method', 'bio-std-microscope', 'bio-std-water-polarity', 'bio-std-biomolecules', 'bio-std-prok-euk', 'bio-std-plant-animal', 'bio-std-membrane', 'bio-std-tonicity', 'bio-std-enzyme-lock', 'bio-std-photosynthesis', 'bio-std-cell-resp', 'bio-std-fermentation', 'bio-std-cell-cycle', 'bio-std-mitosis', 'bio-std-meiosis', 'bio-std-crossing-over', 'bio-std-punnett-mono', 'bio-std-pedigree', 'bio-std-dna-helix', 'bio-std-protein-synth', 'bio-std-nat-selection', 'bio-std-homologous', 'bio-std-taxonomy', 'bio-std-cladogram', 'bio-std-food-web', 'bio-std-energy-pyramid', 'bio-std-growth-curves', 'bio-std-carbon-cycle', 'bio-std-neuron', 'bio-std-heart', 'bio-std-digestive', 'bio-std-immune', 'bio-hon-cer-design', 'bio-hon-water-buffers', 'bio-hon-protein-folding', 'bio-hon-enzyme-inhibition', 'bio-hon-endomembrane', 'bio-hon-endosymbiosis', 'bio-hon-signaling', 'bio-hon-water-potential', 'bio-hon-light-rxns', 'bio-hon-calvin-cycle', 'bio-hon-glycolysis-krebs', 'bio-hon-etc-chemiosmosis', 'bio-hon-mitosis-spindle', 'bio-hon-checkpoints', 'bio-hon-meiosis-compare', 'bio-hon-karyotype', 'bio-hon-dihybrid', 'bio-hon-linkage', 'bio-hon-dna-antiparallel', 'bio-hon-rep-fork', 'bio-hon-rna-proc', 'bio-hon-translation', 'bio-hon-lac-operon', 'bio-hon-gel-electro', 'bio-hon-selection-modes', 'bio-hon-hardy-weinberg', 'bio-hon-molecular-clock', 'bio-hon-speciation', 'bio-hon-cladistics', 'bio-hon-phylo-tree', 'bio-hon-viral-cycles', 'bio-hon-resistance', 'bio-hon-succession', 'bio-hon-simpson', 'bio-hon-survivorship', 'bio-hon-nitrogen-cycle', 'bio-hon-action-potential', 'bio-hon-alveoli', 'bio-hon-endocrine', 'bio-hon-adaptive-immune', 'bio-adv-ci-bars', 'bio-adv-functional-groups', 'bio-adv-chaperonin', 'bio-adv-michaelis-menten', 'bio-adv-motor-protein', 'bio-adv-sav-villi', 'bio-adv-cotransport', 'bio-adv-water-pot-calc', 'bio-adv-gpcr-rtk', 'bio-adv-camp-cascade', 'bio-adv-feedback-loops', 'bio-adv-cholera-signal', 'bio-adv-z-scheme', 'bio-adv-c4-cam', 'bio-adv-krebs-detail', 'bio-adv-uncoupler', 'bio-adv-kinetochore', 'bio-adv-p53-pathway', 'bio-adv-synapsis', 'bio-adv-chrom-mut', 'bio-adv-chi-square', 'bio-adv-gene-map', 'bio-adv-x-inactivation', 'bio-adv-imprinting', 'bio-adv-rep-complex', 'bio-adv-spliceosome', 'bio-adv-trp-lac', 'bio-adv-crispr', 'bio-adv-hw-deviation', 'bio-adv-selection-curves', 'bio-adv-hybrid-zones', 'bio-adv-hox-genes', 'bio-adv-parsimony', 'bio-adv-three-domains', 'bio-adv-hiv-retrovirus', 'bio-adv-hgt-bacteria', 'bio-adv-leaf-cross', 'bio-adv-xylem-phloem', 'bio-adv-auxin-tropism', 'bio-adv-phytochrome', 'bio-adv-synapse-nt', 'bio-adv-bohr-shift', 'bio-adv-hpa-axis', 'bio-adv-mhc-compare', 'bio-adv-log-growth-rate', 'bio-adv-island-bio', 'bio-adv-carbon-flux', 'bio-adv-extinction-vortex']);
});

await test('biology tracks: every chapter title matches the required list', () => {
  const expected = {
    standard: ['Science of Biology, Microscopes & Lab Safety', 'Water, Carbon & the 4 Biomolecules', 'Prokaryotes, Eukaryotes & Organelles', 'Cell Membrane, Diffusion & Osmosis', 'ATP, Enzymes & Photosynthesis', 'Cellular Respiration & Fermentation', 'The Cell Cycle & Mitosis', 'Meiosis & Sexual Reproduction', 'Mendelian Genetics & Punnett Squares', 'DNA Structure, Replication & Protein Synthesis', 'Natural Selection & Evidence for Evolution', 'Classification, Taxonomy & Cladograms', 'Ecosystems, Food Webs & Energy Pyramids', 'Populations, Nutrient Cycles & Human Impact', 'Nervous, Circulatory & Respiratory Systems', 'Digestive, Endocrine & Immune Systems'],
    honors: ['Experimental Design, Microscopy & Water Chemistry', 'Macromolecule Structure & Enzyme Kinetics', 'Eukaryotic Organelles & Endosymbiotic Theory', 'Membrane Transport, Osmoregulation & Water Potential', 'Photosynthesis (Light Reactions & Calvin Cycle)', 'Cellular Respiration & Fermentation', 'Cell Cycle Control & Cancer Genetics', 'Meiosis, Genetic Variation & Chromosomal Disorders', 'Mendelian, Non-Mendelian & Chi-Square Genetics', 'DNA Structure & Replication Machinery', 'Transcription, RNA Processing & Translation', 'Gene Regulation, Epigenetics & Biotechnology', 'Natural Selection & Hardy-Weinberg Equilibrium', 'Evidence for Evolution & Speciation', 'Cladistics & Phylogenetic Trees', 'Viruses, Bacteria & Prokaryotic Diversity', 'Community Ecology & Energy Flow', 'Population Ecology, Cycles & Conservation', 'Nervous, Circulatory & Respiratory Integration', 'Endocrine Regulation & Adaptive Immunity'],
    advanced: ['Scientific Inquiry, Biostatistics & Water Chemistry', 'Macromolecular Architecture & Enzyme Kinetics', 'Compartmentalization & Eukaryotic Organelles', 'Membrane Biophysics, Osmoregulation & Water Potential', 'Reception & Signal Transduction Cascades', 'Homeostasis & Cellular Feedback Networks', 'Photosynthesis & Carbon Fixation Pathways', 'Cellular Respiration & Metabolic Regulation', 'Cell Division, Spindle Dynamics & Oncology', 'Meiosis, Recombination & Karyotypic Variation', 'Quantitative Mendelian Genetics & Chi-Square', 'Non-Nuclear Inheritance, X-Inactivation & Epigenetics', 'DNA Replication, Transcription & Translation Mechanics', 'Gene Regulation, Viruses & Biotechnology', 'Population Genetics & Hardy-Weinberg Analysis', 'Speciation, Hybrid Zones & Macroevolution', 'Cladistics, Maximum Parsimony & Phylogenomics', 'Virology & Prokaryotic Genetics', 'Plant Tissues, Xylem/Phloem & Water Transport', 'Plant Hormones, Tropisms & Photoperiodism', 'Neurobiology, Action Potentials & Sensory Systems', 'Endocrine Axes & Adaptive Immune Mechanics', 'Quantitative Population & Community Ecology', 'Biogeochemistry, Conservation Biology & Global Change']
  };
  const textbooks = { standard: bioStandardTextbook, honors: bioHonorsTextbook, advanced: bioAdvancedTextbook };
  for (const [track, textbook] of Object.entries(textbooks)) {
    const titles = textbook.units.flatMap((unit) => unit.chapters.map((chapter) => chapter.title));
    assert.deepEqual(titles, expected[track], `${track} chapter list must match exactly`);
  }
  assert.equal(bioHonorsTextbook.units.length, 10, 'honors has 10 units');
});

await test('biology tracks: every section meets its workedExamples and practiceProblems quotas', () => {
  const specs = {
    standard: { facts: [5, 5], formulas: [0, 5], vocab: [8, 18], examples: [1, 1], problems: [5, 5], allowedTypes: ['multiple_choice', 'short_answer'], allowedDiff: ['easy', 'medium'], requiredTypes: ['multiple_choice', 'short_answer'] },
    honors: { facts: [5, 5], formulas: [0, 3], vocab: [10, 18], examples: [1, 2], problems: [5, 5], allowedTypes: ['multiple_choice', 'calculation', 'short_answer'], allowedDiff: ['easy', 'medium', 'hard'], requiredTypes: ['multiple_choice', 'calculation', 'short_answer'] },
    advanced: { facts: [5, 5], formulas: [0, 4], vocab: [12, 18], examples: [2, 2], problems: [5, 5], allowedTypes: ['multiple_choice', 'calculation', 'short_answer', 'frq'], allowedDiff: ['easy', 'medium', 'hard'], requiredTypes: ['multiple_choice', 'calculation', 'frq'] }
  };
  const courses = Object.fromEntries(listTextbookCourses().filter((course) => course.subject === 'biology').map((course) => [course.courseId.replace('biology-', ''), course]));
  const frqCategories = new Set();
  for (const [track, spec] of Object.entries(specs)) {
    const rows = flattenSections(courses[track]);
    assert.equal(rows.length, { standard: 32, honors: 40, advanced: 48 }[track]);
    for (const { section } of rows) {
      const where = `${track} ${section.id}`;
      const checkRange = (value, [min, max], label) => {
        assert.ok(value >= min && value <= max, `${where} ${label} ${value} not in ${min}..${max}`);
      };
      checkRange(section.keyFacts.length, spec.facts, 'keyFacts');
      checkRange(section.formulas.length, spec.formulas, 'formulas');
      checkRange(section.vocab.length, spec.vocab, 'vocab');
      checkRange((section.workedExamples || []).length, spec.examples, 'workedExamples');
      checkRange((section.practiceProblems || []).length, spec.problems, 'practiceProblems');
      for (const example of section.workedExamples || []) {
        assert.match(example.id, new RegExp(`^ex-bio-${track}-\\d+-\\d+-\\d+$`), `${where} example id`);
        assert.ok(example.title && example.prompt && example.answer, `${where} example fields`);
        assert.ok(Array.isArray(example.steps) && example.steps.length >= 2, `${where} example steps`);
      }
      const types = new Set();
      for (const problem of section.practiceProblems || []) {
        assert.match(problem.id, new RegExp(`^pp-bio-${track}-\\d+-\\d+-\\d+$`), `${where} practice id`);
        assert.ok(spec.allowedTypes.includes(problem.type), `${where} type ${problem.type}`);
        assert.ok(spec.allowedDiff.includes(problem.difficulty), `${where} difficulty ${problem.difficulty}`);
        assert.ok(problem.prompt && problem.answer && problem.solution, `${where} problem fields`);
        types.add(problem.type);
        if (problem.type === 'multiple_choice') {
          assert.equal(problem.choices.length, 4, `${where} MC choices`);
          assert.match(problem.answer, /^[A-D]\)/, `${where} MC answer`);
          assert.ok(problem.choices.includes(problem.answer), `${where} MC answer in choices`);
        } else {
          assert.equal('choices' in problem, false, `${where} non-MC omits choices`);
        }
        if (problem.type === 'frq') {
          const match = problem.prompt.match(/FRQ — ([^:]+):/);
          assert.ok(match, `${where} FRQ label`);
          frqCategories.add(match[1]);
        }
      }
      for (const required of spec.requiredTypes) {
        assert.ok(types.has(required), `${where} missing problem type ${required}`);
      }
    }
  }
  assert.deepEqual([...frqCategories].sort(), ['Conceptual Analysis', 'Data Analysis', 'Experimental Design']);
});

await test('biology tracks: ACT prompt uses biology rigor and real practice problems', () => {
  const section = findTextbookSectionById(bioHonorsTextbook, 'sec-6-1');
  const prompt = buildQuestionsPrompt({ query: 'make 2 quiz questions', section, count: 2, subject: 'biology', textbook: bioHonorsTextbook });
  assert.ok(prompt.includes('Subject: biology'));
  assert.ok(prompt.includes('Track: honors'));
  assert.ok(prompt.includes('Real practice problems from this section'));
  assert.ok(prompt.includes('AP Biology'));
  assert.ok(prompt.includes('q-bio-sec-6-1-'));
});

await test('chemistry tracks: registry registers Standard, Honors, and Advanced with shared figures', () => {
  const courses = listTextbookCourses().filter((course) => course.subject === 'chemistry');
  assert.deepEqual(courses.map((course) => course.courseId), ['chemistry-standard', 'chemistry-honors', 'chemistry-advanced']);
  assert.deepEqual(courses.map((course) => course.label), ['Chemistry [Standard]', 'Chemistry [Honors]', 'Chemistry [Advanced]']);
  assert.equal(courses[0].textbook, chemStandardTextbook);
  assert.equal(courses[1].textbook, chemHonorsTextbook);
  assert.equal(courses[2].textbook, chemAdvancedTextbook);
  assert.equal(courses[0].figures, courses[1].figures, 'all tracks share science/chemistry/figures.js');
  assert.equal(courses[1].figures, courses[2].figures);
  assert.equal(typeof courses[0].renderFigure, 'function');
  assert.equal(courses[0].renderFigure('galvanic-cell-diagram'), courses[2].renderFigure('galvanic-cell-diagram'));
  assert.deepEqual(courses.map((course) => course.textbook.track), ['standard', 'honors', 'advanced']);
  assert.deepEqual(courses.map((course) => countChapters(course)), [16, 20, 24]);
  assert.equal(getTextbookCourse('chemistry', 'chemistry-honors').textbook, chemHonorsTextbook);
  assert.deepEqual(Object.keys(courses[0].figures), [
    'bohr-atom-model', 'periodic-table-trends', 'ionic-vs-covalent-bond', 'reaction-energy-diagram',
    'phase-change-heating-curve', 'ph-scale-crt', 'titration-curve', 'galvanic-cell-diagram',
    'chem-std-glassware', 'chem-std-matter-tree', 'chem-std-atomic-models', 'chem-std-bohr-atom',
    'chem-std-bohr-shells', 'chem-std-periodic-families', 'chem-std-ionic-transfer', 'chem-std-lewis-covalent',
    'chem-std-balance-scale', 'chem-std-reaction-types', 'chem-std-mole-map', 'chem-std-stoich-bridge',
    'chem-std-heating-curve', 'chem-std-gas-laws', 'chem-std-solubility-curve', 'chem-std-dilution',
    'chem-std-ph-scale', 'chem-std-energy-diagram', 'chem-std-calorimeter', 'chem-std-neutralization',
    'chem-hon-sigfigs', 'chem-hon-mass-spec', 'chem-hon-orbitals', 'chem-hon-ie-graph', 'chem-hon-resonance',
    'chem-hon-vsepr', 'chem-hon-imf', 'chem-hon-net-ionic', 'chem-hon-limiting', 'chem-hon-stoich-map',
    'chem-hon-dalton', 'chem-hon-maxwell', 'chem-hon-colligative', 'chem-hon-phase-diagram', 'chem-hon-heating-curve',
    'chem-hon-hess', 'chem-hon-catalyst', 'chem-hon-le-chatelier', 'chem-hon-titration', 'chem-hon-galvanic',
    'chem-hon-accuracy-precision', 'chem-hon-chromatography', 'chem-hon-em-spectrum', 'chem-hon-zeff-shielding', 'chem-hon-lattice-energy',
    'chem-hon-activity-series', 'chem-hon-ideal-real', 'chem-hon-solution-stoich', 'chem-hon-calorimetry', 'chem-hon-rate-orders',
    'chem-adv-uncertainty-prop',
    'chem-adv-calibration-curve',
    'chem-adv-distillation',
    'chem-adv-mass-spec-detail',
    'chem-adv-rydberg-levels',
    'chem-adv-quantum-boxes',
    'chem-adv-pes-spectrum',
    'chem-adv-zeff-trends',
    'chem-adv-born-haber',
    'chem-adv-nomenclature',
    'chem-adv-formal-charge',
    'chem-adv-hybridization',
    'chem-adv-imf-boiling',
    'chem-adv-vapor-pressure',
    'chem-adv-phase-compare',
    'chem-adv-solid-types',
    'chem-adv-solubility-net-ionic',
    'chem-adv-half-rxn',
    'chem-adv-combustion-train',
    'chem-adv-limiting-excess',
    'chem-adv-ideal-gas',
    'chem-adv-water-displacement',
    'chem-adv-maxwell-molar',
    'chem-adv-vdw-curves',
    'chem-adv-hydration-shells',
    'chem-adv-beers-law',
    'chem-adv-raoult',
    'chem-adv-osmosis',
    'chem-adv-bomb-cal',
    'chem-adv-enthalpy-level',
    'chem-adv-entropy-states',
    'chem-adv-gibbs-matrix',
    'chem-adv-initial-rates',
    'chem-adv-integrated-plots',
    'chem-adv-multistep-energy',
    'chem-adv-arrhenius-plot',
    'chem-adv-kp-kc',
    'chem-adv-ice-table',
    'chem-adv-ksp-precip',
    'chem-adv-common-ion',
    'chem-adv-autoionization-ice',
    'chem-adv-acid-strength',
    'chem-adv-buffer-zone',
    'chem-adv-weak-titration',
    'chem-adv-cell-notation',
    'chem-adv-electrolysis',
    'chem-adv-band-stability',
    'chem-adv-nuclear-binding'
  ]);
});

await test('chemistry tracks: every chapter title matches the required list', () => {
  const expected = {
    standard: [
      'Lab Safety, Measurement & Density',
      'Classification of Matter & Changes',
      'Atomic Models, Subatomic Particles & Isotopes',
      'Electron Shells, Families & Periodic Trends',
      'Ionic & Covalent Bonding Basics',
      'Chemical Formulas & Naming Compounds',
      'Writing & Balancing Chemical Equations',
      'The 5 Types of Chemical Reactions',
      'The Mole & Molar Mass',
      'Basic Mole Ratios & Mass-to-Mass Intro',
      'States, Kinetic Molecular Theory & Phase Changes',
      'Boyle\'s, Charles\'s, Gay-Lussac\'s & Combined Gas Law',
      'Solutes, Solvents & Solubility Curves',
      'Concentration & Basic Molarity',
      'Acids, Bases, pH Scale & Neutralization',
      'Endothermic vs. Exothermic Reactions'
    ],
    honors: [
      'Measurement, Dimensional Analysis & Uncertainty',
      'Classification of Matter & Separation Techniques',
      'Atomic Structure, Isotopes & Mass Spectrometry',
      'Light, Quantum Mechanics & Electron Configurations',
      'Periodic Trends & Effective Nuclear Charge',
      'Ionic, Covalent & Metallic Bonding',
      'Lewis Structures, Formal Charge & VSEPR Theory',
      'Molecular Polarity & Intermolecular Forces (IMFs)',
      'Chemical Reactions, Activity Series & Net Ionic Equations',
      'Empirical Formulas, Limiting Reactants & Percent Yield',
      'Gas Laws & Ideal Gas Behavior',
      'Kinetic Molecular Theory & Diffusion/Effusion',
      'Solution Stoichiometry & Concentration Units',
      'Colligative Properties & Vapor Pressure',
      'Calorimetry & Phase-Change Energy',
      'Reaction Enthalpy & Hess’s Law',
      'Collision Theory, Activation Energy & Reaction Rates',
      'Equilibrium Constants & Le Châtelier’s Principle',
      'Brønsted-Lowry Acids/Bases, pH Math & Titrations',
      'Oxidation-Reduction (Redox) Reactions'
    ],
    advanced: [
      'Analytical Measurement & Uncertainty Propagation',
      'Mixtures, Separation & Mass Spectrometry',
      'Light, Quantum Numbers & Electron Configurations',
      'Photoelectron Spectroscopy (PES) & Periodicity',
      'Ionic Lattice Energy, Bond Energy & Naming',
      'Lewis Theory, VSEPR, Hybridization & σ/π Bonds',
      'Intermolecular Forces & Surface Properties',
      'Phase Diagrams & Classification of Solids',
      'Complex Reactions, Net Ionic & Oxidation States',
      'Combustion Analysis, Hydrates & Multi-Step Stoichiometry',
      'Gas Laws, Partial Pressures & Gas Stoichiometry',
      'Kinetic Molecular Theory, Effusion & Real Gases',
      'Solution Thermodynamics, Molarity & Beer-Lambert Law',
      'Raoult’s Law, Osmotic Pressure & Colligative Properties',
      'Calorimetry, Hess’s Law & Standard Enthalpies',
      'Entropy, Gibbs Free Energy & Thermodynamic Coupling',
      'Differential Rate Laws & Integrated Rate Laws',
      'Reaction Mechanisms & Arrhenius Equation',
      'Equilibrium Constants, Q & ICE Table Solving',
      'Solubility Equilibria (Ksp) & Common Ion Effect',
      'Weak Acids/Bases, K_a, K_b & Polyprotic Acids',
      'Buffers, Henderson-Hasselbalch & Titration Curves',
      'Galvanic/Electrolytic Cells, Nernst & Faraday’s Law',
      'Nuclear Decay, Half-Life & Binding Energy'
    ]
  };
  const textbooks = { standard: chemStandardTextbook, honors: chemHonorsTextbook, advanced: chemAdvancedTextbook };
  for (const [track, textbook] of Object.entries(textbooks)) {
    const titles = textbook.units.flatMap((unit) => unit.chapters.map((chapter) => chapter.title));
    assert.deepEqual(titles, expected[track], `${track} chapter list must match exactly`);
  }
  assert.deepEqual(chemHonorsTextbook.units.map((unit) => unit.title), [
    'Unit 1: Matter, Measurement & Error Analysis',
    'Unit 2: Atomic Structure & Quantum Theory',
    'Unit 3: Periodic Trends & Chemical Bonding',
    'Unit 4: Molecular Geometry (VSEPR) & Intermolecular Forces',
    'Unit 5: Chemical Reactions & Full Stoichiometry',
    'Unit 6: Gases & Kinetic Molecular Theory',
    'Unit 7: Solutions & Colligative Properties',
    'Unit 8: Thermochemistry & Heat Transfer',
    'Unit 9: Kinetics & Chemical Equilibrium',
    'Unit 10: Acids, Bases & Redox (Intro)'
  ], 'honors unit titles must match the required 10 units');
});

await test('chemistry tracks: every section meets its workedExamples and practiceProblems quotas', () => {
  const specs = {
    standard: { facts: [5, 5], formulas: [0, 10], vocab: [4, 7], examples: [1, 2], problems: [5, 5], allowedTypes: ['multiple_choice', 'short_answer'], allowedDiff: ['easy', 'medium'], requiredTypes: ['multiple_choice', 'short_answer'] },
    honors: { facts: [5, 5], formulas: [0, 10], vocab: [4, 10], examples: [1, 2], problems: [5, 5], allowedTypes: ['multiple_choice', 'calculation', 'short_answer'], allowedDiff: ['easy', 'medium', 'hard'], requiredTypes: ['multiple_choice', 'calculation', 'short_answer'] },
    advanced: { facts: [4, 5], formulas: [0, 10], vocab: [4, 12], examples: [2, 2], problems: [4, 5], allowedTypes: ['multiple_choice', 'calculation', 'short_answer'], allowedDiff: ['easy', 'medium', 'hard'], requiredTypes: ['multiple_choice', 'calculation', 'short_answer'] }
  };
  const courses = Object.fromEntries(listTextbookCourses().filter((course) => course.subject === 'chemistry').map((course) => [course.courseId.replace('chemistry-', ''), course]));
  const frqCategories = new Set();
  for (const [track, spec] of Object.entries(specs)) {
    const rows = flattenSections(courses[track]);
    assert.equal(rows.length, { standard: 34, honors: 41, advanced: 48 }[track]);
    for (const { section } of rows) {
      const where = `${track} ${section.id}`;
      const checkRange = (value, [min, max], label) => {
        assert.ok(value >= min && value <= max, `${where} ${label} ${value} not in ${min}..${max}`);
      };
      checkRange(section.keyFacts.length, spec.facts, 'keyFacts');
      checkRange(section.formulas.length, spec.formulas, 'formulas');
      checkRange(section.vocab.length, spec.vocab, 'vocab');
      checkRange((section.workedExamples || []).length, spec.examples, 'workedExamples');
      checkRange((section.practiceProblems || []).length, spec.problems, 'practiceProblems');
      for (const example of section.workedExamples || []) {
        assert.match(example.id, new RegExp(`^ex-chem-${track}-\\d+-\\d+-\\d+$`), `${where} example id`);
        assert.ok(example.title && example.prompt && example.answer, `${where} example fields`);
        assert.ok(Array.isArray(example.steps) && example.steps.length >= 2, `${where} example steps`);
      }
      const types = new Set();
      for (const problem of section.practiceProblems || []) {
        assert.match(problem.id, new RegExp(`^pp-chem-${track}-\\d+-\\d+-\\d+$`), `${where} practice id`);
        assert.ok(spec.allowedTypes.includes(problem.type), `${where} type ${problem.type}`);
        assert.ok(spec.allowedDiff.includes(problem.difficulty), `${where} difficulty ${problem.difficulty}`);
        assert.ok(problem.prompt && problem.answer && problem.solution, `${where} problem fields`);
        types.add(problem.type);
        if (problem.type === 'multiple_choice') {
          assert.equal(problem.choices.length, 4, `${where} MC choices`);
          assert.match(problem.answer, /^[A-D]\)/, `${where} MC answer`);
          assert.ok(problem.choices.includes(problem.answer), `${where} MC answer in choices`);
        } else {
          assert.equal('choices' in problem, false, `${where} non-MC omits choices`);
        }
        if (problem.type === 'frq') {
          const match = problem.prompt.match(/FRQ — ([^:]+):/);
          assert.ok(match, `${where} FRQ label`);
          frqCategories.add(match[1]);
        }
      }
      for (const required of spec.requiredTypes) {
        assert.ok(types.has(required), `${where} missing problem type ${required}`);
      }
    }
  }
  assert.deepEqual([...frqCategories].sort(), []);
});

await test('chemistry tracks: ACT prompt uses chemistry rigor, q-chem ids, and real practice problems', () => {
  const section = findTextbookSectionById(chemHonorsTextbook, 'sec-1-1');
  const prompt = buildQuestionsPrompt({ query: 'make 2 quiz questions', section, count: 2, subject: 'chemistry', textbook: chemHonorsTextbook });
  assert.ok(prompt.includes('Subject: chemistry'));
  assert.ok(prompt.includes('Track: honors'));
  assert.ok(prompt.includes('Real practice problems from this section'));
  assert.ok(prompt.includes('AP Chemistry'));
  assert.ok(prompt.includes('q-chem-sec-1-1-'));
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
