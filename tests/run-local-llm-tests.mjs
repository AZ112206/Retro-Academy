// run-local-llm-tests.mjs — dependency-free tests for the unified OPTIONAL
// local AI engine (localLLM.js): mode persistence + observers, instant
// fallback when offline, malformed/timeout fallbacks, status probe, and the
// classroom delta clamp. `fetch` is stubbed globally — no network is touched.

import assert from 'node:assert/strict';
import {
  getAIMode, setAIMode, subscribe, generateText, generateJSON,
  getLocalModel, setLocalModel, clearStatusCache, checkLocalLLMStatus,
  setGenerateTimeout, setBaseURL, getBaseURL
} from '../src/services/localLLM.js';
import { clampDelta } from '../src/Game play/High School game play/Classroom/aiReactions.js';

let passed = 0;
let failed = 0;
const failures = [];

const tests = [];
function test(name, run) {
  tests.push({ name, run });
}

async function main() {
  for (const { name, run } of tests) {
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
  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}


const reset = () => {
  setAIMode('offline');
  setBaseURL('http://localhost:11434');
  setLocalModel('qwen2.5:3b');
  clearStatusCache();
  setGenerateTimeout(20000);
};
const withFetch = async (stub, run) => {
  const real = globalThis.fetch;
  let calls = 0;
  const last = () => calls;
  globalThis.fetch = (...args) => { calls += 1; return stub(...args); };
  try {
    return { result: await run(), calls: last() };
  } finally {
    globalThis.fetch = real;
  }
};
const chatResponse = (content) => ({
  ok: true,
  json: async () => ({ message: { content } })
});

// ---------------------------------------------------------------------------

test('mode setter persists + notifies observers (reset sets offline as a fixture)', () => {
  reset();
  assert.equal(getAIMode(), 'offline');
  const seen = [];
  const off = subscribe((mode) => seen.push(mode));
  setAIMode('local');
  assert.equal(getAIMode(), 'local');
  setAIMode('offline');
  assert.deepEqual(seen, ['local', 'offline'], 'observer sees every flip');
  off();
  setAIMode('local');
  assert.equal(seen.length, 2, 'unsubscribed listeners stop firing');
  setAIMode('offline');
});

test('generateText/JSON fall back INSTANTLY in offline mode — zero fetches', async () => {
  reset();
  setAIMode('offline');
  const { result, calls } = await withFetch(async () => 'should never run', async () => ({
    text: await generateText({ prompt: 'x', fallback: 'OFFLINE-TEXT' }),
    json: await generateJSON({ prompt: 'x', fallback: { offline: true } })
  }));
  assert.equal(result.text, 'OFFLINE-TEXT');
  assert.deepEqual(result.json, { offline: true });
  assert.equal(calls, 0, 'offline mode never touches the network');
});

test('LOCAL mode routes to /api/chat and returns the model text', async () => {
  reset();
  setAIMode('local');
  const { result } = await withFetch(async () => chatResponse('Hello from qwen'), async () => (
    generateText({ prompt: 'say hi', fallback: 'FALLBACK' })
  ));
  assert.equal(result, 'Hello from qwen');
  assert.equal(getLocalModel(), 'qwen2.5:3b', 'default model is qwen2.5:3b');
});

test('LOCAL mode parses strict JSON and falls back on malformed output', async () => {
  reset();
  setAIMode('local');
  const good = await withFetch(async () => chatResponse('{"comments":["nice"] }'), async () => (
    generateJSON({ prompt: 'x', fallback: null })
  ));
  assert.deepEqual(good.result, { comments: ['nice'] });

  const bad = await withFetch(async () => chatResponse('i dunno, prose?'), async () => (
    generateJSON({ prompt: 'x', fallback: () => ({ fellBack: true }) })
  ));
  assert.deepEqual(bad.result, { fellBack: true }, 'malformed JSON = lazy fallback');
  assert.ok(bad.calls > 0);
});

test('a hung Ollama never hangs the game — generate falls back on timeout', async () => {
  reset();
  setAIMode('local');
  setGenerateTimeout(80); // fast test timeout
  const hung = () => new Promise(() => {});
  const started = Date.now();
  const { result } = await withFetch(async () => hung, async () => (
    generateText({ prompt: 'x', fallback: 'TIMED-OUT-FALLBACK' })
  ));
  const took = Date.now() - started;
  assert.equal(result, 'TIMED-OUT-FALLBACK');
  assert.ok(took < 2000, `timeout kept gameplay fast (took ${took}ms)`);
});

test('checkLocalLLMStatus probes /api/tags with a short timeout', async () => {
  reset();
  const online = await withFetch(async () => ({ ok: true, json: async () => ({ models: [{ name: 'qwen2.5:3b' }] }) }), async () => (
    checkLocalLLMStatus()
  ));
  assert.equal(online.result.online, true);
  assert.ok(online.result.models.includes('qwen2.5:3b'));

  clearStatusCache();
  const offline = await withFetch(async () => { throw new Error('ECONNREFUSED'); }, async () => (
    checkLocalLLMStatus()
  ));
  assert.equal(offline.result.online, false);
  // a dead server never flips the mode by itself
  assert.equal(getAIMode(), 'offline');
});

test('clampDelta keeps AI meter effects in the safe -8..+8 band', () => {
  assert.deepEqual(clampDelta({ focus: 12, noise: -99, morale: 3, trust: 'nonsense', panic: undefined }), {
    focus: 8, noise: -8, morale: 3, trust: 0, panic: 0
  });
});

test('model + base URL are configurable', () => {
  reset();
  setLocalModel('llama3.1:8b');
  assert.equal(getLocalModel(), 'llama3.1:8b');
  setBaseURL('http://192.168.1.50:11434');
  assert.equal(getBaseURL(), 'http://192.168.1.50:11434');
});

main();
