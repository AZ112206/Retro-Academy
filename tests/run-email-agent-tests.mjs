// run-email-agent-tests.mjs — dependency-free tests for the emailAgent's pure
// modules: validator.js (strict JSON contract + clamping) and triggers.js (event
// → senderType/urgency mapping). No network is touched — the async index.js path
// is exercised through the localLLM stubs in run-local-llm-tests.mjs instead.

import assert from 'node:assert/strict';
import {
  SENDER_TYPES, URGENCY_LEVELS, METER_KEYS,
  normalizeSenderType, normalizeUrgency, normalizeMeterDelta,
  sanitizeEmail, sanitizeReply, senderTypeFromCategory, errorState
} from '../src/services/agents/emailAgent/validator.js';
import { TRIGGERS, resolveTrigger, triggerConfig } from '../src/services/agents/emailAgent/triggers.js';

let passed = 0;
let failed = 0;
const failures = [];

function test(name, run) {
  try {
    run();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    failures.push({ name, error });
    console.log(`FAIL  ${name} -> ${error.message}`);
  }
}

// --- validator ---------------------------------------------------------------

test('validator: senderType/urgency enums are exact', () => {
  assert.deepEqual(SENDER_TYPES, ['ADMIN', 'PARENT', 'STUDENT', 'STAFF', 'SUPPORT']);
  assert.deepEqual(URGENCY_LEVELS, ['low', 'normal', 'urgent']);
  assert.deepEqual(METER_KEYS, ['admin', 'dept', 'sanity', 'morale', 'trust']);
});

test('validator: normalizeSenderType falls back for unknown values', () => {
  assert.equal(normalizeSenderType('parent'), 'PARENT');
  assert.equal(normalizeSenderType('  Admin '), 'ADMIN');
  assert.equal(normalizeSenderType('garbage'), 'STAFF');
  assert.equal(normalizeSenderType(undefined), 'STAFF');
});

test('validator: normalizeUrgency is case-insensitive + safe', () => {
  assert.equal(normalizeUrgency('Urgent'), 'urgent');
  assert.equal(normalizeUrgency('HIGH'), 'normal', 'legacy "high" normalizes to normal (callers map high→urgent)');
  assert.equal(normalizeUrgency('nope'), 'normal');
});

test('validator: normalizeMeterDelta clamps every key to -8..+8 and zero-fills', () => {
  assert.deepEqual(normalizeMeterDelta({ admin: 50, dept: -99, sanity: 3, morale: 'x', trust: undefined }), {
    admin: 8, dept: -8, sanity: 3, morale: 0, trust: 0
  });
  assert.deepEqual(normalizeMeterDelta(null), { admin: 0, dept: 0, sanity: 0, morale: 0, trust: 0 });
});

test('validator: sanitizeEmail requires a body and normalizes the rest', () => {
  const email = sanitizeEmail({ subject: '  Quiz ', body: '  hi there  ', senderType: 'PARENT', urgency: 'urgent', meterDelta: { sanity: -4 } });
  assert.equal(email.subject, 'Quiz');
  assert.equal(email.body, 'hi there');
  assert.equal(email.senderType, 'PARENT');
  assert.equal(email.urgency, 'urgent');
  assert.equal(email.meterDelta.sanity, -4);
  assert.equal(sanitizeEmail({ body: '   ' }), null, 'whitespace-only body is rejected');
  assert.equal(sanitizeEmail(null), null);
});

test('validator: sanitizeReply requires replyBody and derives sentiment/resolved', () => {
  const reply = sanitizeReply({ replyBody: 'ok', sentiment: 'positive', resolved: true, meterDelta: { dept: 2 } });
  assert.equal(reply.replyBody, 'ok');
  assert.equal(reply.sentiment, 'positive');
  assert.equal(reply.resolved, true);
  assert.equal(reply.meterDelta.dept, 2);
  assert.equal(sanitizeReply({ replyBody: '' }), null);
});

test('validator: senderTypeFromCategory maps the legacy buckets', () => {
  assert.equal(senderTypeFromCategory('Admin'), 'ADMIN');
  assert.equal(senderTypeFromCategory('Department'), 'STAFF');
  assert.equal(senderTypeFromCategory('Counselor'), 'SUPPORT');
  assert.equal(senderTypeFromCategory('Union'), 'SUPPORT');
  assert.equal(senderTypeFromCategory('whatever'), 'STAFF');
});

test('validator: errorState produces the structured retryable shape', () => {
  assert.deepEqual(errorState('unreachable'), { ok: false, error: 'unreachable' });
  assert.equal(errorState('not_a_reason').error, 'malformed', 'unknown reason coerces to malformed');
});

// --- triggers ---------------------------------------------------------------

test('triggers: all seven event triggers are registered with sender buckets', () => {
  ['blank_whiteboard_quiz', 'phone_confiscated_no_policy', 'ungraded_desk_queue',
    'high_noise_low_focus', 'low_budget_copier', 'good_focus_streak', 'support_alert'
  ].forEach((key) => assert.ok(TRIGGERS[key], `missing trigger ${key}`));

  assert.deepEqual(TRIGGERS.blank_whiteboard_quiz.senderTypes, ['PARENT']);
  assert.deepEqual(TRIGGERS.phone_confiscated_no_policy.senderTypes, ['STUDENT', 'PARENT']);
  assert.deepEqual(TRIGGERS.ungraded_desk_queue.senderTypes, ['STUDENT', 'ADMIN']);
  assert.deepEqual(TRIGGERS.high_noise_low_focus.senderTypes, ['ADMIN']);
  assert.deepEqual(TRIGGERS.low_budget_copier.senderTypes, ['STAFF']);
  assert.deepEqual(TRIGGERS.good_focus_streak.senderTypes, ['ADMIN', 'STAFF']);
  assert.deepEqual(TRIGGERS.support_alert.senderTypes, ['SUPPORT']);
});

test('triggers: urgency is one of the valid levels', () => {
  Object.values(TRIGGERS).forEach((config) => assert.ok(URGENCY_LEVELS.includes(config.urgency)));
});

test('triggers: resolveTrigger picks the first sender + carries urgency/context', () => {
  const resolved = resolveTrigger('blank_whiteboard_quiz', { quizTitle: 'Chapter 3', points: 20, boardText: '' });
  assert.equal(resolved.senderType, 'PARENT');
  assert.equal(resolved.urgency, 'urgent');
  assert.equal(resolved.context.quizTitle, 'Chapter 3');
  assert.equal(resolved.context.points, 20);
});

test('triggers: resolveTrigger honors an explicit senderType hint within the bucket', () => {
  const asAdmin = resolveTrigger('ungraded_desk_queue', { senderType: 'ADMIN' });
  assert.equal(asAdmin.senderType, 'ADMIN');
  const asStudent = resolveTrigger('ungraded_desk_queue', {}, { senderType: 'STUDENT' });
  assert.equal(asStudent.senderType, 'STUDENT');
});

test('triggers: resolveTrigger rejects out-of-bucket hints and returns null for unknown', () => {
  const clamped = resolveTrigger('high_noise_low_focus', { senderType: 'PARENT' });
  assert.equal(clamped.senderType, 'ADMIN', 'PARENT is not allowed for this trigger');
  assert.equal(resolveTrigger('does_not_exist', {}), null);
  assert.equal(triggerConfig('nope'), null);
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
