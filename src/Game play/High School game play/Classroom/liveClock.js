// liveClock.js — the shared LIVE CLOCK + BELL SCHEDULE engine for RETRO-OS
// and BEV Classroom Live. The day grid mirrors the Teacher Setup's canonical
// bell schedule 1:1 (3c. HighSchoolScheduleStep): a fixed daily HOMEROOM block
// (7:35–7:50), six rotating slot windows with passing gaps, the 10:40–12:40
// LONG slot carrying the lunch split (by saved Wave), and a 2:30 PM final
// bell. Letters rotate per school day over the setup's Day 1–7 patterns, so
// every block resolves to the REAL contract slot (rosters keyed A=1..G=7).
// Pure + testable: the same timeline + sim minute always resolves the same.

import { DEFAULT_SCHEDULE as FALLBACK_SCHEDULE } from '../Main console/attendance/schedule.js';

export const SCHOOL_START_MINUTE = 7 * 60 + 35; // 07:35 AM wall-clock = minute 0
export const HOMEROOM_MINUTES = 15;             // 07:35–07:50 fixed daily block
export const PASSING_MINUTES = 5;               // passing window between slots
export const TICK_MS = 1000;                    // real ms per tick at 1x (500ms at 2x)
export const SIM_SECONDS_PER_TICK = 10;         // in-game seconds per tick: 1x = 10s/real s, 2x = 20s/real s
// Pacing: 1x runs a 50-minute period in ~5 real minutes; 2x runs it in ~2.5 real minutes.

/** The setup's six slot windows (3c. HighSchoolScheduleStep PERIOD_SLOT_TIMES). */
export const PERIOD_SLOT_TIMES = [
  '7:55 AM - 8:45 AM',
  '8:50 AM - 9:40 AM',
  '9:45 AM - 10:35 AM',
  '10:40 AM - 12:40 PM', // the LONG slot (index 3) — lunch split lives inside
  '12:45 PM - 1:35 PM',
  '1:40 PM - 2:30 PM'
];
export const LONG_SLOT_INDEX = 3;

/** The setup's rotating day patterns (3c. HighSchoolScheduleStep DAY_PATTERNS). */
export const DAY_PATTERNS = [
  { day: 'Day 1', sequence: ['A', 'B', 'G', 'D', 'E', 'F'] },
  { day: 'Day 2', sequence: ['B', 'C', 'A', 'E', 'F', 'G'] },
  { day: 'Day 3', sequence: ['C', 'D', 'B', 'A', 'G', 'E'] },
  { day: 'Day 4', sequence: ['D', 'B', 'C', 'F', 'E', 'G'] },
  { day: 'Day 5', sequence: ['A', 'C', 'D', 'B', 'G', 'E'] },
  { day: 'Day 6', sequence: ['C', 'D', 'A', 'G', 'E', 'F'] },
  { day: 'Day 7', sequence: ['D', 'A', 'B', 'C', 'F', 'E'] }
];

/** The setup's lunch-split segments inside the LONG slot, per Wave. */
export const LUNCH_SPLIT_BY_WAVE = {
  'Wave 1': [
    { kind: 'lunch', start: '10:40 AM', end: '11:10 AM' },
    { kind: 'class', start: '11:10 AM', end: '12:40 PM' }
  ],
  'Wave 2': [
    { kind: 'class', start: '10:40 AM', end: '11:10 AM' },
    { kind: 'lunch', start: '11:10 AM', end: '11:40 AM' },
    { kind: 'class', start: '11:40 AM', end: '12:40 PM' }
  ],
  'Wave 3': [
    { kind: 'class', start: '10:40 AM', end: '11:40 AM' },
    { kind: 'lunch', start: '11:40 AM', end: '12:10 PM' },
    { kind: 'class', start: '12:10 PM', end: '12:40 PM' }
  ],
  'Wave 4': [
    { kind: 'class', start: '10:40 AM', end: '12:10 PM' },
    { kind: 'lunch', start: '12:10 PM', end: '12:40 PM' }
  ]
};

export const LUNCH_TIME_LABEL = '11:00 AM - 11:50 AM';
export const HOMEROOM_TIME_LABEL = '7:35 AM - 7:50 AM';

/** School day number → the setup's rotating day name ('Day 3'). */
export function dayNameFor(schoolDay = 1) {
  return `Day ${(((Math.max(1, Math.floor(Number(schoolDay) || 1))) - 1) % DAY_PATTERNS.length) + 1}`;
}

/** School day number → that day's rotating letter sequence. */
export function sequenceFor(schoolDay = 1) {
  return DAY_PATTERNS.find((pattern) => pattern.day === dayNameFor(schoolDay))?.sequence || DAY_PATTERNS[0].sequence;
}

/** '10:40 AM' → minutes since 07:35. */
function minuteOf(timeLabel) {
  const match = /(\d+):(\d+)\s*(AM|PM)/i.exec(String(timeLabel || ''));
  if (!match) return 0;
  let hours = Number(match[1]);
  if (match[3].toUpperCase() === 'PM' && hours !== 12) hours += 12;
  if (match[3].toUpperCase() === 'AM' && hours === 12) hours = 0;
  return (hours * 60 + Number(match[2])) - SCHOOL_START_MINUTE;
}

