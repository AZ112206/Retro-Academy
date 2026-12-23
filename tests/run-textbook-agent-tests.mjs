// run-textbook-agent-tests.mjs — dependency-free tests for the textbookAgent:
// validator.js (LLM JSON contract, hallucinated-id rejection, keyword fallback),
// prompts.js (compact real-section index injection), and index.js on a stubbed
// Ollama endpoint. No real network is touched.

import assert from 'node:assert/strict';
import physicsTextbook from '../src/Game play/High School game play/Main console/studio/textbooks/science/physics/textbook.json' with { type: 'json' };
import {
  buildSectionIndex, parseJSONReply, sanitizeSectionMatch, keywordSectionMatch, emptyMatch
} from '../src/services/agents/textbookAgent/validator.js';
import { systemPrompt, buildSearchPrompt, formatSectionLine } from '../src/services/agents/textbookAgent/prompts.js';
import { findTextbookSection } from '../src/services/agents/textbookAgent/index.js';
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

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
