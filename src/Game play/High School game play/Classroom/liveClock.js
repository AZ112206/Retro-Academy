// liveClock.js — the shared LIVE CLOCK + BLOCK SCHEDULE engine for RETRO-OS
// and BEV Classroom Live. Pure and testable: the same day timeline + sim
// minute always resolves to the same period/phase/wall-clock label. The shell
// ticks one sim minute per interval (TICK_MS at 1x, half that at 2x, frozen
// when PAUSED) and derives everything from resolveTimeline() — no manual
// day/period skipping.

const DEFAULT_DAY = Array.from({ length: 8 }, (_, index) => ({
  period: index + 1,
  label: `P${index + 1}`,
  teaching: index > 0 && index < 7
}));

export const SCHOOL_START_MINUTE = 7 * 60 + 40; // 07:40 AM wall-clock at minute 0
export const PREBELL_MINUTES = 20;              // 07:40–08:00 PRE-BELL PREP
export const BLOCK_MINUTES = 45;                // each class/prep block
export const PASSING_MINUTES = 5;               // passing window between blocks
export const TICK_MS = 1000;                    // 1 sim minute per real second at 1x (500ms at 2x)

/** Map the real schedule (derived or default) onto a minute timeline. */
export function buildDayTimeline(schedule = DEFAULT_DAY) {
  const periods = (schedule || DEFAULT_DAY).slice(0, 8);
  const blocks = [];
  let cursor = PREBELL_MINUTES;
  periods.forEach((entry, index) => {
    const next = periods[index + 1] || null;
    blocks.push({
      kind: 'block',
      period: entry.period,
      label: entry.label || `P${entry.period}`,
      teaching: Boolean(entry.teaching),
      start: cursor,
      end: cursor + BLOCK_MINUTES
    });
    cursor += BLOCK_MINUTES;
    if (next) {
      blocks.push({
        kind: 'passing',
        toPeriod: next.period,
        toLabel: next.label || `P${next.period}`,
        start: cursor,
        end: cursor + PASSING_MINUTES
      });
      cursor += PASSING_MINUTES;
    }
  });
  return { blocks, dayLength: cursor, periods: periods.map((entry) => entry.period) };
}

/** 07:40 + sim minutes → '08:12 AM' retro wall-clock label. */
export function timeLabelFor(minute) {
  const total = SCHOOL_START_MINUTE + Math.max(0, Math.floor(Number(minute) || 0));
  let hours = Math.floor(total / 60);
  const mins = total % 60;
  const meridiem = hours >= 12 ? 'PM' : 'AM';
  let display = hours % 12;
  if (display === 0) display = 12;
  return `${String(display).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${meridiem}`;
}

/**
 * Resolve where the day is: { period, periodLabel, phase, timeLabel, dayDone }.
 * phase: 'PRE-BELL PREP' | 'IN CLASS' | 'PREP / FREE' (teaching=false block)
 *        | 'BELL RINGS' (passing windows + final bell).
 */
export function resolveTimeline(timeline, minute) {
  const t = timeline || buildDayTimeline();
  const m = Math.max(0, Math.floor(Number(minute) || 0));
  const timeLabel = timeLabelFor(m);
  if (m < PREBELL_MINUTES) {
    return { period: null, periodLabel: 'PRE-BELL PREP', phase: 'PRE-BELL PREP', timeLabel, dayDone: false };
  }
  for (const span of t.blocks) {
    if (m >= span.start && m < span.end) {
      if (span.kind === 'passing') {
        return {
          period: span.toPeriod,
          periodLabel: `PASSING → ${span.toLabel.split('—')[0].trim()}`,
          phase: 'BELL RINGS',
          timeLabel,
          dayDone: false
        };
      }
      return {
        period: span.period,
        periodLabel: span.label,
        phase: span.teaching ? 'IN CLASS' : 'PREP / FREE',
        timeLabel,
        dayDone: false
      };
    }
  }
  // every block + passing window elapsed — the final bell already rang
  return { period: null, periodLabel: 'FINAL BELL', phase: 'BELL RINGS', timeLabel: timeLabelFor(t.dayLength), dayDone: true };
}

/** The tick interval for a speed setting: 'PAUSE' | 1 | 2. */
export function tickMsFor(speed) {
  if (speed === 'PAUSE' || speed === 0) return null;
  const mult = Number(speed) === 2 ? 0.5 : 1;
  return Math.round(TICK_MS * mult);
}
