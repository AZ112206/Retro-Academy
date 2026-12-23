// validator.js — the classroomAgent's strict output contract. Pure + dependency-free
// (importable from node tests and the browser). Every AI output is normalized here
// so a hallucinated field can never leak into the live classroom: bubbles/replies
// are trimmed and length-capped, feelings are one of seven buckets, and every
// meterDelta entry is clamped to -6..+6.

export const METER_KEYS = ['focus', 'noise', 'morale', 'trust', 'panic'];
export const METER_CLAMP = 6;
export const FEELINGS = ['focused', 'confused', 'annoyed', 'hyped', 'bored', 'nervous', 'skeptical'];

// Error reasons the agent surfaces to the UI as a subtle notice.
export const ERROR_REASONS = ['not_local', 'unreachable', 'timeout', 'malformed', 'empty', 'busy'];

const clampInt = (value, min, max, fallback = 0) => {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
};

/** Strip markdown code fences the model may wrap around JSON. */
export function stripCodeFences(text) {
  return String(text ?? '').replace(/```json/gi, '').replace(/```/g, '').trim();
}

/** Parse a raw model text reply into an object, or null when it is not JSON. */
export function parseJSONReply(text) {
  try {
    const parsed = JSON.parse(stripCodeFences(text));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function normalizeFeeling(value, fallback = 'focused') {
  const v = String(value || '').trim().toLowerCase();
  return FEELINGS.includes(v) ? v : fallback;
}

export function normalizeMeterDelta(delta) {
  const src = delta && typeof delta === 'object' ? delta : {};
  const out = {};
  METER_KEYS.forEach((key) => { out[key] = clampInt(src[key], -METER_CLAMP, METER_CLAMP, 0); });
  return out;
}

// Normalizes a class-wide reaction payload (whiteboard / classPrompt / handOut).
// Returns null when there is no usable student reaction (callers show a notice).
export function sanitizeClassReaction(raw, options = {}) {
  const source = typeof raw === 'string' ? parseJSONReply(raw) : raw;
  if (!source || typeof source !== 'object') return null;
  const allowedIds = Array.isArray(options.allowedIds) && options.allowedIds.length
    ? new Set(options.allowedIds.map((id) => String(id)))
    : null;
  const list = Array.isArray(source.reactions) ? source.reactions : [];
  const seen = new Set();
  const reactions = [];
  list.forEach((entry) => {
    if (!entry || typeof entry !== 'object') return;
    const studentId = String(entry.studentId ?? '').trim();
    const bubble = String(entry.bubble ?? '').trim();
    if (!studentId || !bubble) return;
    if (allowedIds && !allowedIds.has(studentId)) return;
    if (seen.has(studentId)) return;
    seen.add(studentId);
    reactions.push({
      studentId,
      bubble: bubble.slice(0, 160),
      feeling: normalizeFeeling(entry.feeling)
    });
  });
  if (!reactions.length) return null;
  return {
    reactions: reactions.slice(0, 6),
    meterDelta: normalizeMeterDelta(source.meterDelta)
  };
}

// Normalizes an individual student reply payload. `reply` is the one required field.
export function sanitizeStudentReply(raw) {
  const source = typeof raw === 'string' ? parseJSONReply(raw) : raw;
  if (!source || typeof source !== 'object') return null;
  const reply = String(source.reply ?? '').trim();
  if (!reply) return null;
  return {
    reply: reply.slice(0, 280),
    feeling: normalizeFeeling(source.feeling),
    meterDelta: normalizeMeterDelta(source.meterDelta)
  };
}

export function errorState(reason) {
  return { ok: false, error: ERROR_REASONS.includes(reason) ? reason : 'malformed' };
}
