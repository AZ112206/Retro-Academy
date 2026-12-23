// Main console.jsx — outer retro-OS shell for the Teacher gameplay console.
// Owns shared state (email threads, vitals, clock, colleague pool) so future apps
// (Attendance, Gradebook, Classroom Live, Planner) can plug into the dock without rewrites.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import InboxTab from './email/InboxTab.jsx';
import AttendanceTab from './attendance/AttendanceTab.jsx';
import GradebookTab from './gradebook/GradebookTab.jsx';
import StudioTab from './studio/StudioTab.jsx';
import PortalTab from './portal/PortalTab.jsx';
import { DEFAULT_SCHEDULE } from './attendance/schedule.js';
import { deriveConsoleProfile, buildInitialSyllabi, linkedPeriodsFor } from './consoleProfile.js';
import { generateFacultyRoster } from '../../../../services/staffGenerator.js';
import { generateRoster } from '../../../../services/studentGenerator.js';
import { buildStudentPixelAppearance } from '../../../../services/studentPixelAppearance.js';
import { generateIncomingEmail, generateThreadReply, buildAssignmentEmail, senderTypeForStaff } from './email/emailAIService.js';
import { totalWeight, normalizeCutoffs, QUARTERS, LETTER_ROWS, weightFor } from './gradebook/gradeCalculations';
import {
  buildStudentComments, buildPost, assignmentPostBody, reminderPostBody,
  simulateSubmissions, countUnreadComplaints
} from './portal/portalData.js';
import { buildDayTimeline, resolveTimeline, tickMsFor, dayNameFor, legacyTimelineFromSchedule, PERIOD_SLOT_TIMES, SIM_SECONDS_PER_TICK } from '../Classroom/liveClock.js';
import { isAnnounced, blindsidedReaction, announcedReaction, applyMeters } from '../Classroom/perception.js';
import { handOutPlan } from '../Classroom/handOutPlan.js';
import { appendDeskQueueEntry, nextDeskVersion, versionKeyForItem } from '../Classroom/deskQueue.js';
import { buildSyllabusDeskItem } from './gradebook/syllabusPaper.js';
import ClassroomLive from '../Classroom/ClassroomLive.jsx';
import GameMenu from '../../../components/GameMenu.jsx';
import { plainTextFromHtml } from '../Classroom/richBoard.js';
import {
  getAIMode, setAIMode, checkLocalLLMStatus, generateJSON, warmUpModel
} from '../../../services/localLLM.js';
import { senderTypeFromCategory } from '../../../services/agents/emailAgent/validator.js';
import { errorLabel } from '../../../services/agents/emailAgent/index.js';

const APPS = [
  { key: 'classroom', label: 'CLASSROOM', sub: 'BEV Live', available: true },
  { key: 'email', label: 'EMAIL', sub: 'Inbox', available: true },
  { key: 'attendance', label: 'ATTENDANCE', sub: 'Rosters', available: true },
  { key: 'gradebook', label: 'GRADEBOOK', sub: 'Grades', available: true },
  { key: 'studio', label: 'STUDIO', sub: 'Assignments', available: true },
  { key: 'portal', label: 'PORTAL', sub: 'LMS', available: true },
  { key: 'bellschedule', label: 'BELL SCHEDULE', sub: 'Times', available: true },
  { key: 'notepad', label: 'NOTEPAD', sub: 'Notes', available: true }
];

const INITIAL_STATS = {
  sanity: 70,
  energy: 80,
  adminApproval: 50,
  deptTrust: 50,
  budget: 500
};

const CLOCK = { day: 1, week: 1, quarter: 1, period: 1, periodLabel: 'P1 — Free' };

const DEFAULT_SYLLABUS = {
  categories: [
    { id: 'cat_att', label: 'Attendance', weights: { 1: 15, 2: 15, 3: 15, 4: 15 } },
    { id: 'cat_part', label: 'Participation', weights: { 1: 10, 2: 10, 3: 10, 4: 10 } },
    { id: 'cat_hw', label: 'Homework', weights: { 1: 20, 2: 20, 3: 20, 4: 20 } },
    { id: 'cat_quiz', label: 'Quizzes', weights: { 1: 25, 2: 25, 3: 25, 4: 25 } },
    { id: 'cat_exam', label: 'Exams', weights: { 1: 30, 2: 30, 3: 30, 4: 30 } }
  ],
  cutoffs: { 'A+': 97, A: 93, 'A-': 90, 'B+': 87, B: 83, 'B-': 80, 'C+': 77, C: 73, 'C-': 70, 'D+': 67, D: 63, 'D-': 60 },
  policies: { lateWork: '-10', dropLowest: 0 }
};

// Per-subject seed assignment templates for the player's REAL courses


// Flatten the generated roster into a single colleague pool (player's own card excluded).
function buildColleaguePool({ facultyRoster, playerAvatar, playerDepartment, schoolType, playerGrade }) {
  const roster = facultyRoster
    || generateFacultyRoster(schoolType || 'High', playerAvatar || null, playerDepartment, playerGrade ?? 11);
  return Object.values(roster)
    .flat()
    .filter((member) => member && !member.isPlayer);
}

// Derive a deterministic retro .edu address from a name (directory / compose).
function emailFor(name, kind = 'staff') {
  const parts = String(name || '').trim().split(/\s+/);
  const first = (parts[0] || 'user').toLowerCase().replace(/[^a-z0-9]/g, '');
  const last = (parts[parts.length - 1] || 'user').toLowerCase().replace(/[^a-z0-9]/g, '');
  return kind === 'student' ? `${first}.${last}@student.retroacademy.edu` : `${first}.${last}@retroacademy.edu`;
}

// Human schedule line for a faculty member (no stored schedule -> derive from role).
function facultyScheduleLine(staff) {
  const role = String(staff?.role || '').toLowerCase();
  if (/principal|dean/.test(role)) return 'Office Hours · Admin Wing · All Day';
  if (/counselor/.test(role)) return 'Student Appointments · Guidance Office';
  if (/nurse/.test(role)) return 'Clinic Hours · Nurse Office · All Day';
  if (/cafeteria|meal|food/.test(role)) return 'Lunch Service · Cafeteria · Waves 1-4';
  if (/custodian|maintenance|building|facilit/.test(role)) return 'Facilities · Campus · Rotating';
  if (/librar|media/.test(role)) return 'Media Center · Library · All Day';
  return `Periods 1-6 · ${staff?.courseSpecialty || 'Core Instruction'}`;
}

// Human schedule line for a student (rosterLabel already carries class | section | period).
function studentScheduleLine(student) {
  return student?.rosterLabel || `${student?.className || 'Class'} · ${student?.sectionCode || 'Section'}`;
}

const makeId = (prefix) => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
const messageTs = (messageCount, day) => `P${(messageCount % 8) + 1} · Day ${day}`;

// A day = the shared live block schedule (see Classroom/liveClock.js);
// 5 school days per week, 2 weeks per quarter.
const DAYS_PER_QUARTER = 10;

function nextClock(clock) {
  const day = clock.day + 1;
  return {
    day,
    week: Math.ceil(day / 5),
    quarter: clamp(Math.ceil(day / DAYS_PER_QUARTER), 1, 4),
    period: 1,
    periodLabel: 'P1 — Free'
  };
}

function createThread(staffMember, email, seedIndex, day = 1) {
  const senderType = email.senderType || senderTypeFromCategory(email.category);
  const urgency = (email.urgency === 'urgent' || email.urgency === 'high')
    ? 'urgent'
    : (email.urgency === 'low' ? 'low' : 'normal');
  return {
    id: makeId('thread'),
    staffId: staffMember?.id || null,
    senderName: email.senderName || staffMember?.name || 'Staff',
    senderRole: email.senderRole || staffMember?.role || '',
    senderCourse: staffMember?.courseSpecialty || null,
    senderType,
    category: email.category || null,
    urgency,
    subject: email.subject,
    meterDelta: email.meterDelta || null,
    messages: [{ from: 'them', body: email.body, ts: `P${(seedIndex % 8) + 1} · Day ${day}` }],
    unread: true,
    resolved: false,
    waiting: false,
    error: null,
    archived: false,
    trashed: false,
    flagged: false
  };
}

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const signedDelta = (value) => (value > 0 ? `+${Math.round(value)}` : `${Math.round(value) || '0'}`);

// Okabe-Ito palette — the console default (the old CB-safe toggle is gone).
// Every meter also carries a glyph cue so meaning never rides on hue alone
// ('^' sky, '~' orange, '#' blue, '%' vermilion).
const CB_PALETTE = {
  sanity: '#56B4E9', // sky
  energy: '#E69F00', // orange
  admin: '#0072B2', // blue
  dept: '#D55E00', // vermilion
  warn: '#E69F00'
};

