// schedule.js — shared schedule for the attendance app + console.
// CLASS ORDER: HOMEROOM (P9) leads every dropdown; classes follow in slot
// order; free blocks trail. HOMEROOM and STUDY HALL are `attending: true` —
// roll call IS taken, but they stay `teaching: false` (never graded).
export const DEFAULT_SCHEDULE = [
  { period: 9, label: 'P9 — HOMEROOM (HR)', teaching: false, attending: true, isHomeroom: true },
  { period: 2, label: 'P2 — AP History', teaching: true },
  { period: 3, label: 'P3 — Honors Civics', teaching: true },
  { period: 4, label: 'P4 — AP Government', teaching: true },
  { period: 5, label: 'P5 — Study Hall', teaching: false, attending: true },
  { period: 6, label: 'P6 — US History', teaching: true },
  { period: 7, label: 'P7 — Study Hall', teaching: true },
  { period: 1, label: 'P1 — Free', teaching: false },
  { period: 8, label: 'P8 — Free', teaching: false }
];
