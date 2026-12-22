// deskQueue.js — append-only, versioned teacher desk queue for every paper
// hand-out (syllabus, quiz/test, homework, classwork handout). Clicking publish
// or PLACE ON DESK again adds a NEW updated version card to the right of the
// earlier one instead of replacing it; both versions remain hand-out-able or
// removable independently. Slides are non-paper and never stack on the desk.

const makeUid = () => `desk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

/** Stable key identifying the underlying work across successive versions. */
export function versionKeyForItem(item, period = null) {
  if (!item) return 'unknown';
  if (item.toolKey === 'syllabus') {
    return `syllabus:P${item.period ?? period ?? '?'}`;
  }
  if (item.versionKey) return String(item.versionKey);
  // Legacy library entries (no versionKey) still version per paper type + period.
  return `studio:${item.toolKey || 'paper'}:P${item.period ?? period ?? '?'}`;
}

/** Next version number for this work in this period's desk queue. */
export function nextDeskVersion(queue, versionKey, period = null) {
  return (Array.isArray(queue) ? queue : []).filter((entry) => (
    versionKeyForItem(entry.item, entry.period) === versionKey
    && (period === null || String(entry.period ?? '') === String(period ?? ''))
  )).length + 1;
}

/**
 * Append a new (possibly updated) version to the right of the desk queue.
 * The item is snapshotted so older version cards never mutate when the draft
 * or studio doc changes later.
 */
export function appendDeskQueueEntry(queue, item, period = null, uidFactory = makeUid) {
  const current = Array.isArray(queue) ? queue : [];
  const versionKey = versionKeyForItem(item, period);
  const version = nextDeskVersion(current, versionKey, period);
  const versionedItem = {
    ...item,
    version,
    updated: version > 1,
    versionKey
  };
  const entry = {
    uid: uidFactory('desk'),
    item: versionedItem,
    period: period ?? item.period ?? null,
    note: versionedItem.note || (versionedItem.doc?.submission === 'digital' ? 'DIGITAL' : 'PAPER')
  };
  return {
    version,
    versionKey,
    entry,
    queue: [...current, entry]
  };
}
