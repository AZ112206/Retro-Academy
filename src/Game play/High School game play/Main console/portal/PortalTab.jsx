// PortalTab.jsx — App #5 (PORTAL): a retro LMS parody. Period/Course selector
// on top, then three sub-tabs: STREAM (announcements + live student replies),
// CLASSWORK (Posted assignments hub) and SUBMISSIONS (collect, flag, auto-grade
// and sync scores straight into the gradebook). All state lives in the console
// shell; this component renders and dispatches.

import { useState } from 'react';
import {
  STATUS, summarizeStatuses, autoGradeScores, countUnreadComplaints
} from './portalData';
import { LATE_PENALTY_PCTS } from '../studio/costMeter';

const SUB_TABS = [
  { id: 'stream', label: 'STREAM' },
  { id: 'classwork', label: 'CLASSWORK' },
  { id: 'submissions', label: 'SUBMISSIONS' }
];

const STATUS_COLORS = {
  [STATUS.TURNED_IN]: '#39FF14',
  [STATUS.LATE]: '#f6d365',
  [STATUS.MISSING]: '#ff5a5a',
  [STATUS.EXCUSED]: '#00FFFF',
  [STATUS.FLAGGED]: '#ff9f43'
};

const groupOrder = ['QUIZ / TEST', 'HOMEWORK', 'HANDOUT / DOC', 'SLIDES', 'OTHER'];

function groupOf(assignment) {
  const tool = assignment.portal?.sourceTool;
  if (tool === 'slides') return 'SLIDES';
  if (tool === 'quiz') return 'QUIZ / TEST';
  if (tool === 'hw') return 'HOMEWORK';
  if (tool === 'handout') return 'HANDOUT / DOC';
  if (['Quizzes', 'Exams'].includes(assignment.category)) return 'QUIZ / TEST';
  if (assignment.category === 'Homework') return 'HOMEWORK';
  if (assignment.category === 'Attendance') return 'OTHER';
  return 'OTHER';
}

const lastFirst = (fullName) => {
  const parts = String(fullName).trim().split(/\s+/);
  if (parts.length === 1) return fullName;
  return `${parts[parts.length - 1]}, ${parts.slice(0, parts.length - 1).join(' ')}`;
};