export default function MainConsole({ facultyRoster = null, playerAvatar = null, playerDepartment = null, schoolType = null, playerGrade = null, onExit, onSave = null, hasUnsavedChanges = false }) {
  // Setup alignment: derive the REAL schedule/rosters/classes from the Teacher
  // Set Up snapshot (contract schedule + school type). Standalone boots fall back.
  // This MUST come first — everything below keys off the derived schedule.
  const profile = useMemo(
    () => deriveConsoleProfile({ playerAvatar, schoolType, playerDepartment, playerGrade }),
    [playerAvatar, schoolType, playerDepartment, playerGrade]
  );
  const schedule = profile.derived ? profile.schedule : DEFAULT_SCHEDULE;
  const TEACHING_PERIODS = schedule
    .filter((entry) => entry.teaching)
    .map((entry) => entry.period);
  const [colleagues] = useState(() => (
    buildColleaguePool({ facultyRoster, playerAvatar, playerDepartment, schoolType, playerGrade })
  ));
  const [fallbackStudents] = useState(() => (
    generateRoster(22).map((student, index) => ({
      ...student,
      // same directory-style pixel look as the derived classroom rosters
      appearance: buildStudentPixelAppearance('standalone-roster', index)
    }))
  ));
  const periodStudents = useCallback((period) => {
    if (profile.derived && profile.periodRosters?.[period]) return profile.periodRosters[period];
    return fallbackStudents;
  }, [profile, fallbackStudents]);

  // Attendance owns its own period selector — pass the union of all period rosters.
  const attStudents = useMemo(() => {
    if (!profile.derived) return fallbackStudents;
    const union = [];
    const seen = new Set();
    schedule.forEach((entry) => {
      if (!entry.teaching) return;
      (periodStudents(entry.period) || []).forEach((student) => {
        if (!seen.has(student.id)) { seen.add(student.id); union.push(student); }
      });
    });
    return union.length ? union : fallbackStudents;
  }, [profile, schedule, periodStudents, fallbackStudents]);

  // COMPOSE DIRECTORY — faculty + students flattened with derived .edu addresses
  // and a human schedule line, mirroring the Set Up directory for quick emailing.
  const directoryFaculty = useMemo(() => colleagues.map((member) => ({
    id: member.id || member.name,
    kind: 'faculty',
    name: member.name,
    role: member.role || '',
    course: member.courseSpecialty || null,
    email: emailFor(member.name, 'staff'),
    schedule: facultyScheduleLine(member)
  })), [colleagues]);

  const directoryStudents = useMemo(() => attStudents.map((student) => ({
    id: student.id,
    kind: 'student',
    name: student.name,
    role: student.className || 'Student',
    course: student.sectionCode || null,
    email: emailFor(student.name, 'student'),
    schedule: studentScheduleLine(student)
  })), [attStudents]);

  const [activeApp, setActiveApp] = useState('email');
  const [stats, setStats] = useState(INITIAL_STATS);
  // Playable clock — advances period by period, day by day.
  const [clock, setClock] = useState(CLOCK);
  // SHARED LIVE CLOCK: each tick advances SIM_SECONDS_PER_TICK in-game seconds
  // (1x = 10 in-game s per real s; 2x = 20 in-game s per real s). PAUSE freezes
  // only this clock and room meter drift — attendance, STUDIO, EMAIL and the
  // whiteboard stay usable. The block schedule (liveClock.js) maps the minute
  // onto the real day, so wall clock, period and bell phases drive RETRO-OS +
  // the BEV Classroom together — no manual day/period skipping.
  const [liveSeconds, setLiveSeconds] = useState(0);
  const liveMinute = Math.floor(liveSeconds / 60);
  const [speed, setSpeed] = useState(1);

  // Full-screen mode: 'console' | 'classroom' (the desk computer toggles back).
  const [screen, setScreen] = useState('console');
  // Interactive Whiteboard (docs-style rich HTML, sanitized on write) +
  // Notepad — lifted so RETRO-OS ↔ Classroom toggles never wipe what the
  // teacher wrote.
  const [whiteboard, setWhiteboard] = useState({ html: '' });
  const [notepad, setNotepad] = useState('');
  const [notepadName, setNotepadName] = useState('CLASS NOTES');
  // NOTEPAD tab resize: the pad's px height (drag the grip or step − / +)
  const [notepadPx, setNotepadPx] = useState(420);
  // NOTEPAD tabs: tab 1 mirrors the shared CLASS NOTE; extra tabs are personal
  const [notepadTabs, setNotepadTabs] = useState([{ id: 'note_1', name: 'PERSONAL', text: '' }]);
  const [notepadTab, setNotepadTab] = useState(0);
  // derived: the ACTIVE tab's text — the classroom hotbar's pad binds here
  const notepadTabText = notepadTab === 0 ? notepad : (notepadTabs[notepadTab - 1] ? notepadTabs[notepadTab - 1].text : '');
  const setNotepadTabText = (next) => {
    if (notepadTab === 0) setNotepad(next);
    else setNotepadTabs((current) => current.map((tab, tabIndex) => (tabIndex === notepadTab - 1 ? { ...tab, text: next } : tab)));
  };

  const switchNotepadTab = (index) => setNotepadTab(Math.max(0, Math.min(notepadTabs.length, Number(index) || 0)));
  const renameNotepadTab = (index, name) => {
    if (Math.round(Number(index)) === 0) { setNotepadName(String(name || '').trim().slice(0, 24) || 'CLASS NOTES'); return; }
    setNotepadTabs((current) => current.map((tab, tabIndex) => (tabIndex === Math.max(0, index - 1) ? { ...tab, name: String(name || '').slice(0, 24) || tab.name } : tab)));
  };
  const addNotepadTab = () => setNotepadTabs((current) => {
    const next = [...current, { id: `note_${makeId('t')}`, name: `NOTE ${current.length + 2}`, text: '' }];
    setNotepadTab(next.length);
    return next;
  });
  const closeNotepadTab = (index) => {
    if (index <= 0 || notepadTabs.length <= 1) return; // the CLASS NOTE always leads
    setNotepadTabs((current) => current.filter((_, tabIndex) => tabIndex !== index - 1));
    setNotepadTab((current) => (current === index ? (index - 1 <= 0 ? 0 : index - 1) : (current > index ? current - 1 : current)));
  };
  // Live classroom meters + per-student desk statuses/thoughts.
  const [classroom, setClassroom] = useState({
    meters: { focus: 60, noise: 25, morale: 65, trust: 60, panic: 10 },
    statuses: {},
    thoughts: {}
  });
  // Stats snapshot at the start of the day, for the End-of-Day delta summary.
  const [dayStartStats, setDayStartStats] = useState(INITIAL_STATS);
  const [daySummary, setDaySummary] = useState(null);
  // Front-office warnings already sent for skipped attendance (`D{day}:P{period}` keys).
  const [attendanceWarned, setAttendanceWarned] = useState({});
  const dayLogRef = useRef({ emails: 0, budgetSpent: 0 });
  const [attendance, setAttendance] = useState({ marks: {}, posted: {}, postedDays: {} });
  const [toast, setToast] = useState(null);
  // Per-class (per period) syllabus: each teaching period owns its weights/scale/policies.
  const [syllabi, setSyllabi] = useState(() => buildInitialSyllabi(schedule));
  const [syllabusDrafts, setSyllabusDrafts] = useState(() => buildInitialSyllabi(schedule));
  const [gradePeriod, setGradePeriod] = useState(TEACHING_PERIODS[0]);
  // DAY 1 CLEAN SLATE: new saves start with zero assignments, zero grades, zero
  // portal posts/submissions. Real work appears only when the teacher acts —
  // pushes from STUDIO, the attendance-sync column, or stream posts.
  const [assignments, setAssignments] = useState([]);
  const [grades, setGrades] = useState({});
  const [gradeSubTab, setGradeSubTab] = useState('gradebook');
  const [pendingLeave, setPendingLeave] = useState(null);
  // STUDIO: materials persist in the shell so they survive app switching.
  const [studioLibrary, setStudioLibrary] = useState([]);
  // PORTAL: stream posts + per-assignment submission states, lifted for tab-switching.
  const [portalPosts, setPortalPosts] = useState([]);
  const [portalSubmissions, setPortalSubmissions] = useState({});
  const ignoredComplaintsRef = useRef(0); // muted complaint streak → office email
  // EMAIL — DAY 1: an empty inbox. Every email is earned by gameplay (an
  // extreme STUDIO push, wasted blank sheets, attendance/policy triggers, or
  // the Daily Bell Loop) — never seeded.
  const [threads, setThreads] = useState([]);

  const unreadCount = useMemo(
    () => threads.filter((thread) => thread.unread && !thread.archived && !thread.trashed).length,
    [threads]
  );

  const departmentLabel = useMemo(() => {
    if (typeof playerDepartment === 'string') return playerDepartment;
    if (playerDepartment && typeof playerDepartment === 'object') return playerDepartment.id || playerDepartment.name || 'General';
    return 'General';
  }, [playerDepartment]);

  const schoolContext = useMemo(
    () => ({
      day: clock.day,
      period: clock.period,
      department: departmentLabel,
      // LOCAL AI context: the model sees the real board + the live classroom
      boardText: plainTextFromHtml(whiteboard?.html || ''),
      classroomMeters: classroom.meters
    }),
    [clock.day, clock.period, departmentLabel, whiteboard, classroom.meters]
  );

  // AUTO-CHECK OLLAMA HEALTH on boot — flips AI: LOCAL automatically when it runs.
  useEffect(() => {
    checkLocalLLMStatus().then((status) => {
      if (status.online && getAIMode() !== 'local') setAIMode('local');
      if (status.online) warmUpModel(); // pre-load the model so the first email is instant
    }).catch(() => { /* offline stays offline */ });
  }, []);

  const staffForTrigger = useCallback((trigger) => {
    const wanted = {
      panic: [/counselor/, /nurse/, /principal|dean/, /.*/],
      inflation: [/principal|dean/, /department head|department/, /.*/],
      copier: [/custodian|facilit|maintenance/, /secretary|office|reception/, /cafeteria|meal/, /principal|dean/, /.*/],
      budget: [/secretary|office|reception/, /principal|dean/, /.*/],
      cheating: [/assistant|vice|dean|principal/, /counselor/, /.*/],
      inflated: [/department head|department/, /principal|dean/, /counselor/, /.*/],
      brokeLink: [/secretary|office|reception/, /principal|dean/, /counselor/, /.*/]
    }[trigger] || [/.*/];
    for (const matcher of wanted) {
      const found = colleagues.find((member) => matcher.test(String(member.role || '').toLowerCase()));
      if (found) return found;
    }
    return colleagues[0] || null;
  }, [colleagues]);


  const applyStatEffects = useCallback((effects) => {
    if (!effects) return;
    setStats((current) => ({
      sanity: clamp(current.sanity + (effects.sanity || 0), 0, 100),
      energy: clamp(current.energy + (effects.energy || 0), 0, 100),
      adminApproval: clamp(current.adminApproval + (effects.adminApproval || 0), 0, 100),
      deptTrust: clamp(current.deptTrust + (effects.deptTrust || 0), 0, 100),
      budget: Math.max(0, current.budget + (effects.budget || 0))
    }));
  }, []);

  // meterDelta (the emailAgent contract) spans two state systems: admin/dept/sanity
  // land on the console vitals, morale/trust land on the live classroom meters.
  const applyMeterDelta = useCallback((delta) => {
    if (!delta) return;
    setStats((current) => ({
      sanity: clamp(current.sanity + (delta.sanity || 0), 0, 100),
      energy: current.energy,
      adminApproval: clamp(current.adminApproval + (delta.admin || 0), 0, 100),
      deptTrust: clamp(current.deptTrust + (delta.dept || 0), 0, 100),
      budget: current.budget
    }));
    setClassroom((current) => {
      const meters = current.meters || { focus: 60, noise: 25, morale: 65, trust: 60, panic: 10 };
      return {
        ...current,
        meters: {
          ...meters,
          morale: clamp((meters.morale || 0) + (delta.morale || 0), 0, 100),
          trust: clamp((meters.trust || 0) + (delta.trust || 0), 0, 100)
        }
      };
    });
  }, []);

  const applyThreadUpdate = useCallback((threadId, updater) => {
    setThreads((current) => current.map((thread) => (thread.id === threadId ? updater(thread) : thread)));
  }, []);

  const handleOpenThread = useCallback((threadId) => {
    applyThreadUpdate(threadId, (thread) => ({ ...thread, unread: false }));
  }, [applyThreadUpdate]);

  const handleToggleFlag = useCallback((threadId) => {
    applyThreadUpdate(threadId, (thread) => ({ ...thread, flagged: !thread.flagged }));
  }, [applyThreadUpdate]);

  const handleToggleArchive = useCallback((threadId) => {
    applyThreadUpdate(threadId, (thread) => ({ ...thread, archived: !thread.archived }));
  }, [applyThreadUpdate]);

  const handleTrashThread = useCallback((threadId) => {
    applyThreadUpdate(threadId, (thread) => ({ ...thread, trashed: true }));
  }, [applyThreadUpdate]);

  const handleRestoreThread = useCallback((threadId) => {
    applyThreadUpdate(threadId, (thread) => ({ ...thread, trashed: false, archived: false }));
  }, [applyThreadUpdate]);

  const handleDeleteThread = useCallback((threadId) => {
    setThreads((current) => current.filter((thread) => thread.id !== threadId));
  }, []);

  // Show a short retro confirmation toast that clears itself.
  useEffect(() => {
    if (!toast) return undefined;
    const timeoutId = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  // NEW GAME CLEAN SLATE: the console keeps all state in React (nothing persists
  // today), but any legacy keys saved under the console prefix are stripped on
  // boot so an old test session can never bleed into a fresh run.
  useEffect(() => {
    const prefix = 'retro-console:';
    try {
      Object.keys(window.localStorage || {})
        .filter((key) => key.startsWith(prefix))
        .forEach((key) => window.localStorage.removeItem(key));
    } catch { /* blocked storage = already isolated per session */ }
    try {
      Object.keys(window.sessionStorage || {})
        .filter((key) => key.startsWith(prefix))
        .forEach((key) => window.sessionStorage.removeItem(key));
    } catch { /* blocked storage = already isolated per session */ }
  }, []);

  const handleMarks = useCallback((period, studentId, patch) => {
    setAttendance((current) => ({
      ...current,
      marks: {
        ...current.marks,
        [period]: {
          ...(current.marks[period] || {}),
          [studentId]: patch
        }
      }
    }));
  }, []);

  // First POST saves the roll call (+admin on a clean roster). Pressing it
  // again UPDATES the posted record with the latest marks/notes instead of
  // locking — the day's posted slot stays lit either way.


  const handlePostAttendance = useCallback((period) => {
    const periodRoster = periodStudents(period);
    setAttendance((current) => {
      const wasPosted = Boolean(current.posted[period]);
      const marks = current.marks[period] || {};
      const markedCount = Object.keys(marks).length;
      const clean = markedCount === periodRoster.length && markedCount > 0;

      if (!wasPosted) {
        setStats((statCurrent) => ({
          ...statCurrent,
          adminApproval: clamp(statCurrent.adminApproval + (clean ? 2 : 1), 0, 100)
        }));
      }
      setToast(wasPosted
        ? `P${period} ATTENDANCE UPDATED ✓ (${markedCount}/${periodRoster.length} MARKED)`
        : `P${period} ATTENDANCE POSTED ✓${clean ? ' — CLEAN ROSTER +2 ADMIN' : ' +1 ADMIN'}`);

      // The 5-day pattern keeps a per-period snapshot of what was actually
      // marked: postedDays[day][period] = { studentId: code }. The marker then
      // colors by the student's own real code (A red, T amber, …), and
      // re-posting a period replaces its snapshot.
      return {
        ...current,
        posted: { ...current.posted, [period]: true },
        postedDays: {
          ...(current.postedDays || {}),
          [clock.day]: {
            ...(current.postedDays?.[clock.day] || {}),
            [period]: Object.fromEntries(
              Object.entries(marks).map(([studentId, mark]) => [studentId, mark?.code || 'P'])
            )
          }
        }
      };
    });
  }, [periodStudents, clock.day]);

  const bellDayName = dayNameFor(clock.day);
  const bellWave = playerAvatar?.randomLunchWave || playerAvatar?.contractLunchWave || 'Wave 1';
  const dayTimeline = useMemo(
    () => buildDayTimeline(playerAvatar?.contractSchedule || legacyTimelineFromSchedule(schedule), { dayName: bellDayName, lunchWave: bellWave }),
    [playerAvatar?.contractSchedule, bellDayName, bellWave, schedule]
  );
  const live = useMemo(
    () => resolveTimeline(dayTimeline, liveMinute),
    [dayTimeline, liveMinute]
  );

  // A subtle dock dot for any ROLL-CALL block (class / homeroom / study
  // hall) that has already ENDED on the bell timeline without posted marks.
  const attendancePending = useMemo(
    () => (dayTimeline.blocks || []).some((block) => (
      block.kind === 'block'
      && (block.teaching || block.attending)
      && block.end <= liveMinute
      && !attendance.posted[block.period]
    )),
    [dayTimeline, liveMinute, attendance.posted]
  );

  // PORTAL dock badge: unread student comments + unreviewed flagged submissions.
  const portalNotice = useMemo(() => {
    let count = 0;
    portalPosts.forEach((post) => {
      (post.comments || []).forEach((comment) => {
        if (comment.unread && !comment.mine) count += 1;
      });
    });
    Object.values(portalSubmissions).forEach((entry) => {
      Object.values(entry.statuses || {}).forEach((studentEntry) => {
        if (studentEntry.status === 'FLAGGED' && studentEntry.flag && !studentEntry.reviewed) count += 1;
      });
    });
    return count;
  }, [portalPosts, portalSubmissions]);

  // --- Gradebook / syllabus wiring (per-class: everything keyed by the selected period) ---
  // LINKED SYLLABUS: periods with the same class name + type share one syllabus.
  const linkedSyllabusPeriods = useMemo(
    () => linkedPeriodsFor(schedule, gradePeriod).map((entry) => entry.period),
    [schedule, gradePeriod]
  );
  const activeSyllabus = syllabi[gradePeriod] || DEFAULT_SYLLABUS;
  const activeSyllabusDraft = syllabusDrafts[gradePeriod] || DEFAULT_SYLLABUS;
  const isSyllabusDraftDirty = useMemo(
    () => JSON.stringify(activeSyllabusDraft) !== JSON.stringify(activeSyllabus),
    [activeSyllabusDraft, activeSyllabus]
  );
  const syllabusPublishAllowed = QUARTERS.every((q) => totalWeight(activeSyllabusDraft.categories, q) === 100);

  // Guarded navigation: leaving the Syllabus Maker with unsaved changes pops the modal.
  const requestSwitch = useCallback((action) => {
    if (gradeSubTab === 'syllabus' && isSyllabusDraftDirty) setPendingLeave(action);
    else action();
  }, [gradeSubTab, isSyllabusDraftDirty]);

  const switchGradeSubTab = useCallback((tab) => {
    requestSwitch(() => setGradeSubTab(tab));
  }, [requestSwitch]);

  const switchGradePeriod = useCallback((period) => {
    requestSwitch(() => setGradePeriod(period));
  }, [requestSwitch]);

  // Publishing always normalizes: clamps cutoffs so mid-edit fields can't leak through.
  const cleanPublishedSyllabus = useCallback((draftValue) => ({
    ...draftValue,
    cutoffs: normalizeCutoffs(draftValue.cutoffs)
  }), []);




  const updateSyllabusDraft = useCallback((updater) => {
    setSyllabusDrafts((current) => {
      const active = current[gradePeriod] || DEFAULT_SYLLABUS;
      const next = updater(active);
      const updated = { ...current };
      linkedSyllabusPeriods.forEach((linkedPeriod) => { updated[linkedPeriod] = next; });
      return updated;
    });
  }, [gradePeriod, linkedSyllabusPeriods]);

  const handleSetGrade = useCallback((assignmentId, studentId, value) => {
    setGrades((current) => {
      const row = { ...(current[assignmentId] || {}) };
      if (value === undefined) delete row[studentId];
      else row[studentId] = value;
      return { ...current, [assignmentId]: row };
    });
  }, []);

  const handleSyncAttendance = useCallback(() => {
    const postedPeriods = schedule.filter((entry) => entry.teaching && attendance.posted[entry.period]);
    if (postedPeriods.length === 0) {
      setToast('SYNC NEEDS POSTED ATTENDANCE FIRST');
      return;
    }
    const assignmentId = 'asg_attendance_sync';
    const maxPoints = postedPeriods.length * 10;
    setAssignments((current) => (
      current.some((assignment) => assignment.id === assignmentId)
        ? current.map((assignment) => (assignment.id === assignmentId ? { ...assignment, maxPoints, period: gradePeriod } : assignment))
        : [...current, {
          id: assignmentId,
          title: 'Attendance Participation (Synced)',
          category: 'Attendance',
          maxPoints,
          period: gradePeriod,
          day: clock.day,
          quarter: clock.quarter
        }]
    ));
    const syncRoster = periodStudents(gradePeriod);
    setGrades((current) => {
      const row = { ...(current[assignmentId] || {}) };
      syncRoster.forEach((student) => {
        let points = 0;
        postedPeriods.forEach((entry) => {
          const code = attendance.marks[entry.period]?.[student.id]?.code;
          points += code === 'P' ? 10 : (code === 'T' || code === 'E' || code === 'D') ? 5 : 0;
        });
        row[student.id] = points;
      });
      return { ...current, [assignmentId]: row };
    });
    setToast(`ATTENDANCE SYNCED TO P${gradePeriod} — ${postedPeriods.length} POSTED PERIOD${postedPeriods.length === 1 ? '' : 'S'}`);
  }, [attendance.posted, attendance.marks, periodStudents, gradePeriod, clock.day, clock.quarter, schedule]);

  // --- STUDIO wiring: saved library + pushing generated material into the gradebook ---
  // Slides charge their print-handout run at SAVE (item.cost); paper tools charge at PUSH.
  const handleSaveStudioItem = useCallback((item) => {
    setStudioLibrary((current) => [item, ...current]);
    const cost = Math.round(Number(item.cost || 0) * 100) / 100;
    if (cost > 0) {
      setStats((statCurrent) => ({ ...statCurrent, budget: Math.max(0, statCurrent.budget - cost) }));
      setToast(`PRINT RUN CHARGED — -${cost.toFixed(2)} DEPT BUDGET`);
    }
  }, []);

  const handleDeleteStudioItem = useCallback((itemId) => {
    setStudioLibrary((current) => current.filter((item) => item.id !== itemId));
  }, []);

  // STUDIO PUSH — a generated assignment lands in the gradebook and the whole
  // school reacts: budget, sanity/energy, admin/dept trust, and sometimes an
  // urgent in-character email from the staff member who "heard about it".


  // ACTIVE DESK QUEUE: published syllabi and saved STUDIO paper items placed on
  // the teacher's desk for a live hand-out (tray → popover → HAND OUT / REMOVE).
  // Clicking publish / PLACE ON DESK again appends a NEW updated version card
  // to the right, so earlier versions stay available and nothing is overwritten.
  const [deskQueue, setDeskQueue] = useState([]);
  const queueOnDesk = useCallback((item, period, options = {}) => {
    const targetPeriod = period || clock.period;
    const roster = periodStudents(targetPeriod) || [];
    const plan = handOutPlan(item, roster.length);
    const versionKey = versionKeyForItem(item, targetPeriod);
    const nextVersion = nextDeskVersion(deskQueue, versionKey, targetPeriod);
    const queuedItem = {
      ...item,
      note: plan.digital ? 'DIGITAL' : `${plan.studentsCovered}/${roster.length} COPIES`
    };
    setDeskQueue((current) => appendDeskQueueEntry(current, queuedItem, targetPeriod, makeId).queue);
    if (!options.suppressToast) {
      setToast(`[PLACED ON DESK · V${nextVersion}${nextVersion > 1 ? ' · UPDATED' : ''} · ${(item?.title || 'PAPER').slice(0, 24).toUpperCase()} · ${plan.digital ? 'DIGITAL — HANDS OUT FREE' : `${plan.studentsCovered}/${roster.length} COPIES`}]`);
    }
    return nextVersion;
  }, [deskQueue, periodStudents, clock.period]);
  const removeFromDeskQueue = useCallback((uid) => {
    setDeskQueue((current) => current.filter((entry) => entry.uid !== uid));
    setToast('REMOVED FROM DESK — STILL SAFE IN YOUR LIBRARY / SYLLABUS ✓');
  }, []);

  // Extreme syllabus choices ripple: brutal scales fire parent/department
  // panic emails; inflated scales summon the rigor inquisition.
  const publishSyllabusRipples = useCallback((clean, deskNote = '') => {
    const letters = LETTER_ROWS.filter((row) => row.letter !== 'F');
    const scale = normalizeCutoffs(clean.cutoffs);
    const avgDelta = letters.reduce((sum, row) => sum + (scale[row.letter] - row.defaultPct), 0) / letters.length;
    const avgWeights = (clean.categories || []).map((cat) => QUARTERS.reduce((sum, q) => sum + weightFor(cat, q), 0) / QUARTERS.length);
    const biggestWeight = avgWeights.length ? Math.max(...avgWeights) : 0;
    const brutal = avgDelta >= 3 || biggestWeight >= 55 || clean.policies?.lateWork === 'zero';
    const lenient = avgDelta <= -3 || Number(clean.policies?.dropLowest) >= 2;

    if (brutal) {
      const member = staffForTrigger('panic');
      const email = member ? buildAssignmentEmail(member, 'panic', {
        title: `the new P${gradePeriod} grading scale`,
        pages: 0,
        expectedAvg: Math.max(35, Math.round(72 - avgDelta * 4))
      }) : null;
      if (email) {
        const thread = createThread(member, email, clock.period, clock.day);
        setThreads((current) => [thread, ...current]);
        dayLogRef.current.emails += 1;
      }
      setStats((statCurrent) => ({ ...statCurrent, adminApproval: clamp(statCurrent.adminApproval - 1, 0, 100), deptTrust: clamp(statCurrent.deptTrust - 1, 0, 100) }));
      setToast(`[P${gradePeriod} SYLLABUS PUBLISHED · PANIC: HIGH · -1 ADMIN · PARENT EMAILS INCOMING${deskNote}]`);
      return;
    }
    if (lenient) {
      const member = staffForTrigger('inflation');
      const email = member ? buildAssignmentEmail(member, 'inflation', {
        title: `your P${gradePeriod} syllabus`,
        pages: 0,
        expectedAvg: 99
      }) : null;
      if (email) {
        const thread = createThread(member, email, clock.period, clock.day);
        setThreads((current) => [thread, ...current]);
        dayLogRef.current.emails += 1;
      }
      setToast(`[P${gradePeriod} SYLLABUS PUBLISHED · GRADE INFLATION FLAGGED · NEW EMAIL FROM DEPARTMENT${deskNote}]`);
      return;
    }
    setToast(`[P${gradePeriod} SYLLABUS PUBLISHED · STABLE SCALE · GRADES RECALCULATED${deskNote}]`);
  }, [gradePeriod, clock.period, clock.day, staffForTrigger]);


  const writeSyllabusToLinked = useCallback((setter, clean) => {
    setter((current) => {
      const updated = { ...current };
      linkedSyllabusPeriods.forEach((linkedPeriod) => { updated[linkedPeriod] = clean; });
      return updated;
    });
  }, [linkedSyllabusPeriods]);

  // Publishing snapshots the syllabus onto the desk queue of every linked
  // period. Repeat publishes append a NEW updated version to the right.
  const queuePublishedSyllabusOnDesk = useCallback((clean) => {
    const periods = linkedSyllabusPeriods.length ? linkedSyllabusPeriods : [gradePeriod];
    let primaryVersion = 1;
    periods.forEach((period) => {
      const periodLabel = schedule.find((entry) => entry.period === period)?.label || `P${period}`;
      const version = queueOnDesk(
        buildSyllabusDeskItem({ draft: clean, period, periodLabel, schoolType }),
        period,
        { suppressToast: true }
      );
      if (period === gradePeriod) primaryVersion = version;
    });
    return ` · ON DESK V${primaryVersion}${primaryVersion > 1 ? ' (UPDATED)' : ''}`;
  }, [linkedSyllabusPeriods, gradePeriod, schedule, schoolType, queueOnDesk]);

  const handlePublishSyllabus = useCallback(() => {
    const clean = cleanPublishedSyllabus(activeSyllabusDraft);
    writeSyllabusToLinked(setSyllabi, clean);
    writeSyllabusToLinked(setSyllabusDrafts, clean);
    const deskNote = queuePublishedSyllabusOnDesk(clean);
    publishSyllabusRipples(clean, deskNote);
  }, [activeSyllabusDraft, cleanPublishedSyllabus, writeSyllabusToLinked, queuePublishedSyllabusOnDesk, publishSyllabusRipples]);

  const handleSaveAndLeave = useCallback(() => {
    if (!syllabusPublishAllowed) return;
    const clean = cleanPublishedSyllabus(activeSyllabusDraft);
    writeSyllabusToLinked(setSyllabi, clean);
    writeSyllabusToLinked(setSyllabusDrafts, clean);
    const deskNote = queuePublishedSyllabusOnDesk(clean);
    publishSyllabusRipples(clean, deskNote);
    const action = pendingLeave;
    setPendingLeave(null);
    action?.();
  }, [syllabusPublishAllowed, activeSyllabusDraft, pendingLeave, cleanPublishedSyllabus, writeSyllabusToLinked, queuePublishedSyllabusOnDesk, publishSyllabusRipples]);

  const handleDiscardAndLeave = useCallback(() => {
    setSyllabusDrafts((current) => {
      const updated = { ...current };
      linkedSyllabusPeriods.forEach((linkedPeriod) => {
        updated[linkedPeriod] = syllabi[linkedPeriod] || DEFAULT_SYLLABUS;
      });
      return updated;
    });
    const action = pendingLeave;
    setPendingLeave(null);
    action?.();
  }, [linkedSyllabusPeriods, syllabi, pendingLeave]);


  // A STUDIO push simultaneously creates the CLASSWORK entry, a STREAM
  // announcement (with reactive student comments) and simulated SUBMISSIONS —
  // the spec's panic + digital flag rates directly shape who misses it.
  const ingestPortalPost = useCallback((assignment, { panic, submission, dueLabel, brokenLink, variance = null, blankPaper = false, rubricSummary = null }) => {
    const rosterForAssignment = periodStudents(assignment.period) || fallbackStudents;
    const post = buildPost({
      kind: 'assignment',
      title: assignment.title,
      meta: {
        period: assignment.period,
        dueLabel,
        points: assignment.maxPoints,
        submission,
        panic
      }
    });
    post.body = assignmentPostBody({
      title: assignment.title,
      kindLabel: assignment.portal?.sourceTool === 'quiz' ? 'ASSIGNMENT' : 'CLASSWORK',
      dueLabel,
      points: assignment.maxPoints
    });
    if (blankPaper) {
      post.body += ' NOTE: the attachment is, on careful review, completely blank. This is believed to be intentional.';
    }
    if (rubricSummary) {
      post.body += ` RUBRIC ATTACHED: ${rubricSummary}. Read it. It is shorter than the appeals process.`;
    }
    post.comments = buildStudentComments({
      students: rosterForAssignment,
      panic,
      submission,
      brokenLink: Boolean(brokenLink),
      variance,
      blankPaper: Boolean(blankPaper),
      rubric: Boolean(rubricSummary)
    }).map((comment) => (
      comment.complaint === 'brokenLink' ? { ...comment, body: `${comment.body} (the file is "${assignment.id.slice(-6)}.pdf")` } : comment
    ));
    setPortalPosts((current) => [post, ...current]);
    setPortalSubmissions((current) => ({
      ...current,
      [assignment.id]: {
        archived: false,
        statuses: simulateSubmissions({
          students: rosterForAssignment,
          assignmentTitle: assignment.title,
          panic,
          digital: submission === 'digital',
          gradingMode: assignment.portal?.gradingMode || 'full'
        })
      }
    }));
  }, [periodStudents, fallbackStudents]);

  const handlePushToGradebook = useCallback(({
    title, category, maxPoints, period,
    telemetry = null, trigger = null,
    submission = 'paper', gradingMode = 'full', sourceTool = null, dueLabel = 'next class',
    latePenalty = 'ten', parentSignature = false
  }) => {
    const assignment = {
      id: makeId('asg'),
      title: String(title || 'Untitled Material').slice(0, 40),
      category: String(category || 'Homework'),
      maxPoints: Math.max(1, Math.round(Number(maxPoints) || 0)),
      period: Number(period) || (TEACHING_PERIODS[0] || 1),
      day: clock.day,
      quarter: clock.quarter,
      portal: {
        submission: submission === 'digital' ? 'digital' : 'paper',
        panic: telemetry?.panic || 'LOW',
        expectedAvg: Number.isFinite(Number(telemetry?.expectedAvg)) ? Number(telemetry.expectedAvg) : 78,
        gradingMode,
        sourceTool: sourceTool || 'hw',
        dueLabel: String(dueLabel || 'next class'),
        maxSingleQuestionShare: Number(telemetry?.maxSingleQuestionShare || 0),
        latePenalty,
        parentSignature: Boolean(parentSignature)
      }
    };
    setAssignments((current) => [...current, assignment]);
    // DIGITAL submissions also post straight to the PORTAL (classwork + stream
    // + simulated submissions). Paper stays analog: gradebook only.
    if (assignment.portal.submission === 'digital') {
      const blankPaperPost = (telemetry?.items ?? 1) === 0 || (telemetry?.totalItems ?? 1) === 0;
      ingestPortalPost(assignment, {
        panic: assignment.portal.panic,
        submission: 'digital',
        dueLabel: assignment.portal.dueLabel,
        brokenLink: sourceTool === 'handout' && Math.random() < 0.35,
        variance: {
          share: Number(telemetry?.maxSingleQuestionShare || 0),
          totalPoints: telemetry?.totalPoints || telemetry?.totalPts
        },
        blankPaper: blankPaperPost,
        rubricSummary: telemetry?.rubricSummary || null
      });
    }

    // --- budget + stat consequences (paper + ink/toner = telemetry.totalCost) ---
    if (telemetry) {
      const printCostValue = Math.round(Number(telemetry.totalCost ?? telemetry.printCost ?? 0) * 100) / 100;
      dayLogRef.current.budgetSpent = Math.round((dayLogRef.current.budgetSpent + printCostValue) * 100) / 100;
      setStats((statCurrent) => ({
        sanity: clamp(statCurrent.sanity - (telemetry.sanityCost || 0), 0, 100),
        energy: clamp(statCurrent.energy - (telemetry.energyCost || 0), 0, 100),
        adminApproval: clamp(statCurrent.adminApproval + (telemetry.adminDelta || 0), 0, 100),
        deptTrust: clamp(statCurrent.deptTrust + (telemetry.deptDelta || 0), 0, 100),
        budget: Math.max(0, statCurrent.budget - printCostValue)
      }));

      // One crisp CRT telemetry line for every cross-app ripple:
      const rippled = (emailName) => (
        `[-$${printCostValue.toFixed(2)} BUDGET · -${telemetry.sanityCost || 0} SANITY · -${telemetry.energyCost || 0} ENERGY`
        + ` · PANIC: ${telemetry.panic || 'LOW'}${emailName ? ` · NEW EMAIL FROM ${emailName.toUpperCase()}` : ''}`
        + ` · P${assignment.period} CLASSWORK + STREAM POSTED]`
      );

      const wasteEmail = trigger || (printCostValue > 18 ? 'copier' : null);
      if (wasteEmail) {
        const member = staffForTrigger(wasteEmail);
        const email = member ? buildAssignmentEmail(member, wasteEmail, {
          title: assignment.title,
          pages: telemetry.pages,
          expectedAvg: telemetry.expectedAvg,
          guessingPenalty: Boolean(telemetry.guessingPenalty),
          bustedBudget: Boolean(telemetry.overBudget)
        }) : null;
        if (member && email) {
          const thread = createThread(member, email, clock.period, clock.day);
          setThreads((current) => [thread, ...current]);
          dayLogRef.current.emails += 1;
          setToast(rippled(member.name.split(' ')[0]));
        } else {
          setToast(rippled(null));
        }
      } else {
        setToast(rippled(null));
      }
    } else {
      setToast(`[-$0.00 BUDGET · P${assignment.period} CLASSWORK + STREAM POSTED · ${assignment.category.toUpperCase()}]`);
    }
  }, [staffForTrigger, ingestPortalPost, clock.day, clock.quarter, clock.period, TEACHING_PERIODS]);

  // --- PORTAL handlers ---
  const handlePortalPost = useCallback((text) => {
    const post = buildPost({ kind: 'teacher', title: 'Announcement', meta: { period: gradePeriod } });
    post.body = String(text || '').slice(0, 280);
    post.comments = buildStudentComments({ students: periodStudents(gradePeriod) || fallbackStudents, panic: 'LOW', submission: 'paper', dueSoon: /quiz|due|test/i.test(post.body) });
    setPortalPosts((current) => [post, ...current]);
    setToast('POSTED TO STREAM');
    // LOCAL AI (optional): upgrade the template comments with Ollama lines that
    // reflect the stream text + live class morale. Template comments keep the
    // stream readable when Ollama is off/dead (fire-and-forget).
    if (getAIMode() === 'local') {
      generateJSON({
        system: 'You voice 2-4 short high-school student reactions to a teacher announcement. Mildly dry, classroom-safe. Each max 20 words.',
        prompt: `Announcement: "${post.body}". Class: focus ${classroom.meters?.focus ?? 50}, morale ${classroom.meters?.morale ?? 60}, noise ${classroom.meters?.noise ?? 25}. Whiteboard: "${plainTextFromHtml(whiteboard?.html || '').slice(0, 100)}".
Respond with strict JSON only: {"comments": ["line", "line", ...]} (2-4 lines).`,
        temperature: 0.85,
        fallback: null
      }).then((result) => {
        const lines = Array.isArray(result?.comments)
          ? result.comments.map((line) => String(line || '').trim()).filter(Boolean).slice(0, 4)
          : [];
        if (!lines.length) return;
        setPortalPosts((current) => current.map((entry) => (entry.id === post.id ? {
          ...entry,
          comments: [
            ...lines.map((line, index) => ({
              id: `comment_ai_${makeId('c')}_${index}`,
              studentName: (periodStudents(gradePeriod) || fallbackStudents)[index % Math.max(1, (periodStudents(gradePeriod) || fallbackStudents).length)]?.name.toUpperCase() || 'A STUDENT',
              body: line,
              unread: true,
              mine: false,
              kind: 'ai'
            })),
            ...(entry.comments || [])
          ]
        } : entry)));
      }).catch(() => { /* templates already posted — AI is optional */ });
    }
  }, [periodStudents, fallbackStudents, gradePeriod, classroom.meters, whiteboard]);

  const handlePortalCommentAction = useCallback((postId, commentId, action, payload = {}) => {
    setPortalPosts((current) => current.map((post) => {
      if (post.id !== postId) return post;
      const comments = post.comments || [];
      const target = comments.find((comment) => comment.id === commentId);
      if (!target) return post;

      if (action === 'reply') {
        const text = String(payload.text || '').trim();
        if (!text) return post;
        return {
          ...post,
          comments: comments.map((comment) => (comment.id === commentId ? {
            ...comment,
            unread: false,
            resolved: comment.complaint ? true : comment.resolved,
            replies: [...(comment.replies || []), text.slice(0, 140)]
          } : comment))
        };
      }

      if (action === 'mute' || action === 'delete') {
        // Muting/deleting a complaint counts as ignoring it — admin notices eventually.
        if (target.complaint && action === 'mute') {
          ignoredComplaintsRef.current += 1;
          if (ignoredComplaintsRef.current >= 2) {
            ignoredComplaintsRef.current = 0;
            const member = staffForTrigger('brokeLink');
            const email = member ? buildAssignmentEmail(member, 'brokeLink', {
              title: 'the portal situation',
              pages: countUnreadComplaints(portalPosts) + 3,
              expectedAvg: null
            }) : null;
            if (email) {
              const thread = createThread(member, email, clock.period, clock.day);
              setThreads((current) => [thread, ...current]);
              setToast('+1 UNREAD EMAIL — SOMEONE IN THE OFFICE NOTICED THE COMPLAINTS');
            }
          }
        }
        return { ...post, comments: comments.filter((comment) => comment.id !== commentId) };
      }

      if (action === 'grant' || action === 'fixLink') {
        const replyText = action === 'grant'
          ? 'EXTENSION GRANTED. Track meets are undefeated. New due date on the item.'
          : 'LINK FIXED. The 2019 horse video remains, as tradition.';
        return {
          ...post,
          comments: comments.map((comment) => (comment.id === commentId ? {
            ...comment,
            unread: false,
            resolved: true,
            replies: [...(comment.replies || []), replyText]
          } : comment))
        };
      }
      return post;
    }));
  }, [portalPosts, staffForTrigger, clock.day, clock.period]);

  const handleSendReminder = useCallback((assignmentId) => {
    const assignment = assignments.find((item) => item.id === assignmentId);
    if (!assignment) return;
    const post = buildPost({ kind: 'reminder', title: `REMINDER: ${assignment.title}`, meta: { period: assignment.period } });
    post.body = reminderPostBody(assignment.title);
    post.comments = buildStudentComments({ students: periodStudents(assignment.period) || fallbackStudents, panic: 'LOW', submission: assignment.portal?.submission || 'paper' });
    setPortalPosts((current) => [post, ...current]);
    setToast('REMINDER POSTED TO STREAM');
  }, [assignments, periodStudents, fallbackStudents]);

  const handlePortalArchive = useCallback((assignmentId) => {
    setPortalSubmissions((current) => ({
      ...current,
      [assignmentId]: { ...(current[assignmentId] || { statuses: {} }), archived: true }
    }));
    setToast('ARCHIVED — HIDDEN FROM CLASSWORK (STILL IN GRADEBOOK)');
  }, []);

  const handleSetSubmission = useCallback((assignmentId, studentId, patch) => {
    setPortalSubmissions((current) => {
      const entry = current[assignmentId] || { archived: false, statuses: {} };
      const statuses = { ...entry.statuses };
      const studentEntry = { ...(statuses[studentId] || { status: 'MISSING', score: null, flag: null, excuse: null, flaggedToAdmin: false }) };
      const maxPoints = assignments.find((item) => item.id === assignmentId)?.maxPoints ?? 10;

      if (patch.deductLate) {
        const lateFactor = Math.max(1, Math.round(maxPoints * 0.1));
        studentEntry.score = Math.max(0, (studentEntry.score ?? Math.round(maxPoints * 0.5)) - lateFactor);
        studentEntry.status = 'LATE';
      } else {
        if (patch.status) studentEntry.status = patch.status;
        if (patch.score !== undefined) studentEntry.score = patch.score;
        if (patch.flaggedToAdmin !== undefined) studentEntry.flaggedToAdmin = patch.flaggedToAdmin;
      }
      studentEntry.reviewed = true;
      statuses[studentId] = studentEntry;
      return { ...current, [assignmentId]: { ...entry, statuses } };
    });
  }, [assignments]);

  const handleApplyScores = useCallback((assignmentId, scores) => {
    setPortalSubmissions((current) => {
      const entry = current[assignmentId];
      if (!entry) return current;
      const statuses = { ...entry.statuses };
      Object.entries(scores).forEach(([studentId, scoreValue]) => {
        if (!statuses[studentId]) return;
        statuses[studentId] = { ...statuses[studentId], score: scoreValue, reviewed: true };
      });
      return { ...current, [assignmentId]: { ...entry, statuses } };
    });
  }, []);

  const handleSyncToGradebook = useCallback((assignmentId) => {
    const entry = portalSubmissions[assignmentId];
    if (!entry) return;
    const assignment = assignments.find((item) => item.id === assignmentId);
    if (!assignment) return;
    let applied = 0;
    setGrades((current) => {
      const row = { ...(current[assignmentId] || {}) };
      Object.entries(entry.statuses).forEach(([studentId, studentEntry]) => {
        if (studentEntry.score === null || studentEntry.score === undefined) return;
        row[studentId] = studentEntry.score;
        applied += 1;
      });
      return { ...current, [assignmentId]: row };
    });
    setToast(`SYNCED ${applied} SCORES → GRADEBOOK (${assignment.title.slice(0, 20)})`);
  }, [portalSubmissions, assignments]);

  const handleFlagToAdmin = useCallback((assignmentId, studentId) => {
    handleSetSubmission(assignmentId, studentId, { flaggedToAdmin: true });
    const assignment = assignments.find((item) => item.id === assignmentId);
    const student = periodStudents(assignment?.period)?.find((item) => item.id === studentId) || fallbackStudents.find((item) => item.id === studentId);
    const member = staffForTrigger('cheating');
    const email = member ? buildAssignmentEmail(member, 'cheating', {
      title: assignment?.title || 'an assignment',
      studentName: student?.name || 'A Student',
 flaggedKind: 'suspected file tampering'
    }) : null;
    if (email) {
      const thread = createThread(member, email, clock.period, clock.day);
      setThreads((current) => [thread, ...current]);
      dayLogRef.current.emails += 1;
      setToast(`[INTEGRITY REFERRAL FILED · ${(student?.name || 'A STUDENT').toUpperCase().slice(0, 12)} · NEW EMAIL FROM ${member.name.split(' ')[0].toUpperCase()}]`);
    }
  }, [assignments, periodStudents, fallbackStudents, staffForTrigger, handleSetSubmission, clock.period, clock.day]);

  const handleFlagsViewed = useCallback((assignmentId) => {
    if (!assignmentId) return;
    setPortalSubmissions((current) => {
      const entry = current[assignmentId];
      if (!entry) return current;
      const statuses = { ...entry.statuses };
      Object.keys(statuses).forEach((studentId) => {
        if (statuses[studentId]?.flag) statuses[studentId] = { ...statuses[studentId], reviewed: true };
      });
      return { ...current, [assignmentId]: { ...entry, statuses } };
    });
  }, []);

  const handleMarkPortalRead = useCallback(() => {
    setPortalPosts((current) => current.map((post) => ({
      ...post,
      comments: (post.comments || []).map((comment) => ({ ...comment, unread: false }))
    })));
  }, []);

  // Simulate the sender's response after the player sends a message. Resolves on
  // real wall-clock time (never gated by the game clock), so hitting Send works
  // identically at 1x / 2x or in PAUSED — PLANNING MODE.
  const resolveReply = useCallback(async (thread) => {
    const lastPlayer = [...thread.messages].reverse().find((m) => m.from === 'player');
    if (!lastPlayer) return { ok: false, error: 'empty' };
    return generateThreadReply({
      thread,
      playerReply: lastPlayer.body,
      gameState: schoolContext
    });
  }, [schoolContext]);

  const finalizeReply = useCallback(async (thread, updatedMessages) => {
    const replyThread = { ...thread, messages: updatedMessages };
    const result = await resolveReply(replyThread);
    if (!result || !result.ok) {
      // Ollama unreachable / timed out / malformed → retryable error, never a
      // placeholder template. The player's own message stays in the thread.
      applyThreadUpdate(thread.id, (current) => ({
        ...current,
        waiting: false,
        error: { message: errorLabel(result.error) }
      }));
      return;
    }
    const reply = result.reply;
    applyThreadUpdate(thread.id, (current) => ({
      ...current,
      waiting: false,
      error: null,
      resolved: current.resolved || reply.resolved,
      messages: [
        ...current.messages,
        {
          from: 'them',
          body: reply.replyBody,
          ts: messageTs(current.messages.length, clock.day),
          sentiment: reply.sentiment,
          meterDelta: reply.meterDelta,
          resolvedThread: reply.resolved
        }
      ]
    }));
    applyMeterDelta(reply.meterDelta);
  }, [resolveReply, applyThreadUpdate, applyMeterDelta, clock.day]);

  const handleReply = useCallback((threadId, text, tone) => {
    const thread = threads.find((item) => item.id === threadId);
    if (!thread || thread.waiting) return;
    const updatedMessages = [...thread.messages, { from: 'player', body: text, tone, ts: messageTs(thread.messages.length, clock.day) }];
    applyThreadUpdate(threadId, (current) => ({
      ...current,
      unread: false,
      waiting: true,
      error: null,
      messages: updatedMessages
    }));
    finalizeReply(thread, updatedMessages);
  }, [threads, applyThreadUpdate, finalizeReply, clock.day]);

  const handleRetry = useCallback((threadId) => {
    const thread = threads.find((item) => item.id === threadId);
    if (!thread || thread.waiting) return;
    applyThreadUpdate(threadId, (current) => ({ ...current, waiting: true, error: null }));
    finalizeReply(thread, thread.messages);
  }, [threads, applyThreadUpdate, finalizeReply]);


  // COMPOSE — start a new outbound thread to any faculty/student from the directory.
  const handleComposeSend = useCallback(async ({ recipient, subject, body, tone }) => {
    if (!recipient) return;
    const senderType = recipient.kind === 'student' ? 'STUDENT' : senderTypeForStaff(recipient);
    const thread = {
      id: makeId('thread'),
      staffId: recipient.kind === 'faculty' ? recipient.id : null,
      senderName: recipient.name,
      senderRole: recipient.role || '',
      senderCourse: recipient.kind === 'faculty' ? recipient.course : null,
      senderType,
      category: null,
      urgency: 'normal',
      subject,
      meterDelta: null,
      messages: [{ from: 'player', body, tone: tone || 'Supportive', ts: `P${clock.period} · Day ${clock.day}` }],
      unread: false,
      resolved: false,
      waiting: true,
      error: null,
      archived: false,
      trashed: false,
      flagged: false
    };
    setThreads((current) => [thread, ...current]);
    setToast(`[EMAIL SENT · ${recipient.name.toUpperCase().slice(0, 16)} · ${senderType}]`);
    finalizeReply(thread, thread.messages);
  }, [clock.period, clock.day, finalizeReply]);
  const endDay = useCallback(() => {
    const teaching = schedule.filter((entry) => entry.teaching || entry.attending);
    const posted = teaching.filter((entry) => attendance.posted[entry.period]);
    const unposted = teaching.filter((entry) => !attendance.posted[entry.period]);
    const unresolvedFlags = Object.values(portalSubmissions).reduce((sum, entry) => (
      sum + Object.values(entry.statuses || {}).filter((s) => s.status === 'FLAGGED' && s.flag && !s.reviewed).length
    ), 0);
    setDaySummary({
      day: clock.day,
      week: clock.week,
      quarter: clock.quarter,
      attendancePosted: posted.length,
      attendanceTotal: teaching.length,
      unpostedPeriods: unposted.map((entry) => entry.period),
      emailsToday: dayLogRef.current.emails,
      budgetSpentToday: dayLogRef.current.budgetSpent,
      unresolvedFlags,
      unresolvedComplaints: countUnreadComplaints(portalPosts),
      deltas: {
        sanity: stats.sanity - dayStartStats.sanity,
        energy: stats.energy - dayStartStats.energy,
        adminApproval: stats.adminApproval - dayStartStats.adminApproval,
        deptTrust: stats.deptTrust - dayStartStats.deptTrust,
        budget: Math.round((stats.budget - dayStartStats.budget) * 100) / 100
      },
      nextDay: clock.day + 1
    });
  }, [clock, attendance.posted, portalSubmissions, portalPosts, stats, dayStartStats, schedule]);

  // ---------------------------------------------------------------------
  // Playable day progression: NEXT PERIOD → … → END DAY → summary → roll.
  // ---------------------------------------------------------------------

  const complainAboutUnposted = useCallback((periods, newDayKeySource) => {
    const keys = periods.map((entry) => `${newDayKeySource}:${entry.period}`);
    setAttendanceWarned((current) => {
      const next = { ...current };
      keys.forEach((key) => { next[key] = true; });
      return next;
    });
    const adminHit = periods.length * 2;
    setStats((statCurrent) => ({ ...statCurrent, adminApproval: clamp(statCurrent.adminApproval - adminHit, 0, 100) }));
    dayLogRef.current.emails += 1;
    const member = staffForTrigger('brokeLink');
    const email = member ? buildAssignmentEmail(member, 'brokeLink', {
      title: `unposted attendance (P${periods.map((entry) => entry.period).join(', P')})`,
      pages: 1,
      expectedAvg: null
    }) : null;
    if (email) {
      const thread = createThread(member, email, clock.period, clock.day);
      setThreads((current) => [thread, ...current]);
    }
    setToast(`[ATTENDANCE SKIPPED · P${periods.map((entry) => entry.period).join(' P')} UNPOSTED · -${adminHit} ADMIN · NEW EMAIL FROM OFFICE]`);
  }, [clock.period, clock.day, staffForTrigger]);

  // --- SHARED LIVE CLOCK (replaces the manual NEXT PERIOD button) -----------
  // The bell schedule reads 1:1 from the TEACHER SETUP'S saved data: the
  // contract slots (periodA..periodG) drive names/preps, the setup's Day 1-7
  // rotation picks each day's letters, and the saved lunch wave splits the
  // 10:40–12:40 long slot. Exact windows (7:55–8:45 … 1:40–2:30) are the
  // setup's canonical PERIOD_SLOT_TIMES, mirrored in liveClock.js.
  // The interval only advances the sim minute; everything else derives below.
  useEffect(() => {
    const ms = tickMsFor(speed);
    if (!ms) return undefined;
    const intervalId = window.setInterval(() => {
      setLiveSeconds((current) => current + SIM_SECONDS_PER_TICK);
    }, ms);
    return () => window.clearInterval(intervalId);
  }, [speed]);

  // Reconciliation: on period boundary crossings fire exactly what the old
  // manual advance did (unposted-attendance nag, portal backlog, budget mail)
  // and when the block schedule runs out, open the End-of-Day debrief.
  const lastLivePeriodRef = useRef(1);
  const dayDoneRef = useRef(false);
  useEffect(() => {
    if (daySummary) return; // day over — the debrief modal owns the stage
    if (live.dayDone) {
      if (!dayDoneRef.current) {
        dayDoneRef.current = true;
        endDay();
      }
      return;
    }
    if (live.period === null) return;
    if (lastLivePeriodRef.current === live.period) return;
    const previousPeriod = lastLivePeriodRef.current;
    lastLivePeriodRef.current = live.period;

    // front office counts every roll-call block (class / homeroom / study
    // hall) that ENDED before now still unposted — timeline order is truth
    // (homeroom leads the day, period numbers ascend after it).
    const skipped = (dayTimeline.blocks || []).filter((block) => (
      block.kind === 'block'
      && (block.teaching || block.attending)
      && block.end <= liveMinute
      && !attendance.posted[block.period]
      && !attendanceWarned[`${clock.day}:${block.period}`]
    ));
    const nagList = skipped;
    if (nagList.length) complainAboutUnposted(nagList, clock.day);

    // overdue portal business nags once per period
    const unresolvedFlags = Object.values(portalSubmissions).reduce((sum, entry) => (
      sum + Object.values(entry.statuses || {}).filter((s) => s.status === 'FLAGGED' && s.flag && !s.reviewed).length
    ), 0);
    const unresolvedComplaints = countUnreadComplaints(portalPosts);
    if (unresolvedComplaints >= 2 || unresolvedFlags >= 3) {
      dayLogRef.current.emails += 1;
      const member = staffForTrigger('brokeLink');
      const email = member ? buildAssignmentEmail(member, 'brokeLink', {
        title: 'the overflowing portal',
        pages: unresolvedComplaints + unresolvedFlags,
        expectedAvg: null
      }) : null;
      if (email) {
        const thread = createThread(member, email, live.period, clock.day);
        setThreads((current) => [thread, ...current]);
      }
      setToast(`[PORTAL BACKLOG · ${unresolvedFlags} FLAGS · ${unresolvedComplaints} COMPLAINTS · NEW EMAIL FROM OFFICE]`);
    }

    // busted budget is the office's favorite topic
    if (stats.budget < 20 && !attendanceWarned[`${clock.day}:budget`]) {
      setAttendanceWarned((current) => ({ ...current, [`${clock.day}:budget`]: true }));
      dayLogRef.current.emails += 1;
      const member = staffForTrigger('budget');
      const email = member ? buildAssignmentEmail(member, 'budget', {
        title: 'the department budget',
        pages: 1,
        expectedAvg: null,
        bustedBudget: stats.budget <= 0
      }) : null;
      if (email) {
        const thread = createThread(member, email, live.period, clock.day);
        setThreads((current) => [thread, ...current]);
      }
      setToast(`[BUDGET WARNING · $${stats.budget.toFixed(2)} REMAINING · NEW EMAIL FROM OFFICE]`);
    }

    // keep the shared clock chip in sync with the live block schedule
    setClock((current) => ({ ...current, period: live.period, periodLabel: live.periodLabel }));
    handleMarkPortalRead();
  }, [liveMinute, live, dayTimeline, schedule, attendance.posted, attendanceWarned, portalPosts, portalSubmissions, stats.budget, clock.day, daySummary, complainAboutUnposted, staffForTrigger, handleMarkPortalRead, endDay]);

  // LIBRARY hand-out: copies plan + budget check + whiteboard perception.
  const patchClassroom = useCallback((updater) => {
    setClassroom((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { ...next, meters: applyMeters(next.meters || current.meters, {}) };
    });
  }, []);

  const handOutFromLibrary = useCallback((item, queueUid = null) => {
    const roster = periodStudents(clock.period) || [];
    const plan = handOutPlan(item, roster.length);
    if (!plan.handout) {
      setToast(`[HAND-OUT BLOCKED · ${(plan.reason || 'NOT HAND-OUT-ABLE')} · ${(item?.kindLabel || 'ITEM').toUpperCase()}]`);
      return false;
    }
    if (plan.extraCost > stats.budget) {
      setToast('[NOT ENOUGH COPIES — RUN TO THE COPIER · BUDGET IS SHORT]');
      return false;
    }
    if (plan.extraCost > 0) {
      setStats((statCurrent) => ({ ...statCurrent, budget: Math.max(0, statCurrent.budget - plan.extraCost) }));
    }

    const applyPerception = (announced) => {
      // LOCAL AI: classroomAgent writes the real reactions — never inject the
      // deterministic quips while AI is active. Deterministic only on OFFLINE.
      if (getAIMode() === 'local') return;
      const reaction = announced ? announcedReaction(roster) : blindsidedReaction(roster);
      patchClassroom((current) => ({
        ...current,
        statuses: { ...(current.statuses || {}), ...reaction.statuses },
        thoughts: { ...(current.thoughts || {}), ...reaction.thoughts },
        meters: applyMeters(current.meters, reaction.meterDeltas)
      }));
    };

    if (plan.digital) {
      applyPerception(isAnnounced(whiteboard, item));
      setToast(`[DIGITAL TASK PASSED OUT · ${(item?.title || '').slice(0, 24).toUpperCase()} · $0.00 COPIES]`);
      if (queueUid) setDeskQueue((current) => current.filter((entry) => entry.uid !== queueUid));
      return true;
    }
    const announced = isAnnounced(whiteboard, item);
    applyPerception(announced);
    if (queueUid) setDeskQueue((current) => current.filter((entry) => entry.uid !== queueUid));
    setToast(`[HAND OUT: ${(item?.title || 'PAPER').slice(0, 24).toUpperCase()}`
      + ` · +${plan.extraCopies} EXTRA COPY${plan.extraCopies === 1 ? '' : 'S'} · -$${plan.extraCost.toFixed(2)}`
      + (announced ? ' · ANNOUNCED — READY AND SEATED]' : ' · UNANNOUNCED — CLASS BLINDSIDED!]'));
    return true;
  }, [periodStudents, clock.period, stats.budget, whiteboard, patchClassroom]);





  const rollNextDay = useCallback(async () => {
    // restore vitals: sleep helps, slightly
    setStats((statCurrent) => ({
      ...statCurrent,
      energy: clamp(statCurrent.energy + 18, 0, 100),
      sanity: clamp(statCurrent.sanity + 4, 0, 100)
    }));
    setDayStartStats((current) => ({
      ...current,
      energy: clamp(current.energy + 18, 0, 100),
      sanity: clamp(current.sanity + 4, 0, 100)
    }));
    dayLogRef.current = { emails: 0, budgetSpent: 0 };
    const morning = nextClock(clock);
    setClock(morning);
    // the live block schedule rewinds to pre-bell; speed carries over
    setLiveSeconds(0);
    lastLivePeriodRef.current = 1;
    dayDoneRef.current = false;
    setDaySummary(null);
    setToast(`DAY ${morning.day} — MORNING BELL · ENERGY RESTORED · FRESH EVENTS QUEUED`);
    // queue a fresh school event into the inbox after the roll
    try {
      const member = colleagues[Math.floor(Math.random() * colleagues.length)];
      if (member) {
        const result = await generateIncomingEmail({
          trigger: 'staff_reachout',
          gameState: { day: morning.day, period: 1, department: departmentLabel },
          sender: { senderType: 'STAFF', senderName: member.name, senderRole: member.role }
        });
        if (result && result.ok) {
          const thread = createThread(member, result.email, 1, morning.day);
          setThreads((current) => [thread, ...current]);
          dayLogRef.current.emails += 1;
          if (result.email.meterDelta) applyMeterDelta(result.email.meterDelta);
        }
      }
    } catch {
      // offline fallback handled elsewhere; mornings stay quiet if it fails
    }
  }, [clock, colleagues, departmentLabel, applyMeterDelta]);

  return (
    <div style={styles.desktop}>
      <div style={styles.osFrame}>
        {/* Top status bar */}
        <div style={styles.statusBar}>
          <div style={styles.statusCluster}>
            <span style={styles.osTitle}>RETRO-OS <span style={styles.osVersion}>v2.1</span></span>
            <span style={styles.statusChip}>{`DAY ${clock.day} · WEEK ${clock.week} · Q${clock.quarter} · ${live.dayName || dayNameFor(clock.day)}`}</span>
            {/* SHARED LIVE CLOCK — setup bell schedule, one clock for RETRO-OS + BEV Classroom */}
            <span style={{ ...styles.statusChip, color: '#f5f1dd' }}>{`${live.timeLabel} · ${live.periodLabel}`}</span>
            <span
              style={{
                ...styles.statusChip,
                color: live.phase === 'IN CLASS' ? '#39FF14' : live.phase === 'BELL RINGS' ? '#E69F00' : '#56B4E9'
              }}
            >
              {live.phase}
            </span>
          </div>
          <div style={styles.statusCluster}>
            {/* Okabe-Ito colorblind-safe palette is the console default: every meter
                also carries a glyph cue so meaning never rides on hue alone
                ('^' sky, '~' orange, '#' blue, '%' vermilion). */}
            <VitalBar label="SANITY ^" value={stats.sanity} color={CB_PALETTE.sanity} />
            <VitalBar label="ENERGY ~" value={stats.energy} color={CB_PALETTE.energy} />
            <VitalBar label="ADMIN #" value={stats.adminApproval} color={CB_PALETTE.admin} />
            <VitalBar label="DEPT %" value={stats.deptTrust} color={CB_PALETTE.dept} />
            <div style={{ ...styles.budgetChip, borderColor: CB_PALETTE.warn }}>{`BUDGET ${stats.budget}`}</div>

          </div>
        </div>

        {/* TOP-RIGHT CONTROLS — pinned once in the corner of RETRO-OS so every
            section shows the same speed order (PAUSE · 1x · 2x) and the same
            3-dots menu button in the same spot/size. 2x always sits right of 1x. */}
        <div style={styles.statusMenuDock}>
          <div style={styles.speedGroup}>
            {[['⏸', 'PAUSE'], ['1x', 1], ['2x', 2]].map(([label, value]) => (
              <button
                key={label}
                type="button"
                style={{ ...styles.speedButton, ...(speed === value ? styles.speedActive : {}) }}
                onClick={() => setSpeed(value)}
                aria-pressed={speed === value}
                title={value === 'PAUSE' ? 'FREEZE THE LIVE CLOCK (READ EMAILS, BUILD IN STUDIO)' : 'LIVE CLOCK SPEED'}
              >
                {label}
              </button>
            ))}
          </div>
          <GameMenu inline onSave={onSave} onExit={onExit} hasUnsavedChanges={hasUnsavedChanges} />
        </div>

        <div style={styles.body}>
          {screen === 'classroom' ? (
            <ClassroomLive
              schedule={schedule}
              timeline={dayTimeline}
              live={{ ...live, minute: liveMinute }}
              clock={clock}
              speed={speed}
              onSetSpeed={setSpeed}
              roster={live.period === null ? [] : (periodStudents(live.period) || [])}
              playerAvatar={playerAvatar}
              whiteboard={whiteboard}
              onPatchBoard={setWhiteboard}
              notepad={notepadTabText}
              onSetNotepad={setNotepadTabText}
              notepadName={notepadName}
              notepadTabs={notepadTabs}
              notepadTab={notepadTab}
              notepadPx={notepadPx}
              onSwitchNotepadTab={switchNotepadTab}
              onRenameNotepadTab={renameNotepadTab}
              onAddNotepadTab={addNotepadTab}
              onCloseNotepadTab={closeNotepadTab}
              classroom={classroom}
              onClassroomPatch={patchClassroom}
              assignments={assignments}
              grades={grades}
              syllabus={syllabi[live.period] || DEFAULT_SYLLABUS}
              attendance={attendance}
              onMarks={handleMarks}
              onPost={handlePostAttendance}
              onStatEffects={applyStatEffects}
              onToast={setToast}
              budget={stats.budget}
              libraryItems={studioLibrary}
              onHandOut={handOutFromLibrary}
              onOpenConsole={() => setScreen('console')}
              deskQueue={deskQueue}
              onQueueOnDesk={queueOnDesk}
              onRemoveFromDeskQueue={removeFromDeskQueue}
            />
          ) : (
            <>
          {/* Left dock */}
          <div style={styles.dock}>
            {APPS.map((app) => (
              <button
                key={app.key}
                style={{
                  ...styles.dockButton,
                  ...(app.available ? styles.dockAvailable : {}),
                                      ...(((screen === 'classroom' && app.key === 'classroom') || activeApp === app.key) ? styles.dockActive : {})
                }}
                disabled={!app.available}
                onClick={() => requestSwitch(() => (app.key === 'classroom' ? setScreen('classroom') : setActiveApp(app.key)))}
              >
                <span style={styles.dockLabel}>{app.label}</span>
                <span style={styles.dockSub}>
                  {app.available ? 'OPEN' : 'SOON'}
                </span>
                {app.key === 'email' && unreadCount > 0 && (
                  <span style={{ ...styles.dockBadge, backgroundColor: '#0072B2' }}>{unreadCount}</span>
                )}
                {app.key === 'attendance' && attendancePending && activeApp !== 'attendance' && (
                  <span style={styles.dockDot} />
                )}
                {app.key === 'portal' && portalNotice > 0 && (
                  <span style={{ ...styles.dockBadge, backgroundColor: '#E69F00', color: '#161616' }}>{portalNotice}</span>
                )}
              </button>
            ))}
            <div style={styles.dockFooter}>
              FACULTY CONSOLE
              <br />
              BUILD 0.1
            </div>
          </div>

          {/* App viewport */}
          <div style={styles.viewport}>
            {activeApp === 'email' ? (
              <InboxTab
                threads={threads}
                faculty={directoryFaculty}
                students={directoryStudents}
                onComposeSend={handleComposeSend}
                schoolContext={schoolContext}
                onReply={handleReply}
                onRetry={handleRetry}
                onOpenThread={handleOpenThread}
                onToggleFlag={handleToggleFlag}
                onToggleArchive={handleToggleArchive}
                onTrashThread={handleTrashThread}
                onRestoreThread={handleRestoreThread}
                onDeleteThread={handleDeleteThread}
              />
            ) : activeApp === 'attendance' ? (
              <AttendanceTab
                students={attStudents}
                rosterFor={periodStudents}
                schedule={schedule}
                attendance={attendance}
                onMarks={handleMarks}
                onPost={handlePostAttendance}
                clock={clock}
              />
            ) : activeApp === 'gradebook' ? (
              <GradebookTab
                period={gradePeriod}
                onSwitchPeriod={switchGradePeriod}
                subTab={gradeSubTab}
                onSwitchSubTab={switchGradeSubTab}
                students={periodStudents(gradePeriod) || fallbackStudents}
                schedule={schedule}
                assignments={assignments}
                grades={grades}
                syllabus={activeSyllabus}
                onSetGrade={handleSetGrade}
                onSyncAttendance={handleSyncAttendance}
                syllabusDraft={activeSyllabusDraft}
                onDraftChange={updateSyllabusDraft}
                onPublish={handlePublishSyllabus}
                isSyllabusDirty={isSyllabusDraftDirty}
                publishAllowed={syllabusPublishAllowed}
                schoolType={schoolType}
              />
            ) : activeApp === 'studio' ? (
              <StudioTab
                library={studioLibrary}
                onSaveToLibrary={handleSaveStudioItem}
                onDeleteLibraryItem={handleDeleteStudioItem}
                onPushToGradebook={handlePushToGradebook}
                onQueueOnDesk={queueOnDesk}
                schedule={schedule}
                syllabi={syllabi}
                onToast={setToast}
                activePeriod={gradePeriod}
                budget={stats.budget}
                schoolType={schoolType}
              />
            ) : activeApp === 'portal' ? (
              <PortalTab
                schedule={schedule}
                period={gradePeriod}
                onSwitchPeriod={switchGradePeriod}
                assignments={assignments}
                students={periodStudents(gradePeriod) || fallbackStudents}
                posts={portalPosts}
                submissions={portalSubmissions}
                onPost={handlePortalPost}
                onCommentAction={handlePortalCommentAction}
                onSendReminder={handleSendReminder}
                onArchive={handlePortalArchive}
                onSetSubmission={handleSetSubmission}
                onApplyScores={handleApplyScores}
                onSyncToGradebook={handleSyncToGradebook}
                onFlagToAdmin={handleFlagToAdmin}
                onFlagsViewed={handleFlagsViewed}
                onStreamViewed={handleMarkPortalRead}
              />
            ) : activeApp === 'bellschedule' ? (
              /* BELL SCHEDULE — the SAME one used by the clock: the setup's
                 slots, exact times, passing gaps, lunch wave and prep blocks. */
              <div className="no-scrollbar" style={styles.bellApp}>
                <div style={styles.bellAppHead}>
                  {`BELL SCHEDULE — ${live.dayName} ${(dayTimeline?.sequence || []).map((letter) => `P${letter}`).join(' · ')} · LUNCH: ${String(bellWave || 'Wave 1').toUpperCase()}`}
                </div>
                {(dayTimeline?.blocks || []).map((block, index) => {
                  const now = liveMinute >= block.start && liveMinute < block.end;
                  const kindTag = block.kind === 'passing' ? 'PASSING'
                    : block.kind === 'lunch' ? 'LUNCH'
                    : block.kind === 'homeroom' ? 'HOMEROOM'
                    : block.teaching ? 'CLASS' : 'PREP/FREE';
                  const kindColor = block.kind === 'lunch' ? '#E69F00' : block.kind === 'homeroom' ? '#00FFFF'
                    : block.teaching ? '#39FF14' : block.kind === 'passing' ? '#8a8a8a' : '#777';
                  return (
                    <div
                      key={index}
                      style={{
                        ...styles.bellRow,
                        ...(now ? styles.bellRowNow : {}),
                        ...(block.kind === 'passing' ? styles.bellRowGap : {})
                      }}
                    >
                      <span style={styles.bellTime}>{block.timeLabel}</span>
                      <span style={{ ...styles.bellLabel, color: kindColor }}>
                        {block.kind === 'passing' ? `PASSING → ${block.toLabel}` : block.label}
                      </span>
                      <span style={styles.bellTag} title={kindTag}>{now ? 'NOW' : kindTag}</span>
                    </div>
                  );
                })}
                <div style={styles.bellAppFoot}>
                  SYNCED FROM TEACHER SETUP — SLOTS {`(${PERIOD_SLOT_TIMES.join(' · ')})`} ROTATE DAY 1-7; LONG SLOT {`(${PERIOD_SLOT_TIMES[3]})`} CARRIES THE LUNCH SPLIT.
                </div>
              </div>
            ) : activeApp === 'notepad' ? (
              /* NOTEPAD — tabbed scratchpad. TAB 0 = the CLASS NOTE shared
                 with the Classroom hotbar; extra tabs are personal notes.
                 RESIZABLE: drag the grip (up = taller) or step − / +. */
              <div style={styles.notepadApp}>
                <div style={styles.notepadAppHead}>NOTEPAD — TABBED SCRATCHPAD · TAB 1 IS THE CLASS NOTE (CARRIES INTO THE CLASSROOM HOTBAR)</div>
                <div style={styles.notepadTabRow}>
                  <button
                    key="tab0"
                    style={{ ...styles.notepadTabChip, ...(notepadTab === 0 ? styles.notepadTabActive : {}) }}
                    onClick={() => switchNotepadTab(0)}
                    title="THE CLASS NOTE — rename it below"
                  >1 · ${notepadName}</button>
                  {notepadTabs.map((tab, index) => (
                    <span
                      key={tab.id}
                      style={{ ...styles.notepadTabChip, ...(notepadTab === index + 1 ? styles.notepadTabActiveExtra : {}) }}
                    >
                      <span style={styles.notepadTabName}>{`${index + 2} · ${tab.name}`}</span>
                      <button style={styles.notepadTabSwitch} onClick={() => switchNotepadTab(index + 1)} title="OPEN TAB">▸</button>
                      <button
                        style={styles.notepadTabClose}
                        title="CLOSE TAB"
                        onClick={() => closeNotepadTab(index + 1)}
                      >✕</button>
                    </span>
                  ))}
                  <button style={styles.notepadTabAdd} title="ADD A NEW TAB" onClick={addNotepadTab}>+ TAB</button>
                </div>
                {(
                  <input
                    style={styles.notepadTabNameInput}
                    value={notepadTab === 0 ? notepadName : (notepadTabs[notepadTab - 1] ? notepadTabs[notepadTab - 1].name : '')}
                    maxLength={24}
                    onChange={(event) => renameNotepadTab(notepadTab, event.target.value)}
                    title="RENAME THIS TAB"
                  />
                )}
                <div style={styles.notepadResizeRow}>
                  <button
                    style={styles.notepadResizeBtn}
                    onClick={() => setNotepadPx((current) => Math.max(160, current - 40))}
                    title="SHRINK THE PAD (−40PX)"
                  >▼ SHRINK</button>
                  <span
                    style={styles.notepadGrip}
                    title="DRAG TO RESIZE — UP = TALLER, DOWN = SHORTER"
                    onMouseDown={(event) => {
                      event.preventDefault();
                      const startY = event.clientY;
                      const startPx = notepadPx;
                      const move = (moveEvent) => setNotepadPx(Math.max(160, Math.min(900, Math.round(startPx + (startY - moveEvent.clientY)))));
                      const up = () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); };
                      window.addEventListener('mousemove', move);
                      window.addEventListener('mouseup', up);
                    }}
                  >&#8942;&#8942; RESIZE GRIP — DRAG ME</span>
                  <button
                    style={styles.notepadResizeBtn}
                    onClick={() => setNotepadPx((current) => Math.min(900, current + 40))}
                    title="GROW THE PAD (+40PX)"
                  >▲ GROW</button>
                  <span style={styles.notepadFillChip}>{`PAD ${notepadPx}PX`}</span>
                </div>
                <textarea
                  className="no-scrollbar"
                  style={{ ...styles.notepadAppArea, flex: 'none', height: notepadPx }}
                  placeholder="Personal reminders: copy keys, parent call-backs, the copier's favorite jam…"
                  value={notepadTabText}
                  onChange={(event) => setNotepadTabText(event.target.value)}
                />
                <div style={styles.notepadAppMeta}>{`${notepadTab === 0 ? 'TAB 1: SHARED CLASS NOTE' : 'TAB ' + (notepadTab + 1) + ': PERSONAL'} · ${(notepadTab === 0 ? notepad : (notepadTabs[notepadTab - 1] ? notepadTabs[notepadTab - 1].text : '')).length} CHARS · SAVED WITH THE GAME STATE (NOT PERSISTED TO DISK)`}</div>
              </div>
            ) : (
              <div style={styles.appPlaceholder}>APP NOT INSTALLED</div>
            )}
          </div>
            </>
          )}
        </div>
      </div>

      {/* END OF DAY summary */}
      {daySummary && (
        <div style={styles.modalOverlay}>
          <div style={styles.guardBox}>
            <div style={styles.guardTitle}>{`END OF DAY ${daySummary.day} — DEBRIEF`}</div>
            <div style={styles.dayGrid}>
              <div style={styles.dayDeltaRow}>
                <span style={styles.dayDeltaLabel}>BUDGET SPENT</span>
                <span style={{ ...styles.dayDeltaValue, color: daySummary.budgetSpentToday > 20 ? '#ff5a5a' : '#f6d365' }}>{`-$${daySummary.budgetSpentToday.toFixed(2)}`}</span>
              </div>
              <div style={styles.dayDeltaRow}>
                <span style={styles.dayDeltaLabel}>SANITY</span>
                <span style={{ ...styles.dayDeltaValue, color: daySummary.deltas.sanity < 0 ? '#ff5a5a' : '#39FF14' }}>{signedDelta(daySummary.deltas.sanity)}</span>
              </div>
              <div style={styles.dayDeltaRow}>
                <span style={styles.dayDeltaLabel}>ENERGY</span>
                <span style={{ ...styles.dayDeltaValue, color: daySummary.deltas.energy < 0 ? '#ff5a5a' : '#39FF14' }}>{signedDelta(daySummary.deltas.energy)}</span>
              </div>
              <div style={styles.dayDeltaRow}>
                <span style={styles.dayDeltaLabel}>ADMIN APP.</span>
                <span style={{ ...styles.dayDeltaValue, color: daySummary.deltas.adminApproval < 0 ? '#ff5a5a' : '#39FF14' }}>{signedDelta(daySummary.deltas.adminApproval)}</span>
              </div>
              <div style={styles.dayDeltaRow}>
                <span style={styles.dayDeltaLabel}>DEPT TRUST</span>
                <span style={{ ...styles.dayDeltaValue, color: daySummary.deltas.deptTrust < 0 ? '#ff5a5a' : '#39FF14' }}>{signedDelta(daySummary.deltas.deptTrust)}</span>
              </div>
            </div>
            <div style={styles.dayLogSection}>
              <div style={styles.dayLogLine}>{`ATTENDANCE: ${daySummary.attendancePosted}/${daySummary.attendanceTotal} TEACHING PERIODS POSTED${daySummary.unpostedPeriods.length ? ` (SKIPPED P${daySummary.unpostedPeriods.join(' P')})` : ''}`}</div>
              <div style={styles.dayLogLine}>{`EMAILS TRIGGERED TODAY: ${daySummary.emailsToday}`}</div>
              <div style={styles.dayLogLine}>{`PORTAL BACKLOG: ${daySummary.unresolvedFlags} UNREVIEWED FLAGS · ${daySummary.unresolvedComplaints} OPEN COMPLAINTS`}</div>
            </div>
            <div style={styles.guardMessage}>
              ROLLING TO DAY {daySummary.nextDay} RESTORES ENERGY (+18) AND SANITY (+4). UNPOSTED ATTENDANCE AND PORTAL BACKLOG CARRY OVER.
            </div>
            <div style={styles.guardActions}>
              <button style={styles.guardSave} onClick={rollNextDay}>{`ROLL TO DAY ${daySummary.nextDay} →`}</button>
            </div>
          </div>
        </div>
      )}

      {/* Unsaved syllabus changes guard */}
      {pendingLeave && (
        <div style={styles.modalOverlay}>
          <div style={styles.guardBox}>
            <div style={styles.guardTitle}>UNSAVED CHANGES</div>
            <div style={styles.guardMessage}>
              You have unpublished syllabus changes. Leaving now will discard them.
            </div>
            <div style={styles.guardActions}>
              <button
                style={{
                  ...styles.guardSave,
                  ...(syllabusPublishAllowed ? {} : styles.guardDisabled)
                }}
                disabled={!syllabusPublishAllowed}
                onClick={handleSaveAndLeave}
              >
                SAVE &amp; LEAVE
              </button>
              <button style={styles.guardDiscard} onClick={handleDiscardAndLeave}>DISCARD &amp; LEAVE</button>
              <button style={styles.guardStay} onClick={() => setPendingLeave(null)}>STAY HERE</button>
            </div>
          </div>
        </div>
      )}


      {/* Retro confirmation toast */}
      {toast && (
        <div style={styles.toast}>
          {toast}
        </div>
      )}
    </div>
  );
}

