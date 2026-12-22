// AttendanceTab.jsx — App #2: Follett Aspen-style attendance in RETRO-OS v2.1 theme.

import { useCallback, useMemo, useState } from 'react';
import { DEFAULT_SCHEDULE } from './schedule';

const CODES = [
  { code: 'P', label: 'PRESENT', color: '#39FF14' },
  { code: 'A', label: 'ABSENT', color: '#ff5a5a' },
  { code: 'T', label: 'TARDY', color: '#f6d365' },
  { code: 'E', label: 'EXCUSED', color: '#00FFFF' },
  { code: 'D', label: 'DISMISSED', color: '#9a9a9a' }
];

const REASON_OPTIONS = ['—', 'Unexcused', 'Sick', 'Nurse', 'Guidance', 'Field Trip', 'Parent Note'];
const CODE_COLOR = Object.fromEntries(CODES.map((c) => [c.code, c.color]));

function studentNumber(studentId) {
  let hash = 2166136261;
  const text = String(studentId);
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return String((hash >>> 0) % 30000 + 10000);
}

const lastFirst = (fullName) => {
  const parts = String(fullName).trim().split(/\s+/);
  if (parts.length === 1) return fullName;
  return `${parts[parts.length - 1]}, ${parts.slice(0, parts.length - 1).join(' ')}`;
};

