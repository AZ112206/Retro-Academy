// prompts.js — role-aware system + user prompts for the classroomAgent. Injects
// the current period name/subject, room meters (FOCUS/NOISE/MORALE/TRUST/PANIC),
// the plain-text whiteboard content, and short student profiles so qwen2.5:3b
// writes short, punchy, realistic high-school dialogue. Pure + dependency-free.

const FEELING_LIST = 'focused|confused|annoyed|hyped|bored|nervous|skeptical';

const SYSTEM_RULES = [
  'You voice high-school students in a retro teacher simulator.',
  'Write short, punchy, realistic high-school dialogue.',
  'One sentence per bubble or reply, 18 words max, classroom-safe.',
  'Stay in character for each student profile. Never mention being an AI.',
  'Respond with strict JSON only, no markdown or commentary.'
];

export function systemPrompt() {
  return SYSTEM_RULES.join(' ');
}

export function metersLine(meters = {}) {
  const m = meters || {};
  return `Room meters: FOCUS ${m.focus ?? 60}, NOISE ${m.noise ?? 25}, MORALE ${m.morale ?? 65}, TRUST ${m.trust ?? 60}, PANIC ${m.panic ?? 10}.`;
}

export function periodLine(periodInfo = {}) {
  const p = periodInfo || {};
  const label = p.label || p.name || p.subject || '';
  const parts = [];
  if (p.period !== undefined && p.period !== null) parts.push(`Period ${p.period}`);
  if (label) parts.push(p.subject && p.subject !== label ? `${p.subject} / ${label}` : label);
  if (p.phase) parts.push(p.phase);
  return `Current period: ${parts.length ? parts.join(' — ') : 'class period'}.`;
}

export function boardLine(boardText = '', previousBoardText = '') {
  const current = String(boardText || '').trim();
  const lines = [`Whiteboard (plain text): ${current ? `"${current.slice(0, 600)}"` : '(BLANK — nothing written)'}.`];
  if (previousBoardText !== undefined && previousBoardText !== null) {
    const prev = String(previousBoardText || '').trim();
    if (prev !== current) lines.push(`Previous board: ${prev ? `"${prev.slice(0, 300)}"` : '(BLANK)'}.`);
  }
  return lines.join(' ');
}

function seatLabel(student, index) {
  const seat = student?.seat ?? (Number.isFinite(index) ? index + 1 : 1);
  if (seat <= 6) return `seat ${seat}, front row`;
  if (seat <= 12) return `seat ${seat}, middle row`;
  return `seat ${seat}, back row`;
}

export function studentProfileLine(student = {}, index = 0) {
  const name = student?.name || `Student ${index + 1}`;
  const id = student?.id ? ` [id: ${student.id}]` : '';
  const mood = student?.feeling || student?.status || 'focused';
  const attendance = student?.attendanceStatus ?? student?.attendanceMark ?? student?.attendance ?? 'present';
  const cues = [
    student?.trait ? `type: ${student.trait}` : '',
    Number.isFinite(Number(student?.behavior)) ? `behavior ${student.behavior}/100` : ''
  ].filter(Boolean).join(', ');
  return `- ${name}${id} — ${seatLabel(student, index)}, mood: ${mood}, attendance: ${attendance}${cues ? `, ${cues}` : ''}.`;
}

export function studentsBlock(students = []) {
  const list = Array.isArray(students) ? students.filter(Boolean) : [];
  if (!list.length) return 'Students: none seated.';
  return ['Students:', ...list.slice(0, 24).map((student, index) => studentProfileLine(student, index))].join('\n');
}

const SCHEMA_CLASS = `{"reactions":[{"studentId":"exact student id","bubble":"short in-character line","feeling":"${FEELING_LIST}"}],"meterDelta":{"focus":0,"noise":0,"morale":0,"trust":0,"panic":0}}`;
const SCHEMA_STUDENT = `{"reply":"in-character reply","feeling":"${FEELING_LIST}","meterDelta":{"focus":0,"noise":0,"morale":0,"trust":0,"panic":0}}`;

const METER_RULE = 'meterDelta: small integers -6..6, most 0. Keys: focus, noise, morale, trust, panic.';

function commonLines({ boardText, students, periodInfo, meters }) {
  return [
    periodLine(periodInfo),
    metersLine(meters),
    boardLine(boardText),
    studentsBlock(students)
  ];
}