function VitalBar({ label, value, color }) {
  return (
    <div style={styles.vital}>
      <span style={styles.vitalLabel}>{label}</span>
      <div style={styles.vitalTrack}>
        <div style={{ ...styles.vitalFill, width: `${value}%`, backgroundColor: color, boxShadow: `0 0 8px ${color}` }} />
      </div>
      <span style={styles.vitalValue}>{value}</span>
    </div>
  );
}

const styles = {
  desktop: {
    position: 'fixed',
    inset: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#0a0a0a',
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    padding: 0,
    margin: 0,
    boxSizing: 'border-box',
    fontFamily: '"Courier New", Courier, monospace',
    overflow: 'hidden'
  },
  osFrame: {
    position: 'relative',
    width: '100%',
    maxWidth: 'none',
    height: '100%',
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#121212',
    border: '2px solid #39FF14',
    borderRadius: 0,
    boxShadow: '0 0 18px rgba(57, 255, 20, 0.35)',
    overflow: 'hidden'
  },
  statusBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
    padding: '10px 196px 10px 14px',
    backgroundColor: '#161616',
    borderBottom: '2px solid #39FF14'
  },
  statusMenuDock: {
    position: 'absolute',
    top: '10px',
    right: '14px',
    zIndex: 6,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'nowrap',
    flexShrink: 0
  },
  speedGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    flexWrap: 'nowrap',
    flexShrink: 0
  },
  statusCluster: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap'
  },
  osTitle: {
    color: '#39FF14',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  osVersion: {
    color: '#666',
    fontSize: '0.72rem',
    letterSpacing: '1px'
  },
  statusChip: {
    color: '#9acb92',
    fontSize: '0.76rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#101010'
  },
  vital: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  vitalLabel: {
    color: '#8a8a8a',
    fontSize: '0.62rem',
    letterSpacing: '1px'
  },
  vitalTrack: {
    width: '54px',
    height: '8px',
    borderRadius: '999px',
    backgroundColor: '#1c1c1c',
    border: '1px solid #2b2b2b',
    overflow: 'hidden'
  },
  vitalFill: {
    height: '100%',
    transition: 'width 0.3s ease'
  },
  vitalValue: {
    color: '#ccc',
    fontSize: '0.68rem',
    minWidth: '22px'
  },
  budgetChip: {
    color: '#f6d365',
    fontSize: '0.76rem',
    letterSpacing: '1px',
    border: '1px solid #5f4d1d',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#101010'
  },
  exitButton: {
    marginLeft: 'auto',
    backgroundColor: '#271414',
    color: '#ff5a5a',
    border: '1px solid #ff5a5a',
    borderRadius: '6px',
    padding: '6px 14px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  speedButton: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '32px',
    padding: 0,
    flexShrink: 0,
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#0f130f',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  speedActive: { color: '#0c0c0c', backgroundColor: '#39FF14', border: 'none' },
  dayGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    marginBottom: '12px'
  },
  dayDeltaRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
    borderBottom: '1px solid #222',
    paddingBottom: '3px'
  },
  dayDeltaLabel: {
    color: '#8a8a8a',
    fontSize: '0.7rem',
    letterSpacing: '2px'
  },
  dayDeltaValue: {
    fontWeight: 'bold',
    fontSize: '0.8rem'
  },
  dayLogSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginBottom: '10px'
  },
  dayLogLine: {
    color: '#9acb92',
    fontSize: '0.64rem',
    letterSpacing: '0.5px',
    lineHeight: 1.6
  },
  body: {
    flex: 1,
    display: 'flex',
    minHeight: 0
  },
  dock: {
    width: '170px',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '12px 10px',
    backgroundColor: '#0e0e0e',
    borderRight: '2px solid #2b2b2b'
  },
  dockButton: {
    position: 'relative',
    textAlign: 'left',
    fontFamily: 'inherit',
    borderRadius: '8px',
    border: '1px solid #2b2b2b',
    backgroundColor: '#141414',
    color: '#777',
    padding: '12px 12px',
    cursor: 'not-allowed',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px'
  },
  dockAvailable: {
    cursor: 'pointer',
    color: '#39FF14',
    borderColor: '#2f6f2f'
  },
  dockActive: {
    border: '2px solid #39FF14',
    backgroundColor: '#171f17',
    boxShadow: '0 0 10px rgba(57, 255, 20, 0.3)'
  },
  dockLabel: {
    fontSize: '0.8rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  dockSub: {
    fontSize: '0.62rem',
    letterSpacing: '1px',
    color: '#666'
  },
  dockBadge: {
    position: 'absolute',
    top: '8px',
    right: '10px',
    backgroundColor: '#ff5a5a',
    color: '#fff',
    borderRadius: '999px',
    minWidth: '20px',
    textAlign: 'center',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    padding: '1px 5px'
  },
  dockDot: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#f6d365',
    boxShadow: '0 0 8px #f6d365'
  },
  toast: {
    position: 'fixed',
    top: '18px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 90,
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: '1px solid #24a10e',
    borderRadius: '6px',
    padding: '9px 18px',
    fontSize: '0.76rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    fontFamily: '"Courier New", Courier, monospace',
    boxShadow: '0 0 18px rgba(57, 255, 20, 0.45)'
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.82)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    zIndex: 95
  },
  guardBox: {
    width: '100%',
    maxWidth: '430px',
    backgroundColor: '#161616',
    border: '2px solid #39FF14',
    borderRadius: '10px',
    padding: '24px',
    boxShadow: '0 0 20px rgba(57, 255, 20, 0.25)',
    fontFamily: '"Courier New", Courier, monospace'
  },
  guardTitle: {
    color: '#f6d365',
    fontWeight: 'bold',
    letterSpacing: '2px',
    fontSize: '0.95rem',
    marginBottom: '12px'
  },
  guardMessage: {
    color: '#f5f1dd',
    fontSize: '0.82rem',
    lineHeight: 1.55,
    marginBottom: '18px'
  },
  guardActions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: '10px'
  },
  guardSave: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 14px',
    cursor: 'pointer'
  },
  guardDisabled: {
    backgroundColor: '#333',
    color: '#777',
    cursor: 'not-allowed'
  },
  guardDiscard: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#ff5a5a',
    backgroundColor: '#271414',
    border: '1px solid #ff5a5a',
    borderRadius: '6px',
    padding: '10px 14px',
    cursor: 'pointer'
  },
  guardStay: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    letterSpacing: '1px',
    color: '#ddd',
    backgroundColor: 'transparent',
    border: '1px solid #888',
    borderRadius: '6px',
    padding: '10px 14px',
    cursor: 'pointer'
  },
  dockFooter: {
    marginTop: 'auto',
    color: '#3d3d3d',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    lineHeight: 1.6
  },
  viewport: {
    flex: 1,
    minWidth: 0,
    display: 'flex'
  },
  // NOTEPAD app — same scratchpad as the Classroom hotbar's (same state)
  notepadApp: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '16px',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010'
  },
  notepadAppHead: {
    color: '#39FF14',
    fontWeight: 'bold',
    fontSize: '0.72rem',
    letterSpacing: '2px'
  },
  notepadAppArea: {
    flex: 1,
    boxSizing: 'border-box',
    resize: 'none',
    fontFamily: 'inherit',
    fontSize: '0.78rem',
    lineHeight: 1.7,
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '12px',
    outline: 'none'
  },
  // NOTEPAD resize: grip + step buttons + fill chip
  notepadTabRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexWrap: 'wrap'
  },
  notepadTabChip: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
    color: '#9acb92',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    backgroundColor: '#0f130f',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '5px 7px',
    whiteSpace: 'nowrap'
  },
  notepadTabActive: { color: '#000', backgroundColor: '#39FF14', border: '1px solid #24a10e' },
  notepadTabActiveExtra: { color: '#0c0c0c', backgroundColor: '#00FFFF', border: '1px solid #00FFFF' },
  notepadTabName: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '120px' },
  notepadTabSwitch: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    color: '#39FF14',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0 2px'
  },
  notepadTabClose: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    color: '#ff5a5a',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0 2px'
  },
  notepadTabAdd: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#00FFFF',
    border: 'none',
    borderRadius: '999px',
    padding: '4px 9px',
    cursor: 'pointer'
  },
  notepadTabNameInput: {
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #00FFFF',
    borderRadius: '5px',
    padding: '6px 9px',
    outline: 'none'
  },
  notepadResizeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 2px'
  },
  notepadResizeBtn: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#0f130f',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '5px 9px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  notepadGrip: {
    flex: 1,
    textAlign: 'center',
    color: '#5e7a5e',
    fontSize: '0.6rem',
    letterSpacing: '2px',
    cursor: 'ns-resize',
    userSelect: 'none',
    backgroundColor: '#141814',
    border: '1px dashed #2b2b2b',
    borderRadius: '999px',
    padding: '4px 10px'
  },
  notepadFillChip: {
    color: '#f6d365',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    border: '1px solid #5f4d1d',
    borderRadius: '4px',
    padding: '4px 6px',
    whiteSpace: 'nowrap'
  },
  bellApp: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '16px',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010',
    overflowY: 'auto'
  },
  bellAppHead: {
    color: '#39FF14',
    fontWeight: 'bold',
    fontSize: '0.72rem',
    letterSpacing: '1px',
    marginBottom: '8px'
  },
  bellRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '5px 10px',
    borderBottom: '1px solid #1b1b1b'
  },
  bellRowNow: {
    backgroundColor: 'rgba(57, 255, 20, 0.07)',
    border: '1px solid #39FF14',
    borderRadius: '5px'
  },
  bellRowGap: { opacity: 0.55 },
  bellTime: { color: '#8a8a8a', fontSize: '0.62rem', minWidth: '150px' },
  bellLabel: { flex: 1, fontSize: '0.7rem', letterSpacing: '0.5px' },
  bellTag: { color: '#556566', fontSize: '0.54rem', letterSpacing: '1px', whiteSpace: 'nowrap' },
  bellAppFoot: {
    color: '#556566',
    fontSize: '0.56rem',
    letterSpacing: '0.5px',
    lineHeight: 1.6,
    marginTop: '8px'
  },

  notepadAppMeta: {
    color: '#556566',
    fontSize: '0.58rem',
    letterSpacing: '1px'
  },
  appPlaceholder: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#333',
    letterSpacing: '3px',
    fontSize: '1.1rem'
  }
};
