// ClassroomLive.jsx — the top-down BEV Classroom Live screen of RETRO-OS v2.1.
// The teacher stands in their room in real time (shared live clock), watching
// the active period's real roster at desks; the RETRO-OS computer sits on the
// desk, one click from the console. Bottom hotbar: RETRO-OS / LIBRARY / BOARD /
// PROMPT / SCHEDULE / NOTEPAD. The Interactive Whiteboard drives perception:
// a blank board turns any surprise hand-out into a BLINDSIDED moment.

import { useEffect, useMemo, useState } from 'react';
import StudentAvatar from '../../../components/Avatar/StudentAvatar.jsx';
import { PixelAvatar } from '../../../components/Teacher Set Up/TeacherAvatarCustomizer.jsx';
import { buildDayTimeline, resolveTimeline, timeLabelFor } from './liveClock.js';
import { isAnnounced, blindsidedReaction, announcedReaction, driftRoom, applyMeters, clampMeters } from './perception.js';
import { computeStudentGrade, standinGradeFor, letterColor } from '../Main console/gradebook/gradeCalculations';

// CB-SAFE (Okabe-Ito default) desk status glyphs — color never rides alone.
const STATUS_GLYPHS = {
  focused: { glyph: '●', color: '#56B4E9', label: 'FOCUSED / WORKING' },
  raised: { glyph: '▲', color: '#E69F00', label: 'HAND RAISED' },
  offtask: { glyph: '■', color: '#D55E00', label: 'OFF-TASK' },
  panic: { glyph: '!', color: '#CC79C7', label: 'PANICKING' }
};

