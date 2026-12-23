// perception.js — the WHITEBOARD PERCEPTION AI. Every hand-out or class-wide
// activity checks the Interactive Whiteboard text first: an announced paper
// lands on a prepared room; a blank board triggers the BLINDSIDED reaction
// (! badges, panic/noise spikes). Pure + testable. There is NO hardcoded
// student dialogue here: thought bubbles are written by classroomAgent from
// the whiteboard content (LOCAL AI), so this module only sets desk statuses
// and meter deltas. The board may be the docs-style rich HTML ({ html }) or
// the legacy fields.

import { plainTextFromHtml } from './richBoard.js';

const ANNOUNCE_KEYWORDS = /quiz|test|exam|assessment|assignment|hw|homework|lab|essay|reading|project|due|packet|vocab|paper|worksheet/i;

const wordList = (text) => String(text || '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .split(' ')
  .filter(Boolean);

/** Classroom room meters always stay 0..100. */
export function clampMeters(meters = {}) {
  const clamp = (value) => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
  return {
    focus: clamp(meters.focus),
    noise: clamp(meters.noise),
    morale: clamp(meters.morale),
    trust: clamp(meters.trust),
    panic: clamp(meters.panic)
  };
}

/** Apply one reaction's meterDeltas onto current meters (clamped). */
export function applyMeters(current = {}, deltas = {}) {
  return clampMeters({
    focus: (current.focus ?? 50) + (deltas.focus || 0),
    noise: (current.noise ?? 50) + (deltas.noise || 0),
    morale: (current.morale ?? 50) + (deltas.morale || 0),
    trust: (current.trust ?? 50) + (deltas.trust || 0),
    panic: (current.panic ?? 0) + (deltas.panic || 0)
  });
}

/** Board text = the docs-style rich board's STRIPPED PLAIN TEXT (legacy fields still read). */
export function boardText(board = {}) {
  if (typeof board.html === 'string') return plainTextFromHtml(board.html).toLowerCase();
  return [board.agenda, board.announcements, board.dueSoons]
    .map((field) => String(field || ''))
    .join(' ')
    .toLowerCase();
}

/** A board with only whitespace is a blank board — never announces anything. */
export function isBoardBlank(board = {}) {
  return !boardText(board).trim();
}

/**
 * Was this item announced on the whiteboard? Announced when any field names a
 * school-work keyword, or when the board shares a 4+ letter word with the
 * item's title (the actual topic was up there).
 */
export function isAnnounced(board = {}, item = {}) {
  if (isBoardBlank(board)) return false;
  const text = ` ${boardText(board)} `;
  if (ANNOUNCE_KEYWORDS.test(text.replace(/_/g, ' '))) return true;
  const titleWords = wordList(item.title).filter((word) => word.length >= 4);
  return titleWords.some((word) => text.includes(` ${word} `));
}

/** Deterministic per-student pick so the same minute re-renders stable. */
function seededPick(seedText, minute, salt = 0) {
  let hash = 2166136261;
  const text = String(seedText);
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return ((hash ^ (minute * 7919) ^ salt) >>> 0);
}

/**
 * BLINDSIDED — a blank board meets a surprise stack of ~1/3 of the room.
 * Returns statuses + (empty) thoughts + meter deltas. rng injectable for tests.
 */
export function blindsidedReaction(roster = [], meters = {}, rng = Math.random) {
  const students = (roster || []).filter(Boolean);
  const count = Math.max(1, Math.round(students.length / 3));
  const shuffled = students.slice().sort(() => rng() - 0.5).slice(0, count);
  const statuses = {};
  shuffled.forEach((student) => {
    const seed = seededPick(student.id, 0);
    statuses[student.id] = seed % 5 === 0 ? 'raised' : 'panic';
  });
  return {
    statuses,
    thoughts: {},
    meterDeltas: { focus: -10, noise: 18, morale: -8, trust: -6, panic: 20 }
  };
}

/** ANNOUNCED — a prepared room: mild focus gain, noise settle. */
export function announcedReaction(roster = [], meters = {}, rng = Math.random) {
  const students = (roster || []).filter(Boolean);
  const count = Math.max(1, Math.round(students.length / 4));
  const shuffled = [...students].sort(() => rng() - 0.5).slice(0, count);
  const statuses = {};
  shuffled.forEach((student) => {
    const seed = seededPick(student.id, 1);
    statuses[student.id] = 'focused';
  });
  return {
    statuses,
    thoughts: {},
    meterDeltas: { focus: 6, noise: -4, morale: 2, trust: 2, panic: -4 }
  };
}

/** One live-sim drift step for the IN CLASS phase (per sim minute). */
export function driftRoom(roster = [], minute = 0, meters = {}, statuses = {}) {
  const students = (roster || []).filter(Boolean);
  const n = students.length;
  if (!n) return { statuses: {}, thoughts: {}, meterDeltas: { noise: 1, focus: -1 } };
  const deltas = { focus: 0, noise: 0, morale: 0, trust: 0, panic: 0 };
  const nextStatuses = {};
  for (let k = 0; k < 2; k += 1) {
    const student = students[((minute * 3 + k * 7) % n + n) % n];
    if (!student) continue;
    const roll = (seededPick(student.id, minute, k * 17)) % 100;
    const chaos = roll - (meters.focus - 50) * 0.5 - (student.behavior - 50) * 0.3;
    if (chaos > 62 && meters.panic > 55) {
      nextStatuses[student.id] = 'panic';
      deltas.noise += 2;
    } else if (chaos > 44) {
      nextStatuses[student.id] = 'offtask';
      deltas.noise += 1;
    } else if (chaos > 30) {
      nextStatuses[student.id] = 'raised';
      deltas.noise += 1;
    } else {
      nextStatuses[student.id] = 'focused';
    }
  }
  return { statuses: nextStatuses, thoughts: {}, meterDeltas: deltas };
}
