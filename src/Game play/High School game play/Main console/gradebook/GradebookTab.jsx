// GradebookTab.jsx — App #3 container. Opens on the student list for fast
// per-student grade entry (click a name -> their assignments grouped by category);
// the classic matrix spreadsheet stays available behind a MATRIX toggle.

import { useMemo, useState } from 'react';
import SyllabusMaker from './SyllabusMaker';
import { computeClassStats, computeStudentGrade, letterColor, standinClassStatsFor, standinGradeFor, weightFor } from './gradeCalculations';
import { subjectKeyFromCourse } from '../studio/courseModel';
import { linkedPeriodsFor } from '../consoleProfile.js';

const W100 = { 1: 100, 2: 100, 3: 100, 4: 100 };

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
  publishAllowed,
  schoolType = null
}) {
  const [view, setView] = useState('students'); // 'students' | 'student' | 'matrix'
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || null);
  const [studentDrafts, setStudentDrafts] = useState({}); // { [assignmentId]: draft string }
  const [gradeEditor, setGradeEditor] = useState(null); // matrix-only: { studentId, assignmentId, draft }

  const teachingPeriods = schedule.filter((entry) => entry.teaching);

  const classAssignments = useMemo(
    () => assignments.filter((assignment) => Number(assignment.period) === period),
    [assignments, period]
  );
  const periodAssignments = classAssignments;

  // DAY 1 CLEAN SLATE: a course with no graded assignments shows everyone at
  // 100% (A) — until the teacher creates and grades real work.
  const hasNoWork = periodAssignments.length === 0;

  // Grades are computed per quarter — the quarter follows the visible assignments.
  const quarter = periodAssignments[0] ? Number(periodAssignments[0].quarter) || 1 : 1;

  const classStats = useMemo(
    () => standinClassStatsFor(
      hasNoWork,
      computeClassStats({ students, grades, assignments: classAssignments, syllabus, quarter })
    ),
    [hasNoWork, students, grades, classAssignments, syllabus, quarter]
  );

  const studentGrades = useMemo(() => {
    const map = {};
    students.forEach((student) => {
      map[student.id] = standinGradeFor(hasNoWork, computeStudentGrade({
        studentId: student.id, grades, assignments: classAssignments, syllabus, quarter
      }));
    });
    return map;
  }, [hasNoWork, students, grades, classAssignments, syllabus, quarter]);

  // Student-detail view: the class's assignments grouped by category, ordered
  // by the published syllabus's category order (unknown categories appended).
  const detailGroups = useMemo(() => {
    const groups = new Map();
    periodAssignments.forEach((assignment) => {
      if (!groups.has(assignment.category)) groups.set(assignment.category, []);
      groups.get(assignment.category).push(assignment);
    });
    const ordered = [];
    (syllabus?.categories || []).forEach((cat) => {
      if (groups.has(cat.label)) {
        ordered.push({ label: cat.label, weight: weightFor(cat, quarter), items: groups.get(cat.label) });
        groups.delete(cat.label);
      }
    });
    Array.from(groups.entries()).forEach(([label, items]) => ordered.push({ label, weight: null, items }));
    return ordered;
  }, [periodAssignments, syllabus, quarter]);

  const detailAssignmentIds = useMemo(
    () => detailGroups.flatMap((group) => group.items.map((assignment) => assignment.id)),
    [detailGroups]
  );

  // Per-category group averages for the selected student (drop policy respected).
  const groupAverages = useMemo(() => {
    const map = {};
    detailGroups.forEach((group) => {
      map[group.label] = selectedStudentId
        ? computeStudentGrade({
          studentId: selectedStudentId,
          grades,
          assignments: group.items,
          syllabus: { ...syllabus, categories: [{ id: 'g', label: group.label, weights: W100 }, ...((syllabus?.categories || []).filter((cat) => cat.label !== group.label))] },
          quarter
        })
        : null;
    });
    return map;
  }, [detailGroups, selectedStudentId, grades, syllabus, quarter]);

  const selectedStudent = students.find((student) => student.id === selectedStudentId) || null;
  const selectedGrade = selectedStudent ? studentGrades[selectedStudent.id] : null;
  const selectedStudentIndex = students.findIndex((student) => student.id === selectedStudentId);

  // --- student detail entry helpers ---
  const setRowDraft = (assignmentId, value) => {
    setStudentDrafts((current) => ({ ...current, [assignmentId]: value }));
  };

  const clearRowDraft = (assignmentId) => {
    setStudentDrafts((current) => {
      const next = { ...current };
      delete next[assignmentId];
      return next;
    });
  };

  const commitRow = (assignment, studentId, draft) => {
    const raw = String(draft).trim();
    if (raw === '') { onSetGrade(assignment.id, studentId, undefined); clearRowDraft(assignment.id); return 'commit'; }
    const value = Number(raw);
    if (!Number.isFinite(value)) return 'invalid'; // garbage stays until fixed
    onSetGrade(assignment.id, studentId, clampScore(value, assignment.maxPoints));
    clearRowDraft(assignment.id);
    return 'commit';
  };

  const focusNextRow = (assignmentId) => {
    const index = detailAssignmentIds.indexOf(assignmentId);
    const nextId = detailAssignmentIds[index + 1];
    if (!nextId) return;
    const element = document.getElementById(`gb-row-input-${nextId}`);
    if (element) { element.focus(); element.select(); }
  };

  const goToStudent = (delta) => {
    const nextIndex = Math.max(0, Math.min(students.length - 1, selectedStudentIndex + delta));
    if (students[nextIndex]) {
      setSelectedStudentId(students[nextIndex].id);
      setStudentDrafts({});
    }
  };

  // --- matrix helpers (unchanged behavior) ---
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

          {subTab === 'gradebook' && (
            <div style={styles.viewToggle}>
              <button
                style={{ ...styles.toggleButton, ...(view !== 'matrix' ? styles.toggleButtonActive : {}) }}
                onClick={() => { setView('students'); setSelectedStudentId(students[0]?.id || null); }}
              >
                STUDENTS
              </button>
              <button
                style={{ ...styles.toggleButton, ...(view === 'matrix' ? styles.toggleButtonActive : {}) }}
                onClick={() => setView('matrix')}
              >
                MATRIX
              </button>
            </div>
          )}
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
          subjectKey={subjectKeyFromCourse(schedule.find((entry) => entry.period === period)?.label || '')}
          linkedPeriods={linkedPeriodsFor(schedule, period)}
          schoolType={schoolType}
        />
      ) : (
        <>
          {hasNoWork && (
            <div style={styles.dayOneBanner}>
              DAY 1 CLEAN SLATE — NO GRADED WORK YET &middot; EVERYONE STANDS AT 100% (A)
            </div>
          )}
          {view === 'matrix' ? (
        /* ------------------------------------------------------------ MATRIX */
        <div className="no-scrollbar" style={styles.sheet}>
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

          {/* Inline grade cell editor (matrix only) */}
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
      ) : view === 'student' && selectedStudent ? (
        /* ------------------------------------------------- STUDENT DETAIL */
        <div className="no-scrollbar" style={styles.sheet}>
          <div style={styles.detailHeader}>
            <button style={styles.backButton} onClick={() => { setView('students'); setStudentDrafts({}); }}>&larr; ALL STUDENTS</button>
            <div style={styles.detailIdentity}>
              <span style={styles.detailName}>{lastFirst(selectedStudent.name)}</span>
              <span style={styles.studentId}>#{studentNumber(selectedStudent.id)}</span>
            </div>
            <span style={{ ...styles.detailPct, color: letterColor(selectedGrade?.letter ?? '—') }}>
              {selectedGrade?.percent === null || selectedGrade?.percent === undefined
                ? '—'
                : `${selectedGrade.percent.toFixed(1)}%`}
            </span>
            <span style={{ ...styles.detailLetter, color: letterColor(selectedGrade?.letter ?? '—') }}>
              {selectedGrade?.letter ?? '—'}
            </span>
            <div style={styles.detailNav}>
              <button style={styles.detailNavButton} onClick={() => goToStudent(-1)} disabled={selectedStudentIndex <= 0}>&#8678; PREV</button>
              <span style={styles.detailNavCount}>{selectedStudentIndex + 1} / {students.length}</span>
              <button style={styles.detailNavButton} onClick={() => goToStudent(1)} disabled={selectedStudentIndex >= students.length - 1}>NEXT &#8680;</button>
            </div>
          </div>

          {detailGroups.map((group) => {
            const groupMarked = group.items.filter((assignment) => grades?.[assignment.id]?.[selectedStudent.id] !== undefined).length;
            const groupGrade = groupAverages[group.label];
            const groupPercent = groupGrade?.breakdown?.[0]?.percent;
            return (
              <div key={group.label} style={styles.detailGroup}>
                <div style={styles.groupHeader}>
                  <span style={styles.groupLabel}>{group.label}</span>
                  <span style={styles.groupWeight}>
                    {group.weight === null ? 'UNWEIGHTED' : `${group.weight}% OF GRADE`}
                  </span>
                  <span style={styles.groupAvg}>
                    {groupPercent === null || groupPercent === undefined ? '—' : `${Math.round(groupPercent)}% AVG`}
                  </span>
                  <span style={styles.groupCount}>{groupMarked}/{group.items.length} GRADED</span>
                </div>
                {group.items.map((assignment) => {
                  const raw = grades?.[assignment.id]?.[selectedStudent.id];
                  const draft = studentDrafts[assignment.id];
                  const shown = draft ?? (raw === 'M' || raw === 'E' || raw === undefined || raw === null ? (raw ?? '') : String(raw));
                  const invalid = draft !== undefined && isCellDraftInvalid(draft, assignment.maxPoints);
                  return (
                    <div key={assignment.id} style={styles.detailRow}>
                      <div style={styles.detailRowInfo}>
                        <span style={styles.detailRowTitle}>{assignment.title}</span>
                        <span style={styles.detailRowMeta}>
                          /{assignment.maxPoints} PTS · Q{Number(assignment.quarter) || 1} · D{assignment.day}
                          {raw === 'M' && <span style={styles.detailFlag}> · MISSING</span>}
                          {raw === 'E' && <span style={styles.detailFlagExcused}> · EXCUSED</span>}
                        </span>
                      </div>
                      <input
                        id={`gb-row-input-${assignment.id}`}
                        type="number"
                        min="0"
                        max={assignment.maxPoints}
                        style={{ ...styles.detailInput, ...(invalid ? styles.detailInputInvalid : {}) }}
                        value={shown}
                        onFocus={(event) => event.target.select()}
                        onChange={(event) => setRowDraft(assignment.id, event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') {
                            const result = commitRow(assignment, selectedStudent.id, draft ?? '');
                            if (result === 'commit') focusNextRow(assignment.id);
                          }
                          if (event.key === 'Escape') clearRowDraft(assignment.id);
                        }}
                        onBlur={() => commitRow(assignment, selectedStudent.id, draft ?? '')}
                      />
                      <div style={styles.detailMarks}>
                        <button
                          style={{ ...styles.detailMarkChip, ...(raw === 'M' ? styles.detailMarkActive : {}) }}
                          onClick={() => { onSetGrade(assignment.id, selectedStudent.id, 'M'); clearRowDraft(assignment.id); }}
                          title="Mark missing (counts as 0)"
                        >
                          M
                        </button>
                        <button
                          style={{ ...styles.detailMarkChip, ...(raw === 'E' ? styles.detailMarkExcused : {}) }}
                          onClick={() => { onSetGrade(assignment.id, selectedStudent.id, 'E'); clearRowDraft(assignment.id); }}
                          title="Mark excused (ignored in average)"
                        >
                          E
                        </button>
                        <button
                          style={styles.detailMarkChip}
                          onClick={() => { onSetGrade(assignment.id, selectedStudent.id, undefined); clearRowDraft(assignment.id); }}
                          title="Clear grade"
                        >
                          &#10005;
                        </button>
                      </div>
                      <span style={styles.detailCellPct}>
                        {scorePctLabel(raw, assignment.maxPoints)}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      ) : (
        /* --------------------------------------------------- STUDENT LIST */
        <div className="no-scrollbar" style={styles.sheet}>
          {students.map((student) => {
            const grade = studentGrades[student.id];
            const gradedCount = periodAssignments.filter((assignment) => grades?.[assignment.id]?.[student.id] !== undefined).length;
            const letter = letterColor(grade?.letter ?? '—');
            return (
              <button
                key={student.id}
                style={styles.studentListRow}
                onClick={() => { setSelectedStudentId(student.id); setView('student'); }}
              >
                <span style={styles.studentListName}>
                  {lastFirst(student.name)}
                  <span style={styles.studentId}>#{studentNumber(student.id)}</span>
                </span>
                <span style={styles.studentListGraded}>
                  {hasNoWork ? 'NO WORK YET' : `${gradedCount}/${periodAssignments.length} GRADED`}
                </span>
                <span style={{ ...styles.studentListPct, color: letter }}>
                  {grade?.percent === null || grade?.percent === undefined ? '—' : `${grade.percent.toFixed(1)}%`}
                </span>
                <span style={{ ...styles.studentListLetter, color: letter }}>{grade?.letter ?? '—'}</span>
                <span style={styles.studentListArrow}>&#8250;</span>
              </button>
            );
          })}
        </div>
          )}
        </>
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

function scorePctLabel(raw, maxPoints) {
  if (raw === 'M') return '0%';
  if (raw === 'E') return 'EXC';
  if (raw === undefined || raw === null || raw === '') return '—';
  const value = Number(raw);
  if (!Number.isFinite(value)) return '—';
  return `${Math.round((value / Math.max(maxPoints, 1)) * 100)}%`;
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
  viewToggle: {
    display: 'flex',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  toggleButton: {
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
  toggleButtonActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14'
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
  dayOneBanner: {
    padding: '8px 14px',
    color: '#39FF14',
    backgroundColor: 'rgba(57, 255, 20, 0.06)',
    borderBottom: '1px solid #39FF1444',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px'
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
  // --- student list ---
  studentListRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    width: '100%',
    textAlign: 'left',
    fontFamily: 'inherit',
    padding: '10px 16px',
    backgroundColor: 'transparent',
    color: '#bbb',
    border: 'none',
    borderBottom: '1px solid #1b1b1b',
    cursor: 'pointer'
  },
  studentListName: {
    flex: '1 1 auto',
    textAlign: 'left',
    color: '#f5f1dd',
    fontSize: '0.84rem'
  },
  studentListGraded: {
    color: '#5e6e5e',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    flex: '0 0 110px',
    textAlign: 'right'
  },
  studentListPct: {
    flex: '0 0 76px',
    textAlign: 'right',
    fontSize: '0.82rem',
    fontWeight: 'bold'
  },
  studentListLetter: {
    flex: '0 0 44px',
    textAlign: 'center',
    fontSize: '0.95rem',
    fontWeight: 'bold'
  },
  studentListArrow: {
    flex: '0 0 18px',
    color: '#39FF14',
    fontSize: '1rem',
    textAlign: 'center'
  },
  // --- student detail ---
  detailHeader: {
    position: 'sticky',
    top: 0,
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
    padding: '10px 14px',
    backgroundColor: '#131313',
    borderBottom: '2px solid #39FF14'
  },
  backButton: {
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer'
  },
  detailIdentity: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1px'
  },
  detailName: {
    color: '#f5f1dd',
    fontWeight: 'bold',
    fontSize: '0.9rem'
  },
  detailPct: {
    fontSize: '1rem',
    fontWeight: 'bold'
  },
  detailLetter: {
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  detailNav: {
    marginLeft: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  detailNavButton: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer'
  },
  detailNavCount: {
    color: '#5e6e5e',
    fontSize: '0.64rem',
    letterSpacing: '1px'
  },
  detailGroup: {
    marginBottom: '4px'
  },
  groupHeader: {
    position: 'sticky',
    top: '0px',
    zIndex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
    padding: '7px 14px',
    backgroundColor: '#151c15',
    borderBottom: '1px solid #39FF1444',
    borderTop: '1px solid #39FF1444'
  },
  groupLabel: {
    color: '#39FF14',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  groupWeight: {
    color: '#8a8a8a',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '2px 8px',
    backgroundColor: '#101010'
  },
  groupAvg: {
    color: '#9acb92',
    fontSize: '0.62rem',
    letterSpacing: '1px'
  },
  groupCount: {
    marginLeft: 'auto',
    color: '#555',
    fontSize: '0.6rem',
    letterSpacing: '1px'
  },
  detailRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '7px 14px',
    borderBottom: '1px solid #1b1b1b'
  },
  detailRowInfo: {
    flex: '1 1 auto',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '1px'
  },
  detailRowTitle: {
    color: '#f5f1dd',
    fontSize: '0.78rem'
  },
  detailRowMeta: {
    color: '#5e6e5e',
    fontSize: '0.6rem',
    letterSpacing: '0.5px'
  },
  detailFlag: {
    color: '#ff5a5a'
  },
  detailFlagExcused: {
    color: '#00FFFF'
  },
  detailInput: {
    flex: '0 0 84px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.8rem',
    color: '#fff',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '6px 8px',
    outline: 'none',
    textAlign: 'center'
  },
  detailInputInvalid: {
    color: '#ff5a5a',
    borderColor: '#ff5a5a',
    boxShadow: '0 0 8px rgba(255, 90, 90, 0.4)'
  },
  detailMarks: {
    display: 'flex',
    gap: '4px'
  },
  detailMarkChip: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    width: '26px',
    height: '24px',
    borderRadius: '5px',
    color: '#888',
    backgroundColor: '#111',
    border: '1px solid #2b2b2b',
    cursor: 'pointer',
    padding: 0,
    lineHeight: '22px'
  },
  detailMarkActive: {
    color: '#ff5a5a',
    borderColor: '#4a2020',
    backgroundColor: '#1a0f0f'
  },
  detailMarkExcused: {
    color: '#00FFFF',
    borderColor: '#124a54',
    backgroundColor: '#0c1a1a'
  },
  detailCellPct: {
    flex: '0 0 44px',
    textAlign: 'right',
    fontSize: '0.74rem',
    color: '#999'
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
