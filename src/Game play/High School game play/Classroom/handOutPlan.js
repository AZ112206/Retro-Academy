// handOutPlan.js — the COPIES CHECK for handing a saved STUDIO item to the
// LIVE class. Studio's meters price a print run for the default 22-student
// stack; the classroom may have a bigger roster. Recomputes the run for the
// actual roster size and returns the extra copies/cost the copier needs.
// Digital tasks hand out free on the portal; decks aren't papers. Pure.

import { estimateCategory } from '../Main console/studio/costMeter.js';
import { blueprintTelemetry, estimatePageBreakdown } from '../Main console/studio/blueprint.js';
import { DEFAULT_CONTROLS } from '../Main console/studio/impactModel.js';

export const STUDIO_STACK_SIZE = 22;   // the print run STUDIO priced against
export const SHEET_COST = 0.07;        // $ per page-copy (single-sided)
export const SYLLABUS_PAPER_PAGES = 2; // syllabus sheet: weights/scale + policies

const rounded = (value) => Math.round(Number(value) * 100) / 100;

/** Pages of paper the doc becomes (1 minimum for any paper hand-out). */
function pagesFor(item) {
  const toolKey = item.toolKey;
  if (toolKey === 'syllabus') return SYLLABUS_PAPER_PAGES;
  const spec = item.doc?.spec || {};
  try {
    if (toolKey === 'quiz') {
      return Math.max(1, estimatePageBreakdown(spec).pages);
    }
    const telemetry = estimateCategory({
      toolKey,
      spec,
      students: STUDIO_STACK_SIZE,
      quizTelemetry: toolKey === 'quiz' ? blueprintTelemetry(spec, DEFAULT_CONTROLS) : null
    });
    return Math.max(1, Number(telemetry.pages) || 1);
  } catch {
    return 1; // a damaged doc still prints at least one page
  }
}

/**
 * @param item   a STUDIO library entry { toolKey, kindLabel, title, doc }
 * @param rosterSize the live class roster count
 * @returns { handout, digital, reason?, studentsCovered, extraCopies, extraCost, pages? }
 */
export function handOutPlan(item, rosterSize = 0) {
  const doc = item?.doc;
  if (!doc) return { handout: false, reason: 'EMPTY ITEM' };
  if (item.toolKey === 'slides') return { handout: false, reason: 'DECKS PROJECT — THEY DO NOT STACK' };

  const spec = doc.spec || {};
  const digital = doc.submission === 'digital' || spec.submission === 'digital';
  const covered = Math.max(0, Math.round(Number(rosterSize) || 0));
  const extraCopies = Math.max(0, rosterSize - STUDIO_STACK_SIZE);

  if (digital) {
    return {
      handout: true,
      digital: true,
      studentsCovered: covered,
      extraCopies: 0,
      extraCost: 0
    };
  }

  const pages = pagesFor(item);
  const sidesFactor = spec.doubleSided ? 0.75 : 1;
  const extraCost = rounded(extraCopies * pages * SHEET_COST * sidesFactor);
  return {
    handout: true,
    digital: false,
    studentsCovered: Math.min(STUDIO_STACK_SIZE, covered),
    extraCopies,
    extraCost,
    pages
  };
}
