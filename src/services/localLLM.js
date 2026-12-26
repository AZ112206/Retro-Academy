// localLLM.js — the unified OPTIONAL local AI engine (Ollama). The game
// stays 100% playable offline: every generate call resolves instantly to its
// fallback unless the player explicitly flips `AI: LOCAL` in the HUD and
// Ollama is actually running on :11434. Pure state + tiny observer for HUD
// pill; timeouts everywhere so a dead server can never hang gameplay.

const AI_MODE_KEY = 'retro-console:aimode';
export const AI_MODES = ['local', 'offline'];
export const DEFAULT_OLLAMA_BASE = 'http://localhost:11434';
export const DEFAULT_LOCAL_MODEL = 'qwen3.5:4b';
// Dedicated model for ASK THE BOOK (textbookAgent) and bookAssessmentAgent. Other agents keep DEFAULT_LOCAL_MODEL.
export const TEXTBOOK_AGENT_MODEL = 'qwen3.5:4b';
const STATUS_TIMEOUT_MS = 1500;
let GENERATE_TIMEOUT_MS = 180000; // full quiz generation on a local 4B model breathes here

let baseURL = DEFAULT_OLLAMA_BASE;
let model = DEFAULT_LOCAL_MODEL;
let mode = readStoredMode();
const listeners = new Set();
let statusCache = null; // { at, online, model, models }

function readStoredMode() {
  // Local AI is always on by default - the offline toggle was removed.
  return 'local';
}

function storeMode(next) {
  try {
    window.localStorage?.setItem(AI_MODE_KEY, next);
  } catch { /* blocked storage — session-only mode */ }
}

/** Current engine mode: 'local' (Ollama) | 'offline' (deterministic builders). */
export function getAIMode() {
  return mode;
}

export function setAIMode(next) {
  mode = AI_MODES.includes(next) ? next : 'offline';
  storeMode(mode);
  statusCache = null;
  listeners.forEach((listener) => {
    try { listener(mode); } catch { /* listeners never break the engine */ }
  });
  return mode;
}

/** HUD pill subscription. Returns the unsubscribe fn. */
export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setLocalModel(next) {
  model = String(next || DEFAULT_LOCAL_MODEL).trim() || DEFAULT_LOCAL_MODEL;
  statusCache = null;
}

export function getLocalModel() {
  return model;
}

export function setBaseURL(next) {
  baseURL = String(next || DEFAULT_OLLAMA_BASE).replace(/\/$/, '') || DEFAULT_OLLAMA_BASE;
  statusCache = null;
}

export function getBaseURL() {
  return baseURL;
}

/** Quick health check: GET /api/tags (~1.5s timeout). */
export async function checkLocalLLMStatus() {
  const fresh = statusCache && (Date.now() - statusCache.at) < 5000;
  if (fresh) return statusCache;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), STATUS_TIMEOUT_MS) : null;
  try {
    const response = await fetch(`${baseURL}/api/tags`, {
      method: 'GET',
      signal: controller?.signal
    });
    if (!response.ok) throw new Error('bad status');
    const data = await response.json();
    const installed = (data?.models || []).map((entry) => entry?.name).filter(Boolean);
    statusCache = { at: Date.now(), online: true, model, models: installed };
    return statusCache;
  } catch {
    statusCache = { at: Date.now(), online: false, model, models: [] };
    return statusCache;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/** Best-effort warm-up: pre-load the model into memory so the first real request
 *  is instant. Fire-and-forget - never throws and never blocks gameplay. */
export async function warmUpModel() {
  if (mode !== 'local') return;
  try {
    await fetch(`${baseURL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        stream: false,
        keep_alive: '1h',
        messages: [{ role: 'user', content: 'Say ok.' }]
      })
    });
  } catch { /* warm-up is best-effort */ }
}

function resolveFallback(fallback) {
  return typeof fallback === 'function' ? fallback() : fallback;
}

/** Granular local-only call. Throws nothing: returns `{ ok, text | reason }` so
 *  callers (e.g. the emailAgent) can tell "Ollama unreachable" from "empty output"
 *  and surface a retryable error instead of silently degrading. */
async function chatResult({ system, prompt, temperature = 0.7, json = false, timeoutMs = null, signal = null, model: overrideModel = null, think = undefined }) {
  if (mode !== 'local') return { ok: false, reason: 'not_local' };
  if (signal?.aborted) return { ok: false, reason: 'aborted' };
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs ?? GENERATE_TIMEOUT_MS) : null;
  const onAbort = () => { if (controller) controller.abort(); };
  if (signal && controller) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', onAbort, { once: true });
  }
  try {
    const response = await fetch(`${baseURL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller?.signal,
      body: JSON.stringify({
        model: String(overrideModel || model).trim() || model,
        stream: false,
        keep_alive: '1h',
        format: json ? 'json' : undefined,
        ...(think !== undefined ? { think: Boolean(think) } : {}),
        options: { temperature, think: false },
        messages: [
          ...(system ? [{ role: 'system', content: system }] : []),
          { role: 'user', content: prompt }
        ]
      })
    });
    if (!response.ok) {
      let bodyText = '';
      try { bodyText = await response.text(); } catch { /* ignore */ }
      if (/not found/i.test(bodyText) || response.status === 404) return { ok: false, reason: 'model_not_found' };
      return { ok: false, reason: 'unreachable' };
    }
    const data = await response.json();
    const text = String(data?.message?.content || '').trim();
    if (!text) return { ok: false, reason: 'empty' };
    return { ok: true, text };
  } catch (error) {
    if (error && error.name === 'AbortError') return { ok: false, reason: signal?.aborted ? 'aborted' : 'timeout' };
    return { ok: false, reason: 'unreachable' };
  } finally {
    if (timer) clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onAbort);
  }
}