function parseWindow(windowLabel) {
  const [startLabel, endLabel] = String(windowLabel || '').split('-').map((part) => part.trim());
  return { start: minuteOf(startLabel), end: minuteOf(endLabel), startLabel, endLabel };
}

function parseTime(timeLabel) {
  return minuteOf(timeLabel);
}

/** 07:35 + sim minutes → '08:12 AM' retro wall-clock label. */
export function timeLabelFor(minute) {
  const total = SCHOOL_START_MINUTE + Math.max(0, Math.floor(Number(minute) || 0));
  let hours = Math.floor(total / 60);
  const mins = total % 60;
  const meridiem = hours >= 12 ? 'PM' : 'AM';
  let display = hours % 12;
  if (display === 0) display = 12;
  return `${String(display).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${meridiem}`;
}

const LETTER_PERIOD = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7 };
export const periodOfLetter = (letter) => LETTER_PERIOD[String(letter || 'A').toUpperCase()] || 1;

/** The real contract slot entry for one block, in the console's slot shape. */
function slotLabel(slotEntry, period, letter) {
  if (!slotEntry) return `P${period} — (${letter}) UNSCHEDULED`;
  const name = slotEntry.name || 'Class';
  const sec = slotEntry.sec ? ` - ${slotEntry.sec}` : '';
  const level = slotEntry.level && slotEntry.level !== 'Standard' ? ` [${slotEntry.level}]` : '';
  return `P${period} - ${name}${level}${sec}`;
}

function slotBlock(letter, slotEntry, start, end, timeLabel) {
  const period = periodOfLetter(letter);
  const teaching = Boolean(slotEntry) && !slotEntry.isPrep && !slotEntry.isLunch;
  const attending = Boolean(slotEntry?.isPrep); // study hall: roll call, never graded
  return {
    kind: 'block',
    period,
    letter,
    teaching,
    attending,
    label: slotEntry
      ? (slotEntry.isPrep
        ? `P${period} - ${(slotEntry.name || 'Prep / Study Hall').toUpperCase()}`
        : slotLabel(slotEntry, period, letter))
      : `P${period} — (${letter}) FREE`,
    timeLabel,
    start,
    end
  };
}

/**
 * Build the day timeline. `contractSchedule` = the saved Setup contract
 * (periodA..periodG slots); `{ dayName, lunchWave }` pick the rotating
 * sequence + the lunch split. With no contract, letters run FREE/prep and
 * the bell grid still holds.
 */
export function buildDayTimeline(contractSchedule = null, { dayName = 'Day 1', lunchWave = 'Wave 1' } = {}) {
  const sequence = (DAY_PATTERNS.find((pattern) => pattern.day === dayName) || DAY_PATTERNS[0]).sequence;
  const wave = LUNCH_SPLIT_BY_WAVE[lunchWave] ? lunchWave : 'Wave 1';
  const slots = PERIOD_SLOT_TIMES.map((windowLabel, slotIndex) => ({ windowLabel, slotIndex, ...parseWindow(windowLabel) }));

  const blocks = [];

  // fixed daily HOMEROOM 7:35–7:50 (the setup's fixed block).
  // period 9 = the shell's HOMEROOM roster key: attendance IS taken here,
  // but the block stays non-teaching — homeroom never grades.
  blocks.push({
    kind: 'homeroom',
    period: 9,
    letter: 'HR',
    teaching: false,
    attending: true,
    label: 'HOMEROOM',
    timeLabel: HOMEROOM_TIME_LABEL,
    start: 0,
    end: HOMEROOM_MINUTES
  });
  // passing 7:50–7:55 into slot 1
  blocks.push({
    kind: 'passing',
    period: periodOfLetter(sequence[0]),
    toPeriod: periodOfLetter(sequence[0]),
    toLabel: slotLabel(contractSchedule?.[`period${sequence[0]}`], periodOfLetter(sequence[0]), sequence[0]),
    start: HOMEROOM_MINUTES,
    end: HOMEROOM_MINUTES + PASSING_MINUTES
  });

  slots.forEach(({ slotIndex, start, end, startLabel, endLabel }, index) => {
    const letter = sequence[slotIndex];
    const slotEntry = contractSchedule?.[`period${letter}`] || null;
    const windowLabel = PERIOD_SLOT_TIMES[slotIndex];
    if (slotIndex === LONG_SLOT_INDEX) {
      // the LONG slot: lunch split segments (by saved Wave) + the letter's class
      const segments = LUNCH_SPLIT_BY_WAVE[wave] || LUNCH_SPLIT_BY_WAVE['Wave 1'];
      segments.forEach((segment, segIndex) => {
        const segStart = minuteOf(segment.start);
        const segEnd = minuteOf(segment.end);
        if (segment.kind === 'lunch') {
          blocks.push({
            kind: 'lunch',
            period: null,
            teaching: false,
            label: `LUNCH — ${wave} (${segment.start} - ${segment.end})`,
            timeLabel: `${segment.start} - ${segment.end}`,
            start: segStart,
            end: segEnd
          });
        } else {
          blocks.push(slotBlock(letter, slotEntry, segStart, segEnd, `${segment.start} - ${segment.end}`));
          if (segIndex > 0) {
            blocks.push({
              kind: 'passing',
              period: periodOfLetter(letter),
              toPeriod: periodOfLetter(letter),
              toLabel: slotLabel(slotEntry, periodOfLetter(letter), letter),
              start: minuteOf(segments[segIndex - 1].end),
              end: segStart
            });
          }
        }
      });
      const lastSegment = segments[segments.length - 1];
      if (lastSegment.kind !== 'lunch') {
        blocks.push({ kind: 'passing', period: periodOfLetter(sequence[slotIndex + 1] || letter), toPeriod: periodOfLetter(sequence[slotIndex + 1] || letter), toLabel: slotLabel(contractSchedule?.[`period${sequence[slotIndex + 1]}`], periodOfLetter(sequence[slotIndex + 1] || letter), sequence[slotIndex + 1] || letter), start: minuteOf(lastSegment.end), end: minuteOf(lastSegment.end) + PASSING_MINUTES });
      }
      return;
    }
    blocks.push(slotBlock(letter, slotEntry, start, end, windowLabel));
    const nextLetter = sequence[slotIndex + 1];
    if (nextLetter) {
      blocks.push({
        kind: 'passing',
        period: periodOfLetter(nextLetter),
        toPeriod: periodOfLetter(nextLetter),
        toLabel: slotLabel(contractSchedule?.[`period${nextLetter}`], periodOfLetter(nextLetter), nextLetter),
        start: minuteOf(endLabel),
        end: minuteOf(endLabel) + PASSING_MINUTES
      });
    }
  });

  const dayLength = blocks.reduce((max, block) => Math.max(max, block.end), 0);
  return { blocks, dayLength, dayName, lunchWave: wave, sequence };
}

