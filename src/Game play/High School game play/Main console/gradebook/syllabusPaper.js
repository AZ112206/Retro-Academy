// syllabusPaper.js — student-facing paper snapshot of a published syllabus.
// Used by the read-only PREVIEW SYLLABUS sheet and by the Classroom Live desk
// queue (each publish snapshots its own version so older copies stay intact).

import { schoolHeaderFromType } from '../consoleProfile.js';
import { QUARTERS, weightFor } from './gradeCalculations.js';
import { SYLLABUS_PAPER_PAGES } from '../../Classroom/handOutPlan.js';

export function syllabusTitleFor(periodLabel = '') {
  const clean = String(periodLabel || '').replace(/—/g, '-').trim();
  return clean ? `${clean.toUpperCase()} SYLLABUS` : 'COURSE SYLLABUS';
}

/** Snapshot a cleaned syllabus draft into a hand-out-able desk queue item. */
export function buildSyllabusDeskItem({ draft, period, periodLabel = '', schoolType = null }) {
  const title = syllabusTitleFor(periodLabel || `P${period}`);
  const clean = {
    categories: (draft?.categories || []).map((cat) => ({
      id: cat.id,
      label: String(cat.label || ''),
      weights: Object.fromEntries(QUARTERS.map((q) => [q, weightFor(cat, q)]))
    })),
    cutoffs: { ...(draft?.cutoffs || {}) },
    policies: { ...(draft?.policies || {}) }
  };
  return {
    id: `syllabus:P${period}`,
    versionKey: `syllabus:P${period}`,
    toolKey: 'syllabus',
    kindLabel: 'SYLLABUS',
    period,
    title,
    points: null,
    source: 'offline',
    doc: {
      title,
      kindLabel: 'SYLLABUS',
      subject: periodLabel,
      period,
      periodLabel,
      schoolType,
      schoolHeader: schoolHeaderFromType(schoolType),
      syllabus: clean,
      totalItems: clean.categories.length,
      totalPages: SYLLABUS_PAPER_PAGES
    }
  };
}
