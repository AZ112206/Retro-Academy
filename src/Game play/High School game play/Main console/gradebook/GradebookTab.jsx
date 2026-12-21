// GradebookTab.jsx — App #3 container: sub-tab switcher between the classic
// gradebook spreadsheet and the Syllabus Maker.

import { useMemo, useState } from 'react';
import SyllabusMaker from './SyllabusMaker';
import { computeClassStats, computeStudentGrade, letterColor } from './gradeCalculations';

export default function GradebookTab({
  period,
  onSwitchPeriod, // (period) => void — guarded by the shell's unsaved-changes check
  subTab,
  onSwitchSubTab, // (tab) => void — guarded by the shell's unsaved-changes check
  students,
  schedule,
  assignments,
  grades,
  syllabus,
  onSetGrade,
  onSyncAttendance,
  syllabusDraft,
  onDraftChange,
  onPublish,
  isSyllabusDirty,
  publishAllowed
}) {
  const [gradeEditor, setGradeEditor] = useState(null); // { studentId, assignmentId, draft }

  const teachingPeriods = schedule.filter((entry) => entry.teaching);

  const classAssignments = useMemo(
    () => assignments.filter((assignment) => Number(assignment.period) === period),
    [assignments, period]
  );
  const periodAssignments = classAssignments;

  // Grades are computed per quarter — the quarter follows the visible assignments.
  const quarter = periodAssignments[0] ? Number(periodAssignments[0].quarter) || 1 : 1;

  const classStats = useMemo(
    () => computeClassStats({ students, grades, assignments: classAssignments, syllabus, quarter }),
    [students, grades, classAssignments, syllabus, quarter]
  );

  const studentGrades = useMemo(() => {
    const map = {};
    students.forEach((student) => {
      map[student.id] = computeStudentGrade({ studentId: student.id, grades, assignments: classAssignments, syllabus, quarter });
    });
    return map;
  }, [students, grades, classAssignments, syllabus, quarter]);

  const editingMark = gradeEditor
    ? grades?.[gradeEditor.assignmentId]?.[gradeEditor.studentId]
    : undefined;
  const editingInfo = gradeEditor
    ? {
      student: students.find((student) => student.id === gradeEditor.studentId),
      assignment: assignments.find((assignment) => assignment.id === gradeEditor.assignmentId)
    }
    : null;

  const cellInvalid = gradeEditor && editingInfo?.assignment
    ? isCellDraftInvalid(gradeEditor.draft, editingInfo.assignment.maxPoints)
    : false;

  const cellCommit = () => {
    if (!gradeEditor || !editingInfo?.assignment) return;
    const raw = String(gradeEditor.draft).trim();
    if (raw === '') { setCellValue(undefined); setGradeEditor(null); return; }
    const value = Number(raw);
    if (!Number.isFinite(value)) return; // garbage stays open until fixed or cleared
    setCellValue(clampScore(value, editingInfo.assignment.maxPoints));
    setGradeEditor(null);
  };

  const setCellValue = (value) => {
    if (!gradeEditor) return;
    onSetGrade(gradeEditor.assignmentId, gradeEditor.studentId, value);
  };

  const setCellDraft = (value) => {
    setGradeEditor((current) => (current ? { ...current, draft: value } : current));
  };

  return (
    <div style={styles.tab}>
      {/* Top control bar */}
      <div style={styles.controlBar}>
        <div style={styles.controlsLeft}>
          <select
            style={styles.periodSelect}
            value={String(period)}
            onChange={(event) => onSwitchPeriod(Number(event.target.value))}
          >
            {teachingPeriods.map((entry) => (
              <option key={entry.period} value={String(entry.period)}>
                {entry.label.replace('—', '-')}
              </option>
            ))}
          </select>

          <div style={styles.subTabs}>
            <button
              style={{ ...styles.subTab, ...(subTab === 'gradebook' ? styles.subTabActive : {}) }}
              disabled={subTab === 'gradebook'}
              onClick={() => onSwitchSubTab('gradebook')}
            >
              GRADEBOOK
            </button>
            <button
              style={{ ...styles.subTab, ...(subTab === 'syllabus' ? styles.subTabActiveSyllabus : {}) }}
              disabled={subTab === 'syllabus'}
              onClick={() => onSwitchSubTab('syllabus')}
            >
              SYLLABUS MAKER
              {isSyllabusDirty && <span style={styles.subTabDot} />}
            </button>
          </div>
        </div>

        <div style={styles.metrics}>
          <span style={{ ...styles.metricChip, color: '#00FFFF', borderColor: '#006666' }}>
            TERM <strong style={{ ...styles.metricValue, color: '#00FFFF' }}>{`Q${quarter}`}</strong>
          </span>
          <span style={styles.metricChip}>
            AVG <strong style={styles.metricValue}>{classStats.average === null ? '—' : `${Math.round(classStats.average)}%`}</strong>
          </span>
          <span style={styles.metricChip}>
            PASSING <strong style={styles.metricValue}>{classStats.passingRate === null ? '—' : `${Math.round(classStats.passingRate)}%`}</strong>
          </span>
          <span style={styles.metricChip}>
            FAILING <strong style={{ ...styles.metricValue, color: '#ff5a5a' }}>{classStats.failingCount}</strong>
          </span>
        </div>

        <div style={styles.controlsRight}>
          <button style={styles.actionButton} onClick={() => onSyncAttendance?.()}>SYNC ATTENDANCE</button>
        </div>
      </div>

      {subTab === 'syllabus' ? (
        <SyllabusMaker
          draft={syllabusDraft}
          onDraftChange={onDraftChange}
          isDirty={isSyllabusDirty}
          onPublish={onPublish}
          publishAllowed={publishAllowed}
          onBack={() => onSwitchSubTab('gradebook')}
          periodLabel={schedule.find((entry) => entry.period === period)?.label || `P${period}`}
        />
      ) : (
        <div className="no-scrollbar" style={styles.sheet}>
          {periodAssignments.length === 0 ? (
            <div style={styles.emptyPane}>
              NO ASSIGNMENTS FOR THIS CLASS
              <div style={styles.emptySub}>ASSIGNMENTS WILL BE PLANNED VIA THE PLANNER APP (COMING SOON)</div>
            </div>
          ) : (
            <>
              <div style={styles.rowHeader}>
                <span style={styles.colStudent}>STUDENT</span>
                {periodAssignments.map((assignment) => (
                  <span key={assignment.id} style={styles.colAssignment} title={assignment.title}>
                    <span style={styles.assignmentTitle}>{assignment.title}</span>
                    <span style={styles.assignmentMeta}>{assignment.category} · /{assignment.maxPoints} · Q{Number(assignment.quarter) || 1} D{assignment.day}</span>
                  </span>
                ))}
                <span style={styles.colGrade}>&#37; WEIGHTED</span>
                <span style={styles.colLetter}>LETTER</span>
              </div>

              {students.map((student) => (
                <div key={student.id} style={styles.row}>
                  <span style={styles.colStudent}>
                    <span style={styles.studentName}>{lastFirst(student.name)}</span>
                    <span style={styles.studentId}>#{studentNumber(student.id)}</span>
                  </span>
                  {periodAssignments.map((assignment) => {
                    const raw = grades?.[assignment.id]?.[student.id];
                    return (
                      <button
                        key={assignment.id}
                        style={{
                          ...styles.gradeCell,
                          ...(raw === 'E' ? styles.gradeCellExcused : {}),
                          ...(raw === 'M' ? styles.gradeCellMissing : {})
                        }}
                        onClick={() => setGradeEditor({
                          studentId: student.id,
                          assignmentId: assignment.id,
                          draft: raw === 'M' || raw === 'E' ? '' : (raw ?? '')
                        })}
                      >
                        {formatCell(raw)}
                      </button>
                    );
                  })}
                  <span
                    style={{
                      ...styles.weightedCell,
                      color: letterColor(studentGrades[student.id]?.letter ?? '—')
                    }}
                  >
                    {studentGrades[student.id]?.percent === null || studentGrades[student.id]?.percent === undefined
                      ? '—'
                      : `${studentGrades[student.id].percent.toFixed(1)}%`}
                  </span>
                  <span
                    style={{ ...styles.letterCell, color: letterColor(studentGrades[student.id]?.letter ?? '—') }}
                  >
                    {studentGrades[student.id]?.letter ?? '—'}
                  </span>
                </div>
              ))}
            </>
          )}

          {/* Inline grade cell editor */}
          {gradeEditor && editingInfo?.student && editingInfo?.assignment && (
            <div style={styles.gradeEditor}>
              <span style={styles.gradeEditorTitle}>
                {lastFirst(editingInfo.student.name)} — {editingInfo.assignment.title}
                <span style={styles.gradeEditorMax}>/ {editingInfo.assignment.maxPoints} PTS</span>
              </span>
              <input
                autoFocus
                type="number"
                style={{
                  ...styles.gradeEditorInput,
                  ...(cellInvalid ? styles.gradeEditorInvalid : {})
                }}
                value={gradeEditor.draft}
                disabled={editingMark === 'M' || editingMark === 'E'}
                onFocus={(event) => event.target.select()}
                onChange={(event) => setCellDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') cellCommit();
                  if (event.key === 'Escape') setGradeEditor(null);
                }}
              />
              <button style={styles.gradeEditorChip} onClick={() => { setCellValue('M'); setGradeEditor(null); }}>MARK M (MISSING)</button>
              <button style={styles.gradeEditorChip} onClick={() => { setCellValue('E'); setGradeEditor(null); }}>MARK E (EXCUSED)</button>
              <button style={styles.gradeEditorChip} onClick={() => { setCellValue(undefined); setGradeEditor(null); }}>CLEAR</button>
              <button
                style={{
                  ...styles.gradeEditorSave,
                  ...(cellInvalid ? styles.gradeEditorInvalid : {})
                }}
                onClick={cellCommit}
              >
                {cellInvalid ? 'OUT OF RANGE — CLICK TO FIX' : 'SAVE'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function formatCell(raw) {
  if (raw === 'M') return 'M';
  if (raw === 'E') return 'E';
  if (raw === undefined || raw === null || raw === '') return '·';
  return String(raw);
}

// Score cells are custom but follow the rules: numeric, 0..maxPoints.
function isCellDraftInvalid(raw, maxPoints) {
  const text = String(raw ?? '').trim();
  if (text === '') return false;
  const value = Number(text);
  return !Number.isFinite(value) || value < 0 || value > maxPoints;
}

function clampScore(value, maxPoints) {
  return Math.max(0, Math.min(maxPoints, Math.round(value)));
}

const lastFirst = (fullName) => {
  const parts = String(fullName).trim().split(/\s+/);
  if (parts.length === 1) return fullName;
  return `${parts[parts.length - 1]}, ${parts.slice(0, parts.length - 1).join(' ')}`;
};

function studentNumber(studentId) {
  let hash = 2166136261;
  for (let index = 0; index < String(studentId).length; index += 1) {
    hash ^= String(studentId).charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % 30000 + 10000;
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
    gap: '8px',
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
  subTabs: {
    display: 'flex',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  subTab: {
    position: 'relative',
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#777',
    backgroundColor: '#111',
    border: 'none',
    padding: '9px 12px',
    cursor: 'pointer'
  },
  subTabActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14'
  },
  subTabActiveSyllabus: {
    color: '#0c1a1a',
    backgroundColor: '#00FFFF'
  },
  subTabDot: {
    position: 'absolute',
    top: '3px',
    right: '4px',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#f6d365',
    boxShadow: '0 0 6px #f6d365'
  },
  metrics: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  metricChip: {
    color: '#6f7f6f',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '6px 10px',
    backgroundColor: '#101010',
    display: 'inline-flex',
    gap: '6px',
    alignItems: 'center'
  },
  metricValue: {
    color: '#fff',
    fontSize: '0.74rem'
  },
  actionButton: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '8px 10px',
    cursor: 'pointer'
  },
  primaryButton: {
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '9px 14px',
    cursor: 'pointer',
    boxShadow: '0 3px #24a10e'
  },
  sheet: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    backgroundColor: '#0d0d0d',
    display: 'flex',
    flexDirection: 'column'
  },
  emptyPane: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#444',
    fontSize: '0.9rem',
    letterSpacing: '2px'
  },
  emptySub: {
    color: '#333',
    fontSize: '0.62rem',
    letterSpacing: '1px'
  },
  rowHeader: {
    position: 'sticky',
    top: 0,
    zIndex: 1,
    display: 'flex',
    gap: '2px',
    alignItems: 'stretch',
    padding: '8px 12px',
    color: '#5e6e5e',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    backgroundColor: '#131313',
    borderBottom: '1px solid #39FF1433',
    minWidth: 'fit-content'
  },
  colStudent: {
    display: 'flex',
    flexDirection: 'column',
    flex: '0 0 170px',
    minWidth: 0
  },
  colAssignment: {
    display: 'flex',
    flexDirection: 'column',
    flex: '0 0 118px',
    minWidth: 0
  },
  assignmentTitle: {
    color: '#c8c8c8',
    fontSize: '0.68rem',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    whiteSpace: 'nowrap'
  },
  assignmentMeta: {
    color: '#5e6e5e',
    fontSize: '0.56rem',
    letterSpacing: '0.5px'
  },
  colGrade: {
    display: 'block',
    flex: '0 0 96px',
    textAlign: 'right'
  },
  colLetter: {
    display: 'block',
    flex: '0 0 52px',
    textAlign: 'center'
  },
  row: {
    display: 'flex',
    gap: '2px',
    alignItems: 'stretch',
    padding: '5px 12px',
    borderBottom: '1px solid #1b1b1b',
    minWidth: 'fit-content'
  },
  studentName: {
    color: '#f5f1dd',
    fontSize: '0.78rem'
  },
  studentId: {
    color: '#555',
    fontSize: '0.6rem',
    letterSpacing: '0.5px'
  },
  gradeCell: {
    flex: '0 0 118px',
    fontFamily: 'inherit',
    textAlign: 'center',
    fontSize: '0.76rem',
    color: '#bbb',
    backgroundColor: '#111',
    border: '1px solid #1e1e1e',
    borderRadius: '4px',
    padding: '6px 0',
    cursor: 'pointer'
  },
  gradeCellMissing: {
    color: '#ff5a5a',
    borderColor: '#4a2020'
  },
  gradeCellExcused: {
    color: '#00FFFF',
    borderColor: '#124a54'
  },
  weightedCell: {
    flex: '0 0 96px',
    textAlign: 'right',
    fontSize: '0.82rem',
    fontWeight: 'bold',
    alignSelf: 'center'
  },
  letterCell: {
    flex: '0 0 52px',
    textAlign: 'center',
    fontSize: '0.95rem',
    fontWeight: 'bold',
    alignSelf: 'center'
  },
  gradeEditor: {
    position: 'sticky',
    bottom: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
    padding: '10px 14px',
    backgroundColor: '#151515',
    borderTop: '2px solid #39FF14',
    minWidth: 'fit-content'
  },
  gradeEditorTitle: {
    color: '#f5f1dd',
    fontSize: '0.72rem',
    letterSpacing: '0.5px'
  },
  gradeEditorMax: {
    color: '#777',
    marginLeft: '6px',
    fontSize: '0.62rem'
  },
  gradeEditorInput: {
    width: '80px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.8rem',
    color: '#fff',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '5px',
    padding: '5px 8px',
    outline: 'none'
  },
  gradeEditorChip: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '5px',
    padding: '6px 9px',
    cursor: 'pointer'
  },
  gradeEditorInvalid: {
    color: '#ff5a5a',
    borderColor: '#ff5a5a',
    boxShadow: '0 0 8px rgba(255, 90, 90, 0.4)'
  },
  gradeEditorSave: {
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 14px',
    cursor: 'pointer',
    marginLeft: 'auto'
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    zIndex: 80
  },
  modalBox: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: '#161616',
    border: '2px solid #39FF14',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 0 20px rgba(57, 255, 20, 0.2)'
  },
  modalHeading: {
    color: '#39FF14',
    fontWeight: 'bold',
    letterSpacing: '2px',
    fontSize: '0.9rem',
    marginBottom: '14px'
  },
  fieldLabel: {
    display: 'block',
    color: '#6f7f6f',
    fontSize: '0.6rem',
    letterSpacing: '2px',
    margin: '10px 0 4px'
  },
  fieldInput: {
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.8rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '9px 11px',
    outline: 'none'
  },
  fieldGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    columnGap: '10px'
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
    marginTop: '16px'
  },
  modalCancel: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    letterSpacing: '1px',
    color: '#ddd',
    backgroundColor: 'transparent',
    border: '1px solid #888',
    borderRadius: '6px',
    padding: '9px 14px',
    cursor: 'pointer'
  },
  modalOk: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '9px 14px',
    cursor: 'pointer'
  }
};
