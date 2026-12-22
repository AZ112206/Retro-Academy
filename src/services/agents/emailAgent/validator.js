// validator.js — the emailAgent's strict output contract. Pure + dependency-free
// (importable from node tests and the browser). Every AI output is normalized
// here so a hallucinated field can never leak into the inbox: subject/body are
// trimmed and length-capped, senderType is one of the five buckets, urgency is
// one of low/normal/urgent, and every meterDelta entry is clamped to -8..+8.

export const SENDER_TYPES = ['ADMIN', 'PARENT', 'STUDENT', 'STAFF', 'SUPPORT'];
export const URGENCY_LEVELS = ['low', 'normal', 'urgent'];
export const METER_KEYS = ['admin', 'dept', 'sanity', 'morale', 'trust'];
export const METER_CLAMP = 8;

// Error reasons the agent surfaces to the UI as a retryable notice.
export const ERROR_REASONS = ['not_local', 'unreachable', 'timeout', 'malformed', 'empty'];

const clampInt = (value, min, max, fallback = 0) => {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
};

export function normalizeSenderType(value, fallback = 'STAFF') {
  const v = String(value || '').trim().toUpperCase();
  return SENDER_TYPES.includes(v) ? v : fallback;
}

export function normalizeUrgency(value, fallback = 'normal') {
  const v = String(value || '').trim().toLowerCase();
  return URGENCY_LEVELS.includes(v) ? v : fallback;
}

export function normalizeMeterDelta(delta) {
  const src = delta && typeof delta === 'object' ? delta : {};
  const out = {};
  METER_KEYS.forEach((key) => { out[key] = clampInt(src[key], -METER_CLAMP, METER_CLAMP, 0); });
  return out;
}

// Maps the legacy `category` values (Admin/Department/Counselor/Union) onto the
// new senderType buckets. Used to backfill threads created by the offline
// deterministic builders so the inbox sorting stays uniform.
export function senderTypeFromCategory(category) {
  switch (String(category || '').toLowerCase()) {
    case 'admin': return 'ADMIN';
    case 'department': return 'STAFF';
    case 'counselor': return 'SUPPORT';
    case 'union': return 'SUPPORT';
    case 'parent': return 'PARENT';
    case 'student': return 'STUDENT';
    default: return 'STAFF';
  }
}

// Normalizes a raw incoming-email JSON object into the strict contract.
// Returns null when there is no usable body (callers surface a retryable error).
export function sanitizeEmail(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const body = String(raw.body ?? '').trim();
  if (!body) return null;
  return {
    subject: String(raw.subject || '(no subject)').trim().slice(0, 120),
    body: body.slice(0, 2000),
    senderType: normalizeSenderType(raw.senderType),
    urgency: normalizeUrgency(raw.urgency),
    meterDelta: normalizeMeterDelta(raw.meterDelta)
  };
}

// Normalizes a raw thread-reply JSON object. `replyBody` is the one required field.
export function sanitizeReply(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const replyBody = String(raw.replyBody ?? '').trim();
  if (!replyBody) return null;
  const sentiment = ['positive', 'neutral', 'negative'].includes(raw.sentiment) ? raw.sentiment : 'neutral';
  return {
    replyBody: replyBody.slice(0, 2000),
    sentiment,
    resolved: Boolean(raw.resolved),
    meterDelta: normalizeMeterDelta(raw.meterDelta)
  };
}

export function errorState(reason) {
  return { ok: false, error: ERROR_REASONS.includes(reason) ? reason : 'malformed' };
}