export default function AttendanceTab({
  students,
  rosterFor = null, // (period) => that period's own roster — switching periods switches rosters
  schedule = DEFAULT_SCHEDULE,
  attendance,
  onMarks,
  onPost,
  clock
}) {
  const [view, setView] = useState('list');
  // opens on HOMEROOM — the first roll call of the day, per class order
  const [period, setPeriod] = useState(() => schedule.find((entry) => entry.teaching || entry.attending)?.period ?? 1);
  const [noteEditor, setNoteEditor] = useState(null); // { studentId, draft }

  const currentEntry = schedule.find((entry) => entry.period === period) || schedule[0];
  const periodMarks = useMemo(() => attendance?.marks?.[period] || {}, [attendance, period]);
  const posted = Boolean(attendance?.posted?.[period]);

  // THE PERIOD IS THE ROSTER: each teaching period shows its own section's kids
  // (a callback period -> roster from the shell) with the shared list as fallback.
  const roster = useMemo(() => {
    const own = rosterFor ? rosterFor(period) : null;
    return Array.isArray(own) && own.length ? own : students;
  }, [rosterFor, period, students]);

  const tally = useMemo(() => {
    const counts = { P: 0, A: 0, T: 0, E: 0, D: 0, unmarked: 0 };
    roster.forEach((student) => {
      const mark = periodMarks[student.id];
      if (mark?.code && CODE_COLOR[mark.code] && mark.code !== 'P') counts[mark.code] += 1;
      else if (mark?.code === 'P') counts.P += 1;
      else counts.unmarked += 1;
    });
    return counts;
  }, [roster, periodMarks]);

  // LIVE 5-DAY PATTERN: one slot per school day of the current week, COLOR
  // DRIVEN BY WHAT WAS ACTUALLY MARKED. Each student's slot reads their own
  // posted code for that day (worst across the day's posted periods — an
  // absence outranks a tardy), falling back to 'P' when they were present
  // unmarked. Unposted days stay hollow. 5 school days per week, so slot N of
  // week W is global school day (W-1)*5 + 1 + N.
  const DAY_CODE_PRIORITY = { P: 0, D: 1, E: 2, T: 3, A: 4 };
  const historyFor = useCallback((studentId) => {
    const postedDays = attendance?.postedDays || {};
    const weekStartDay = ((clock?.week || 1) - 1) * 5 + 1;
    return Array.from({ length: 5 }, (_, slot) => {
      const dayRecord = postedDays[weekStartDay + slot];
      if (!dayRecord) return null;
      let best = 'P';
      Object.values(dayRecord).forEach((periodCodes) => {
        const code = periodCodes?.[studentId] || 'P';
        if (DAY_CODE_PRIORITY[code] > DAY_CODE_PRIORITY[best]) best = code;
      });
      return best;
    });
  }, [attendance, clock?.week]);

  const weekStartDay = useMemo(() => ((clock?.week || 1) - 1) * 5 + 1, [clock?.week]);

  const markStudent = (studentId, patch) => {
    const existing = periodMarks[studentId] || {};
    onMarks?.(period, studentId, { code: 'P', ...existing, ...patch });
  };

  const setAllPresent = () => {
    roster.forEach((student) => {
      const existing = periodMarks[student.id] || {};
      if (existing.code !== 'P') onMarks?.(period, student.id, { ...existing, code: 'P' });
    });
  };

  const openNote = (student) => {
    const existing = periodMarks[student.id]?.note || '';
    setNoteEditor({ studentId: student.id, draft: existing });
  };

  const saveNote = () => {
    if (!noteEditor) return;
    markStudent(noteEditor.studentId, { note: noteEditor.draft.trim() });
    setNoteEditor(null);
  };

  const postAttendance = () => onPost?.(period);

  return (
    <div style={styles.tab}>
      {/* Top control bar (Aspen style) */}
      <div style={styles.controlBar}>
        <div style={styles.controlsLeft}>
          <select
            style={styles.periodSelect}
            value={String(period)}
            onChange={(event) => { setPeriod(Number(event.target.value)); setNoteEditor(null); }}
          >
            {schedule.filter((entry) => entry.teaching || entry.attending).map((entry) => (
              <option key={entry.period} value={String(entry.period)}>
                {entry.label.replace('—', '-')}
              </option>
            ))}
          </select>
          <span style={posted ? styles.postedBadge : styles.draftBadge}>
            {posted ? 'POSTED ✓' : 'DRAFT / UNPOSTED'}
          </span>
          <span style={styles.dateChip}>Day {clock?.day ?? 1} · Week {clock?.week ?? 1} · Q{clock?.quarter ?? 1}</span>
        </div>

        <div style={styles.controlsRight}>
          <span style={styles.tallyBase}>
            {[
              ['P', tally.P],
              ['A', tally.A],
              ['T', tally.T],
              ['E', tally.E],
              ['D', tally.D]
            ].map(([code, count]) => (
              <span key={code} style={{ ...styles.tallyChip, color: CODE_COLOR[code], borderColor: `${CODE_COLOR[code]}55` }}>
                {code} {count}
              </span>
            ))}
            <span style={{ ...styles.tallyChip, color: '#777', borderColor: '#333' }}>— {tally.unmarked}</span>
          </span>
          <div style={styles.viewToggle}>
            <button
              style={{ ...styles.toggleButton, ...(view === 'list' ? styles.toggleActive : {}) }}
              onClick={() => setView('list')}
            >
              LIST VIEW
            </button>
            <button
              style={{ ...styles.toggleButton, ...(view === 'grid' ? styles.toggleActive : {}) }}
              onClick={() => setView('grid')}
            >
              GRID VIEW
            </button>
          </div>
          <button
            style={styles.postButton}
            onClick={postAttendance}
            disabled={(!(currentEntry.teaching || currentEntry.attending))}
            title={posted ? 'RE-SAVE — UPDATES THIS PERIOD’S POSTED MARKS AND NOTES' : 'SAVE AND POST THIS PERIOD’S ROLL CALL'}
          >
            {posted ? 'UPDATE ATTENDANCE' : 'POST ATTENDANCE'}
          </button>
        </div>
      </div>

      {/* Attendance code key */}
      <div style={styles.legend}>
        <span style={styles.legendLabel}>KEY</span>
        {CODES.map(({ code, label, color }) => (
          <span key={code} style={styles.legendEntry}>
            <span style={{ ...styles.legendCode, color, borderColor: `${color}66` }}>{code}</span>
            <span style={styles.legendName}>{label}</span>
          </span>
        ))}
        <span style={styles.legendEntry}>
          <span style={{ ...styles.legendCode, color: '#777', borderColor: '#3a3a3a' }}>&mdash;</span>
          <span style={styles.legendName}>UNMARKED</span>
        </span>
      </div>

      {/* Secondary bar */}
      <div style={styles.subBar}>
        <span style={styles.rosterMeta}>
          ROSTER {roster.length} · MARKED {roster.length - tally.unmarked} · {(currentEntry.teaching || currentEntry.attending) ? (currentEntry.isHomeroom ? 'HOMEROOM ROLL CALL · UNGRADED' : 'TAKING ATTENDANCE') : 'FREE PERIOD'}
        </span>
        <button style={styles.allPresentButton} onClick={setAllPresent} disabled={(!(currentEntry.teaching || currentEntry.attending))}>
          MARK ALL PRESENT
        </button>
      </div>

      {/* Roster body */}
      {(!(currentEntry.teaching || currentEntry.attending)) ? (
        <div style={styles.freePane}>
          PERIOD {period} IS A FREE PERIOD
          <div style={styles.freeSub}>NO ATTENDANCE IS TAKEN DURING PLANNING time</div>
        </div>
      ) : view === 'list' ? (
        <div className="no-scrollbar" style={styles.tableView}>
          <div style={styles.rowHeader}>
            <span style={styles.colStudent}>STUDENT</span>
            <span style={styles.colCodes}>ATTENDANCE CODES</span>
            <span style={styles.colReason}>REASON / STATUS</span>
            <span style={{ ...styles.colNote, textAlign: 'center' }}>NOTES</span>
            <span style={styles.colHistory}>5-DAY PATTERN</span>
          </div>
          {roster.map((student) => {
            const mark = periodMarks[student.id] || {};
            return (
              <div key={student.id}>
                <div style={{ ...styles.row, ...(mark.code === 'A' ? styles.rowAbsent : {}) }}>
                  <span style={styles.colStudent}>
                    <span style={styles.studentName}>{lastFirst(student.name)}</span>
                    <span style={styles.studentId}>#{studentNumber(student.id)}</span>
                  </span>
                  <span style={styles.colCodes}>
                    <CodePills marks={mark} onMark={markStudent} studentId={student.id} />
                  </span>
                  <span style={styles.colReason}>
                    <select
                      style={styles.reasonSelect}
                      value={mark.reason || '—'}
                      onChange={(event) => markStudent(student.id, { reason: event.target.value })}
                    >
                      {REASON_OPTIONS.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </span>
                  <span style={styles.colNote}>
                    <button
                      style={{ ...styles.noteButton, ...(mark.note ? styles.noteSet : {}) }}
                      onClick={() => openNote(student)}
                      title={mark.note || 'Add note'}
                    >
                      {mark.note ? '✎' : '＋'}
                    </button>
                  </span>
                  <span style={styles.colHistory}>
                    <HistoryDots history={historyFor(student.id)} startDay={weekStartDay} />
                  </span>
                </div>
                {noteEditor?.studentId === student.id && (
                  <div style={styles.noteEditor}>
                    <input
                      autoFocus
                      style={styles.noteInput}
                      value={noteEditor.draft}
                      placeholder='e.g. "Arrived 8m late" or "Left for nurse"'
                      onChange={(event) => setNoteEditor({ ...noteEditor, draft: event.target.value })}
                      onKeyDown={(event) => { if (event.key === 'Enter') saveNote(); }}
                    />
                    <button style={styles.noteSave} onClick={saveNote}>SAVE</button>
                    <button style={styles.noteCancel} onClick={() => setNoteEditor(null)}>✕</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="no-scrollbar" style={styles.gridView}>
          {roster.map((student) => {
            const mark = periodMarks[student.id] || {};
            return (
              <div key={student.id} style={{ ...styles.card, borderLeft: `3px solid ${CODE_COLOR[mark.code || 'D'] || '#333'}` }}>
                <div style={styles.cardName}>{lastFirst(student.name)}</div>
                <div style={styles.cardMeta}>#{studentNumber(student.id)} · {student.trait}</div>
                <div style={styles.cardCodes}>
                  <CodePills marks={mark} onMark={markStudent} studentId={student.id} />
                </div>
                <div style={styles.cardFooter}>
                  <HistoryDots history={historyFor(student.id)} startDay={weekStartDay} />
                  <button
                    style={{ ...styles.noteButton, ...(mark.note ? styles.noteSet : {}) }}
                    onClick={() => openNote(student)}
                  >
                    {mark.note ? '✎' : '＋'}
                  </button>
                </div>
                {(mark.note || noteEditor?.studentId === student.id) && (
                  <div style={styles.cardNoteLine}>
                    {noteEditor?.studentId === student.id ? (
                      <>
                        <input
                          autoFocus
                          style={styles.noteInput}
                          value={noteEditor.draft}
                          onChange={(event) => setNoteEditor({ ...noteEditor, draft: event.target.value })}
                          onKeyDown={(event) => { if (event.key === 'Enter') saveNote(); }}
                        />
                        <button style={styles.noteSave} onClick={saveNote}>SAVE</button>
                      </>
                    ) : (
                      <span style={styles.cardNote}>{mark.note}</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CodePills({ marks, onMark, studentId }) {
  return (
    <span style={styles.pillRow}>
      {CODES.map(({ code, color }) => {
        const active = (marks.code || 'P') === code;
        return (
          <button
            key={code}
            style={{
              ...styles.codePill,
              color: active ? '#0c0c0c' : color,
              backgroundColor: active ? color : 'transparent',
              borderColor: active ? color : `${color}55`,
              boxShadow: active ? `0 0 8px ${color}66` : 'none'
            }}
            onClick={() => onMark(studentId, { code })}
          >
            {code}
          </button>
        );
      })}
    </span>
  );
}

function HistoryDots({ history, startDay = 1 }) {
  return (
    <span style={styles.dotsRow}>
      {history.map((code, index) => (
        <span
          key={index}
          title={`SCHOOL DAY ${startDay + index}${code ? ' — POSTED' : ' — NOT POSTED YET'}`}
          style={{
            ...styles.historyDot,
            // unposted slot = hollow grey dot; a posted day's slot turns green
            ...(code === null
              ? { backgroundColor: 'transparent', border: '1px solid #333' }
              : { backgroundColor: CODE_COLOR[code] || '#333', border: 'none' }),
            opacity: code === 'D' ? 0.6 : 1
          }}
        />
      ))}
    </span>
  );
}

const styles = {
  tab: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010',
    overflow: 'hidden'
  },
  controlBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
    padding: '10px 14px',
    borderBottom: '2px solid #39FF14',
    backgroundColor: '#131313'
  },
  controlsLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap'
  },
  controlsRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap'
  },
  periodSelect: {
    fontFamily: 'inherit',
    fontSize: '0.84rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#39FF14',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '8px 10px',
    outline: 'none',
    cursor: 'pointer'
  },
  postedBadge: {
    color: '#39FF14',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #2f6f2f',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#0f1a0f',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.2)'
  },
  draftBadge: {
    color: '#ff9f43',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px dashed #7a4a1d',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#1a1208'
  },
  dateChip: {
    color: '#9acb92',
    fontSize: '0.7rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#101010'
  },
  tallyBase: {
    display: 'flex',
    gap: '5px',
    flexWrap: 'wrap'
  },
  tallyChip: {
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid',
    borderRadius: '6px',
    padding: '3px 8px',
    backgroundColor: '#0d0d0d'
  },
  viewToggle: {
    display: 'flex',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  toggleButton: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#777',
    backgroundColor: '#111',
    border: 'none',
    padding: '7px 10px',
    cursor: 'pointer'
  },
  toggleActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14'
  },
  postButton: {
    fontFamily: 'inherit',
    fontSize: '0.76rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '9px 18px',
    cursor: 'pointer',
    boxShadow: '0 3px #24a10e'
  },
  legend: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
    padding: '6px 14px',
    borderBottom: '1px solid #1f1f1f',
    backgroundColor: '#0e0e0e'
  },
  legendLabel: {
    color: '#5e6e5e',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  legendEntry: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px'
  },
  legendCode: {
    display: 'inline-block',
    width: '18px',
    height: '18px',
    lineHeight: '16px',
    textAlign: 'center',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    border: '1px solid',
    borderRadius: '999px',
    backgroundColor: '#0d0d0d'
  },
  legendName: {
    color: '#9a9a9a',
    fontSize: '0.62rem',
    letterSpacing: '0.5px'
  },
  subBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px',
    padding: '7px 14px',
    borderBottom: '1px solid #252525',
    backgroundColor: '#0e0e0e'
  },
  rosterMeta: {
    color: '#6f7f6f',
    fontSize: '0.64rem',
    letterSpacing: '1.5px'
  },
  allPresentButton: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '5px 10px',
    cursor: 'pointer'
  },
  freePane: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    color: '#444',
    fontSize: '1rem',
    letterSpacing: '3px'
  },
  freeSub: {
    color: '#333',
    fontSize: '0.66rem',
    letterSpacing: '1px'
  },
  tableView: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    overflowX: 'hidden',
    backgroundColor: '#0d0d0d'
  },
  rowHeader: {
    position: 'sticky',
    top: 0,
    zIndex: 1,
    display: 'grid',
    gridTemplateColumns: '1.35fr 240px 160px 46px 130px',
    gap: '8px',
    alignItems: 'center',
    padding: '8px 12px',
    color: '#5e6e5e',
    fontSize: '0.62rem',
    letterSpacing: '2px',
    backgroundColor: '#131313',
    borderBottom: '1px solid #39FF1433'
  },
  colStudent: { display: 'block', minWidth: 0 },
  colCodes: { display: 'block' },
  colReason: { display: 'block' },
  colNote: { display: 'block' },
  colHistory: { display: 'block', textAlign: 'right' },
  row: {
    display: 'grid',
    gridTemplateColumns: '1.35fr 240px 160px 46px 130px',
    gap: '8px',
    alignItems: 'center',
    padding: '7px 12px',
    borderBottom: '1px solid #1b1b1b'
  },
  rowAbsent: {
    backgroundColor: '#1a0f0f'
  },
  studentName: {
    color: '#f5f1dd',
    fontSize: '0.82rem'
  },
  studentId: {
    color: '#555',
    fontSize: '0.62rem',
    marginLeft: '7px',
    letterSpacing: '0.5px'
  },
  pillRow: {
    display: 'inline-flex',
    gap: '4px'
  },
  codePill: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    width: '26px',
    height: '22px',
    borderRadius: '999px',
    border: '1px solid',
    cursor: 'pointer',
    lineHeight: '20px',
    textAlign: 'center',
    padding: 0
  },
  reasonSelect: {
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    color: '#bbb',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '4px 6px',
    outline: 'none',
    cursor: 'pointer'
  },
  noteButton: {
    fontFamily: 'inherit',
    fontSize: '0.78rem',
    color: '#777',
    width: '26px',
    height: '22px',
    borderRadius: '5px',
    border: '1px solid #2b2b2b',
    backgroundColor: '#111',
    cursor: 'pointer',
    padding: 0,
    lineHeight: '20px'
  },
  noteSet: {
    color: '#f6d365',
    borderColor: '#7a5f1d',
    backgroundColor: '#1a1608'
  },
  dotsRow: {
    display: 'inline-flex',
    gap: '4px',
    justifyContent: 'flex-end'
  },
  historyDot: {
    width: '9px',
    height: '9px',
    borderRadius: '50%'
  },
  noteEditor: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    padding: '6px 12px 10px 12px',
    backgroundColor: '#141414'
  },
  noteInput: {
    flex: 1,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.74rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #f6d365',
    borderRadius: '5px',
    padding: '5px 9px',
    outline: 'none'
  },
  noteSave: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#f6d365',
    border: 'none',
    borderRadius: '5px',
    padding: '5px 10px',
    cursor: 'pointer'
  },
  noteCancel: {
    fontFamily: 'inherit',
    fontSize: '0.8rem',
    color: '#999',
    backgroundColor: 'transparent',
    border: '1px solid #333',
    borderRadius: '5px',
    padding: '4px 9px',
    cursor: 'pointer'
  },
  gridView: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
    gap: '10px',
    padding: '12px',
    alignContent: 'start',
    backgroundColor: '#0d0d0d'
  },
  card: {
    backgroundColor: '#131313',
    border: '1px solid #242424',
    borderRadius: '8px',
    padding: '10px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  cardName: {
    color: '#f5f1dd',
    fontSize: '0.82rem',
    fontWeight: 'bold'
  },
  cardMeta: {
    color: '#5e6e5e',
    fontSize: '0.62rem',
    letterSpacing: '1px'
  },
  cardCodes: {
    display: 'flex'
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  cardNoteLine: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center'
  },
  cardNote: {
    color: '#f6d365',
    fontSize: '0.66rem',
    lineHeight: 1.4
  }
};