/** 07:35 + sim minutes → current slot. */
export function resolveTimeline(timeline, minute) {
  const t = timeline || buildDayTimeline(null, { dayName: 'Day 1', lunchWave: 'Wave 1' });
  const m = Math.max(0, Math.floor(Number(minute) || 0));
  const timeLabel = timeLabelFor(m);
  if (m < HOMEROOM_MINUTES) {
    return { period: 9, periodLabel: 'HOMEROOM (7:35 - 7:50)', phase: 'HOMEROOM', timeLabel, dayName: t.dayName, dayDone: false };
  }
  for (const span of t.blocks) {
    if (m >= span.start && m < span.end) {
      if (span.kind === 'passing') {
        return { period: null, periodLabel: `PASSING → ${span.toLabel.split('—')[0].trim()}`, phase: 'BELL RINGS', timeLabel, dayName: t.dayName, dayDone: false };
      }
      if (span.kind === 'lunch') {
        return { period: null, periodLabel: span.label, phase: 'LUNCH', timeLabel, dayName: t.dayName, dayDone: false };
      }
      if (span.kind === 'homeroom') {
        return { period: span.period, periodLabel: span.label, phase: 'HOMEROOM', timeLabel, dayName: t.dayName, dayDone: false };
      }
      return { period: span.period, periodLabel: span.label, phase: span.teaching ? 'IN CLASS' : (span.attending ? 'STUDY HALL' : 'PREP / FREE'), timeLabel, dayName: t.dayName, dayDone: false };
    }
  }
  return { period: null, periodLabel: 'FINAL BELL', phase: 'BELL RINGS', timeLabel: timeLabelFor(t.dayLength), dayName: t.dayName, dayDone: true };
}

/** The tick interval for a speed setting: 'PAUSE' | 1 | 2. Never 3x. */
export function tickMsFor(speed) {
  if (speed === 'PAUSE' || speed === 0) return null;
  const mult = Number(speed) === 2 ? 0.5 : 1;
  return Math.round(TICK_MS * mult);
}

/** In-game seconds that pass per real second for a speed: 1x = 10, 2x = 20. */
export function simSecondsPerRealSecond(speed) {
  const ms = tickMsFor(speed);
  if (!ms) return 0;
  return (SIM_SECONDS_PER_TICK * 1000) / ms;
}

// Back-compat: the standalone boot still builds from the plain schedule list
// (each entry maps to a slot by order; letters fall back to free/prep).
export function legacyTimelineFromSchedule(schedule = []) {
  const contract = {};
  (schedule || []).forEach((entry, index) => {
    const letter = Object.keys(LETTER_PERIOD).find((key) => LETTER_PERIOD[key] === entry.period);
    if (!letter) return;
    contract[`period${letter}`] = entry.teaching
      ? { name: (entry.label || 'Class').replace(/^P\d+ - /, ''), teaching: true }
      : { name: (entry.label || 'Free').replace(/^P\d+ - /, ''), isPrep: true };
  });
  return contract;
}

export { FALLBACK_SCHEDULE };
