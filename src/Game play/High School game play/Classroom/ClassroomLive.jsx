// ClassroomLive.jsx — the top-down BEV Classroom Live screen of RETRO-OS v2.1.
// The teacher stands in their room in real time (shared live clock), watching
// the active period's real roster at desks; the hotbar's RETRO-OS button is
// one click from the console. Bottom hotbar: RETRO-OS / LIBRARY / BOARD /
// PROMPT / SCHEDULE / NOTEPAD. The Interactive Whiteboard drives perception:
// a blank board turns any surprise hand-out into a BLINDSIDED moment.

import { useEffect, useMemo, useRef, useState } from 'react';
import { PixelAvatar } from '../../../components/Teacher Set Up/TeacherAvatarCustomizer.jsx';
import { buildDayTimeline, resolveTimeline } from './liveClock.js';
import { isAnnounced, blindsidedReaction, announcedReaction, driftRoom, applyMeters } from './perception.js';
import { reactToWhiteboard, reactToClassPrompt, reactToStudentMessage, reactToHandOut, reactToRoomDrift, classroomAIErrorLabel } from './aiReactions.js';
import { getAIMode } from '../../../services/localLLM.js';
import { handOutPlan } from './handOutPlan.js';
import { sanitizeBoardHtml, plainTextFromHtml, BOARD_COLORS } from './richBoard.js';
import { computeStudentGrade, standinGradeFor, letterColor } from '../Main console/gradebook/gradeCalculations';

// THE DESK AVATAR RENDER = THE SCHOOL DIRECTORY'S RENDER (same component,
// same size, same direction, same motion defaults) — see DirectoryAvatarMini.
const DESK_MOTION = { blink: false, mouthShift: 0, armSwing: 0, footShift: 0, browShift: 0, hairX: 0, hairY: 0 };

// CB-SAFE (Okabe-Ito default) desk status glyphs — color never rides alone.
const STATUS_GLYPHS = {
  focused: { glyph: '●', color: '#56B4E9', label: 'FOCUSED / WORKING' },
  raised: { glyph: '▲', color: '#E69F00', label: 'HAND RAISED' },
  offtask: { glyph: '■', color: '#D55E00', label: 'OFF-TASK' },
  panic: { glyph: '!', color: '#CC79C7', label: 'PANICKING' }
};

const seed = (text, minute = 0) => {
  let hash = 2166136261;
  const text2 = String(text);
  for (let index = 0; index < text2.length; index += 1) {
    hash ^= text2.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash ^ (minute * 7919)) >>> 0;
};

const clamp100 = (value) => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));

