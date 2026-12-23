// index.js — public entry point for the classroomAgent. Drives live classroom
// reactions (whiteboard edits, class prompts, student replies, hand-out
// perception) through the single shared Ollama client (localLLM.js). There are
// NO hardcoded sample/placeholder reactions here: when Ollama is unreachable,
// times out, or returns malformed JSON, the caller gets a structured
// { ok: false, error } so the UI can show a clean notice instead of fake filler.

import { getAIMode, getLocalModel, generateRaw } from '../../localLLM.js';
import {
  systemPrompt,
  buildWhiteboardPrompt,
  buildClassPromptPrompt,
  buildStudentMessagePrompt,
  buildHandOutPrompt,
  buildDriftPrompt
} from './prompts.js';
import { parseJSONReply, sanitizeClassReaction, sanitizeStudentReply, errorState } from './validator.js';

const CLASSROOM_TIMEOUT_MS = 25000;

// One in-flight call per trigger: spam clicks / rapid board edits and the
// resulting duplicate requests are ignored while a call is still running.
const inflight = new Set();

/** Human label shown by the UI for any retryable Ollama failure. */
export function errorLabel(reason = 'unreachable') {
  if (reason === 'busy') return '';
  if (reason === 'not_local') return 'AI: OFFLINE — deterministic reactions';
  return `Classroom AI unavailable (${getLocalModel()}) - check Ollama`;
}

/** Test/ops hook: drop any stale in-flight locks. */
export function clearInflight() {
  inflight.clear();
}

function allowedIdsFrom(students) {
  const ids = (Array.isArray(students) ? students : [])
    .map((student) => String(student?.id ?? '').trim())
    .filter(Boolean);
  return ids.length ? ids : null;
}

async function runClassWide(key, { prompt, temperature = 0.85, students = [] }) {
  if (getAIMode() !== 'local') return errorState('not_local');
  const allowedIds = allowedIdsFrom(students);
  if (!allowedIds) return errorState('empty');
  if (inflight.has(key)) return { ok: false, error: 'busy', busy: true };
  inflight.add(key);
  try {
    const raw = await generateRaw({
      system: systemPrompt(),
      prompt,
      temperature,
      json: true,
      timeoutMs: CLASSROOM_TIMEOUT_MS
    });
    if (!raw.ok) return errorState(raw.reason);
    const parsed = parseJSONReply(raw.text);
    if (!parsed) return errorState('malformed');
    const clean = sanitizeClassReaction(parsed, { allowedIds });
    if (!clean) return errorState('malformed');
    return { ok: true, ...clean };
  } finally {
    inflight.delete(key);
  }
}

/** Whiteboard write/update → 2-3 students react to what is on the board now. */
export async function reactToWhiteboard({ boardText = '', previousBoardText = '', students = [], periodInfo = {}, meters = {} } = {}) {
  return runClassWide('whiteboard', {
    prompt: buildWhiteboardPrompt({ boardText, previousBoardText, students, periodInfo, meters }),
    students
  });
}

/** Class-wide announcement / command → 3-4 students react differently. */
export async function reactToClassPrompt({ promptText = '', boardText = '', students = [], periodInfo = {}, meters = {} } = {}) {
  return runClassWide('classPrompt', {
    prompt: buildClassPromptPrompt({ promptText, boardText, students, periodInfo, meters }),
    students
  });
}

/** Live room drift → 1-2 drifted students get a thought bubble tied to the board. */
export async function reactToRoomDrift({ boardText = '', students = [], drifted = [], periodInfo = {}, meters = {} } = {}) {
  const changed = (Array.isArray(drifted) ? drifted : []).filter((entry) => entry && entry.id);
  if (!changed.length) return errorState('empty');
  return runClassWide('drift', {
    prompt: buildDriftPrompt({ boardText, students, drifted: changed, periodInfo, meters }),
    students: changed
  });
}

/** Hand out from the desk queue → students react to the assignment vs. the board. */
export async function reactToHandOut({ assignment = null, boardText = '', students = [], periodInfo = {}, meters = {} } = {}) {
  return runClassWide('handOut', {
    prompt: buildHandOutPrompt({ assignment, boardText, students, periodInfo, meters }),
    students
  });
}

/** Individual student typed message → one in-character reply + feeling. */
export async function reactToStudentMessage({ student = null, messageText = '', boardText = '', periodInfo = {}, meters = {} } = {}) {
  if (getAIMode() !== 'local') return errorState('not_local');
  if (!student || !String(student?.id ?? '').trim()) return errorState('malformed');
  const key = `studentMessage:${student.id}`;
  if (inflight.has(key)) return { ok: false, error: 'busy', busy: true };
  inflight.add(key);
  try {
    const raw = await generateRaw({
      system: systemPrompt(),
      prompt: buildStudentMessagePrompt({ student, messageText, boardText, periodInfo, meters }),
      temperature: 0.85,
      json: true,
      timeoutMs: CLASSROOM_TIMEOUT_MS
    });
    if (!raw.ok) return errorState(raw.reason);
    const parsed = parseJSONReply(raw.text);
    if (!parsed) return errorState('malformed');
    const clean = sanitizeStudentReply(parsed);
    if (!clean) return errorState('malformed');
    return { ok: true, ...clean };
  } finally {
    inflight.delete(key);
  }
}