export default function PortalTab({
  schedule = [],
  period,
  onSwitchPeriod,
  assignments = [],
  students = [],
  posts = [],
  submissions = {},
  onPost,
  onCommentAction,
  onSendReminder,
  onArchive,
  onSetSubmission,
  onApplyScores,
  onSyncToGradebook,
  onFlagToAdmin,
  onFlagsViewed,
  onStreamViewed
}) {
  const [subTab, setSubTab] = useState('stream');
  const [draft, setDraft] = useState('');
  const [replyDraft, setReplyDraft] = useState({}); // commentId -> text
  const [replyingTo, setReplyingTo] = useState(null); // commentId
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [scoreDrafts, setScoreDrafts] = useState({}); // `${assignmentId}:${studentId}` -> draft

  const classAssignments = assignments
    .filter((assignment) => Number(assignment.period) === Number(period) && !submissions[assignment.id]?.archived);

  const shownAssignment = selectedAssignment && classAssignments.some((a2) => a2.id === selectedAssignment)
    ? selectedAssignment
    : (classAssignments[0]?.id || null);
  const selected = assignments.find((assignment) => assignment.id === shownAssignment) || null;
  const selectedStatuses = (submissions[selectedAssignment] || {}).statuses || {};

  const streamView = (tab) => {
    setSubTab(tab);
    if (tab === 'stream') onStreamViewed?.();
  };

  const openSubmissions = (assignmentId) => {
    setSelectedAssignment(assignmentId);
    onFlagsViewed?.(assignmentId); // viewing the roster counts as reviewing its flags
    setSubTab('submissions');
  };

  const setScoreDraft = (assignmentId, studentId, value) => {
    setScoreDrafts((current) => ({ ...current, [`${assignmentId}:${studentId}`]: value }));
  };

  const commitScore = (assignmentId, studentId, draft) => {
    const raw = String(draft ?? '').trim();
    const maxPoints = assignments.find((a2) => a2.id === assignmentId)?.maxPoints ?? 10;
    if (raw === '') return;
    const value = Number(raw);
    if (Number.isFinite(value) && value >= 0) {
      onSetSubmission?.(assignmentId, studentId, { score: Math.min(maxPoints, Math.round(value)) });
    }
    setScoreDraft((current) => {
      const next = { ...current };
      delete next[`${assignmentId}:${studentId}`];
      return next;
    });
  };

  const autoGrade = () => {
    if (!selected) return;
    const penalty = LATE_PENALTY_PCTS[selected.portal?.latePenalty || 'ten'];
    if (penalty === undefined) return;
    const scores = autoGradeScores({
      students,
      statuses: selectedStatuses,
      expectedAvg: selected.portal?.expectedAvg ?? 78,
      gradingMode: selected.portal?.gradingMode || 'full',
      deductLate: penalty
    });
    onApplyScores?.(selected.id, scores);
  };

  return (
    <div className="no-scrollbar" style={styles.tab}>
      {/* Top bar: period + sub-tabs */}
      <div style={styles.controlBar}>
        <div style={styles.controlsLeft}>
          <select
            style={styles.periodSelect}
            value={String(period)}
            onChange={(event) => onSwitchPeriod(Number(event.target.value))}
          >
            {schedule.map((entry) => (
              <option key={entry.period} value={String(entry.period)}>{entry.label.replace('—', '-')}</option>
            ))}
          </select>
          <div style={styles.subTabs}>
            {SUB_TABS.map((tab) => (
              <button
                key={tab.id}
                style={{ ...styles.subTab, ...(subTab === tab.id ? styles.subTabActive : {}) }}
                disabled={subTab === tab.id}
                onClick={() => streamView(tab.id)}
              >
                {tab.label}
                {tab.id === 'stream' && countUnreadComplaints(posts) > 0 && <span style={styles.tabDot} />}
              </button>
            ))}
          </div>
        </div>
        <div style={styles.metricChip}>
          {`P${period} · ${students.length} STUDENTS · ${classAssignments.length} ITEMS POSTED`}
        </div>
      </div>

      {/* ---------------- STREAM ---------------- */}
      {subTab === 'stream' && (
        <div className="no-scrollbar" style={styles.feed}>
          <div style={styles.composeRow}>
            <input
              style={styles.composeInput}
              value={draft}
              placeholder={`POST TO STREAM (P${period}) — announcements, extensions, memes, threats of a quiz...`}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && draft.trim()) {
                  onPost?.(draft.trim());
                  setDraft('');
                }
              }}
            />
            <button
              style={styles.postButton}
              disabled={!draft.trim()}
              onClick={() => { onPost?.(draft.trim()); setDraft(''); }}
            >
              POST
            </button>
          </div>

          {posts.filter((post) => Number(post.period) === Number(period)).length === 0 && (
            <div style={styles.emptyPane}>NO POSTS FOR THIS CLASS YET — SAY SOMETHING. OR PUSH SOMETHING FROM STUDIO.</div>
          )}

          {posts.filter((post) => Number(post.period) === Number(period)).map((post) => (
            <div key={post.id} style={styles.post}>
              <div style={styles.postHead}>
                <span style={{ ...styles.postKindChip, ...(post.kind === 'assignment' ? styles.postKindAssignment : post.kind === 'reminder' ? styles.postKindReminder : {}) }}>
                  {post.kind?.toUpperCase()}
                </span>
                <span style={styles.postTitle}>{post.title}</span>
                <span style={styles.postTs}>{post.ts}</span>
              </div>
              {post.body && <div style={styles.postBody}>{post.body}</div>}
              {post.meta?.dueLabel && (
                <div style={styles.postMetaRow}>
                  <span style={styles.postChip}>{`DUE: ${post.meta.dueLabel}`}</span>
                  {post.meta.points ? <span style={styles.postChip}>{`${post.meta.points} PTS`}</span> : null}
                  <span style={styles.postChip}>{post.meta.submission === 'digital' ? 'DIGITAL' : 'PAPER'}</span>
                  <span style={{ ...styles.postChip, ...(post.meta.panic === 'HIGH' || post.meta.panic === 'CRITICAL' ? styles.postChipPanic : {}) }}>
                    {`PANIC: ${post.meta.panic || 'LOW'}`}
                  </span>
                </div>
              )}

              <div style={styles.commentsBlock}>
                {(post.comments || []).map((comment) => (
                  <div key={comment.id} style={styles.comment}>
                    <span style={styles.commentName}>{comment.studentName}</span>
                    <span style={{ ...styles.commentBody, ...(comment.mine ? styles.commentMine : {}) }}>{comment.body}</span>
                    <div style={styles.commentActions}>
                      <button style={styles.commentBtn} onClick={() => { setReplyingTo(replyingTo === comment.id ? null : comment.id); setReplyDraft({}); }}>
                        REPLY
                      </button>
                      <button
                        style={styles.commentBtn}
                        onClick={() => onCommentAction?.(post.id, comment.id, comment.mine ? 'delete' : 'mute')}
                      >
                        {comment.mine ? 'DELETE' : 'MUTE'}
                      </button>
                      {(comment.complaint === 'extension' || comment.complaint === 'brokenLink') && (
                        <button
                          style={styles.commentBtnGood}
                          onClick={() => onCommentAction?.(post.id, comment.id, comment.complaint === 'extension' ? 'grant' : 'fixLink')}
                        >
                          {comment.complaint === 'extension' ? 'GRANT EXTENSION' : 'FIX LINK'}
                        </button>
                      )}
                    </div>
                    {replyingTo === comment.id && (
                      <div style={styles.replyRow}>
                        <input
                          autoFocus
                          style={styles.replyInput}
                          placeholder="QUICK REPLY..."
                          value={replyDraft[comment.id] || ''}
                          onChange={(event) => setReplyDraft((current) => ({ ...current, [comment.id]: event.target.value }))}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                              onCommentAction?.(post.id, comment.id, 'reply', { text: replyDraft[comment.id] || '' });
                              setReplyingTo(null);
                              setReplyDraft({});
                            }
                          }}
                        />
                        <button
                          style={styles.replySend}
                          onClick={() => {
                            onCommentAction?.(post.id, comment.id, 'reply', { text: replyDraft[comment.id] || '' });
                            setReplyingTo(null);
                            setReplyDraft({});
                          }}
                        >
                          SEND
                        </button>
                      </div>
                    )}
                    {(comment.replies || []).map((reply, replyIndex) => (
                      <div key={replyIndex} style={styles.replyLine}>{`YOU: ${reply}`}</div>
                    ))}
                  </div>
                ))}
                {(post.comments || []).length === 0 && <div style={styles.commentEmpty}>DEAD SILENCE. STUDENTS: 0, COMMENTS: 0. SUSPICIOUS.</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ---------------- CLASSWORK ---------------- */}
      {subTab === 'classwork' && (
        <div className="no-scrollbar" style={styles.feed}>
          {classAssignments.length === 0 && (
            <div style={styles.emptyPane}>NOTHING POSTED FOR THIS CLASS — PUSH SOMETHING FROM STUDIO.</div>
          )}
          {groupOrder.filter((group) => classAssignments.some((assignment) => groupOf(assignment) === group)).map((group) => (
            <div key={group} style={styles.groupBlock}>
              <div style={styles.groupHead}>{group}</div>
              {classAssignments.filter((assignment) => groupOf(assignment) === group).map((assignment) => {
                const counts = summarizeStatuses((submissions[assignment.id] || {}).statuses);
                const total = students.length;
                const pct = total ? Math.round(((counts.turnedIn + counts.late) / total) * 100) : 0;
                return (
                  <div key={assignment.id} style={styles.cwRow}>
                    <div style={styles.cwInfo}>
                      <span style={styles.cwTitle}>{assignment.title}</span>
                      <span style={styles.cwMeta}>
                        {`/${assignment.maxPoints} PTS · Q${Number(assignment.quarter) || 1} · D${assignment.day}`}
                        {assignment.portal?.dueLabel ? ` · DUE: ${assignment.portal.dueLabel.toUpperCase()}` : ''}
                      </span>
                    </div>
                    <span style={{ ...styles.cwChip, ...(assignment.portal?.submission === 'digital' ? styles.cwChipDigital : {}) }}>
                      {assignment.portal?.submission || 'PAPER'}
                    </span>
                    <div style={styles.cwBar}>
                      <div style={{ ...styles.cwBarFill, width: `${pct}%` }} />
                    </div>
                    <span style={styles.cwBarLabel}>
                      {`${counts.turnedIn + counts.late}/${total} IN`}
                      {counts.late ? ` · ${counts.late} LATE` : ''}
                      {` · ${counts.missingOrFlagged} MISSING/FLAGGED`}
                    </span>
                    <div style={styles.cwActions}>
                      <button style={styles.cwBtn} onClick={() => openSubmissions(assignment.id)}>OPEN IN SUBMISSIONS</button>
                      <button style={styles.cwBtn} onClick={() => onSendReminder?.(assignment.id)}>SEND REMINDER</button>
                      <button style={styles.cwBtnDanger} onClick={() => onArchive?.(assignment.id)}>ARCHIVE</button>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* ---------------- SUBMISSIONS ---------------- */}
      {subTab === 'submissions' && (
        <div className="no-scrollbar" style={styles.feed}>
          <div style={styles.selectRow}>
            <select
              style={styles.periodSelect}
              value={String(shownAssignment || '')}
              onChange={(event) => setSelectedAssignment(event.target.value)}
            >
              <option value="">SELECT AN ASSIGNMENT...</option>
              {classAssignments.map((assignment) => (
                <option key={assignment.id} value={assignment.id}>{`${assignment.title} (${assignment.maxPoints} PTS)`}</option>
              ))}
            </select>
            <button style={styles.cwBtn} disabled={!selected} onClick={autoGrade}>AUTO-GRADE TURN-INS</button>
            <button style={{ ...styles.cwBtnGood }} disabled={!selected} onClick={() => onSyncToGradebook?.(selected.id)}>
              SYNC TO GRADEBOOK
            </button>
          </div>

          {!selected && <div style={styles.emptyPane}>PICK AN ASSIGNMENT ABOVE.</div>}

          {selected && students.map((student) => {
            const entry = selectedStatuses[student.id] || { status: STATUS.MISSING };
            const draft = scoreDrafts[`${selected.id}:${student.id}`];
            const shown = draft ?? (entry.score ?? '');
            return (
              <div key={student.id} style={styles.subRow}>
                <span style={styles.subName}>{lastFirst(student.name)}</span>
                <span
                  style={{ ...styles.statusChip, color: STATUS_COLORS[entry.status] || '#888' }}
                  title={entry.flag ? entry.flag.note : undefined}
                >
                  {entry.status}
                </span>
                {entry.flag && (
                  <span style={styles.flagChip} title={entry.flag.note}>
                    {entry.flag.kind === 'suspectedAI' ? 'AI/COPY-PASTE' : entry.flag.kind === 'blankUpload' ? 'BLANK UPLOAD' : 'FLAG'}
                    {entry.flag.fileName ? ` · ${entry.flag.fileName}` : ''}
                  </span>
                )}
                {entry.excuse && (
                  <span style={styles.excuseChip} title={entry.excuse.note}>LATE EXCUSE</span>
                )}
                {entry.excuse && <span style={styles.excuseNote} title={entry.excuse.note}>{entry.excuse.note}</span>}
                <input
                  type="number"
                  min="0"
                  max={selected.maxPoints}
                  style={styles.scoreInput}
                  value={shown}
                  placeholder="—"
                  onFocus={(event) => event.target.select()}
                  onChange={(event) => setScoreDraft(selected.id, student.id, event.target.value)}
                  onKeyDown={(event) => { if (event.key === 'Enter') commitScore(selected.id, student.id, draft); }}
                  onBlur={() => commitScore(selected.id, student.id, draft)}
                />
                <div style={styles.cwActions}>
                  <button style={styles.miniBtn} onClick={() => onSetSubmission?.(selected.id, student.id, { status: STATUS.MISSING, score: 0 })}>0 (MISSING)</button>
                  <button style={styles.miniBtn} onClick={() => onSetSubmission?.(selected.id, student.id, { status: STATUS.TURNED_IN, score: selected.maxPoints })}>GIVE CREDIT</button>
                  <button style={styles.miniBtn} onClick={() => onSetSubmission?.(selected.id, student.id, { deductLate: true })}>DEDUCT LATE PENALTY</button>
                  <button
                    style={{ ...styles.miniBtn, ...(entry.flaggedToAdmin ? styles.miniBtnDone : {}) }}
                    onClick={() => onFlagToAdmin?.(selected.id, student.id)}
                  >
                    {entry.flaggedToAdmin ? 'REPORTED ✓' : 'FLAG TO ADMIN'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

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
  tabDot: {
    position: 'absolute',
    top: '3px',
    right: '4px',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#ff5a5a',
    boxShadow: '0 0 6px #ff5a5a'
  },
  metricChip: {
    color: '#6f7f6f',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '6px 10px',
    backgroundColor: '#101010'
  },
  feed: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    backgroundColor: '#0d0d0d',
    display: 'flex',
    flexDirection: 'column',
    padding: '10px 0'
  },
  emptyPane: {
    padding: '40px 20px',
    textAlign: 'center',
    color: '#444',
    fontSize: '0.7rem',
    letterSpacing: '2px'
  },

  // compose
  composeRow: {
    display: 'flex',
    gap: '8px',
    padding: '0 14px 10px'
  },
  composeInput: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.74rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '9px 11px',
    outline: 'none'
  },
  postButton: {
    fontFamily: 'inherit',
    fontSize: '0.68rem',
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

  // posts
  post: {
    margin: '0 14px 10px',
    border: '1px solid #252525',
    borderRadius: '8px',
    backgroundColor: '#131313',
    padding: '12px'
  },
  postHead: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap'
  },
  postKindChip: {
    color: '#39FF14',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '2px 6px',
    backgroundColor: '#0f1a0f'
  },
  postKindAssignment: {
    color: '#0c1a1a',
    backgroundColor: '#00FFFF',
    borderColor: '#00FFFF'
  },
  postKindReminder: {
    color: '#1a1608',
    backgroundColor: '#f6d365',
    borderColor: '#f6d365'
  },
  postTitle: {
    color: '#f5f1dd',
    fontWeight: 'bold',
    fontSize: '0.78rem',
    letterSpacing: '0.5px',
    flex: '1 1 auto'
  },
  postTs: {
    color: '#555',
    fontSize: '0.6rem',
    letterSpacing: '1px'
  },
  postBody: {
    color: '#bbb',
    fontSize: '0.74rem',
    lineHeight: 1.55,
    marginTop: '8px'
  },
  postMetaRow: {
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap',
    marginTop: '8px'
  },
  postChip: {
    color: '#9acb92',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    border: '1px solid #2b3524',
    borderRadius: '999px',
    padding: '2px 8px',
    backgroundColor: '#101010'
  },
  postChipPanic: {
    color: '#ff5a5a',
    borderColor: '#4a2020',
    backgroundColor: '#1a0f0f'
  },

  // comments
  commentsBlock: {
    marginTop: '10px',
    borderLeft: '2px solid #2b2b2b',
    paddingLeft: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '7px'
  },
  comment: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px'
  },
  commentName: {
    color: '#00FFFF',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  commentBody: {
    color: '#bbb',
    fontSize: '0.72rem',
    lineHeight: 1.5
  },
  commentMine: {
    color: '#39FF14'
  },
  commentActions: {
    display: 'flex',
    gap: '5px',
    flexWrap: 'wrap'
  },
  commentBtn: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '5px',
    padding: '3px 8px',
    cursor: 'pointer'
  },
  commentBtnGood: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#00FFFF',
    backgroundColor: '#0c1a1a',
    border: '1px solid #006666',
    borderRadius: '5px',
    padding: '3px 8px',
    cursor: 'pointer'
  },
  commentEmpty: {
    color: '#3d3d3d',
    fontSize: '0.6rem',
    letterSpacing: '1px'
  },
  replyRow: {
    display: 'flex',
    gap: '6px'
  },
  replyInput: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '5px',
    padding: '6px 9px',
    outline: 'none'
  },
  replySend: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 12px',
    cursor: 'pointer'
  },
  replyLine: {
    color: '#39FF14',
    fontSize: '0.66rem',
    borderLeft: '2px dashed #2f6f2f',
    paddingLeft: '8px'
  },

  // classwork
  groupBlock: {
    margin: '0 14px 10px'
  },
  groupHead: {
    color: '#39FF14',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    borderBottom: '1px solid #39FF1444',
    paddingBottom: '4px',
    marginBottom: '6px'
  },
  cwRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '8px 10px',
    border: '1px solid #252525',
    borderRadius: '6px',
    backgroundColor: '#121212',
    marginBottom: '6px',
    flexWrap: 'wrap'
  },
  cwInfo: {
    flex: '1 1 220px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  cwTitle: {
    color: '#f5f1dd',
    fontSize: '0.76rem'
  },
  cwMeta: {
    color: '#5e6e5e',
    fontSize: '0.58rem',
    letterSpacing: '0.5px'
  },
  cwChip: {
    color: '#9acb92',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #2b3524',
    borderRadius: '4px',
    padding: '2px 7px',
    backgroundColor: '#101010'
  },
  cwChipDigital: {
    color: '#00FFFF',
    borderColor: '#006666',
    backgroundColor: '#0c1a1a'
  },
  cwBar: {
    width: '110px',
    height: '8px',
    borderRadius: '999px',
    backgroundColor: '#1c1c1c',
    border: '1px solid #2b2b2b',
    overflow: 'hidden'
  },
  cwBarFill: {
    height: '100%',
    backgroundColor: '#39FF14',
    transition: 'width 0.3s ease'
  },
  cwBarLabel: {
    color: '#6f7f6f',
    fontSize: '0.56rem',
    letterSpacing: '0.5px',
    flex: '1 1 140px'
  },
  cwActions: {
    display: 'flex',
    gap: '5px',
    flexWrap: 'wrap',
    marginLeft: 'auto'
  },
  cwBtn: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '5px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  cwBtnGood: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#00FFFF',
    backgroundColor: '#0c1a1a',
    border: '1px solid #006666',
    borderRadius: '5px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  cwBtnDanger: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    color: '#ff8a8a',
    backgroundColor: '#1a0f0f',
    border: '1px solid #4a2020',
    borderRadius: '5px',
    padding: '5px 9px',
    cursor: 'pointer'
  },

  // submissions
  selectRow: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    padding: '0 14px 10px',
    flexWrap: 'wrap'
  },
  subRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 14px',
    borderBottom: '1px solid #1b1b1b',
    flexWrap: 'wrap'
  },
  subName: {
    flex: '0 0 150px',
    color: '#f5f1dd',
    fontSize: '0.76rem'
  },
  statusChip: {
    flex: '0 0 80px',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  flagChip: {
    cursor: 'help',
    color: '#ff9f43',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    border: '1px solid #7a4a1d',
    borderRadius: '4px',
    padding: '2px 7px',
    backgroundColor: '#1a1208'
  },
  excuseChip: {
    cursor: 'help',
    color: '#f6d365',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    border: '1px dashed #7a5f1d',
    borderRadius: '4px',
    padding: '2px 7px',
    backgroundColor: '#1a1608'
  },
  excuseNote: {
    flex: '1 1 200px',
    minWidth: 0,
    color: '#6f6650',
    fontSize: '0.58rem',
    fontStyle: 'italic',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    cursor: 'help'
  },
  scoreInput: {
    width: '64px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.74rem',
    color: '#fff',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '4px 6px',
    outline: 'none',
    textAlign: 'center'
  },
  miniBtn: {
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '4px',
    padding: '3px 6px',
    cursor: 'pointer'
  },
  miniBtnDone: {
    color: '#39FF14',
    borderColor: '#39FF14'
  }
};
