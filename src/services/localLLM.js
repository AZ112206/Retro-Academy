// localLLM.js — the unified OPTIONAL local AI engine (Ollama). The game
// stays 100% playable offline: every generate call resolves instantly to its
// fallback unless the player explicitly flips `AI: LOCAL` in the HUD and
// Ollama is actually running on :11434. Pure state + tiny observer for HUD
// pill; timeouts everywhere so a dead server can never hang gameplay.

const AI_MODE_KEY = 'retro-console:aimode';
export const AI_MODES = ['local', 'offline'];
export const DEFAULT_OLLAMA_BASE = 'http://localhost:11434';
export const DEFAULT_LOCAL_MODEL = 'qwen3.5:4b';
const STATUS_TIMEOUT_MS = 1500;
let GENERATE_TIMEOUT_MS = 45000; // full quiz generation on a local 4B model breathes here

let baseURL = DEFAULT_OLLAMA_BASE;
let model = DEFAULT_LOCAL_MODEL;
let mode = readStoredMode();
const listeners = new Set();
let statusCache = null; // { at, online, model, models }

function readStoredMode() {
  try {
    const stored = String(window.localStorage?.getItem(AI_MODE_KEY) || '').toLowerCase();
    return AI_MODES.includes(stored) ? stored : 'offline';
  } catch {
    return 'offline'; // node tests / blocked storage default offline
  }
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

function resolveFallback(fallback) {
  return typeof fallback === 'function' ? fallback() : fallback;
}

/** Local-only chat call. Throws nothing: null on any failure. */
async function chat({ system, prompt, temperature = 0.7, json = false }) {
  if (mode !== 'local') return null;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), GENERATE_TIMEOUT_MS) : null;
  try {
    const response = await fetch(`${baseURL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller?.signal,
      body: JSON.stringify({
        model,
        stream: false,
        format: json ? 'json' : undefined,
        options: { temperature },
        messages: [
          ...(system ? [{ role: 'system', content: system }] : []),
          { role: 'user', content: prompt }
        ]
      })
    });
    if (!response.ok) return null;
    const data = await response.json();
    return String(data?.message?.content || '').trim() || null;
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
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

/** Same fence stripping the Gemini client uses. */
export function stripCodeFences(text) {
  return String(text ?? '').replace(/```json/gi, '').replace(/```/g, '').trim();
}

/** Test/ops hook: drop the status cache between stubs. */
export function clearStatusCache() {
  statusCache = null;
}

/** Hook for tests/ops: override the generate timeout. */
export function setGenerateTimeout(ms) {
  GENERATE_TIMEOUT_MS = Math.max(50, Number(ms) || 20000);
}