/** Local-only chat call. Throws nothing: null on any failure. */
async function chat(options) {
  const result = await chatResult(options);
  return result.ok ? result.text : null;
}

/** Granular generation used by agents that must distinguish reachability from a
 *  malformed/empty reply. Returns `{ ok: true, text }` or `{ ok: false, reason }`
 *  where reason ∈ not_local | unreachable | timeout | empty. `timeoutMs` lets a
 *  caller (e.g. the 4B email agent) ask for extra headroom without disturbing the
 *  shared default. */
export async function generateRaw({ system = '', prompt = '', temperature = 0.7, json = false, timeoutMs = null, signal = null, model = null, think = undefined, maxTokens = null } = {}) {
  // Electron / embedded runtime: route through the native node-llama-cpp bridge
  // exposed by the preload script instead of fetching Ollama on localhost.
  if (typeof window !== 'undefined' && window.localAI?.isAvailable) {
    console.log('[localLLM] route: embedded');
    try {
      const res = await window.localAI.generateRaw({
        system,
        prompt,
        temperature,
        json,
        maxTokens,
        timeoutMs
      });
      console.log(`[localLLM] raw.ok=${res?.ok} raw.reason=${res?.reason} raw.error=${res?.error}`);
      if (res && typeof res === 'object') {
        if (res.ok) return { ok: true, text: String(res.text ?? ''), error: res.error };
        const reason = res.reason || (res.error ? String(res.error) : 'unreachable');
        // Preserve the special reasons the agents rely on.
        if (reason === 'model_not_found' || reason === 'timeout' || reason === 'empty' || reason === 'aborted' || reason === 'not_local') {
          return { ok: false, reason, error: res.error };
        }
        // Map embedded error strings to a known reason when possible.
        const lower = String(res.error || res.reason || '').toLowerCase();
        if (lower.includes('not found')) return { ok: false, reason: 'model_not_found', error: res.error };
        if (lower.includes('timeout')) return { ok: false, reason: 'timeout', error: res.error };
        if (lower.includes('empty')) return { ok: false, reason: 'empty', error: res.error };
        // Never collapse an embedded failure to 'unreachable' without the real reason/error.
        return { ok: false, reason: reason || 'unreachable', error: res.error || res.reason };
      }
      return { ok: false, reason: 'unreachable', error: 'empty response from embedded runtime' };
    } catch (error) {
      console.error('[localLLM] embedded error:', error);
      return { ok: false, reason: 'unreachable', error: String(error?.message || error) };
    }
  }
  console.log('[localLLM] route: ollama');
  const ollamaResult = await chatResult({ system, prompt, temperature, json, timeoutMs, signal, model, think });
  console.log(`[localLLM] raw.ok=${ollamaResult?.ok} raw.reason=${ollamaResult?.reason} raw.error=${ollamaResult?.error}`);
  return ollamaResult;
}

/** Plain text generation. Offline/not-running/timeout → `fallback` immediately. */
export async function generateText({ system = '', prompt = '', temperature = 0.7, fallback = null } = {}) {
  if (mode !== 'local') return resolveFallback(fallback);
  const text = await chat({ system, prompt, temperature, json: false });
  return text ?? resolveFallback(fallback);
}

/** Strict JSON generation (`format: 'json'`), parsed safely. */
export async function generateJSON({ system = '', prompt = '', temperature = 0.7, fallback = null } = {}) {
  if (mode !== 'local') return resolveFallback(fallback);
  const text = await chat({ system, prompt, temperature, json: true });
  if (!text) return resolveFallback(fallback);
  try {
    return JSON.parse(stripCodeFences(text));
  } catch {
    return resolveFallback(fallback);
  }
}

/** Strip markdown code fences and any surrounding prose, leaving the JSON payload. */
export function stripCodeFences(text) {
  const raw = String(text ?? '').trim();
  let s = raw.replace(/```(?:json)?/gi, '').trim();
  const firstObj = s.indexOf('{');
  const firstArr = s.indexOf('[');
  let start = -1;
  if (firstObj === -1) start = firstArr;
  else if (firstArr === -1) start = firstObj;
  else start = Math.min(firstObj, firstArr);
  if (start === -1) return s;
  const openChar = s[start];
  const closeChar = openChar === '{' ? '}' : ']';
  const last = s.lastIndexOf(closeChar);
  if (last === -1 || last < start) return s;
  return s.slice(start, last + 1).trim();
}

/** Test/ops hook: drop the status cache between stubs. */
export function clearStatusCache() {
  statusCache = null;
}

/** Hook for tests/ops: override the generate timeout. */
export function setGenerateTimeout(ms) {
  GENERATE_TIMEOUT_MS = Math.max(50, Number(ms) || 20000);
}