const PRAISE_QUIPS = ['*sits up straighter*', '“Oh! I know this one!”', '“Best class of my day.”'];
const PRAISE_THOUGHTS = ['“…yes! I know this one.”', '“Called on at LAST.”', '“...the respect is earned.”'];
const OFFTASK_THOUGHTS = ['“...it was a calculator, I swear.”', '“The phone was OFF, mostly.”', '“...the wall is interesting, OK?”'];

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
  live = { minute: 0, period: null, periodLabel: 'PRE-BELL PREP', phase: 'PRE-BELL PREP', timeLabel: '07:40 AM', dayDone: false },
  clock = { day: 1, week: 1, quarter: 1 },
  speed = 1,
  onSetSpeed,
  roster = [],
  playerAvatar = null,
  whiteboard = { agenda: '', announcements: '', dueSoons: '' },
  onPatchBoard,
  notepad = '',
  onSetNotepad,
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
  onHandOut,
  onOpenConsole
}) {
  const [hotbar, setHotbar] = useState(null); // 'library' | 'board' | 'prompt' | 'schedule' | 'notepad'
  const [selectedId, setSelectedId] = useState(null);

  const meters = classroom.meters || { focus: 60, noise: 25, morale: 65, trust: 60, panic: 10 };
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

  // ---- LIVE SIM: statuses drift while class is in session ----
  useEffect(() => {
    if (!inClass || speed === 'PAUSE' || !roster.length) return undefined;
    onClassroomPatch?.((current) => {
      const drift = driftRoom(roster, live.minute, current.meters || meters, current.statuses || {});
      return {
        ...current,
        statuses: { ...(current.statuses || {}), ...drift.statuses },
        thoughts: { ...(current.thoughts || {}), ...drift.thoughts },
        meters: applyMeters(current.meters || meters, drift.meterDeltas)
      };
    });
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

  // ---- QUICK ACTIONS (desk card) ----
  const quickAction = (action) => {
    if (!selected) return;
    if (action === 'callOn') {
      setStudent(selected.id, 'focused', PRAISE_THOUGHTS[seed(selected.id, 1) % PRAISE_THOUGHTS.length]);
      patchMeters({ focus: 3, noise: -1 });
      onToast?.(`CALLED ON ${selected.name.toUpperCase().split(' ')[0]} — SEATS SETTLE`);
    } else if (action === 'praise') {
      setStudent(selected.id, 'focused', PRAISE_QUIPS[seed(selected.id, 2) % PRAISE_QUIPS.length]);
      patchMeters({ morale: 4, focus: 2 });
      onStatEffects?.({ sanity: 1 });
      onToast?.(`PRAISED ${selected.name.toUpperCase().split(' ')[0]} — MORALE RISES, SANITY +1`);
    } else if (action === 'warn') {
      setStudent(selected.id, 'focused', '“…fine. Fine. I was totally on-task.”');
      patchMeters({ noise: -4, trust: -1 });
      onToast?.(`WARNED ${selected.name.toUpperCase().split(' ')[0]} — QUIET(-4 NOISE), TRUST DIPS`);
    } else if (action === 'confiscate') {
      setStudent(selected.id, 'focused', OFFTASK_THOUGHTS[seed(selected.id, 3) % OFFTASK_THOUGHTS.length]);
      patchMeters({ noise: -6, morale: -3 });
      onToast?.(`PHONE CONFISCATED (${selected.name.split(' ')[0].toUpperCase()}) — SILENCE, SULKING`);
    }
    setSelectedId(null);
  };

  // ---- PROMPT actions (class-wide) ----
  const prompt = (action) => {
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

  const thoughtsProxy = (studentId, thought) => onClassroomPatch?.((current) => ({
    ...current,
    thoughts: { ...(current.thoughts || {}), [studentId]: thought }
  }));

  const boardBlank = !String(whiteboard.agenda || '').trim()
    && !String(whiteboard.announcements || '').trim()
    && !String(whiteboard.dueSoons || '').trim();
  const boardAnnounced = !boardBlank && isAnnounced(whiteboard, {});
  const scheduleRows = useMemo(() => scheduleBlockRows(schedule, live), [schedule, live]);

  return (
    <div className="no-scrollbar" style={styles.screen}>
      {/* ---------- HUD ---------- */}
      <div style={styles.hud}>
        <div style={styles.hudCluster}>
          <span style={styles.hudChip}>{`DAY ${clock.day} · WEEK ${clock.week} · Q${clock.quarter}`}</span>
          <span style={{ ...styles.hudChip, color: '#f5f1dd' }}>{`${live.timeLabel} · ${live.periodLabel}`}</span>
          <span
            style={{
              ...styles.hudChip,
              color: live.phase === 'IN CLASS' ? '#39FF14' : live.phase === 'BELL RINGS' ? '#E69F00' : '#56B4E9',
              borderColor: live.phase === 'IN CLASS' ? '#2f6f2f' : '#2b2b2b'
            }}
          >
            {live.phase}
          </span>
        </div>
        <div style={styles.hudCluster}>
          {[['FOCUS ↑', 'focus', '#56B4E9'], ['NOISE ▓', 'noise', '#E69F00'], ['MORALE ☺', 'morale', '#009E73'], ['TRUST ♦', 'trust', '#0072B2'], ['PANIC !', 'panic', '#CC79C7']].map(([label, key, color]) => (
            <span key={key} style={styles.meterChip}>
              <span style={{ color, fontSize: '0.56rem' }}>{label}</span>
              <span style={styles.meterTrack}>
                <span style={{ ...styles.meterFill, width: `${clamp100(meters[key])}%`, backgroundColor: color }} />
              </span>
            </span>
          ))}
        </div>
        <div style={styles.hudCluster}>
          {[['⏸', 'PAUSE'], ['1x', 1], ['2x', 2]].map(([label, value]) => (
            <button
              key={label}
              style={{ ...styles.speedButton, ...(speed === value ? styles.speedActive : {}) }}
              onClick={() => onSetSpeed?.(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {/* ---------- ROOM ---------- */}
      <div className="no-scrollbar" style={styles.room}>
        {/* whiteboard — the live lines the teacher wrote */}
        <div style={{ ...styles.board, ...(!boardBlank ? styles.boardWritten : {}) }}>
          <div style={styles.boardHead}>INTERACTIVE WHITEBOARD{boardAnnounced ? ' · TOPIC ON BOARD ✓' : ''}</div>
          {boardBlank ? (
            <div style={styles.boardBlank}>— BOARD LEFT BLANK —</div>
          ) : (
            <div style={styles.boardLines}>
              {whiteboard.agenda && <div style={styles.boardLine}>{`AGENDA — ${whiteboard.agenda}`}</div>}
              {whiteboard.announcements && <div style={styles.boardLine}>{`ANNOUNCEMENTS — ${whiteboard.announcements}`}</div>}
              {whiteboard.dueSoons && <div style={{ ...styles.boardLine, color: '#E69F00' }}>{`DUE SOON — ${whiteboard.dueSoons}`}</div>}
            </div>
          )}
        </div>

        {/* seating grid — the active period's REAL roster */}
        <div style={styles.deskGrid}>
          {roster.length === 0 && (
            <div style={styles.roomEmpty}>
              NO STUDENTS SEATED — THIS IS A PREP / FREE BLOCK. KIDS ARRIVE WHEN A CLASS PERIOD STARTS.
            </div>
          )}
          {roster.slice().reverse().map((student) => {
            const status = (statuses[student.id] || 'focused');
            const glyph = STATUS_GLYPHS[status] || STATUS_GLYPHS.focused;
            return (
              <button
                key={student.id}
                style={styles.desk}
                onClick={() => { setSelectedId(student.id === selectedId ? null : student.id); setHotbar(null); }}
                title={`${student.name} — ${glyph.label}`}
              >
                <span style={{ ...styles.deskGlyph, color: glyph.color }}>{glyph.glyph}</span>
                <StudentAvatar appearance={student.appearance || {}} />
                <span style={styles.deskName}>{student.name.split(' ')[0]}</span>
                {thoughts[student.id] && <span style={styles.thoughtBubble}>{thoughts[student.id]}</span>}
              </button>
            );
          })}
        </div>

        {/* teacher desk — player avatar + RETRO-OS computer */}
        <div style={styles.frontStrip}>
          <button style={styles.computer} onClick={onOpenConsole} title="BACK TO THE RETRO-OS CONSOLE">
            <span style={styles.computerScreen}>{'> RETRO'}</span>
            <span style={styles.computerLabel}>RETRO-OS</span>
          </button>
          <div style={styles.teacherZone}>
            <PixelAvatar appearance={playerAvatar || undefined} size="small" direction="Back" />
            <span style={styles.teacherChip}>{`${String(playerAvatar?.title || '').toUpperCase()} ${String(playerAvatar?.rosterName || playerAvatar?.name || 'TEACHER').toUpperCase()}`}</span>
          </div>
          <div style={styles.deskProps}>
            {'STACK OF PAPERS: '}{libraryItems.length}{' SAVED · BUDGET $'}{clampMoney(budget)}
          </div>
        </div>
      </div>

      {/* ---------- DESK CARD ---------- */}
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
          <div style={styles.cardThought}>{thoughts[selected.id] ? `💭 “${thoughts[selected.id]}”` : '💭 “...”'}</div>
          <div style={styles.cardActions}>
            <button style={styles.cardAction} onClick={() => quickAction('callOn')}>CALL ON / HELP</button>
            <button style={styles.cardAction} onClick={() => quickAction('praise')}>PRAISE</button>
            <button style={styles.cardAction} onClick={() => quickAction('warn')}>WARN</button>
            <button style={styles.cardAction} onClick={() => quickAction('confiscate')}>CONFISCATE PHONE</button>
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
                  <button style={styles.handOutButton} onClick={() => { onHandOut?.(item); setHotbar(null); }}>
                    HAND OUT
                  </button>
                </div>
              ))}
            </div>
          )}
          {hotbar === 'board' && (
            <div style={styles.panel}>
              <div style={styles.panelHead}>INTERACTIVE WHITEBOARD — WHAT YOU WRITE, THEY SEE</div>
              {['agenda', 'announcements', 'dueSoons'].map((field) => (
                <input
                  key={field}
                  style={styles.boardInput}
                  placeholder={field === 'agenda' ? "TODAY'S AGENDA — e.g. Warm-up, notes, QUIZ" : field === 'announcements' ? 'ANNOUNCEMENTS / REMINDERS' : 'DUE SOON / WARNING — e.g. LAB REPORT DUE TODAY'}
                  value={whiteboard[field] || ''}
                  onChange={(event) => onPatchBoard?.({ ...whiteboard, [field]: event.target.value })}
                />
              ))}
              <div style={styles.panelHint}>BLANK BOARD = EVERY HAND-OUT IS "UNANNOUNCED". WRITE THE TOPIC AND SPARE THE PANIC.</div>
            </div>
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
              <div style={styles.panelHead}>NOTEPAD — PERSISTENT SCRATCHPAD</div>
              <textarea
                className="no-scrollbar"
                rows={5}
                style={styles.notepad}
                placeholder="Personal reminders: copy keys, parent call-backs, the copier's favorite jam…"
                value={notepad}
                onChange={(event) => onSetNotepad?.(event.target.value)}
              />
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

/** SCHEDULE panel rows: each block resolved once from the timeline. */
function scheduleBlockRows(schedule, live) {
  const timeline = buildDayTimeline(schedule);
  return timeline.blocks
    .filter((span) => span.kind === 'block')
    .map((span) => {
      const resolved = resolveTimeline(timeline, span.start);
      return {
        period: span.period,
        label: span.label,
        teaching: span.teaching,
        timeLabel: resolved.timeLabel,
        tag: live.period === span.period ? 'NOW' : span.teaching ? 'CLASS' : 'PREP/FREE',
        current: live.period === span.period
      };
    });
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
  hud: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    flexWrap: 'wrap',
    padding: '8px 14px',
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
  speedButton: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#0f130f',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  speedActive: { color: '#0c0c0c', backgroundColor: '#39FF14', border: 'none' },

  room: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: '10px 14px', gap: '10px', overflowY: 'auto' },
  board: {
    border: '2px solid #4a4237',
    borderRadius: '8px',
    backgroundColor: '#1d2b1d',
    padding: '8px 12px',
    color: '#f5f1dd',
    minHeight: '58px'
  },
  boardWritten: { borderColor: '#39FF14' },
  boardHead: { color: '#6f7f6f', fontSize: '0.54rem', letterSpacing: '2px', marginBottom: '4px' },
  boardBlank: { color: '#4a5a4a', fontSize: '0.72rem', letterSpacing: '2px' },
  boardLines: { display: 'flex', flexDirection: 'column', gap: '3px' },
  boardLine: { fontSize: '0.72rem', letterSpacing: '0.5px' },

  deskGrid: {
    flex: 1,
    minHeight: 0,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    gridAutoRows: '92px',
    gap: '10px',
    alignContent: 'start'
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
  desk: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '2px',
    fontFamily: 'inherit',
    backgroundColor: '#151a15',
    border: '1px solid #2b2b2b',
    borderRadius: '8px',
    padding: '6px 4px',
    cursor: 'pointer'
  },
  deskGlyph: {
    position: 'absolute',
    top: '4px',
    right: '7px',
    fontSize: '0.9rem',
    lineHeight: 1,
    textShadow: `0 0 6px currentColor`
  },
  deskName: { color: '#c9d4c9', fontSize: '0.62rem', letterSpacing: '0.5px' },
  thoughtBubble: {
    position: 'absolute',
    bottom: '3px',
    left: '50%',
    transform: 'translateX(-50%)',
    maxWidth: '94%',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    color: '#8a8a8a',
    fontSize: '0.52rem',
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderRadius: '8px',
    padding: '1px 5px'
  },

  frontStrip: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '10px 14px',
    backgroundColor: '#101510',
    border: '2px solid #2b2b2b',
    borderRadius: '8px'
  },
  computer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '3px',
    fontFamily: 'inherit',
    backgroundColor: '#121a12',
    border: '2px solid #39FF14',
    borderRadius: '8px',
    padding: '8px 12px',
    cursor: 'pointer',
    boxShadow: '0 0 12px rgba(57,255,20,0.25)'
  },
  computerScreen: { color: '#39FF14', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' },
  computerLabel: { color: '#6f7f6f', fontSize: '0.5rem', letterSpacing: '2px' },
  teacherZone: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' },
  teacherChip: { color: '#9acb92', fontSize: '0.6rem', letterSpacing: '1px' },
  deskProps: { marginLeft: 'auto', color: '#5e6e5e', fontSize: '0.6rem', letterSpacing: '1px', textAlign: 'right' },

  deskCard: {
    position: 'absolute',
    top: '46px',
    left: '14px',
    zIndex: 40,
    width: '246px',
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
  boardInput: {
    boxSizing: 'border-box',
    width: '100%',
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '5px',
    padding: '8px 10px',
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