export function buildWhiteboardPrompt({ boardText = '', previousBoardText = '', students = [], periodInfo = {}, meters = {} } = {}) {
  return [
    'The teacher just wrote or changed the whiteboard. Pick 2-3 students and write their instant reaction to WHAT IS ON THE BOARD NOW.',
    'Strict phone policy or harsh rules → groans/annoyance; clear agenda or helpful notes → focus/hype; blank or nonsense board → confusion/boredom.',
    `Reactions must use EXACT student ids from the list below. One sentence bubble per student, each feeling different.`,
    periodLine(periodInfo),
    metersLine(meters),
    boardLine(boardText, previousBoardText),
    studentsBlock(students),
    METER_RULE,
    'Respond with strict JSON only:',
    SCHEMA_CLASS
  ].join('\n');
}

export function buildClassPromptPrompt({ promptText = '', boardText = '', students = [], periodInfo = {}, meters = {} } = {}) {
  return [
    `The teacher says to the whole class: "${String(promptText || '').trim().slice(0, 240)}"`,
    'Pick 3-4 different students and write each one\'s short in-character reaction (thought bubble). Vary feelings and reactions based on what the teacher actually said and what is on the board.',
    'Reactions must use EXACT student ids from the list below. One sentence per student.',
    ...commonLines({ boardText, students, periodInfo, meters }),
    METER_RULE,
    'Respond with strict JSON only:',
    SCHEMA_CLASS
  ].join('\n');
}

export function buildStudentMessagePrompt({ student = null, messageText = '', boardText = '', periodInfo = {}, meters = {} } = {}) {
  const who = student ? studentProfileLine(student, 0).replace(/^- /, '') : 'a student';
  return [
    `The teacher says directly to this student: "${String(messageText || '').trim().slice(0, 240)}"`,
    `Student profile: ${who}`,
    'Write ONLY this student\'s reply, one short in-character sentence that fits their mood and personality.',
    periodLine(periodInfo),
    metersLine(meters),
    boardLine(boardText),
    METER_RULE,
    'Respond with strict JSON only:',
    SCHEMA_STUDENT
  ].join('\n');
}

export function buildDriftPrompt({ boardText = '', students = [], drifted = [], periodInfo = {}, meters = {} } = {}) {
  const changed = (Array.isArray(drifted) ? drifted : []).filter((entry) => entry && entry.id);
  const list = changed.length
    ? changed.map((entry) => `- ${entry.name || entry.id} [id: ${entry.id}] — now ${entry.status || 'offtask'}`).join('\n')
    : '- none';
  return [
    'Class is running and the room drifted. These students just changed mood:',
    list,
    'Write ONE short in-character thought bubble for each listed student, tied to WHAT IS ON THE WHITEBOARD right now (blank board = react to the empty board or the lesson itself).',
    'Use the student\'s own name/voice. Strict phone policy or harsh rules → groans; clear agenda → focus; blank board → confusion or boredom.',
    'Reactions must use EXACT student ids from the list below. One sentence per student.',
    periodLine(periodInfo),
    metersLine(meters),
    boardLine(boardText),
    studentsBlock(students),
    METER_RULE,
    'Respond with strict JSON only:',
    SCHEMA_CLASS
  ].join('\n');
}

export function buildHandOutPrompt({ assignment = null, boardText = '', students = [], periodInfo = {}, meters = {} } = {}) {
  const a = assignment || {};
  const title = a.title || 'a class assignment';
  const kind = a.kind || a.type || a.kindLabel || 'assignment';
  const points = a.points !== undefined && a.points !== null ? ` (${a.points} pts)` : '';
  const announced = a.announced === undefined ? null : Boolean(a.announced);
  const boardNote = announced === true
    ? 'The whiteboard already warned them about this.'
    : announced === false
      ? 'The whiteboard did NOT warn them about this.'
      : 'Check the whiteboard yourself to see whether it warned them.';
  return [
    `The teacher just handed out: "${String(title).slice(0, 120)}" — ${kind}${points}.`,
    boardNote,
    'Pick 3-4 students and write their short in-character reaction to THIS specific assignment, comparing it with what the whiteboard said.',
    'Reactions must use EXACT student ids from the list below. One sentence per student, varied feelings.',
    ...commonLines({ boardText, students, periodInfo, meters }),
    METER_RULE,
    'Respond with strict JSON only:',
    SCHEMA_CLASS
  ].join('\n');
}