export default function ClassroomLive({
  schedule = [],
  timeline = null,
  live = { minute: 0, period: null, periodLabel: 'HOMEROOM', phase: 'HOMEROOM', timeLabel: '07:35 AM', dayName: 'Day 1', dayDone: false },
  clock = { day: 1, week: 1, quarter: 1 },
  speed = 1,
  onSetSpeed,
  roster = [],
  playerAvatar = null,
  whiteboard = { html: '' },
  onPatchBoard,
  notepad = '',
  onSetNotepad,
  notepadTabs = [],
  notepadTab = 0,
  notepadPx = 420,
  onSwitchNotepadTab = null,
  onRenameNotepadTab = null,
  onAddNotepadTab = null,
  onCloseNotepadTab = null,
  classroom = { meters: { focus: 60, noise: 25, morale: 65, trust: 60, panic: 10 }, statuses: {}, thoughts: {} },
  onClassroomPatch,
  assignments = [],
  grades = {},
  syllabus = null,
  attendance = { marks: {}, posted: {}, postedDays: {} },
  onMarks,
  onPost,
  onStatEffects,
  onToast,
  budget = 500,
  libraryItems = [],
  deskQueue = [],
  onQueueOnDesk,
  onRemoveFromDeskQueue,
  onHandOut,
  onOpenConsole,
  notepadName
}) {
  const [hotbar, setHotbar] = useState(null); // 'library' | 'board' | 'prompt' | 'schedule' | 'notepad'
  const [selectedId, setSelectedId] = useState(null);
  // TACTICAL PAUSE: actions chosen while PAUSED wait here (name + executor)
  // and fire, in order, the moment the player resumes 1x / 2x.
  const [queued, setQueued] = useState([]); // [{ name, run }]
  const paused = speed === 'PAUSE';

  const meters = classroom.meters || { focus: 60, noise: 25, morale: 65, trust: 60, panic: 10 };
  // live read for deferred (queued) handlers that need the freshest meters
  const currentMetersRef = useRef(meters);
  currentMetersRef.current = meters;
  const statuses = classroom.statuses || {};
  const thoughts = classroom.thoughts || {};

  const inClass = live.phase === 'IN CLASS';
  const selected = roster.find((student) => student.id === selectedId) || null;

  // ---- DESK CARD data: real GRADEBOOK standing + attendance status ----
  const classAssignments = useMemo(
    () => assignments.filter((assignment) => Number(assignment.period) === Number(live.period)),
    [assignments, live.period]
  );
  const quarter = Number(classAssignments[0]?.quarter) || 1;
  const hasNoWork = classAssignments.length === 0;
  const standingFor = (studentId) => standinGradeFor(hasNoWork, computeStudentGrade({
    studentId,
    grades,
    assignments: classAssignments,
    syllabus,
    quarter
  }));
  const attendanceFor = (studentId) => {
    const posted = Boolean(attendance?.posted?.[live.period]);
    const mark = attendance?.marks?.[live.period]?.[studentId]?.code;
    if (!posted) return mark ? `${mark} (UNPOSTED)` : 'AWAITING ROLL CALL';
    return mark || 'POSTED';
  };

  // ---- CLASSROOM AGENT: real Ollama reactions (async, never blocks the clock) ----
  const feelings = classroom.feelings || {};
  const [thinkingIds, setThinkingIds] = useState({}); // studentId -> true while waiting on a reply
  const [aiNotice, setAiNotice] = useState(null);
  const aiNoticeTimerRef = useRef(null);
  const showAiNotice = (message) => {
    if (!message) return;
    setAiNotice(message);
    if (aiNoticeTimerRef.current) clearTimeout(aiNoticeTimerRef.current);
    aiNoticeTimerRef.current = setTimeout(() => {
      setAiNotice(null);
      aiNoticeTimerRef.current = null;
    }, 6000);
  };
  useEffect(() => () => {
    if (aiNoticeTimerRef.current) clearTimeout(aiNoticeTimerRef.current);
  }, []);
  const FEELING_TO_STATUS = {
    focused: 'focused',
    hyped: 'focused',
    confused: 'raised',
    skeptical: 'raised',
    nervous: 'raised',
    annoyed: 'offtask',
    bored: 'offtask'
  };
  const studentProfilesForAgent = () => roster.map((student, index) => ({
    id: student.id,
    name: student.name,
    trait: student.trait,
    behavior: student.behavior,
    attendance: student.attendance,
    attendanceStatus: attendanceFor(student.id),
    seat: index + 1,
    status: statuses[student.id] || 'focused',
    feeling: feelings[student.id] || statuses[student.id] || 'focused',
    thought: thoughts[student.id] || ''
  }));
  const periodInfoForAgent = () => ({
    period: live.period,
    label: live.periodLabel,
    name: live.periodLabel,
    phase: live.phase
  });
  const reportAgentFailure = (result) => {
    if (!result || result.ok) return;
    if (result.error === 'busy' || result.error === 'not_local') return;
    showAiNotice(classroomAIErrorLabel(result.error));
  };
  const applyAgentReactions = (reactions, meterDelta, max = 4) => {
    const valid = (reactions || [])
      .filter((entry) => entry && entry.studentId && roster.some((student) => student.id === entry.studentId))
      .slice(0, max);
    if (!valid.length) return;
    onClassroomPatch?.((current) => {
      const nextStatuses = { ...(current.statuses || {}) };
      const nextThoughts = { ...(current.thoughts || {}) };
      const nextFeelings = { ...(current.feelings || {}) };
      valid.forEach((entry) => {
        nextStatuses[entry.studentId] = FEELING_TO_STATUS[entry.feeling] || 'focused';
        nextThoughts[entry.studentId] = entry.bubble;
        nextFeelings[entry.studentId] = entry.feeling;
      });
      return {
        ...current,
        statuses: nextStatuses,
        thoughts: nextThoughts,
        feelings: nextFeelings,
        meters: applyMeters(current.meters || meters, meterDelta || {})
      };
    });
  };
  const triggerWhiteboardReact = async (boardText, previousBoardText) => {
    if (getAIMode() !== 'local' || !roster.length) return;
    try {
      const result = await reactToWhiteboard({
        boardText,
        previousBoardText,
        students: studentProfilesForAgent(),
        periodInfo: periodInfoForAgent(),
        meters: currentMetersRef.current
      });
      if (!result.ok) { reportAgentFailure(result); return; }
      applyAgentReactions(result.reactions, result.meterDelta, 3);
    } catch {
      showAiNotice(classroomAIErrorLabel('unreachable'));
    }
  };
  const triggerClassPromptReact = async (promptText) => {
    const text = String(promptText || '').trim();
    if (!text || getAIMode() !== 'local' || !roster.length) return;
    try {
      const result = await reactToClassPrompt({
        promptText: text,
        boardText: boardPlain,
        students: studentProfilesForAgent(),
        periodInfo: periodInfoForAgent(),
        meters: currentMetersRef.current
      });
      if (!result.ok) { reportAgentFailure(result); return; }
      applyAgentReactions(result.reactions, result.meterDelta, 4);
    } catch {
      showAiNotice(classroomAIErrorLabel('unreachable'));
    }
  };
  const triggerHandOutReact = async (item, announced) => {
    if (!item || getAIMode() !== 'local' || !roster.length) return;
    try {
      const result = await reactToHandOut({
        assignment: {
          title: item.title || '',
          kind: item.kindLabel || item.toolKey || 'HANDOUT',
          points: item.points ?? null,
          announced
        },
        boardText: boardPlain,
        students: studentProfilesForAgent(),
        periodInfo: periodInfoForAgent(),
        meters: currentMetersRef.current
      });
      if (!result.ok) { reportAgentFailure(result); return; }
      applyAgentReactions(result.reactions, result.meterDelta, 4);
    } catch {
      showAiNotice(classroomAIErrorLabel('unreachable'));
    }
  };

  // One student turn through classroomAgent: thinking dots first, then the AI
  // reply + feeling + clamped meters. No hardcoded reply on failure.
  const agentStudentTurn = async (student, text) => {
    const messageText = String(text || '').trim();
    if (!student || !messageText || getAIMode() !== 'local') return;
    setThinkingIds((current) => ({ ...current, [student.id]: true }));
    try {
      const seatIndex = roster.findIndex((entry) => entry.id === student.id);
      const result = await reactToStudentMessage({
        student: {
          ...student,
          seat: seatIndex >= 0 ? seatIndex + 1 : 1,
          attendanceStatus: attendanceFor(student.id),
          status: statuses[student.id] || 'focused',
          feeling: feelings[student.id] || statuses[student.id] || 'focused',
          thought: thoughts[student.id] || ''
        },
        messageText,
        boardText: boardPlain,
        periodInfo: periodInfoForAgent(),
        meters: currentMetersRef.current
      });
      if (!result.ok) {
        reportAgentFailure(result);
        return;
      }
      onClassroomPatch?.((current) => ({
        ...current,
        statuses: { ...(current.statuses || {}), [student.id]: FEELING_TO_STATUS[result.feeling] || 'focused' },
        thoughts: { ...(current.thoughts || {}), [student.id]: result.reply },
        feelings: { ...(current.feelings || {}), [student.id]: result.feeling },
        meters: applyMeters(current.meters || meters, result.meterDelta || {})
      }));
      onToast?.(`${student.name.toUpperCase().split(' ')[0]} REPLIED: “${result.reply.slice(0, 40)}”`);
    } catch {
      showAiNotice(classroomAIErrorLabel('unreachable'));
    } finally {
      setThinkingIds((current) => {
        const next = { ...current };
        delete next[student.id];
        return next;
      });
    }
  };

  // Live room drift → classroomAgent writes the thought bubbles from the
  // whiteboard (throttled: one AI drift call every few sim minutes). No
  // hardcoded student lines are ever stamped on a desk.
  const DRIFT_AI_EVERY_MINUTES = 5;
  const lastDriftAiRef = useRef(-DRIFT_AI_EVERY_MINUTES);
  const triggerDriftReact = async (driftStatuses) => {
    if (getAIMode() !== 'local' || !roster.length) return;
    const drifted = Object.entries(driftStatuses || {})
      .filter(([, status]) => status && status !== 'focused')
      .map(([id, status]) => {
        const student = roster.find((entry) => entry.id === id);
        return student ? { id, name: student.name, status } : null;
      })
      .filter(Boolean)
      .slice(0, 2);
    if (!drifted.length) return;
    if (live.minute - lastDriftAiRef.current < DRIFT_AI_EVERY_MINUTES) return;
    lastDriftAiRef.current = live.minute;
    try {
      const result = await reactToRoomDrift({
        boardText: boardPlain,
        students: studentProfilesForAgent(),
        drifted,
        periodInfo: periodInfoForAgent(),
        meters: currentMetersRef.current
      });
      if (!result.ok) { reportAgentFailure(result); return; }
      const valid = (result.reactions || []).filter((entry) => entry && drifted.some((d) => d.id === entry.studentId));
      if (!valid.length) return;
      onClassroomPatch?.((current) => {
        const nextThoughts = { ...(current.thoughts || {}) };
        const nextFeelings = { ...(current.feelings || {}) };
        valid.forEach((entry) => {
          nextThoughts[entry.studentId] = entry.bubble;
          nextFeelings[entry.studentId] = entry.feeling;
        });
        return {
          ...current,
          thoughts: nextThoughts,
          feelings: nextFeelings,
          meters: applyMeters(current.meters || meters, result.meterDelta || {})
        };
      });
    } catch {
      showAiNotice(classroomAIErrorLabel('unreachable'));
    }
  };

  // ---- LIVE SIM: statuses drift while class is in session ----
  useEffect(() => {
    if (!inClass || speed === 'PAUSE' || !roster.length) return undefined;
    const drift = driftRoom(roster, live.minute, currentMetersRef.current, statuses);
    onClassroomPatch?.((current) => ({
      ...current,
      statuses: { ...(current.statuses || {}), ...drift.statuses },
      meters: applyMeters(current.meters || meters, drift.meterDeltas)
    }));
    triggerDriftReact(drift.statuses);
    return undefined;
    // one drift step per live clock minute
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live.minute, live.phase, inClass, speed, roster]);

  const patchMeters = (deltas) => onClassroomPatch?.((current) => ({
    ...current,
    meters: applyMeters(current.meters || meters, deltas)
  }));

  const setStudent = (studentId, status, thought) => onClassroomPatch?.((current) => ({
    ...current,
    statuses: { ...(current.statuses || {}), [studentId]: status },
    thoughts: { ...(current.thoughts || {}), [studentId]: thought }
  }));

  // ---- QUICK ACTIONS (desk card) — PAUSE queues them, RESUME fires them ----
  const QUICK_ACTION_NAMES = {
    callOn: 'CALL ON / HELP',
    praise: 'PRAISE',
    warn: 'WARN',
    confiscate: 'CONFISCATE PHONE'
  };

  // Teacher line sent to classroomAgent when a quick action runs. The student
  // reply is AI-generated from the whiteboard (no sample student lines).
  const QUICK_ACTION_PROMPTS = {
    callOn: 'I am calling on you — answer the question.',
    praise: 'Great work — keep it up!',
    warn: 'That is a warning — get back on task.',
    confiscate: 'Phone away — I am confiscating it for now.'
  };

  const runQuickAction = (action) => {
    if (!selected) return;
    const student = selected;
    setStudent(student.id, 'focused', '');
    if (action === 'callOn') {
      patchMeters({ focus: 3, noise: -1 });
      onToast?.(`CALLED ON ${student.name.toUpperCase().split(' ')[0]} — SEATS SETTLE`);
    } else if (action === 'praise') {
      patchMeters({ morale: 4, focus: 2 });
      onStatEffects?.({ sanity: 1 });
      onToast?.(`PRAISED ${student.name.toUpperCase().split(' ')[0]} — MORALE RISES, SANITY +1`);
    } else if (action === 'warn') {
      patchMeters({ noise: -4, trust: -1 });
      onToast?.(`WARNED ${student.name.toUpperCase().split(' ')[0]} — QUIET(-4 NOISE), TRUST DIPS`);
    } else if (action === 'confiscate') {
      patchMeters({ noise: -6, morale: -3 });
      onToast?.(`PHONE CONFISCATED (${student.name.split(' ')[0].toUpperCase()}) — SILENCE, SULKING`);
    }
    setSelectedId(null);
    agentStudentTurn(student, QUICK_ACTION_PROMPTS[action] || '');
  };

  // ---- PROMPT actions (class-wide) — PAUSE queues them, RESUME fires them ----
  const PROMPT_NAMES = {
    lecture: 'START LECTURE',
    quiet: 'CALL QUIET',
    roll: 'TAKE ROLL',
    floor: 'OPEN FLOOR',
    improvise: 'IMPROVISE LESSON'
  };

  const runPromptAction = (action) => {
    if (!roster.length) { onToast?.('NO ROSTER SEATED — LINK A TEACHING PERIOD'); setHotbar(null); return; }
    if (action === 'lecture') {
      const nextStatuses = {};
      roster.forEach((student) => {
        if ((seed(student.id, live.minute) % 10) < 7) nextStatuses[student.id] = 'focused';
      });
      onClassroomPatch?.((current) => ({
        ...current,
        statuses: { ...(current.statuses || {}), ...nextStatuses },
        meters: applyMeters(current.meters || meters, { focus: 12, noise: -8, panic: -5 })
      }));
      onToast?.('[LECTURE STARTED · FOCUS +12 · NOISE -8]');
    } else if (action === 'quiet') {
      const nextStatuses = {};
      roster.forEach((student) => {
        if ((seed(student.id, 5) % 10) < 9) nextStatuses[student.id] = 'focused';
      });
      onClassroomPatch?.((current) => ({
        ...current,
        statuses: { ...(current.statuses || {}), ...nextStatuses },
        meters: applyMeters(current.meters || meters, { noise: -14, focus: 4, morale: -3 })
      }));
      onToast?.('[“QUIET, PLEASE.” · NOISE -14 · MORALE DIPS]');
    } else if (action === 'roll') {
      roster.forEach((student) => onMarks?.(live.period, student.id, { code: 'P' }));
      onPost?.(live.period);
      onToast?.(`TAKE ROLL — WHOLE ROSTER MARKED P · P${live.period} POSTED`);
      setHotbar(null);
    } else if (action === 'floor') {
      const patch = {};
      roster.forEach((student, index) => {
        if ((seed(student.id, live.minute + 9) % 10) < 4) {
          patch[student.id] = 'raised';
        }
      });
      onClassroomPatch?.((current) => ({
        ...current,
        statuses: { ...(current.statuses || {}), ...patch },
        meters: applyMeters(current.meters || meters, { noise: 4, focus: -3, panic: -2 })
      }));
      onToast?.('[FLOOR OPEN · HANDS ▲ WENT UP]');
    } else if (action === 'improvise') {
      const patch = {};
      roster.forEach((student, index) => {
        if (index % 4 === 0) patch[student.id] = 'focused';
      });
      onClassroomPatch?.((current) => ({
        ...current,
        statuses: { ...(current.statuses || {}), ...patch },
        meters: applyMeters(current.meters || meters, { morale: 8, focus: 5, trust: 3 })
      }));
      onStatEffects?.({ sanity: -1 });
      onToast?.('[IMPROV LESSON · MORALE +8 · YOU IMPROVISED, SANITY -1]');
    }
    setHotbar(null);
  };

  // TACTICAL PAUSE: run now, or stack into the queue while PAUSED; the
  // resume effect below fires the whole queue in order.
  const execute = (name, run) => {
    if (paused) {
      setQueued((current) => [...current, { name, run }]);
      onToast?.(`[QUEUED: ${name} — RESUME TO EXECUTE]`);
      return;
    }
    run();
  };

  const quickAction = (action) => execute(QUICK_ACTION_NAMES[action] || action.toUpperCase(), () => runQuickAction(action));
  const PROMPT_COMMANDS = {
    lecture: 'Start the lecture.',
    quiet: 'Quiet down, please.',
    floor: 'Open floor — questions welcome.',
    improvise: 'Surprise improv lesson.'
  };
  const prompt = (action) => execute(PROMPT_NAMES[action] || action.toUpperCase(), () => {
    runPromptAction(action);
    if (PROMPT_COMMANDS[action]) triggerClassPromptReact(PROMPT_COMMANDS[action]);
  });

  // ---- CUSTOM TYPED PROMPT (desk card): SAY / TYPE TO STUDENT... ----
  // AI: LOCAL → classroomAgent replies (thinking dot first, real reply after).
  // AI: OFFLINE → deterministic baseline quip only. No fake filler in LOCAL mode.
  const [sayDraft, setSayDraft] = useState('');
  const runSayToStudent = async () => {
    const text = String(sayDraft || '').trim();
    const student = selected;
    if (!text || !student) return;
    setSayDraft('');
    setSelectedId(null);
    if (getAIMode() !== 'local') {
      // OFFLINE: status/meters only — never stamp a sample student line.
      onToast?.(`SAID TO ${student.name.toUpperCase().split(' ')[0]} — “${text.slice(0, 30)}”`);
      setStudent(student.id, 'focused', '');
      patchMeters({ focus: 2, noise: -1 });
      return;
    }
    await agentStudentTurn(student, text);
  };
  // Typed messages run immediately (also in PAUSED — PLANNING MODE).
  const sayToStudent = () => { runSayToStudent(); };

  // ---- CLASS PROMPT (hotbar): SAY TO THE CLASS... ----
  const [classDraft, setClassDraft] = useState('');
  const submitClassPrompt = () => {
    const text = String(classDraft || '').trim();
    if (!text) return;
    setClassDraft('');
    setHotbar(null);
    if (!roster.length) { onToast?.('NO ROSTER SEATED — LINK A TEACHING PERIOD'); return; }
    if (getAIMode() !== 'local') {
      onToast?.(`SAID TO CLASS — “${text.slice(0, 30)}”`);
      return;
    }
    triggerClassPromptReact(text);
  };

  // RESUME: fire every queued action in order with fresh state.
  const queueRef = useRef(queued);
  queueRef.current = queued;
  useEffect(() => {
    if (paused || queueRef.current.length === 0) return;
    const pending = queueRef.current;
    setQueued([]);
    pending.forEach((entry) => entry.run?.());
    onToast?.(`[RESUMED — ${pending.length} QUEUED ACTION${pending.length === 1 ? '' : 'S'} EXECUTED]`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  const boardHtml = sanitizeBoardHtml(whiteboard.html || '');
  const boardPlain = plainTextFromHtml(boardHtml);
  const boardBlank = boardPlain.length === 0;
  const boardAnnounced = !boardBlank && isAnnounced(whiteboard, {});

  // WHITEBOARD SAVE/UPDATE → debounced reaction once the write settles. A blank
  // board, a tiny 1-2 char tweak or no change does not fire a model call.
  const boardCommittedRef = useRef(boardPlain);
  const boardTimerRef = useRef(null);
  useEffect(() => {
    if (boardCommittedRef.current === boardPlain) return undefined;
    if (getAIMode() !== 'local' || !roster.length) {
      boardCommittedRef.current = boardPlain;
      return undefined;
    }
    if (boardTimerRef.current) clearTimeout(boardTimerRef.current);
    boardTimerRef.current = setTimeout(() => {
      boardTimerRef.current = null;
      const previous = boardCommittedRef.current;
      boardCommittedRef.current = boardPlain;
      if (getAIMode() !== 'local' || !roster.length) return;
      const a = String(previous || '').trim().toLowerCase();
      const b = String(boardPlain || '').trim().toLowerCase();
      const noticeable = a !== b && (
        a.length === 0 || b.length === 0 ||
        Math.abs(a.length - b.length) >= 3 ||
        !(a.includes(b) || b.includes(a))
      );
      if (!noticeable) return;
      triggerWhiteboardReact(b, a);
    }, 1400);
    return () => {
      if (boardTimerRef.current) {
        clearTimeout(boardTimerRef.current);
        boardTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boardPlain, roster.length]);

  // HAND OUT: deterministic perception just checks the board; LOCAL AI reacts
  // with real student dialogue from classroomAgent.
  const handOutToClass = (item, queueUid = null) => {
    const announced = isAnnounced(whiteboard, item);
    const ok = onHandOut?.(item, queueUid);
    if (ok === false) return;
    triggerHandOutReact(item, announced);
  };
  const scheduleRows = useMemo(
    () => scheduleBlockRows(timeline || buildDayTimeline(null, { dayName: 'Day 1', lunchWave: 'Wave 1' }), live),
    [timeline, live]
  );

  // ---- ACTIVE DESK QUEUE (right side of the teacher desk) ----
  const typeLabelOf = (toolKey) => ({ quiz: 'QUIZ', hw: 'HW', handout: 'HANDOUT', slides: 'DECK', syllabus: 'SYLLABUS' }[toolKey] || (toolKey || 'ITEM').toUpperCase());
  const deskPlanOf = (entry, rosterSize) => handOutPlan(entry.item, rosterSize);
  const [deskPopover, setDeskPopover] = useState(null); // queue entry uid
  const queueCopies = (entry) => {
    const plan = deskPlanOf(entry, roster.length);
    return plan.digital ? 'DIGITAL' : `${plan.studentsCovered}/${roster.length || 0} COPIES`;
  };
  const deskPopoverEntry = (deskQueue || []).find((entry) => entry.uid === deskPopover) || null;

  return (
    <div className="no-scrollbar" style={styles.screen}>
      {/* ---------- HUD (room-only: the unified DAY/WEEK/Q clock + speed bar
          lives once, up on the RETRO-OS status bar) ---------- */}
      <div style={styles.hud}>
        <div style={styles.hudCluster}>
          {[['FOCUS ↑', 'focus', '#56B4E9'], ['NOISE ▓', 'noise', '#E69F00'], ['MORALE ☺', 'morale', '#009E73'], ['TRUST ♦', 'trust', '#0072B2'], ['PANIC !', 'panic', '#CC79C7']].map(([label, key, color]) => (
            <span key={key} style={styles.meterChip}>
              <span style={{ color, fontSize: '0.56rem' }}>{label}</span>
              <span style={styles.meterTrack}>
                <span style={{ ...styles.meterFill, width: `${clamp100(meters[key])}%`, backgroundColor: color }} />
              </span>
              <span style={styles.meterValue}>{clamp100(meters[key])}</span>
            </span>
          ))}
        </div>
        <div style={styles.hudCluster}>
          {paused && (
            <span style={styles.pausedPill}>{'⏸ PAUSED — PLANNING MODE'}</span>
          )}
          {queued.map((entry, index) => (
            <span key={index} style={styles.queuedPill} title="EXECUTES WHEN THE CLOCK RESUMES (1x / 2x)">
              {`QUEUED: ${entry.name} — RESUME TO EXECUTE`}
            </span>
          ))}
          {aiNotice && <span style={styles.aiNotice} title="LOCAL CLASSROOM AI NOTICE">{aiNotice}</span>}
        </div>
      </div>
      {/* ---------- ROOM ---------- */}
      <div className="no-scrollbar" style={styles.room}>
        {/* GLYPH KEY — every desk dot's meaning, color + symbol never alone */}
        <div style={styles.glyphKey}>
          <span style={styles.glyphKeyLabel}>DESK KEY</span>
          {Object.entries(STATUS_GLYPHS).map(([key, meta]) => (
            <span key={key} style={styles.glyphKeyItem}>
              <span style={{ ...styles.glyphKeyDot, color: meta.color }}>{meta.glyph}</span>
              <span style={styles.glyphKeyText}>{meta.label}</span>
            </span>
          ))}
        </div>
        {/* whiteboard — the live docs-style lines the teacher wrote */}
        <div style={{ ...styles.board, ...(!boardBlank ? styles.boardWritten : {}) }}>
          <div style={styles.boardHead}>INTERACTIVE WHITEBOARD{boardAnnounced ? ' · TOPIC ON BOARD ✓' : ''}</div>
          {boardBlank ? (
            <div style={styles.boardBlank}>— BOARD LEFT BLANK —</div>
          ) : (
            <div
              className="no-scrollbar"
              style={styles.boardRich}
              dangerouslySetInnerHTML={{ __html: boardHtml }}
            />
          )}
          <button style={styles.boardEditHint} title="EDIT THIS BOARD" onClick={() => setHotbar('board')}>
            EDIT BOARD
          </button>
        </div>

        {/* TEACHER ZONE — compact teacher desk (left) + the live DESK QUEUE
            paper tray (right), directly below the whiteboard and above Row 1 */}
        <div style={styles.frontStrip}>
          <div style={styles.teacherDesk}>
            <div style={styles.teacherZone}>
              <TeacherBust appearance={playerAvatar} />
              <span style={styles.teacherChip}>{`${String(playerAvatar?.title || '').toUpperCase()} ${String(playerAvatar?.rosterName || playerAvatar?.name || 'TEACHER').toUpperCase()}`}</span>
            </div>
          </div>
          {/* DESK QUEUE / PAPER STACK TRAY */}
          <div style={styles.deskTray}>
            <span style={styles.deskTrayLabel}>DESK QUEUE</span>
            {(deskQueue || []).length === 0 ? (
              <button style={styles.deskTrayEmpty} onClick={() => setHotbar('library')} title="OPEN THE LIBRARY TO QUEUE A STACK">
                NO PAPERS ON DESK — SAVE IN STUDIO OR OPEN LIBRARY
              </button>
            ) : (
              <div className="no-scrollbar" style={styles.deskTrayRow}>
                {deskQueue.filter((entry) => !entry.period || String(entry.period) === String(live.period)).map((entry) => {
                  const plan = deskPlanOf(entry, roster.length);
                  const versionTag = entry.item.version > 1 ? ` · V${entry.item.version} UPDATED` : '';
                  return (
                    <button
                      key={entry.uid}
                      style={styles.stackCard}
                      onClick={() => setDeskPopover(deskPopover === entry.uid ? null : entry.uid)}
                      title={`${entry.item.title}${versionTag}`}
                    >
                      <span style={{ ...styles.stackType, color: entry.item.toolKey === 'quiz' ? '#E69F00' : entry.item.toolKey === 'syllabus' ? '#CC79C7' : '#56B4E9' }}>
                        {`${typeLabelOf(entry.item.toolKey)}${versionTag}`}
                      </span>
                      <span style={styles.stackTitle}>{entry.item.title.slice(0, 22)}</span>
                      <span style={styles.stackMeta}>{queueCopies(entry)} · {plan.digital ? 'DIGITAL' : 'PAPER'}</span>
                    </button>
                  );
                })}
                {(deskQueue || []).filter((entry) => !entry.period || String(entry.period) === String(live.period)).length === 0 && (
                  <span style={styles.deskTrayHint}>NOTHING QUEUED FOR THIS PERIOD</span>
                )}
              </div>
            )}
            <span style={styles.deskBudget}>{`BUDGET $${clampMoney(budget)}`}</span>
          </div>
          {/* stack popover — hand out / preview / remove */}
          {deskPopoverEntry && (
            <div style={styles.stackPopover}>
              <span style={styles.stackPopTitle}>
                {deskPopoverEntry.item.title}
                {deskPopoverEntry.item.version > 1 ? ` · V${deskPopoverEntry.item.version} UPDATED` : ''}
              </span>
              <span style={styles.stackPopMeta}>
                {typeLabelOf(deskPopoverEntry.item.toolKey)} · {deskPopoverEntry.item.toolKey === 'syllabus'
                  ? `${deskPopoverEntry.item.doc?.totalItems ?? 0} CATEGORIES · Q1-Q4`
                  : `${deskPopoverEntry.item.points ?? 0} PTS`} · {queueCopies(deskPopoverEntry)} · {deskPopoverEntry.item.source === 'ai' ? 'AI DRAFT' : 'OFFLINE'}
              </span>
              <button
                style={styles.stackPopAction}
                onClick={() => { handOutToClass(deskPopoverEntry.item, deskPopoverEntry.uid); setDeskPopover(null); }}
              >
                {paused ? 'HAND OUT NOW (QUEUES — PAUSED)' : 'HAND OUT NOW'}
              </button>
              <div style={styles.stackPopPreview}>
                <span>
                  {deskPopoverEntry.item.toolKey === 'syllabus'
                    ? `PREVIEW: SYLLABUS · ${deskPopoverEntry.item.doc?.totalItems ?? 0} CATEGORIES · ${deskPopoverEntry.item.doc?.totalPages ?? 2} PAGES`
                    : `PREVIEW: ${(deskPopoverEntry.item.kindLabel || 'ITEM').toUpperCase()} · ${(deskPopoverEntry.item.doc?.totalItems ?? deskPopoverEntry.item.doc?.slideCount ?? 0)} ITEMS`}
                </span>
              </div>
              <button
                style={styles.stackPopRemove}
                onClick={() => { onRemoveFromDeskQueue?.(deskPopoverEntry.uid); setDeskPopover(null); }}
              >
                REMOVE FROM DESK
              </button>
            </div>
          )}
        </div>

        {/* seating grid — the active period's REAL roster (row 1 = front) */}
        <div style={styles.deskGrid}>
          {roster.length === 0 && (
            <div style={styles.roomEmpty}>
              NO STUDENTS SEATED — THIS IS A PREP / FREE BLOCK. KIDS ARRIVE WHEN A CLASS PERIOD STARTS.
            </div>
          )}
          {roster.map((student) => {
            const status = (statuses[student.id] || 'focused');
            const glyph = STATUS_GLYPHS[status] || STATUS_GLYPHS.focused;
            return (
              <button
                key={student.id}
                style={styles.desk}
                onClick={() => { setSelectedId(student.id === selectedId ? null : student.id); setHotbar(null); }}
                title={`${student.name} — ${glyph.label}`}
              >
                {/* 3 strict zones, flex column, no overlap */}
                <span style={styles.deskHead}>
                  <span style={styles.deskName}>{student.name}</span>
                  <span style={{ ...styles.deskGlyph, color: glyph.color }}>{glyph.glyph}</span>
                </span>
                <DeskBust appearance={student.appearance} />
                <span style={styles.deskThought} title={thinkingIds[student.id] ? 'thinking…' : (thoughts[student.id] || '...')}>
                  {thinkingIds[student.id] ? '● ● ●' : (thoughts[student.id] || '...')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------- DESK CARD — side panel, right-anchored: never covers the
          whiteboard or the teacher desk ---------- */}
      {selected && (
        <div style={styles.deskCard}>
          <button style={styles.cardClose} onClick={() => setSelectedId(null)}>✕</button>
          <div style={styles.cardName}>{selected.name}</div>
          <div style={styles.cardMeta}>{`#${selected.id.slice(-4).toUpperCase()} · ${selected.trait.toUpperCase()} · BEHAVIOR ${selected.behavior}`}</div>
          <div style={styles.cardStanding}>
            <span style={{ color: letterColor(standingFor(selected.id).letter) }}>
              {`${standingFor(selected.id).percent.toFixed(1)}% (${standingFor(selected.id).letter})`}
            </span>
            <span style={styles.cardStandingSub}>{standingFor(selected.id).noWork ? ' · NO WORK YET' : ` · ${classAssignments.length} GRADED ITEMS`}</span>
          </div>
          <div style={styles.cardLine}>{`ATTENDANCE (P${live.period ?? '—'}): ${attendanceFor(selected.id)}`}</div>
          <div style={styles.cardLine}>{`FEELING: ${String(feelings[selected.id] || statuses[selected.id] || 'focused').toUpperCase()}`}</div>
          <div style={styles.cardThought}>{thinkingIds[selected.id]
            ? '💭 ● ● ●'
            : (thoughts[selected.id] ? `💭 “${thoughts[selected.id]}”` : '💭 “...”')}</div>
          <div style={styles.cardActions}>
            <button style={styles.cardAction} onClick={() => quickAction('callOn')}>CALL ON / HELP</button>
            <button style={styles.cardAction} onClick={() => quickAction('praise')}>PRAISE</button>
            <button style={styles.cardAction} onClick={() => quickAction('warn')}>WARN</button>
            <button style={styles.cardAction} onClick={() => quickAction('confiscate')}>CONFISCATE PHONE</button>
          </div>
          {/* custom typed prompt — runs now, or QUEUES while PAUSED */}
          <div style={styles.sayRow}>
            <input
              style={styles.sayInput}
              value={sayDraft}
              maxLength={80}
              placeholder="SAY / TYPE TO STUDENT..."
              onChange={(event) => setSayDraft(event.target.value)}
              onKeyDown={(event) => { if (event.key === 'Enter' && sayDraft.trim()) sayToStudent(); }}
            />
            <button style={styles.saySend} disabled={!sayDraft.trim()} onClick={sayToStudent}>SEND</button>
          </div>
        </div>
      )}

      {/* ---------- HOTBAR PANELS ---------- */}
      {hotbar && (
        <div className="no-scrollbar" style={styles.panelDock}>
          {hotbar === 'library' && (
            <div style={styles.panel}>
              <div style={styles.panelHead}>ASSIGNMENT LIBRARY — HAND OUT TO THE LIVE CLASS</div>
              {libraryItems.length === 0 && (
                <div style={styles.panelEmpty}>SAVE + A STACK IN STUDIO FIRST — NOTHING IN THE LIBRARY YET.</div>
              )}
              {(libraryItems || []).map((item) => (
                <div key={item.id} style={styles.libRow}>
                  <span style={styles.libKind}>{item.kindLabel}</span>
                  <span style={styles.libTitle}>{item.title}</span>
                  <button style={styles.libQueueButton} onClick={() => { onQueueOnDesk?.(item, live.period); setHotbar(null); }} title="QUEUE ON THE TEACHER DESK FOR HAND-OUT">
                    PLACE ON DESK
                  </button>
                  <button style={styles.handOutButton} onClick={() => { handOutToClass(item, null); setHotbar(null); }}>
                    HAND OUT
                  </button>
                </div>
              ))}
            </div>
          )}
          {hotbar === 'board' && (
            <BoardEditor
              html={whiteboard.html || ''}
              onChange={(html) => onPatchBoard?.({ html })}
              onClear={() => onPatchBoard?.({ html: '' })}
            />
          )}
          {hotbar === 'prompt' && (
            <div style={styles.panel}>
              <div style={styles.panelHead}>CLASS PROMPT — ONE CLICK, WHOLE ROOM REACTS</div>
              <div style={styles.promptRow}>
                <button style={styles.promptButton} onClick={() => prompt('lecture')}>START LECTURE</button>
                <button style={styles.promptButton} onClick={() => prompt('quiet')}>CALL QUIET</button>
                <button style={styles.promptButton} disabled={!roster.length} onClick={() => prompt('roll')}>TAKE ROLL</button>
                <button style={styles.promptButton} onClick={() => prompt('floor')}>OPEN FLOOR</button>
                <button style={styles.promptButton} onClick={() => prompt('improvise')}>IMPROVISE LESSON</button>
              </div>
              <div style={styles.sayRow}>
                <input
                  style={styles.sayInput}
                  value={classDraft}
                  maxLength={160}
                  placeholder="SAY TO THE CLASS..."
                  onChange={(event) => setClassDraft(event.target.value)}
                  onKeyDown={(event) => { if (event.key === 'Enter' && classDraft.trim()) submitClassPrompt(); }}
                />
                <button style={styles.saySend} disabled={!classDraft.trim()} onClick={submitClassPrompt}>SEND</button>
              </div>
            </div>
          )}
          {hotbar === 'schedule' && (
            <div style={styles.panel}>
              <div style={styles.panelHead}>TODAY'S BLOCK SCHEDULE</div>
              {(scheduleRows)
                .map((row) => (
                  <div
                    key={row.period}
                    style={{
                      ...styles.scheduleRow,
                      ...(row.current ? styles.scheduleRowCurrent : {}),
                      ...(row.teaching ? {} : styles.scheduleRowFree)
                    }}
                  >
                    <span style={styles.scheduleTime}>{row.timeLabel}</span>
                    <span style={{ ...styles.scheduleLabel, color: row.teaching ? '#39FF14' : '#777' }}>{row.label}</span>
                    <span style={styles.scheduleTag}>{row.tag}</span>
                  </div>
                ))}
            </div>
          )}
          {hotbar === 'notepad' && (
            <div style={styles.panel}>
              <div style={styles.panelHead}>NOTEPAD — TABBED SCRATCHPAD (TAB 1 = CLASS NOTE)</div>
              <div style={styles.notepadTabRow}>
                <button
                  style={{ ...styles.notepadTabChip, ...(notepadTab === 0 ? styles.notepadTabActive : {}) }}
                  onClick={() => onSwitchNotepadTab?.(0)}
                  title="CLASS NOTE — shared across the whole console"
                >1 · ${notepadName || 'CLASS NOTES'}</button>
                {notepadTabs.map((tab, index) => (
                  <span
                    key={tab.id}
                    style={{ ...styles.notepadTabChip, ...(notepadTab === index + 1 ? styles.notepadTabActiveExtra : {}) }}
                  >
                    <span style={styles.notepadTabName} title={tab.name}>{`${index + 2} · ${tab.name}`}</span>
                    <button style={styles.notepadTabSwitch} onClick={() => onSwitchNotepadTab?.(index + 1)} title="OPEN TAB">▸</button>
                    <button style={styles.notepadTabClose} title="CLOSE TAB" onClick={() => onCloseNotepadTab?.(index + 1)}>✕</button>
                  </span>
                ))}
                <button style={styles.notepadTabAdd} title="ADD A NEW TAB" onClick={() => onAddNotepadTab?.()}>+ TAB</button>
              </div>
              {(
                <input
                  style={styles.notepadTabNameInput}
                  value={notepadTab === 0 ? notepadName : (notepadTabs[notepadTab - 1] ? notepadTabs[notepadTab - 1].name : '')}
                  maxLength={24}
                  title="RENAME THIS TAB"
                  onChange={(event) => onRenameNotepadTab?.(notepadTab, event.target.value)}
                />
              )}
              <div style={styles.notepadResizeRow}>
                <button
                  style={styles.notepadResizeBtn}
                  onClick={() => onSetNotepadPx?.(Math.max(160, notepadPx - 40))}
                  title="SHRINK THE PAD (−40PX)"
                >▼ SHRINK</button>
                <span
                  style={styles.notepadGrip}
                  title="DRAG TO RESIZE — UP = TALLER, DOWN = SHORTER"
                  onMouseDown={(event) => {
                    event.preventDefault();
                    const startY = event.clientY;
                    const startPx = notepadPx;
                    const move = (moveEvent) => onSetNotepadPx?.(Math.max(160, Math.min(900, Math.round(startPx + (startY - moveEvent.clientY)))));
                    const up = () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); };
                    window.addEventListener('mousemove', move);
                    window.addEventListener('mouseup', up);
                  }}
                >&#8942;&#8942; DRAG TO RESIZE</span>
                <button
                  style={styles.notepadResizeBtn}
                  onClick={() => onSetNotepadPx?.(Math.min(900, notepadPx + 40))}
                  title="GROW THE PAD (+40PX)"
                >▲ GROW</button>
                <span style={styles.notepadFillChip}>{`PAD ${notepadPx}PX`}</span>
              </div>
              <textarea
                className="no-scrollbar"
                style={{ ...styles.notepad, height: notepadPx }}
                placeholder="Personal reminders: copy keys, parent call-backs, the copier's favorite jam…"
                value={notepad}
                onChange={(event) => onSetNotepad?.(event.target.value)}
              />
              <div style={styles.panelHint}>{`${notepad.length} CHARS · TAB 1 IS THE SHARED CLASS NOTE — RENAME EXTRA TABS ABOVE`}</div>
            </div>
          )}
        </div>
      )}

      {/* ---------- HOTBAR DOCK ---------- */}
      <div style={styles.hotbar}>
        {[
          ['RETRO-OS', () => onOpenConsole?.()],
          ['LIBRARY', () => setHotbar(hotbar === 'library' ? null : 'library')],
          ['BOARD', () => setHotbar(hotbar === 'board' ? null : 'board')],
          ['PROMPT', () => setHotbar(hotbar === 'prompt' ? null : 'prompt')],
          ['SCHEDULE', () => setHotbar(hotbar === 'schedule' ? null : 'schedule')],
          ['NOTEPAD', () => setHotbar(hotbar === 'notepad' ? null : 'notepad')]
        ].map(([label, onClick]) => (
          <button key={label} style={styles.hotbarButton} onClick={onClick}>{label}</button>
        ))}
      </div>
    </div>
  );
}

// ---------- helpers ----------

const clampMoney = (value) => (Number.isFinite(value) ? (value % 1 ? value.toFixed(2) : Math.round(value)) : 0);

// PixelAvatar 'small' prints a fixed 108px full-body canvas — clip + scale it
// into a compact bust so a desk's 3 zones (name / face / thought) all fit.
function DeskBust({ appearance }) {
  return (
    <span style={styles.bustClip}>
      <span style={{ ...styles.bustInner, transform: 'scale(0.42)' }}>
        <PixelAvatar appearance={appearance || undefined} size="small" direction="Front" motion={DESK_MOTION} />
      </span>
    </span>
  );
}

function TeacherBust({ appearance }) {
  return (
    <span style={{ ...styles.bustClip, width: '54px', height: '58px' }}>
      <span style={{ ...styles.bustInner, marginLeft: '-22px', transform: 'scale(0.46)' }}>
        <PixelAvatar appearance={appearance || undefined} size="small" direction="Front" motion={DESK_MOTION} />
      </span>
    </span>
  );
}

/** Docs-style rich-text whiteboard editor + formatting toolbar with live
    ACTIVE-BLUE states (queryCommandState on the caret/selection) and a
    custom dry-erase color picker. */
function BoardEditor({ html, onChange, onClear }) {
  const editorRef = useRef(null);
  const [activeStates, setActiveStates] = useState({});
  const [activeColor, setActiveColor] = useState('#f5f1dd');
  // contentEditable stays uncontrolled (no caret jumps): seed once, drain out.
  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = sanitizeBoardHtml(html || '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const commit = () => onChange?.(sanitizeBoardHtml(editorRef.current?.innerHTML || ''));
  const refreshStates = () => {
    try {
      setActiveStates({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
        ul: document.queryCommandState('insertUnorderedList'),
        ol: document.queryCommandState('insertOrderedList'),
        h: document.queryCommandValue('formatBlock') === 'h2',
        left: document.queryCommandState('justifyLeft'),
        center: document.queryCommandState('justifyCenter')
      });
    } catch { /* engines vary — buttons stay neutral */ }
  };
  useEffect(() => {
    const handler = () => refreshStates();
    document.addEventListener('selectionchange', handler);
    return () => document.removeEventListener('selectionchange', handler);
  }, []);
  const exec = (command, value = null) => {
    if (command === 'foreColor') {
      try { document.execCommand('styleWithCSS', false, true); } catch { /* old engine */ }
      setActiveColor(value);
    }
    document.execCommand(command, false, value);
    if (editorRef.current) editorRef.current.focus();
    refreshStates();
    commit();
  };
  const clearBoard = () => {
    if (editorRef.current) editorRef.current.innerHTML = '';
    onClear?.();
    refreshStates();
  };
  const on = (key) => activeStates[key] ? styles.toolActive : {};
  return (
    <div style={styles.panel}>
      <div style={styles.panelHead}>INTERACTIVE WHITEBOARD — DOCS-STYLE · WHAT YOU WRITE, THEY SEE</div>
      <div style={styles.editorToolbar}>
        <button style={{ ...styles.toolBold, ...on('bold') }} onMouseDown={(event) => { event.preventDefault(); exec('bold'); }} title="BOLD">B</button>
        <button style={{ ...styles.toolItalic, ...on('italic') }} onMouseDown={(event) => { event.preventDefault(); exec('italic'); }} title="ITALIC">I</button>
        <button style={{ ...styles.toolButton, textDecoration: 'underline', ...on('underline') }} onMouseDown={(event) => { event.preventDefault(); exec('underline'); }} title="UNDERLINE">U</button>
        <button style={{ ...styles.toolButton, ...on('ul') }} onMouseDown={(event) => { event.preventDefault(); exec('insertUnorderedList'); }} title="BULLET LIST">• LIST</button>
        <button style={{ ...styles.toolButton, ...on('ol') }} onMouseDown={(event) => { event.preventDefault(); exec('insertOrderedList'); }} title="NUMBERED LIST">1. LIST</button>
        <button style={{ ...styles.toolButton, ...on('h') }} onMouseDown={(event) => { event.preventDefault(); exec('formatBlock', 'H2'); }} title="HEADING / TITLE">H</button>
        <button style={{ ...styles.toolButton, ...on('left') }} onMouseDown={(event) => { event.preventDefault(); exec('justifyLeft'); }} title="ALIGN LEFT">⇤</button>
        <button style={{ ...styles.toolButton, ...on('center') }} onMouseDown={(event) => { event.preventDefault(); exec('justifyCenter'); }} title="ALIGN CENTER">⇔</button>
        {BOARD_COLORS.map((swatch) => (
          <button
            key={swatch.id}
            style={{ ...styles.swatch, backgroundColor: swatch.color, ...(activeColor === swatch.color ? styles.swatchActive : {}) }}
            title={swatch.label}
            onMouseDown={(event) => { event.preventDefault(); exec('foreColor', swatch.color); }}
          />
        ))}
        <input
          type="color"
          style={styles.colorPicker}
          title="CUSTOM MARKER COLOR"
          value={activeColor}
          onChange={(event) => { setActiveColor(event.target.value); exec('foreColor', event.target.value); }}
        />
        <button style={styles.toolClear} onMouseDown={(event) => { event.preventDefault(); clearBoard(); }}>CLEAR BOARD</button>
      </div>
      <div
        ref={editorRef}
        className="no-scrollbar"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-label="Whiteboard editor"
        style={styles.editorArea}
        onInput={commit}
        onBlur={commit}
        onKeyUp={refreshStates}
        onMouseUp={refreshStates}
      />
      <div style={styles.panelHint}>BLANK BOARD = EVERY HAND-OUT IS "UNANNOUNCED". WRITE THE TOPIC AND SPARE THE PANIC.</div>
    </div>
  );
}

/** SCHEDULE drawer rows: every timeline block with its exact setup times. */
function scheduleBlockRows(timeline, live) {
  const t = timeline || buildDayTimeline(null, { dayName: 'Day 1', lunchWave: 'Wave 1' });
  return t.blocks
    .filter((block) => block.kind === 'block' || block.kind === 'lunch' || block.kind === 'homeroom')
    .map((block) => ({
      key: `${block.kind}-${block.period ?? block.label}-${block.start}`,
      period: block.letter ? block.period : `${block.kind}`,
      label: `P${block.period ?? ''} ${block.kind === 'block' ? (block.label.replace(/^P\d+ - /, '') || 'BLOCK') : block.label}`,
      teaching: block.kind === 'block' ? Boolean(block.teaching) : false,
      timeLabel: block.timeLabel,
      tag: block.kind === 'lunch' ? 'LUNCH' : block.kind === 'homeroom' ? 'HOMEROOM' : (live.period === block.period ? 'NOW' : block.teaching ? 'CLASS' : 'PREP/FREE'),
      current: block.kind === 'block' && live.period === block.period
    }));
}

const styles = {
  screen: {
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#0b0f0b',
    position: 'relative',
    overflow: 'hidden'
  },
  glyphKey: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '4px 12px',
    backgroundColor: '#0f130f',
    border: '1px solid #243124',
    borderRadius: '7px'
  },
  glyphKeyLabel: {
    color: '#39FF14',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  glyphKeyItem: { display: 'flex', alignItems: 'center', gap: '4px' },
  glyphKeyDot: { fontSize: '0.75rem', lineHeight: 1, textShadow: '0 0 5px currentColor' },
  glyphKeyText: { color: '#8a9a8a', fontSize: '0.52rem', letterSpacing: '0.5px' },
  hud: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    flexWrap: 'wrap',
    padding: '5px 14px',
    backgroundColor: '#101510',
    borderBottom: '2px solid #39FF14'
  },
  hudCluster: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' },
  hudChip: {
    color: '#9acb92',
    fontSize: '0.66rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#0d0d0d'
  },
  meterChip: { display: 'flex', alignItems: 'center', gap: '4px' },
  meterTrack: {
    width: '46px',
    height: '7px',
    borderRadius: '999px',
    backgroundColor: '#161c16',
    border: '1px solid #222',
    overflow: 'hidden',
    display: 'block'
  },
  meterFill: { height: '100%', display: 'block', transition: 'width .3s ease' },
  meterValue: { color: '#fff', fontSize: '0.6rem', minWidth: '18px', textAlign: 'right' },
  sayRow: { display: 'flex', gap: '6px', marginTop: '8px' },
  sayInput: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '6px 8px',
    outline: 'none'
  },
  saySend: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 10px',
    cursor: 'pointer'
  },
  libQueueButton: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '5px',
    padding: '6px 9px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  pausedPill: {
    color: '#f0e442',
    backgroundColor: 'rgba(240,228,66,0.08)',
    border: '1px solid #8a8432',
    borderRadius: '999px',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    padding: '4px 10px'
  },
  queuedPill: {
    color: '#0c0c0c',
    backgroundColor: '#E69F00',
    borderRadius: '999px',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    padding: '4px 10px',
    whiteSpace: 'nowrap'
  },
  aiNotice: {
    color: '#f0e442',
    backgroundColor: 'rgba(240,228,66,0.08)',
    border: '1px solid #8a8432',
    borderRadius: '999px',
    fontSize: '0.56rem',
    letterSpacing: '0.5px',
    padding: '4px 10px',
    whiteSpace: 'nowrap'
  },

  room: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: '10px 14px', gap: '10px', overflowY: 'auto' },
  board: {
    position: 'relative',
    border: '2px solid #4a4237',
    borderRadius: '8px',
    backgroundColor: '#1d2b1d',
    padding: '8px 12px',
    color: '#f5f1dd',
    minHeight: '44px'
  },
  boardWritten: { borderColor: '#39FF14' },
  boardHead: { color: '#6f7f6f', fontSize: '0.54rem', letterSpacing: '2px', marginBottom: '4px' },
  boardBlank: { color: '#4a5a4a', fontSize: '0.72rem', letterSpacing: '2px' },
  boardRich: {
    maxHeight: '120px',
    overflowY: 'auto',
    fontSize: '0.78rem',
    lineHeight: 1.55
  },
  boardEditHint: {
    position: 'absolute',
    top: '4px',
    right: '6px',
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: 'rgba(0,0,0,0.45)',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '2px 6px',
    cursor: 'pointer'
  },

  deskGrid: {
    flex: 1,
    minHeight: 0,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(118px, 1fr))',
    gridAutoRows: '84px',
    gap: '8px',
    alignContent: 'start',
    paddingBottom: '12px'
  },
  roomEmpty: {
    gridColumn: '1 / -1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#445544',
    fontSize: '0.7rem',
    letterSpacing: '1px'
  },
  // three strict, non-overlapping zones: header / avatar / thought strip
  desk: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    fontFamily: 'inherit',
    backgroundColor: '#151a15',
    border: '1px solid #2b2b2b',
    borderRadius: '8px',
    padding: '4px 6px',
    cursor: 'pointer',
    overflow: 'hidden'
  },
  deskHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '4px',
    minHeight: '14px'
  },
  deskGlyph: {
    fontSize: '0.82rem',
    lineHeight: 1,
    textShadow: '0 0 6px currentColor'
  },
  deskName: {
    color: '#c9d4c9',
    fontSize: '0.6rem',
    letterSpacing: '0.3px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },  bustClip: {
    display: 'flex',
    justifyContent: 'center',
    width: '50px',
    height: '52px',
    overflow: 'hidden'
  },
  bustInner: {
    display: 'block',
    width: '108px',
    transformOrigin: 'center top'
  },
  deskThought: {
    display: 'block',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    color: '#8a8a8a',
    fontSize: '0.5rem',
    lineHeight: 1.3,
    minHeight: '10px',
    borderTop: '1px dotted #243124',
    paddingTop: '1px'
  },

  frontStrip: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '6px 12px',
    backgroundColor: '#101510',
    border: '2px solid #2b2b2b',
    borderRadius: '8px'
  },
  teacherDesk: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    border: '1px solid #243124',
    borderRadius: '8px',
    padding: '4px 8px',
    backgroundColor: '#0d120d'
  },
  teacherZone: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' },
  teacherChip: { color: '#9acb92', fontSize: '0.56rem', letterSpacing: '1px' },
  // DESK QUEUE tray
  deskTray: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flex: 1,
    minWidth: 0,
    backgroundColor: '#0d120d',
    border: '1px dashed #2f6f2f',
    borderRadius: '8px',
    padding: '4px 10px'
  },
  deskTrayLabel: {
    color: '#39FF14',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  deskTrayEmpty: {
    flex: 1,
    textAlign: 'left',
    fontFamily: 'inherit',
    color: '#5e6e5e',
    fontSize: '0.56rem',
    letterSpacing: '0.5px',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  deskTrayRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flex: 1,
    minWidth: 0,
    overflowX: 'auto',
    overflowY: 'hidden'
  },
  deskTrayHint: { color: '#5e6e5e', fontSize: '0.54rem', letterSpacing: '0.5px', whiteSpace: 'nowrap' },
  stackCard: {
    flex: '0 0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1px',
    alignItems: 'flex-start',
    fontFamily: 'inherit',
    backgroundColor: '#121a12',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '3px 7px',
    cursor: 'pointer',
    maxWidth: '184px',
    overflow: 'hidden'
  },
  stackType: { fontSize: '0.48rem', fontWeight: 'bold', letterSpacing: '1px', whiteSpace: 'nowrap' },
  stackTitle: {
    color: '#c9d4c9',
    fontSize: '0.54rem',
    maxWidth: '176px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  stackMeta: { color: '#5e6e5e', fontSize: '0.48rem', letterSpacing: '0.3px' },
  deskPopover: {
    position: 'absolute',
    right: '12px',
    bottom: '102%',
    zIndex: 60,
    width: '250px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    backgroundColor: '#141414',
    border: '2px solid #39FF14',
    borderRadius: '8px',
    padding: '10px',
    boxShadow: '0 0 14px rgba(57,255,20,0.25)'
  },
  stackPopTitle: { color: '#f5f1dd', fontSize: '0.68rem' },
  stackPopMeta: { color: '#8a8a8a', fontSize: '0.52rem', letterSpacing: '0.3px' },
  stackPopAction: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 10px',
    cursor: 'pointer'
  },
  stackPopPreview: { color: '#6f7f6f', fontSize: '0.5rem', letterSpacing: '0.3px' },
  stackPopRemove: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#ff5a5a',
    backgroundColor: '#271414',
    border: '1px solid #7a2020',
    borderRadius: '5px',
    padding: '5px 8px',
    cursor: 'pointer'
  },
  deskBudget: {
    color: '#8a8a8a',
    fontSize: '0.54rem',
    letterSpacing: '0.5px',
    whiteSpace: 'nowrap'
  },

  deskCard: {
    position: 'absolute',
    bottom: '58px',
    right: '14px',
    zIndex: 40,
    width: '250px',
    backgroundColor: '#141414',
    border: '2px solid #39FF14',
    borderRadius: '10px',
    padding: '12px',
    boxShadow: '0 0 18px rgba(57,255,20,0.25)'
  },
  cardClose: {
    position: 'absolute',
    top: '6px',
    right: '8px',
    fontFamily: 'inherit',
    color: '#777',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer'
  },
  cardName: { color: '#f5f1dd', fontWeight: 'bold', fontSize: '0.84rem', marginBottom: '2px' },
  cardMeta: { color: '#777', fontSize: '0.6rem', letterSpacing: '0.5px', marginBottom: '8px' },
  cardStanding: { fontSize: '0.84rem', fontWeight: 'bold', marginBottom: '4px' },
  cardStandingSub: { color: '#777', fontSize: '0.58rem', letterSpacing: '0.5px' },
  cardLine: { color: '#9acb92', fontSize: '0.62rem', letterSpacing: '0.5px', margin: '3px 0' },
  cardThought: { color: '#8a8a8a', fontSize: '0.64rem', margin: '6px 0 10px', fontStyle: 'italic' },
  cardActions: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  cardAction: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '5px',
    padding: '5px 8px',
    cursor: 'pointer'
  },

  panelDock: {
    position: 'absolute',
    left: '14px',
    right: '14px',
    bottom: '54px',
    zIndex: 50,
    maxHeight: '38vh',
    overflowY: 'auto',
    backgroundColor: '#101010',
    border: '2px solid #39FF14',
    borderRadius: '10px',
    padding: '12px'
  },
  panel: { display: 'flex', flexDirection: 'column', gap: '8px' },
  panelHead: { color: '#39FF14', fontWeight: 'bold', fontSize: '0.72rem', letterSpacing: '2px' },
  panelEmpty: { color: '#555', fontSize: '0.66rem', letterSpacing: '1px' },
  panelHint: { color: '#8a6a3a', fontSize: '0.58rem', letterSpacing: '0.5px' },
  libRow: { display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #1b1b1b', paddingBottom: '6px' },
  libKind: {
    color: '#00FFFF',
    fontSize: '0.56rem',
    border: '1px solid #005f5f',
    borderRadius: '4px',
    padding: '2px 6px',
    minWidth: '86px',
    textAlign: 'center'
  },
  libTitle: { flex: 1, color: '#ccc', fontSize: '0.7rem' },
  handOutButton: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 12px',
    cursor: 'pointer'
  },
  editorToolbar: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '6px',
    padding: '6px',
    backgroundColor: '#151515',
    border: '1px solid #2b2b2b',
    borderRadius: '6px'
  },
  toolBold: {
    fontFamily: 'inherit',
    fontWeight: 'bold',
    fontSize: '0.7rem',
    color: '#f5f1dd',
    backgroundColor: '#0f130f',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '4px 9px',
    cursor: 'pointer'
  },
  toolItalic: {
    fontFamily: 'inherit',
    fontStyle: 'italic',
    fontSize: '0.7rem',
    color: '#f5f1dd',
    backgroundColor: '#0f130f',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '4px 9px',
    cursor: 'pointer'
  },
  toolButton: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#9acb92',
    backgroundColor: '#0f130f',
    border: '1px solid #2b2b2b',
    borderRadius: '4px',
    padding: '4px 8px',
    cursor: 'pointer'
  },
  toolActive: {
    color: '#0c0c0c',
    backgroundColor: '#56B4E9',
    border: '1px solid #f5f1dd',
    boxShadow: '0 0 8px rgba(86, 180, 233, 0.65)'
  },
  swatchActive: { border: '2px solid #f5f1dd', boxShadow: '0 0 6px rgba(245,241,221,0.6)' },
  colorPicker: {
    width: '24px',
    height: '20px',
    padding: 0,
    border: '1px solid #2b2b2b',
    borderRadius: '4px',
    backgroundColor: '#0f130f',
    cursor: 'pointer'
  },
  swatch: {
    width: '20px',
    height: '18px',
    border: '1px solid #111',
    borderRadius: '4px',
    cursor: 'pointer',
    boxShadow: '0 0 5px rgba(0,0,0,0.5)'
  },
  toolClear: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#ff5a5a',
    border: 'none',
    borderRadius: '4px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  editorArea: {
    boxSizing: 'border-box',
    width: '100%',
    minHeight: '110px',
    maxHeight: '20vh',
    overflowY: 'auto',
    fontFamily: 'inherit',
    fontSize: '0.78rem',
    lineHeight: 1.6,
    color: '#f5f1dd',
    backgroundColor: '#233523',
    border: '2px solid #39FF14',
    borderRadius: '6px',
    padding: '10px',
    outline: 'none'
  },
  promptRow: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  promptButton: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer',
    flex: '1 1 120px'
  },
  scheduleRow: { display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #1b1b1b', paddingBottom: '5px' },
  scheduleRowCurrent: { backgroundColor: 'rgba(57,255,20,0.07)', border: '1px solid #39FF14', borderRadius: '5px', padding: '4px 8px' },
  scheduleRowFree: { opacity: 0.6 },
  scheduleTime: { color: '#777', fontSize: '0.62rem', minWidth: '60px' },
  scheduleLabel: { flex: 1, fontSize: '0.68rem', letterSpacing: '0.5px' },
  scheduleTag: { color: '#556566', fontSize: '0.56rem', letterSpacing: '1px' },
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
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    backgroundColor: '#0f130f',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '4px 6px',
    whiteSpace: 'nowrap'
  },
  notepadTabActive: { color: '#000', backgroundColor: '#39FF14', border: '1px solid #24a10e' },
  notepadTabActiveExtra: { color: '#0c0c0c', backgroundColor: '#00FFFF', border: '1px solid #00FFFF' },
  notepadTabName: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100px' },
  notepadTabSwitch: {
    fontFamily: 'inherit',
    fontSize: '0.48rem',
    color: '#39FF14',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0 2px'
  },
  notepadTabClose: {
    fontFamily: 'inherit',
    fontSize: '0.48rem',
    color: '#ff5a5a',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0 2px'
  },
  notepadTabAdd: {
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#00FFFF',
    border: 'none',
    borderRadius: '999px',
    padding: '3px 8px',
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
    outline: 'none',
    width: '100%'
  },
  notepadResizeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '2px 0'
  },
  notepadResizeBtn: {
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#0f130f',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '4px 8px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  notepadGrip: {
    flex: 1,
    textAlign: 'center',
    color: '#5e7a5e',
    fontSize: '0.56rem',
    letterSpacing: '2px',
    cursor: 'ns-resize',
    userSelect: 'none',
    backgroundColor: '#141814',
    border: '1px dashed #2b2b2b',
    borderRadius: '999px',
    padding: '3px 8px'
  },
  notepadFillChip: {
    color: '#f6d365',
    fontSize: '0.48rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    border: '1px solid #5f4d1d',
    borderRadius: '4px',
    padding: '3px 5px',
    whiteSpace: 'nowrap'
  },
  notepad: {
    boxSizing: 'border-box',
    width: '100%',
    resize: 'vertical',
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    lineHeight: 1.6,
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '5px',
    padding: '10px',
    outline: 'none'
  },

  hotbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '8px 12px',
    backgroundColor: '#101510',
    borderTop: '2px solid #39FF14'
  },
  hotbarButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#141414',
    border: '1px solid #2b2b2b',
    borderRadius: '8px',
    padding: '9px 16px',
    cursor: 'pointer'
  }
};
