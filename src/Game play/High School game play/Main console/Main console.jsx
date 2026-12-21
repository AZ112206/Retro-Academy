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
import { generateFacultyRoster } from '../../../../services/staffGenerator.js';
import { generateRoster } from '../../../../services/studentGenerator.js';
import { buildFallbackEmail, generateColleagueEmail, generateColleagueReply, buildAssignmentEmail } from './email/emailAIService.js';
import { totalWeight, normalizeCutoffs, QUARTERS } from './gradebook/gradeCalculations';
import {
  buildStudentComments, buildPost, assignmentPostBody, reminderPostBody,
  simulateSubmissions, countUnreadComplaints
} from './portal/portalData.js';

const APPS = [
  { key: 'email', label: 'EMAIL', sub: 'Inbox', available: true },
  { key: 'attendance', label: 'ATTENDANCE', sub: 'Rosters', available: true },
  { key: 'gradebook', label: 'GRADEBOOK', sub: 'Grades', available: true },
  { key: 'studio', label: 'STUDIO', sub: 'Assignments', available: true },
  { key: 'portal', label: 'PORTAL', sub: 'LMS', available: true }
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

const SEED_ASSIGNMENTS = [
  { id: 'asg_part1', title: 'Seminar Participation', category: 'Participation', maxPoints: 25, period: 2, day: 1, quarter: 1 },
  { id: 'asg_quiz1', title: 'Unit 1 Quiz', category: 'Quizzes', maxPoints: 20, period: 2, day: 1, quarter: 1 },
  { id: 'asg_hw1', title: 'HW: Map Skills', category: 'Homework', maxPoints: 10, period: 2, day: 1, quarter: 1 },
  { id: 'asg_quiz2', title: 'Civics Vocab Quiz', category: 'Quizzes', maxPoints: 15, period: 3, day: 1, quarter: 1 },
  { id: 'asg_hw2', title: 'Document Analysis HW', category: 'Homework', maxPoints: 10, period: 3, day: 1, quarter: 1 },
  { id: 'asg_exam1', title: 'Ch. 4 Exam', category: 'Exams', maxPoints: 50, period: 4, day: 1, quarter: 1 },
  { id: 'asg_essay', title: 'Unit Essay', category: 'Exams', maxPoints: 40, period: 6, day: 1, quarter: 1 }
];

const TEACHING_PERIODS = DEFAULT_SCHEDULE.filter((entry) => entry.teaching).map((entry) => entry.period);

// PORTAL metadata for every assignment (seed + pushed) — drives LMS badges,
// submission simulation and status chips.
const SEED_PORTAL_META = {
  Participation: { submission: 'paper', panic: 'LOW', expectedAvg: 92, gradingMode: 'completion' },
  Quizzes: { submission: 'digital', panic: 'MOD', expectedAvg: 76, gradingMode: 'full' },
  Exams: { submission: 'paper', panic: 'HIGH', expectedAvg: 68, gradingMode: 'full' },
  Homework: { submission: 'paper', panic: 'LOW', expectedAvg: 86, gradingMode: 'spotcheck' },
  Attendance: { submission: 'digital', panic: 'LOW', expectedAvg: 90, gradingMode: 'completion' }
};

function seedPortalMeta(assignment) {
  const base = SEED_PORTAL_META[assignment.category] || SEED_PORTAL_META.Homework;
  return {
    ...base,
    dueLabel: `Day ${assignment.day + 1}`,
    sourceTool: base.gradingMode === 'full' ? 'quiz' : 'hw',
    period: assignment.period
  };
}

const buildInitialSyllabi = () => Object.fromEntries(
  TEACHING_PERIODS.map((period) => [period, JSON.parse(JSON.stringify(DEFAULT_SYLLABUS))])
);

const STAT_EFFECT_KEYS = [
  ['sanity', 'Sanity'],
  ['energy', 'Energy'],
  ['adminApproval', 'Admin'],
  ['deptTrust', 'Dept Trust'],
  ['budget', 'Budget']
];

function categoryForRole(role) {
  const lower = String(role || '').toLowerCase();
  if (lower.includes('principal') || lower.includes('dean')) return 'Admin';
  if (lower.includes('counselor')) return 'Counselor';
  return 'Department';
}

// Flatten the generated roster into a single colleague pool (player's own card excluded).
function buildColleaguePool({ facultyRoster, playerAvatar, playerDepartment, schoolType, playerGrade }) {
  const roster = facultyRoster
    || generateFacultyRoster(schoolType || 'High', playerAvatar || null, playerDepartment, playerGrade ?? 11);
  return Object.values(roster)
    .flat()
    .filter((member) => member && !member.isPlayer);
}

const makeId = (prefix) => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
const messageTs = (messageCount) => `P${(messageCount % 8) + 1} · Day ${CLOCK.day}`;

function createThread(staffMember, email, seedIndex) {
  return {
    id: makeId('thread'),
    staffId: staffMember.id,
    senderName: staffMember.name,
    senderRole: staffMember.role,
    senderCourse: staffMember.courseSpecialty || null,
    category: email.category,
    urgency: email.urgency,
    subject: email.subject,
    messages: [{ from: 'them', body: email.body, ts: `P${(seedIndex % 8) + 1} · Day ${CLOCK.day}` }],
    unread: true,
    resolved: false,
    waiting: false,
    archived: false,
    flagged: false
  };
}

// Spread the students' own grades stat across seeded assignments; sprinkle M/E marks.
function buildSeedGrades(assignments, rosterStudents) {
  const seed = {};
  assignments.forEach((assignment) => {
    seed[assignment.id] = {};
    rosterStudents.forEach((student) => {
      const roll = Math.random();
      if (roll < 0.12) seed[assignment.id][student.id] = 'M';
      else if (roll < 0.18) seed[assignment.id][student.id] = 'E';
      else if (roll < 0.85) {
        seed[assignment.id][student.id] = Math.round(
          clamp((student.grades ?? 75) + (Math.random() * 16 - 8), 0, assignment.maxPoints)
        );
      }
    });
  });
  return seed;
}

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function MainConsole({ facultyRoster = null, playerAvatar = null, playerDepartment = null, schoolType = null, playerGrade = null, onExit }) {
  const [colleagues] = useState(() => (
    buildColleaguePool({ facultyRoster, playerAvatar, playerDepartment, schoolType, playerGrade })
  ));
  const [activeApp, setActiveApp] = useState('email');
  const [stats, setStats] = useState(INITIAL_STATS);
  const [students] = useState(() => generateRoster(22));
  const [attendance, setAttendance] = useState({ marks: {}, posted: {} });
  const [toast, setToast] = useState(null);
  // Per-class (per period) syllabus: each teaching period owns its weights/scale/policies.
  const [syllabi, setSyllabi] = useState(buildInitialSyllabi);
  const [syllabusDrafts, setSyllabusDrafts] = useState(buildInitialSyllabi);
  const [gradePeriod, setGradePeriod] = useState(TEACHING_PERIODS[0]);
  const [assignments, setAssignments] = useState(SEED_ASSIGNMENTS);
  const [grades, setGrades] = useState(() => buildSeedGrades(SEED_ASSIGNMENTS, students));
  const [gradeSubTab, setGradeSubTab] = useState('gradebook');
  const [pendingLeave, setPendingLeave] = useState(null);
  // STUDIO: materials persist in the shell so they survive app switching.
  const [studioLibrary, setStudioLibrary] = useState([]);
  // PORTAL: stream posts + per-assignment submission states, lifted for tab-switching.
  const [portalPosts, setPortalPosts] = useState(() => {
    const welcome = buildPost({
      kind: 'teacher',
      title: 'Welcome to the Portal',
      meta: { period: 2, body: 'Check CLASSWORK for posted items. The stream is for questions, complaints, and memes (classroom-appropriate ones).' }
    });
    welcome.body = 'Check CLASSWORK for posted items. The stream is for questions, complaints, and memes (classroom-appropriate ones).';
    const quizPost = buildPost({
      kind: 'assignment',
      title: 'Unit 1 Quiz',
      meta: { period: 2, dueLabel: 'Day 2', points: 20, submission: 'paper', panic: 'MOD' }
    });
    quizPost.body = assignmentPostBody({ title: 'Unit 1 Quiz', kindLabel: 'QUIZ', dueLabel: 'Day 2', points: 20 });
    const firstComments = buildStudentComments({ students: null, panic: 'MOD', submission: 'paper' });
    quizPost.comments = firstComments.map((comment) => ({ ...comment, id: `${comment.id}_a` }));
    return [quizPost, welcome];
  });
  const [portalSubmissions, setPortalSubmissions] = useState(() => {
    const seeded = {};
    SEED_ASSIGNMENTS.forEach((assignment) => {
      const meta = seedPortalMeta(assignment);
      seeded[assignment.id] = {
        archived: false,
        statuses: simulateSubmissions({
          students,
          assignmentTitle: assignment.title,
          panic: meta.panic,
          digital: meta.submission === 'digital',
          gradingMode: meta.gradingMode
        })
      };
    });
    return seeded;
  });
  const ignoredComplaintsRef = useRef(0); // muted complaint streak → office email
  const [threads, setThreads] = useState(() => {
    // Seed 3 threads synchronously from offline fallbacks so the inbox is instant.
    const pool = colleagues;
    const picked = [];
    const usedCategories = new Set();
    for (const member of pool) {
      const category = categoryForRole(member.role);
      if (usedCategories.has(category)) continue;
      usedCategories.add(category);
      picked.push({ member, category });
      if (picked.length === 3) break;
    }
    return picked.map(({ member }, index) =>
      createThread(member, buildFallbackEmail(member, CLOCK), index)
    );
  });

  const unreadCount = useMemo(
    () => threads.filter((thread) => thread.unread && !thread.archived).length,
    [threads]
  );

  const departmentLabel = useMemo(() => {
    if (typeof playerDepartment === 'string') return playerDepartment;
    if (playerDepartment && typeof playerDepartment === 'object') return playerDepartment.id || playerDepartment.name || 'General';
    return 'General';
  }, [playerDepartment]);

  const schoolContext = useMemo(
    () => ({ day: CLOCK.day, period: CLOCK.period, department: departmentLabel }),
    [departmentLabel]
  );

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

  // Show a short retro confirmation toast that clears itself.
  useEffect(() => {
    if (!toast) return undefined;
    const timeoutId = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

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

  const handlePostAttendance = useCallback((period) => {
    setAttendance((current) => {
      if (current.posted[period]) return current;
      const marks = current.marks[period] || {};
      const markedCount = Object.keys(marks).length;
      const clean = markedCount === students.length && markedCount > 0;

      setStats((statCurrent) => ({
        ...statCurrent,
        adminApproval: clamp(statCurrent.adminApproval + (clean ? 2 : 1), 0, 100)
      }));
      setToast(`P${period} ATTENDANCE POSTED ✓${clean ? ' — CLEAN ROSTER +2 ADMIN' : ' +1 ADMIN'}`);

      return { ...current, posted: { ...current.posted, [period]: true } };
    });
  }, [students.length]);

  // A subtle dock dot while any teaching period still has unposted attendance.
  const attendancePending = useMemo(
    () => DEFAULT_SCHEDULE.some((entry) => entry.teaching && !attendance.posted[entry.period]),
    [attendance.posted]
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

  const handlePublishSyllabus = useCallback(() => {
    const clean = cleanPublishedSyllabus(activeSyllabusDraft);
    setSyllabi((current) => ({ ...current, [gradePeriod]: clean }));
    setSyllabusDrafts((current) => ({ ...current, [gradePeriod]: clean }));
    setToast(`P${gradePeriod} SYLLABUS PUBLISHED ✓ GRADES RECALCULATED`);
  }, [gradePeriod, activeSyllabusDraft, cleanPublishedSyllabus]);

  const handleSaveAndLeave = useCallback(() => {
    if (!syllabusPublishAllowed) return;
    const clean = cleanPublishedSyllabus(activeSyllabusDraft);
    setSyllabi((current) => ({ ...current, [gradePeriod]: clean }));
    setSyllabusDrafts((current) => ({ ...current, [gradePeriod]: clean }));
    setToast('SYLLABUS PUBLISHED ✓');
    const action = pendingLeave;
    setPendingLeave(null);
    action?.();
  }, [syllabusPublishAllowed, gradePeriod, activeSyllabusDraft, pendingLeave, cleanPublishedSyllabus]);

  const handleDiscardAndLeave = useCallback(() => {
    setSyllabusDrafts((current) => ({ ...current, [gradePeriod]: syllabi[gradePeriod] }));
    const action = pendingLeave;
    setPendingLeave(null);
    action?.();
  }, [gradePeriod, syllabi, pendingLeave]);

  const updateSyllabusDraft = useCallback((updater) => {
    setSyllabusDrafts((current) => {
      const active = current[gradePeriod] || DEFAULT_SYLLABUS;
      return { ...current, [gradePeriod]: updater(active) };
    });
  }, [gradePeriod]);

  const handleSetGrade = useCallback((assignmentId, studentId, value) => {
    setGrades((current) => {
      const row = { ...(current[assignmentId] || {}) };
      if (value === undefined) delete row[studentId];
      else row[studentId] = value;
      return { ...current, [assignmentId]: row };
    });
  }, []);

  const handleSyncAttendance = useCallback(() => {
    const postedPeriods = DEFAULT_SCHEDULE.filter((entry) => entry.teaching && attendance.posted[entry.period]);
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
          day: CLOCK.day,
          quarter: CLOCK.quarter
        }]
    ));
    setGrades((current) => {
      const row = { ...(current[assignmentId] || {}) };
      students.forEach((student) => {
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
  }, [attendance.posted, attendance.marks, students, gradePeriod]);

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
  const staffForTrigger = useCallback((trigger) => {
    const wanted = {
      panic: [/counselor/, /nurse/, /principal|dean/, /.*/],
      inflation: [/principal|dean/, /department head|department/, /.*/],
      copier: [/custodian|facilit|maintenance/, /secretary|office|reception/, /cafeteria|meal/, /principal|dean/, /.*/],
      budget: [/secretary|office|reception/, /principal|dean/, /.*/],
      cheating: [/assistant|vice|dean|principal/, /counselor/, /.*/],
      brokeLink: [/counselor/, /librar|media/, /.*/]
    }[trigger] || [/.*/];
    for (const matcher of wanted) {
      const found = colleagues.find((member) => matcher.test(String(member.role || '').toLowerCase()));
      if (found) return found;
    }
    return colleagues[0] || null;
  }, [colleagues]);

  // A STUDIO push simultaneously creates the CLASSWORK entry, a STREAM
  // announcement (with reactive student comments) and simulated SUBMISSIONS —
  // the spec's panic + digital flag rates directly shape who misses it.
  const ingestPortalPost = useCallback((assignment, { panic, submission, dueLabel, brokenLink }) => {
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
    post.comments = buildStudentComments({ students, panic, submission, brokenLink: Boolean(brokenLink) }).map((comment) => (
      comment.complaint === 'brokenLink' ? { ...comment, body: `${comment.body} (the file is "${assignment.id.slice(-6)}.pdf")` } : comment
    ));
    setPortalPosts((current) => [post, ...current]);
    setPortalSubmissions((current) => ({
      ...current,
      [assignment.id]: {
        archived: false,
        statuses: simulateSubmissions({
          students,
          assignmentTitle: assignment.title,
          panic,
          digital: submission === 'digital',
          gradingMode: assignment.portal?.gradingMode || 'full'
        })
      }
    }));
  }, [students]);

  const handlePushToGradebook = useCallback(({
    title, category, maxPoints, period,
    telemetry = null, trigger = null,
    submission = 'paper', gradingMode = 'full', sourceTool = null
  }) => {
    const assignment = {
      id: makeId('asg'),
      title: String(title || 'Untitled Material').slice(0, 40),
      category: String(category || 'Homework'),
      maxPoints: Math.max(1, Math.round(Number(maxPoints) || 0)),
      period: Number(period) || TEACHING_PERIODS[0],
      day: CLOCK.day,
      quarter: CLOCK.quarter,
      portal: {
        submission: submission === 'digital' ? 'digital' : 'paper',
        panic: telemetry?.panic || 'LOW',
        expectedAvg: Number.isFinite(Number(telemetry?.expectedAvg)) ? Number(telemetry.expectedAvg) : 78,
        gradingMode,
        sourceTool: sourceTool || 'hw',
        dueLabel: 'next class'
      }
    };
    setAssignments((current) => [...current, assignment]);
    ingestPortalPost(assignment, {
      panic: assignment.portal.panic,
      submission: assignment.portal.submission,
      dueLabel: assignment.portal.dueLabel,
      brokenLink: sourceTool === 'handout' && Math.random() < 0.35
    });

    // --- budget + stat consequences (paper + ink/toner = telemetry.totalCost) ---
    if (telemetry) {
      const printCostValue = Math.round(Number(telemetry.totalCost ?? telemetry.printCost ?? 0) * 100) / 100;
      setStats((statCurrent) => ({
        sanity: clamp(statCurrent.sanity - (telemetry.sanityCost || 0), 0, 100),
        energy: clamp(statCurrent.energy - (telemetry.energyCost || 0), 0, 100),
        adminApproval: clamp(statCurrent.adminApproval + (telemetry.adminDelta || 0), 0, 100),
        deptTrust: clamp(statCurrent.deptTrust + (telemetry.deptDelta || 0), 0, 100),
        budget: Math.max(0, statCurrent.budget - printCostValue)
      }));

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
          const thread = createThread(member, email, CLOCK.period);
          setThreads((current) => [thread, ...current]);
          setToast(`PUSHED TO GRADEBOOK — -$${printCostValue.toFixed(2)} BUDGET, -${telemetry.sanityCost || 0} SANITY, +1 UNREAD: ${member.name.split(' ')[0].toUpperCase()} HAS OPINIONS`);
        } else {
          setToast(`PUSHED TO GRADEBOOK — -$${printCostValue.toFixed(2)} BUDGET, -${telemetry.sanityCost || 0} SANITY, -${telemetry.energyCost || 0} ENERGY`);
        }
      } else {
        setToast(`PUSHED TO GRADEBOOK — P${assignment.period} / ${assignment.maxPoints} PTS · -$${printCostValue.toFixed(2)} BUDGET`);
      }
    } else {
      setToast(`PUSHED TO GRADEBOOK — P${assignment.period} ${assignment.category.toUpperCase()}`);
    }
  }, [staffForTrigger, ingestPortalPost]);

  // --- PORTAL handlers ---
  const handlePortalPost = useCallback((text) => {
    const post = buildPost({ kind: 'teacher', title: 'Announcement', meta: { period: gradePeriod } });
    post.body = String(text || '').slice(0, 280);
    post.comments = buildStudentComments({ students, panic: 'LOW', submission: 'paper', dueSoon: /quiz|due|test/i.test(post.body) });
    setPortalPosts((current) => [post, ...current]);
    setToast('POSTED TO STREAM');
  }, [students, gradePeriod]);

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
              const thread = createThread(member, email, CLOCK.period);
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
  }, [portalPosts, staffForTrigger]);

  const handleSendReminder = useCallback((assignmentId) => {
    const assignment = assignments.find((item) => item.id === assignmentId);
    if (!assignment) return;
    const post = buildPost({ kind: 'reminder', title: `REMINDER: ${assignment.title}`, meta: { period: assignment.period } });
    post.body = reminderPostBody(assignment.title);
    post.comments = buildStudentComments({ students, panic: 'LOW', submission: assignment.portal?.submission || 'paper' });
    setPortalPosts((current) => [post, ...current]);
    setToast('REMINDER POSTED TO STREAM');
  }, [assignments, students]);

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
    const student = students.find((item) => item.id === studentId);
    const member = staffForTrigger('cheating');
    const email = member ? buildAssignmentEmail(member, 'cheating', {
      title: assignment?.title || 'an assignment',
      studentName: student?.name || 'A Student',
 flaggedKind: 'suspected file tampering'
    }) : null;
    if (email) {
      const thread = createThread(member, email, CLOCK.period);
      setThreads((current) => [thread, ...current]);
      setToast(`FLAGGED TO ADMIN — ${student?.name || 'STUDENT'} · +1 UNREAD EMAIL`);
    }
  }, [assignments, students, staffForTrigger, handleSetSubmission]);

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

  // Simulate the colleague's response after the player sends a message.
  const resolveReply = useCallback(async (thread, updatedMessages, text, tone) => {
    const result = await generateColleagueReply(
      colleagues.find((member) => member.id === thread.staffId) || thread,
      updatedMessages,
      text,
      schoolContext,
      tone
    );
    return result;
  }, [colleagues, schoolContext]);

  const handleReply = useCallback(async (threadId, text, tone) => {
    const thread = threads.find((item) => item.id === threadId);
    if (!thread || thread.waiting) return;

    const updatedMessages = [...thread.messages, { from: 'player', body: text, tone, ts: messageTs(thread.messages.length) }];
    applyThreadUpdate(threadId, (current) => ({
      ...current,
      unread: false,
      waiting: true,
      messages: updatedMessages
    }));

    // The service itself falls back offline, so this always resolves.
    let result = null;
    try {
      result = await resolveReply(thread, updatedMessages, text, tone);
    } catch {
      result = null;
    }
    if (!result || !result.replyBody) return; // composer stays waiting; nothing to append

    applyThreadUpdate(threadId, (current) => ({
      ...current,
      waiting: false,
      resolved: current.resolved || result.resolved,
      messages: [
        ...current.messages,
        {
          from: 'them',
          body: result.replyBody,
          ts: messageTs(current.messages.length),
          sentiment: result.sentiment,
          statEffects: result.statEffects,
          resolvedThread: result.resolved
        }
      ]
    }));
    applyStatEffects(result.statEffects);
  }, [threads, applyThreadUpdate, resolveReply, applyStatEffects]);

  const handleSimulateIncoming = useCallback(async () => {
    const unused = colleagues.filter((member) =>
      !threads.some((thread) => thread.staffId === member.id && !thread.archived)
    );
    const member = (unused.length ? unused : colleagues)[Math.floor(Math.random() * (unused.length ? unused.length : colleagues.length))];
    const email = await generateColleagueEmail(member, schoolContext);
    setThreads((current) => [createThread(member, email, current.length + 1), ...current]);
  }, [colleagues, threads, schoolContext]);

  return (
    <div style={styles.desktop}>
      <div style={styles.osFrame}>
        {/* Top status bar */}
        <div style={styles.statusBar}>
          <div style={styles.statusCluster}>
            <span style={styles.osTitle}>RETRO-OS <span style={styles.osVersion}>v2.1</span></span>
            <span style={styles.statusChip}>DAY {CLOCK.day} · WEEK {CLOCK.week} · Q{CLOCK.quarter}</span>
            <span style={{ ...styles.statusChip, color: '#00FFFF', borderColor: '#005f5f' }}>{CLOCK.periodLabel}</span>
          </div>
          <div style={styles.statusCluster}>
            <VitalBar label="SANITY" value={stats.sanity} color="#39FF14" />
            <VitalBar label="ENERGY" value={stats.energy} color="#f6d365" />
            <VitalBar label="ADMIN APP." value={stats.adminApproval} color="#00FFFF" />
            <VitalBar label="DEPT TRUST" value={stats.deptTrust} color="#ff9f43" />
            <div style={styles.budgetChip}>BUDGET ${stats.budget}</div>
          </div>
          {onExit && (
            <button style={styles.exitButton} onClick={onExit}>EXIT</button>
          )}
        </div>

        <div style={styles.body}>
          {/* Left dock */}
          <div style={styles.dock}>
            {APPS.map((app) => (
              <button
                key={app.key}
                style={{
                  ...styles.dockButton,
                  ...(app.available ? styles.dockAvailable : {}),
                  ...(activeApp === app.key ? styles.dockActive : {})
                }}
                disabled={!app.available}
                onClick={() => app.available && requestSwitch(() => setActiveApp(app.key))}
              >
                <span style={styles.dockLabel}>{app.label}</span>
                <span style={styles.dockSub}>
                  {app.available ? 'OPEN' : 'SOON'}
                </span>
                {app.key === 'email' && unreadCount > 0 && (
                  <span style={styles.dockBadge}>{unreadCount}</span>
                )}
                {app.key === 'attendance' && attendancePending && activeApp !== 'attendance' && (
                  <span style={styles.dockDot} />
                )}
                {app.key === 'portal' && portalNotice > 0 && (
                  <span style={{ ...styles.dockBadge, backgroundColor: '#f6d365', color: '#1a1608' }}>{portalNotice}</span>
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
                schoolContext={schoolContext}
                onReply={handleReply}
                onSimulate={handleSimulateIncoming}
                onOpenThread={handleOpenThread}
                onToggleFlag={handleToggleFlag}
                onToggleArchive={handleToggleArchive}
                statEffectKeys={STAT_EFFECT_KEYS}
              />
            ) : activeApp === 'attendance' ? (
              <AttendanceTab
                students={students}
                schedule={DEFAULT_SCHEDULE}
                attendance={attendance}
                onMarks={handleMarks}
                onPost={handlePostAttendance}
                clock={CLOCK}
              />
            ) : activeApp === 'gradebook' ? (
              <GradebookTab
                period={gradePeriod}
                onSwitchPeriod={switchGradePeriod}
                subTab={gradeSubTab}
                onSwitchSubTab={switchGradeSubTab}
                students={students}
                schedule={DEFAULT_SCHEDULE}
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
              />
            ) : activeApp === 'studio' ? (
              <StudioTab
                library={studioLibrary}
                onSaveToLibrary={handleSaveStudioItem}
                onDeleteLibraryItem={handleDeleteStudioItem}
                onPushToGradebook={handlePushToGradebook}
                schedule={DEFAULT_SCHEDULE}
                syllabi={syllabi}
                onToast={setToast}
                activePeriod={gradePeriod}
                budget={stats.budget}
              />
            ) : activeApp === 'portal' ? (
              <PortalTab
                schedule={DEFAULT_SCHEDULE}
                period={gradePeriod}
                onSwitchPeriod={switchGradePeriod}
                assignments={assignments}
                students={students}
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
            ) : (
              <div style={styles.appPlaceholder}>APP NOT INSTALLED</div>
            )}
          </div>
        </div>
      </div>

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
    backgroundColor: '#0a0a0a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    boxSizing: 'border-box',
    fontFamily: '"Courier New", Courier, monospace',
    overflow: 'hidden'
  },
  osFrame: {
    width: '100%',
    maxWidth: '1280px',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#121212',
    border: '3px solid #39FF14',
    borderRadius: '10px',
    boxShadow: '0 0 18px rgba(57, 255, 20, 0.35)',
    overflow: 'hidden'
  },
  statusBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
    padding: '10px 14px',
    backgroundColor: '#161616',
    borderBottom: '2px solid #39FF14'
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
