// pointDistribution.js — TOTAL POINTS (1–1000) control + AUTO/CUSTOM point
// distribution for the Spec Builder. Largest-remainder math guarantees the
// per-question point values always sum to the exact TOTAL — plus the
// high-stakes variance classifier (single-question share of grade).

import { TYPE_META } from './blueprint.js';

export const TOTAL_POINTS_CAP = { min: 1, max: 1000 };
export const DEFAULT_TOTAL_BY_TOOL = { handout: 10, quiz: 50, hw: 20, slides: 0 };

// AUTO weights: essays/DBQs and FRQs legitimately carry more of the pie
// than a bubble row; everything else shares evenly.
const AUTO_WEIGHTS = { mc: 1, tf: 0.75, fill: 1, frq: 2.5, essay: 5, bonus: 0.5, multiPart: 2.5 };

export function clampTotalPoints(value, fallback = 50) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(TOTAL_POINTS_CAP.min, Math.min(TOTAL_POINTS_CAP.max, n));
}

/** Sum of per-question point values. */
export function allocatedPoints(itemPoints) {
  return (itemPoints || []).reduce((sum, p) => sum + (Number(p) || 0), 0);
}

/**
 * Distribute `total` across weighted questions with integer points.
 * Largest-remainder method: the sum is EXACTLY total, remainders go to the
 * questions with the biggest fractional shortfall (ties break on order).
 * @returns {number[]} one entry per question, in question order.
 */
export function distributeByWeight(total, questions) {
  const target = clampTotalPoints(total);
  const weighted = questions.map((q) => ({ ...q, weight: Math.max(0.01, Number(q.weight) || 1) }));
  const weightSum = weighted.reduce((sum, q) => sum + q.weight, 0);
  const raw = weighted.map((q) => (target * q.weight) / weightSum);
  const floors = raw.map((value) => Math.floor(value));
  let remainder = target - floors.reduce((sum, f) => sum + f, 0);
  const order = raw
    .map((value, index) => ({ index, frac: value - floors[index] }))
    .sort((a, b) => b.frac - a.frac || a.index - b.index);
  const points = [...floors];
  let cursor = 0;
  while (remainder > 0 && order.length) {
    points[order[cursor % order.length].index] += 1;
    remainder -= 1;
    cursor += 1;
  }
  return points;
}

/**
 * AUTO (EVEN) distribution: spreads TOTAL across every active question,
 * weighted slightly heavier on FRQs/Essays than MCQs (unless flat).
 * @returns {{ byType: {type: number[]}, flat: number[] }} per-question points.
 */
export function autoDistribution({ counts = {}, total = 50, weighted = true, extras = [] } = {}) {
  const questions = [];
  Object.keys(TYPE_META).forEach((type) => {
    const count = Math.max(0, Math.round(Number(counts[type]) || 0));
    for (let i = 0; i < count; i += 1) {
      questions.push({ type, index: i, weight: weighted ? AUTO_WEIGHTS[type] : 1 });
    }
  });
  // subject/core extras ride the same exact-sum engine with their own weights
  extras.forEach((entry) => {
    const count = Math.max(0, Math.round(Number(entry.count) || 0));
    if (!count) return;
    const weight = weighted ? Math.max(0.5, Number(entry.weight) || 2) : 1;
    for (let i = 0; i < count; i += 1) questions.push({ type: entry.typeId, index: i, weight });
  });
  if (!questions.length) return { byType: {}, flat: [] };
  const points = distributeByWeight(total, questions);
  const byType = {};
  const flat = [];
  const cursor = {};
  questions.forEach((q, qi) => {
    cursor[q.type] = (cursor[q.type] || 0);
    (byType[q.type] = byType[q.type] || []).push(points[qi]);
    flat.push(points[qi]);
    cursor[q.type] += 1;
  });
  return { byType, flat };
}

/**
 * The high-stakes / variance classifier.
 * @returns {{maxItemPoints:number, totalPoints:number, share:number,
 *   level:'ok'|'high'|'critical', inflated:boolean, warnings:string[]}}
 */
export function varianceOf({ totalPoints = 0, itemPoints = [] } = {}) {
  const points = (itemPoints || []).map((p) => Number(p) || 0).filter((p) => p > 0);
  const total = Math.round(Number(totalPoints) || allocatedPoints(points) || 1);
  const maxItemPoints = points.length ? Math.max(...points) : 0;
  const share = total > 0 ? Math.round((maxItemPoints / total) * 100) / 100 : 0;
  const level = share >= 0.4 ? 'critical' : share >= 0.2 ? 'high' : 'ok';
  const inflated = total >= 400;
  const warnings = [];
  if (level === 'critical') warnings.push(`SINGLE Q = ${Math.round(share * 100)}% OF GRADE — COIN-FLIP EXAM`);
  else if (level === 'high') warnings.push(`SINGLE Q = ${Math.round(share * 100)}% OF GRADE`);
  if (inflated) warnings.push(`INFLATED WEIGHT: ${total} PTS`);
  return { maxItemPoints, totalPoints: total, share, level, inflated, warnings };
}

/** Recompute doc totals after a player edits a question's point value. */
export function withRecomputedTotals(doc) {
  const itemPoints = [];
  (doc.sections || []).forEach((section) => section.items.forEach((item) => itemPoints.push(item.points ?? 0)));
  (doc.slides || []).forEach(() => itemPoints.push(0));
  const variance = varianceOf({ totalPoints: allocatedPoints(itemPoints), itemPoints });
  return {
    ...doc,
    totalPoints: variance.totalPoints,
    totalItems: itemPoints.length,
    maxItemPoints: variance.maxItemPoints,
    variance: { share: variance.share, level: variance.level, warnings: variance.warnings }
  };
}
