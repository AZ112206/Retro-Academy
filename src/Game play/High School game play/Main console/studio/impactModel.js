// impactModel.js — the Steam-sim Live Impact Preview: pure math from the four
// customization controls (difficulty, workload, vibe, open-note) to expected
// class average %, morale delta, admin/rigor delta and paper/prep cost.
// Deterministic and testable — no rendering, no state.

import { varianceOf } from './pointDistribution.js';

export const CONTROL_OPTIONS = {
  difficulty: [
    { id: 'easy', label: 'EASY' },
    { id: 'grade', label: 'GRADE LEVEL' },
    { id: 'honors', label: 'HONORS / HARD' },
    { id: 'brutal', label: 'BRUTAL' }
  ],
  workload: [
    { id: 'quick', label: 'QUICK (5M)' },
    { id: 'standard', label: 'STANDARD (20M)' },
    { id: 'heavy', label: 'HEAVY PACKET (45M+)' },
    { id: 'weekend', label: 'WEEKEND RUINER' }
  ],
  vibe: [
    { id: 'clean', label: 'CLEAN ACADEMIC' },
    { id: 'minimal', label: 'MINIMAL / LOW EFFORT' },
    { id: 'chaotic', label: 'CHAOTIC / MEME' },
    { id: 'wall', label: 'STRICT WALL OF TEXT' }
  ],
  openNote: [
    { id: 'allowed', label: 'ALLOWED' },
    { id: 'banned', label: 'BANNED' }
  ]
};

export const DEFAULT_CONTROLS = {
  difficulty: 'grade',
  workload: 'standard',
  vibe: 'clean',
  openNote: 'banned'
};

const DIFFICULTY_FX = {
  easy:     { avg: +9,  morale: +4, rigor: -6 },
  grade:    { avg: 0,   morale: 0,  rigor: +1 },
  honors:   { avg: -7,  morale: -3, rigor: +4 },
  brutal:   { avg: -16, morale: -9, rigor: +8 }
};

const WORKLOAD_FX = {
  quick:    { avg: +5,  morale: +2, rigor: -2, cost: 2 },
  standard: { avg: 0,   morale: 0,  rigor: +1, cost: 4 },
  heavy:    { avg: -5,  morale: -4, rigor: +3, cost: 8 },
  weekend:  { avg: -13, morale: -9, rigor: +4, cost: 12 }
};

const VIBE_FX = {
  clean:   { avg: 0,  morale: 0,  rigor: +2, costMult: 1.0 },
  minimal: { avg: +3, morale: +3, rigor: -4, costMult: 0.75 },
  chaotic: { avg: -2, morale: +2, rigor: -3, costMult: 1.1 },
  wall:    { avg: -5, morale: -5, rigor: +4, costMult: 1.3 }
};

const OPEN_NOTE_FX = {
  allowed: { avg: +6, morale: +3, rigor: -1 },
  banned:  { avg: 0,  morale: 0,  rigor: +2 }
};

/**
 * Live preview numbers for the customization panel.
 * @returns {{expectedAvg: number|null, moraleDelta: number, rigorDelta: number, prepCost: number}}
 */
export function estimateImpact(controls = {}, toolKey = 'handout') {
  const difficulty = DIFFICULTY_FX[controls.difficulty] || DIFFICULTY_FX.grade;
  const workload = WORKLOAD_FX[controls.workload] || WORKLOAD_FX.standard;
  const vibe = VIBE_FX[controls.vibe] || VIBE_FX.clean;
  const note = OPEN_NOTE_FX[controls.openNote] || OPEN_NOTE_FX.banned;

  const moraleDelta = difficulty.morale + workload.morale + vibe.morale + note.morale;
  const rigorDelta = difficulty.rigor + workload.rigor + vibe.rigor + note.rigor;

  if (toolKey === 'slides') {
    // A whiteboard slide can't decide anyone's grade — but it does cost one
    // dry-erase marker and a little dignity.
    return { expectedAvg: null, moraleDelta: 2 + Math.max(-2, Math.min(3, vibe.morale / 2)), rigorDelta: 0, prepCost: 1 };
  }

  const avg = 78 + difficulty.avg + workload.avg + vibe.avg + note.avg;
  const prepCost = workload.cost * vibe.costMult;

  return {
    expectedAvg: Math.max(25, Math.min(110, avg)),
    moraleDelta,
    rigorDelta,
    prepCost: Math.round(prepCost * 4) / 4
  };
}

const PANIC_LADDER = ['LOW', 'MOD', 'HIGH', 'CRITICAL'];

function bumpPanic(panic, steps = 0) {
  const index = Math.max(0, PANIC_LADDER.indexOf(panic));
  return PANIC_LADDER[Math.min(PANIC_LADDER.length - 1, index + steps)];
}

/**
 * High-stakes / variance consequences: fold a varianceOf() analysis into the
 * live telemetry — panic climbs, morale sinks, grade volatility becomes a
 * visible warning, and the admin/dept deltas that reach the shell get worse.
 */
export function applyVarianceToTelemetry(telemetry, varianceInput = null) {
  const variance = varianceInput || null;
  const safe = variance || { share: 0, level: 'ok', inflated: false, warnings: [] };
  const meta = {
    maxSingleQuestionShare: safe.share ?? 0,
    gradeVolatility: safe.level === 'critical' ? 'COIN-FLIP' : safe.level === 'high' ? 'HIGH' : 'NORMAL',
    warnings: safe.warnings || []
  };
  if (safe.level === 'ok' && !safe.inflated) {
    return { ...telemetry, ...meta, warnings: meta.warnings };
  }
  const bump = safe.level === 'critical' ? 2 : 1;
  const expectedAvg = telemetry.expectedAvg === null || telemetry.expectedAvg === undefined
    ? null
    : Math.max(30, Math.round(telemetry.expectedAvg - (safe.level === 'critical' ? 6 : 3)));
  return {
    ...telemetry,
    ...meta,
    expectedAvg,
    sanityCost: Math.round((telemetry.sanityCost || 0) + (safe.level === 'critical' ? 2 : 0)),
    energyCost: Math.round((telemetry.energyCost || 0) + (safe.level === 'critical' ? 1 : 0)),
    adminDelta: (telemetry.adminDelta || 0) - (safe.level === 'critical' ? 3 : 1),
    deptDelta: (telemetry.deptDelta || 0) - (safe.level === 'critical' ? 2 : 1),
    moraleDelta: (telemetry.moraleDelta ?? 0) - (safe.level === 'critical' ? 6 : 3),
    panic: telemetry.panic ? bumpPanic(telemetry.panic, bump) : telemetry.panic
  };
}

/** Convenience: variance analysis from a composed doc (sections or counts). */
export function varianceForDoc(doc) {
  return varianceOf({ totalPoints: doc?.totalPoints, itemPoints: (doc?.sections || []).flatMap((section) => section.items.map((item) => item.points ?? section.pointsEach)) });
}
