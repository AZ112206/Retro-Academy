// InboxTab.jsx — App #1: self-contained retro email client (3-pane).

import { useMemo, useState } from 'react';

const FOLDERS = [
  { key: 'inbox', label: 'Inbox' },
  { key: 'sent', label: 'Sent' },
  { key: 'flagged', label: 'Flagged / Urgent' },
  { key: 'archive', label: 'Archive' },
  { key: 'trash', label: 'Trash' }
];

const SENDER_TABS = [
  { key: 'ALL', label: 'ALL' },
  { key: 'ADMIN', label: 'ADMIN' },
  { key: 'PARENT', label: 'PARENTS' },
  { key: 'STUDENT', label: 'STUDENTS' },
  { key: 'STAFF', label: 'STAFF' },
  { key: 'SUPPORT', label: 'SUPPORT' }
];

// Compact [SENDER] tag shown on each row. Threads always carry senderType now;
// this falls back to a legacy-category mapping for any pre-senderType thread.
const senderTypeOf = (thread) => {
  if (thread?.senderType) return thread.senderType;
  switch (String(thread?.category || '').toLowerCase()) {
    case 'admin': return 'ADMIN';
    case 'department': return 'STAFF';
    case 'counselor': return 'SUPPORT';
    case 'union': return 'SUPPORT';
    case 'parent': return 'PARENT';
    case 'student': return 'STUDENT';
    default: return 'STAFF';
  }
};

const TONE_PRESETS = {
  'Supportive': 'Thanks for flagging this — I want to help make it work. Give me until end of day to sort out the details and I will get back to you.',
  'Strict / By the Book': 'I reviewed the policy and I am doing exactly what the handbook says. Nothing more, nothing less.',
  'Defer to Later': 'Understood. This week is a wall-to-wall mess — let us revisit this next week when things calm down.',
  'Push Back': 'I hear you, but I have to push back. What you are asking for is not in my contract, and I am not taking it on.'
};

export default function InboxTab({
  threads,
  faculty = [],
  students = [],
  onReply,
  onComposeSend,
  onRetry,
  onOpenThread,
  onToggleFlag,
  onToggleArchive,
  onTrashThread,
  onRestoreThread,
  onDeleteThread
}) {
  const [folder, setFolder] = useState('inbox');
  const [senderFilter, setSenderFilter] = useState('ALL');
  const [quickFilter, setQuickFilter] = useState(null); // null | 'unread' | 'urgent'
  const [selectedId, setSelectedId] = useState(threads[0]?.id || null);
  const [draft, setDraft] = useState('');
  const [appliedTone, setAppliedTone] = useState(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeTab, setComposeTab] = useState('faculty');
  const [composeSearch, setComposeSearch] = useState('');
  const [composeRecipient, setComposeRecipient] = useState(null);
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [composeTone, setComposeTone] = useState('Supportive');

  const unreadCount = useMemo(
    () => threads.filter((thread) => thread.unread && !thread.archived && !thread.trashed).length,
    [threads]
  );
  const trashCount = useMemo(
    () => threads.filter((thread) => thread.trashed).length,
    [threads]
  );

  const visibleThreads = useMemo(() => {
    return threads.filter((thread) => {
      if (folder === 'trash') return Boolean(thread.trashed);
      if (thread.trashed) return false;
      if (folder === 'archive' && !thread.archived) return false;
      if (folder !== 'archive' && thread.archived) return false;
      if (folder === 'sent' && !thread.messages.some((m) => m.from === 'player')) return false;
      if (folder === 'flagged' && !(thread.urgency === 'urgent' || thread.flagged)) return false;
      if (senderFilter !== 'ALL' && senderTypeOf(thread) !== senderFilter) return false;
      if (quickFilter === 'unread' && !thread.unread) return false;
      if (quickFilter === 'urgent' && thread.urgency !== 'urgent') return false;
      return true;
    });
  }, [threads, folder, senderFilter, quickFilter]);

  const selected = useMemo(
    () => threads.find((thread) => thread.id === selectedId) || visibleThreads[0] || null,
    [threads, selectedId, visibleThreads]
  );

  const handleSelect = (threadId) => {
    setSelectedId(threadId);
    const thread = threads.find((item) => item.id === threadId);
    if (thread?.unread) onOpenThread?.(threadId);
  };

  const sendReply = () => {
    if (!selected || selected.waiting || !draft.trim()) return;
    const tone = appliedTone || 'Supportive';
    onReply?.(selected.id, draft.trim(), tone);
    setDraft('');
    setAppliedTone(null);
  };

  const applyTone = (tone) => {
    setAppliedTone(tone);
    if (!draft.trim()) setDraft(TONE_PRESETS[tone]);
  };

  const people = composeTab === 'faculty' ? (faculty || []) : (students || []);
  const filtered = composeSearch.trim()
    ? people.filter((person) => `${person.name} ${person.role || ''} ${person.email || ''}`.toLowerCase().includes(composeSearch.trim().toLowerCase()))
    : people;

  const sendCompose = () => {
    if (!composeRecipient || !composeBody.trim()) return;
    onComposeSend?.({ recipient: composeRecipient, subject: composeSubject.trim() || '(no subject)', body: composeBody.trim(), tone: composeTone });
    setComposeOpen(false);
    setComposeRecipient(null);
    setComposeSubject('');
    setComposeBody('');
  };

  return (
    <div style={styles.client}>
      {/* COMPOSE OVERLAY - directory + new message */}
      {composeOpen && (
        <div style={styles.composeOverlay}>
          <div style={styles.composeHeader}>
            <button style={styles.composeBack} onClick={() => { setComposeOpen(false); setComposeRecipient(null); }}>&lt;- BACK</button>
            <div style={styles.composeTitle}>COMPOSE</div>
            <input style={styles.composeSearch} value={composeSearch} placeholder='SEARCH NAME / ROLE / EMAIL...' onChange={(event) => setComposeSearch(event.target.value)} />
          </div>
          <div style={styles.composeTabs}>
            <button style={{ ...styles.composeTab, ...(composeTab === 'faculty' ? styles.composeTabActive : {}) }} onClick={() => { setComposeTab('faculty'); setComposeRecipient(null); }}>FACULTY ({faculty.length})</button>
            <button style={{ ...styles.composeTab, ...(composeTab === 'student' ? styles.composeTabActive : {}) }} onClick={() => { setComposeTab('student'); setComposeRecipient(null); }}>STUDENTS ({students.length})</button>
          </div>
          <div style={styles.composeBody}>
            <div style={styles.composeList}>
              {filtered.map((person) => (
                <button key={person.kind + person.id + person.name} style={{ ...styles.composeRow, ...(composeRecipient?.id === person.id && composeRecipient?.kind === person.kind ? styles.composeRowActive : {}) }} onClick={() => setComposeRecipient(person)}>
                  <div style={styles.composeRowName}>{person.name}</div>
                  <div style={styles.composeRowRole}>{person.role}</div>
                  <div style={styles.composeRowEmail}>{person.email}</div>
                  <div style={styles.composeRowSchedule}>{person.schedule}</div>
                </button>
              ))}
              {filtered.length === 0 && <div style={styles.composeEmpty}>NO MATCHES</div>}
            </div>
            <div style={styles.composeForm}>
              {composeRecipient ? (
                <>
                  <div style={styles.composeRecipient}>
                    <div style={styles.composeRecipientName}>{composeRecipient.name}</div>
                    <div style={styles.composeRecipientMeta}>{composeRecipient.role} | {composeRecipient.email}</div>
                    <div style={styles.composeRecipientSchedule}>{composeRecipient.schedule}</div>
                  </div>
                  <input style={styles.composeSubject} value={composeSubject} placeholder='SUBJECT' onChange={(event) => setComposeSubject(event.target.value)} />
                  <textarea style={styles.composeTextarea} value={composeBody} placeholder='Write your message...' onChange={(event) => setComposeBody(event.target.value)} />
                  <div style={styles.composeToneRow}>
                    {Object.keys(TONE_PRESETS).map((tone) => (
                      <button key={tone} style={{ ...styles.toneChip, ...(composeTone === tone ? styles.toneChipActive : {}) }} onClick={() => { setComposeTone(tone); if (!composeBody.trim()) setComposeBody(TONE_PRESETS[tone]); }}>{tone}</button>
                    ))}
                  </div>
                  <button style={{ ...styles.sendButton, ...(!composeBody.trim() ? styles.sendDisabled : {}) }} disabled={!composeBody.trim()} onClick={sendCompose}>SEND TO {composeRecipient.name.toUpperCase().slice(0, 14)}</button>
                </>
              ) : (
                <div style={styles.composeEmpty}>SELECT A RECIPIENT FROM THE DIRECTORY</div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Left sidebar */}
      <div className="no-scrollbar" style={styles.sidebar}>
        <button style={styles.composeButton} onClick={() => { setComposeOpen(true); setComposeRecipient(null); setComposeSubject(''); setComposeBody(''); }}>[+] COMPOSE</button>
        <div style={styles.sectionLabel}>FOLDERS</div>
        {FOLDERS.map((entry) => (
          <button
            key={entry.key}
            style={{ ...styles.folderButton, ...(folder === entry.key ? styles.folderActive : {}) }}
            onClick={() => { setFolder(entry.key); setAppliedTone(null); }}
          >
            <span>{entry.label}</span>
            {entry.key === 'inbox' && unreadCount > 0 && (
              <span style={styles.folderBadge}>{unreadCount}</span>
            )}
            {entry.key === 'trash' && trashCount > 0 && (
              <span style={styles.folderBadge}>{trashCount}</span>
            )}
          </button>
        ))}

        <div style={{ ...styles.sectionLabel, marginTop: '16px' }}>SENDER</div>
        <div style={styles.tagWrap}>
          {SENDER_TABS.map((tab) => (
            <button
              key={tab.key}
              style={{ ...styles.tag, ...(senderFilter === tab.key ? styles.tagActive : {}) }}
              onClick={() => setSenderFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ ...styles.sectionLabel, marginTop: '16px' }}>QUICK</div>
        <div style={styles.tagWrap}>
          {[
            { key: null, label: 'ALL' },
            { key: 'unread', label: 'UNREAD' },
            { key: 'urgent', label: 'URGENT' }
          ].map((pill) => (
            <button
              key={String(pill.key)}
              style={{ ...styles.quickPill, ...(quickFilter === pill.key ? styles.quickPillActive : {}) }}
              onClick={() => setQuickFilter(pill.key)}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Middle pane: thread list */}
      <div className="no-scrollbar" style={styles.threadList}>
        <div style={styles.paneTitle}>
          {FOLDERS.find((f) => f.key === folder)?.label || 'Inbox'}
          <span style={styles.paneCount}>{visibleThreads.length}</span>
        </div>
        {visibleThreads.map((thread) => (
          <button
            key={thread.id}
            style={{
              ...styles.threadCard,
              ...(selected?.id === thread.id ? styles.threadCardActive : {})
            }}
            onClick={() => handleSelect(thread.id)}
          >
            <div style={styles.threadTop}>
              {thread.unread && <span style={styles.unreadDot} />}
              <span style={styles.senderTag}>[{senderTypeOf(thread)}]</span>
              <span style={styles.senderName}>{thread.senderName}</span>
              {thread.urgency === 'urgent' && <span style={styles.urgentBadge}>&#9679; URGENT</span>}
              {thread.flagged && <span style={styles.flagBadge}>&#9733;</span>}
            </div>
            <div style={styles.threadRoleBadge}>{thread.senderRole}</div>
            <div style={styles.threadSubject}>{thread.subject}</div>
            <div style={styles.threadTs}>{thread.messages[thread.messages.length - 1]?.ts}</div>
          </button>
        ))}
        {visibleThreads.length === 0 && (
          <div style={styles.emptyPane}>
            {folder === 'trash'
              ? 'TRASH IS EMPTY'
              : threads.length === 0
                ? 'INBOX ZERO — EMAILS ARRIVE WHEN GAMEPLAY EARNS THEM.'
                : 'NOTHING HERE'}
          </div>
        )}
      </div>

      {/* Right pane: conversation */}
      <div style={styles.conversation}>
        {!selected ? (
          <div style={styles.emptyPane}>SELECT A THREAD</div>
        ) : (
          <>
            <div style={styles.convHeader}>
              <div>
                <div style={styles.convSender}>{selected.senderName}</div>
                <div style={styles.convRole}>{selected.senderRole}{selected.senderCourse ? ` — ${selected.senderCourse}` : ''}</div>
              </div>
              <div style={styles.convHeaderActions}>
                {selected.trashed ? (
                  <>
                    <button
                      style={styles.headerButton}
                      onClick={() => onRestoreThread?.(selected.id)}
                    >
                      PUT BACK IN INBOX
                    </button>
                    <button
                      style={{ ...styles.headerButton, ...styles.headerButtonDanger }}
                      onClick={() => {
                        if (window.confirm('Permanently delete this email? This cannot be undone.')) {
                          onDeleteThread?.(selected.id);
                        }
                      }}
                    >
                      PERMANENT DELETE
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      style={{ ...styles.headerButton, ...styles.headerButtonDanger }}
                      onClick={() => onTrashThread?.(selected.id)}
                    >
                      DELETE
                    </button>
                    <button
                      style={styles.headerButton}
                      onClick={() => onToggleArchive?.(selected.id)}
                    >
                      {selected.archived ? 'UNARCHIVE' : 'ARCHIVE'}
                    </button>
                    <button
                      style={styles.headerButton}
                      onClick={() => onToggleFlag?.(selected.id)}
                    >
                      {selected.flagged ? '★ FLAGGED' : '☆ FLAG'}
                    </button>
                  </>
                )}
              </div>
            </div>

            <div style={styles.tagChips}>
              <span style={styles.chip}>[{senderTypeOf(selected)}]</span>
              <span style={{ ...styles.chip, ...(selected.urgency === 'urgent' ? styles.chipUrgent : {}) }}>
                {selected.urgency === 'urgent' ? 'URGENT' : selected.urgency === 'low' ? 'LOW' : 'NORMAL'}
              </span>
              {selected.resolved && <span style={styles.chipResolved}>RESOLVED &#10003;</span>}
            </div>

            <div className="no-scrollbar" style={styles.messages}>
              <div style={styles.convSubject}>RE: {selected.subject}</div>
              {selected.messages.map((message, index) => (
                <div key={index}>
                  <div style={message.from === 'player' ? styles.bubblePlayer : styles.bubbleThem}>
                    <div style={message.from === 'player' ? styles.bubbleMetaPlayer : styles.bubbleMetaThem}>
                      {message.from === 'player' ? `YOU${message.tone ? ` · ${message.tone}` : ''}` : selected.senderName}
                      <span style={styles.bubbleTs}>{message.ts}</span>
                    </div>
                    <div style={styles.bubbleBody}>{message.body}</div>
                    {message.meterDelta && <MeterDeltaStrip delta={message.meterDelta} sentiment={message.sentiment} />}
                    {message.resolvedThread && <div style={styles.resolvedStrip}>THREAD RESOLVED &#10003;</div>}
                  </div>
                </div>
              ))}
              {selected.waiting && (
                <div style={styles.waiting}>
                  <span style={styles.waitingDot}>&#9679;</span> Waiting for {selected.senderName} to reply...
                </div>
              )}
            </div>

            {selected.error && (
              <div style={styles.errorBanner}>
                <span>{selected.error.message}</span>
                <button style={styles.retryButton} onClick={() => onRetry?.(selected.id)}>RETRY</button>
              </div>
            )}

            <div style={styles.composer}>
              <div style={styles.toneRow}>
                {Object.keys(TONE_PRESETS).map((tone) => (
                  <button
                    key={tone}
                    style={{ ...styles.toneChip, ...(appliedTone === tone ? styles.toneChipActive : {}) }}
                    onClick={() => applyTone(tone)}
                  >
                    {tone}
                  </button>
                ))}
              </div>
              <textarea
                style={styles.composerInput}
                value={draft}
                placeholder="Type your reply..."
                onChange={(event) => setDraft(event.target.value)}
                disabled={selected.waiting}
              />
              <button
                style={{
                  ...styles.sendButton,
                  ...(selected.waiting || !draft.trim() ? styles.sendDisabled : {})
                }}
                disabled={selected.waiting || !draft.trim()}
                onClick={sendReply}
              >
                {selected.waiting ? `WAITING FOR ${selected.senderName.toUpperCase()}...` : `SEND REPLY${appliedTone ? ` (${appliedTone})` : ''}`}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const METER_LABELS = [
  ['admin', 'ADMIN'],
  ['dept', 'DEPT'],
  ['sanity', 'SANITY'],
  ['morale', 'MORALE'],
  ['trust', 'TRUST']
];

function MeterDeltaStrip({ delta, sentiment }) {
  const deltas = METER_LABELS
    .map(([key, label]) => {
      const value = delta?.[key] || 0;
      if (!value) return null;
      return `${label} ${value > 0 ? '+' : ''}${value}`;
    })
    .filter(Boolean);
  if (!deltas.length && !sentiment) return null;

  const sentimentLabel = sentiment === 'positive' ? 'WARM RESPONSE' : sentiment === 'negative' ? 'COLD RESPONSE' : 'NEUTRAL';
  return (
    <div style={styles.effectsStrip}>
      <span style={styles.effectsSentiment}>{sentimentLabel}</span>
      {deltas.map((delta) => (
        <span
          key={delta}
          style={{ ...styles.effectChip, ...(delta.includes('-') ? styles.effectNegative : {}) }}
        >
          {delta}
        </span>
      ))}
    </div>
  );
}

const styles = {
  client: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010'
  },
  sidebar: {
    width: '190px',
    flexShrink: 0,
    overflowY: 'auto',
    padding: '14px 10px',
    backgroundColor: '#0e0e0e',
    borderRight: '2px solid #252525',
    display: 'flex',
    flexDirection: 'column'
  },
  sectionLabel: {
    color: '#5e5e5e',
    fontSize: '0.62rem',
    letterSpacing: '2px',
    margin: '0 0 6px 4px'
  },
  folderButton: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontFamily: 'inherit',
    textAlign: 'left',
    color: '#9acb92',
    fontSize: '0.8rem',
    letterSpacing: '0.5px',
    backgroundColor: 'transparent',
    border: '1px solid transparent',
    borderRadius: '6px',
    padding: '8px 10px',
    cursor: 'pointer'
  },
  folderActive: {
    border: '1px solid #39FF14',
    backgroundColor: '#141a14',
    color: '#39FF14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.15)'
  },
  folderBadge: {
    backgroundColor: '#ff5a5a',
    color: '#fff',
    borderRadius: '999px',
    minWidth: '18px',
    textAlign: 'center',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    padding: '1px 5px'
  },
  tagWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  tag: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    letterSpacing: '0.5px',
    color: '#888',
    backgroundColor: '#141414',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '4px 9px',
    cursor: 'pointer'
  },
  tagActive: {
    color: '#00FFFF',
    borderColor: '#006666',
    backgroundColor: '#0c1a1a'
  },
  threadList: {
    width: '270px',
    flexShrink: 0,
    overflowY: 'auto',
    borderRight: '2px solid #252525',
    backgroundColor: '#111'
  },
  paneTitle: {
    position: 'sticky',
    top: 0,
    backgroundColor: '#111',
    color: '#39FF14',
    fontSize: '0.7rem',
    letterSpacing: '2px',
    padding: '10px 12px',
    borderBottom: '1px solid #222',
    zIndex: 1
  },
  paneCount: {
    float: 'right',
    color: '#555'
  },
  threadCard: {
    width: '100%',
    textAlign: 'left',
    fontFamily: 'inherit',
    backgroundColor: 'transparent',
    color: '#bbb',
    border: 'none',
    borderBottom: '1px solid #1d1d1d',
    padding: '10px 12px',
    cursor: 'pointer',
    display: 'block'
  },
  threadCardActive: {
    backgroundColor: '#161f16'
  },
  threadTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px'
  },
  unreadDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#39FF14',
    boxShadow: '0 0 6px #39FF14',
    flexShrink: 0
  },
  senderName: {
    color: '#f5f1dd',
    fontSize: '0.82rem',
    fontWeight: 'bold'
  },
  senderTag: {
    color: '#00FFFF',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    flexShrink: 0
  },
  quickPill: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    letterSpacing: '0.5px',
    color: '#888',
    backgroundColor: '#141414',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '4px 9px',
    cursor: 'pointer'
  },
  quickPillActive: {
    color: '#f6d365',
    borderColor: '#7a5a1d',
    backgroundColor: '#1a140c'
  },
  errorBanner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    padding: '10px 16px',
    borderTop: '1px solid #6f2f2f',
    backgroundColor: '#160d0d',
    color: '#ff9f9f',
    fontSize: '0.72rem',
    letterSpacing: '0.5px'
  },
  retryButton: {
    fontFamily: 'inherit',
    fontWeight: 'bold',
    letterSpacing: '1px',
    fontSize: '0.68rem',
    color: '#000',
    backgroundColor: '#ff9f43',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 14px',
    cursor: 'pointer'
  },
  urgentBadge: {
    color: '#ff9f43',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    border: '1px solid #7a4a1d',
    borderRadius: '4px',
    padding: '1px 5px'
  },
  flagBadge: {
    color: '#f6d365',
    fontSize: '0.8rem'
  },
  threadRoleBadge: {
    color: '#6f7f6f',
    fontSize: '0.62rem',
    letterSpacing: '0.5px',
    margin: '3px 0'
  },
  threadSubject: {
    color: '#bbb',
    fontSize: '0.76rem',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    whiteSpace: 'nowrap'
  },
  threadTs: {
    color: '#555',
    fontSize: '0.62rem',
    marginTop: '2px'
  },
  emptyPane: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#333',
    letterSpacing: '2px',
    fontSize: '0.9rem'
  },
  conversation: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column'
  },
  convHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    borderBottom: '2px solid #252525',
    backgroundColor: '#131313'
  },
  convSender: {
    color: '#f5f1dd',
    fontWeight: 'bold',
    fontSize: '0.95rem'
  },
  convRole: {
    color: '#777',
    fontSize: '0.68rem',
    letterSpacing: '0.5px'
  },
  convHeaderActions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: '8px'
  },
  headerButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '6px 10px',
    cursor: 'pointer'
  },
  headerButtonDanger: {
    color: '#ff9f9f',
    backgroundColor: '#140c0c',
    border: '1px solid #6f2f2f'
  },
  tagChips: {
    display: 'flex',
    gap: '6px',
    padding: '8px 16px',
    borderBottom: '1px solid #1e1e1e',
    backgroundColor: '#0f0f0f'
  },
  chip: {
    color: '#8a8a8a',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '3px 9px',
    backgroundColor: '#141414'
  },
  chipUrgent: {
    color: '#ff9f43',
    borderColor: '#7a4a1d'
  },
  chipResolved: {
    color: '#39FF14',
    borderColor: '#2f6f2f'
  },
  messages: {
    flex: 1,
    overflowY: 'auto',
    padding: '14px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    backgroundColor: '#0d0d0d'
  },
  convSubject: {
    color: '#f6d365',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  bubbleThem: {
    alignSelf: 'flex-start',
    maxWidth: '85%',
    backgroundColor: '#151a15',
    border: '1px solid #2f4a2f',
    borderRadius: '10px 10px 10px 2px',
    padding: '10px 12px'
  },
  bubblePlayer: {
    alignSelf: 'flex-end',
    maxWidth: '85%',
    backgroundColor: '#141a1f',
    border: '1px solid #1d4a55',
    borderRadius: '10px 10px 2px 10px',
    padding: '10px 12px'
  },
  bubbleMetaThem: {
    color: '#39FF14',
    fontSize: '0.66rem',
    letterSpacing: '1px',
    marginBottom: '5px'
  },
  bubbleMetaPlayer: {
    color: '#00FFFF',
    fontSize: '0.66rem',
    letterSpacing: '1px',
    marginBottom: '5px',
    textAlign: 'right'
  },
  bubbleTs: {
    color: '#555',
    marginLeft: '8px'
  },
  bubbleBody: {
    color: '#ddd',
    fontSize: '0.82rem',
    lineHeight: 1.55,
    whiteSpace: 'pre-wrap'
  },
  effectsStrip: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    alignItems: 'center',
    marginTop: '8px'
  },
  effectsSentiment: {
    color: '#666',
    fontSize: '0.6rem',
    letterSpacing: '1px'
  },
  effectChip: {
    color: '#9acb92',
    fontSize: '0.66rem',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '2px 7px',
    backgroundColor: '#0f140f'
  },
  effectNegative: {
    color: '#ff9f9f',
    borderColor: '#6f2f2f',
    backgroundColor: '#140c0c'
  },
  resolvedStrip: {
    marginTop: '6px',
    color: '#39FF14',
    fontSize: '0.64rem',
    letterSpacing: '1px'
  },
  waiting: {
    alignSelf: 'flex-start',
    color: '#f6d365',
    fontSize: '0.72rem',
    letterSpacing: '2px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 0'
  },
  waitingDot: {
    animation: 'blink 1s steps(2, start) infinite',
    color: '#f6d365'
  },
  composer: {
    borderTop: '2px solid #252525',
    backgroundColor: '#131313',
    padding: '10px 16px 14px'
  },
  toneRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '8px'
  },
  toneChip: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    letterSpacing: '0.5px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '999px',
    padding: '4px 10px',
    cursor: 'pointer'
  },
  toneChipActive: {
    color: '#39FF14',
    borderColor: '#39FF14',
    backgroundColor: '#141a14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.2)'
  },
  composerInput: {
    width: '100%',
    boxSizing: 'border-box',
    minHeight: '64px',
    resize: 'vertical',
    backgroundColor: '#0d0d0d',
    color: '#f5f1dd',
    border: '1px solid #2b2b2b',
    borderRadius: '8px',
    padding: '10px 12px',
    fontFamily: 'inherit',
    fontSize: '0.82rem',
    lineHeight: 1.5
  },
  sendButton: {
    marginTop: '8px',
    fontFamily: 'inherit',
    fontWeight: 'bold',
    letterSpacing: '1px',
    fontSize: '0.76rem',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 20px',
    cursor: 'pointer',
    boxShadow: '0 3px #24a10e',
    float: 'right'
  },
  sendDisabled: {
    backgroundColor: '#333',
    color: '#777',
    boxShadow: 'none',
    cursor: 'not-allowed'
  },
  composeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 20,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#101010'
  },
  composeButton: {
    fontFamily: 'inherit',
    fontWeight: 'bold',
    letterSpacing: '1px',
    fontSize: '0.8rem',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 12px',
    margin: '0 0 14px 0',
    cursor: 'pointer',
    boxShadow: '0 3px #24a10e'
  },
  composeHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 12px',
    borderBottom: '2px solid #252525',
    backgroundColor: '#131313'
  },
  composeBack: {
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '6px 10px',
    cursor: 'pointer'
  },
  composeTitle: {
    color: '#39FF14',
    fontWeight: 'bold',
    fontSize: '0.85rem',
    letterSpacing: '2px'
  },
  composeSearch: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#0d0d0d',
    color: '#f5f1dd',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '8px 10px',
    fontFamily: 'inherit',
    fontSize: '0.78rem'
  },
  composeTabs: {
    display: 'flex',
    gap: '6px',
    padding: '8px 12px',
    borderBottom: '1px solid #1e1e1e',
    backgroundColor: '#0f0f0f'
  },
  composeTab: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    letterSpacing: '1px',
    color: '#888',
    backgroundColor: '#141414',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '5px 12px',
    cursor: 'pointer'
  },
  composeTabActive: {
    color: '#00FFFF',
    borderColor: '#006666',
    backgroundColor: '#0c1a1a'
  },
  composeBody: {
    flex: 1,
    minHeight: 0,
    display: 'flex'
  },
  composeList: {
    width: '320px',
    flexShrink: 0,
    overflowY: 'auto',
    borderRight: '2px solid #252525',
    backgroundColor: '#111'
  },
  composeRow: {
    width: '100%',
    textAlign: 'left',
    fontFamily: 'inherit',
    backgroundColor: 'transparent',
    color: '#bbb',
    border: 'none',
    borderBottom: '1px solid #1d1d1d',
    padding: '10px 12px',
    cursor: 'pointer',
    display: 'block'
  },
  composeRowActive: {
    backgroundColor: '#161f16'
  },
  composeRowName: {
    color: '#f5f1dd',
    fontSize: '0.82rem',
    fontWeight: 'bold'
  },
  composeRowRole: {
    color: '#6f7f6f',
    fontSize: '0.62rem',
    letterSpacing: '0.5px',
    margin: '3px 0'
  },
  composeRowEmail: {
    color: '#00FFFF',
    fontSize: '0.66rem',
    margin: '2px 0'
  },
  composeRowSchedule: {
    color: '#9acb92',
    fontSize: '0.62rem',
    marginTop: '3px'
  },
  composeForm: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '14px 16px',
    backgroundColor: '#0d0d0d'
  },
  composeRecipient: {
    padding: '10px 12px',
    borderBottom: '1px solid #252525',
    backgroundColor: '#131313',
    borderRadius: '6px'
  },
  composeRecipientName: {
    color: '#f5f1dd',
    fontWeight: 'bold',
    fontSize: '0.95rem'
  },
  composeRecipientMeta: {
    color: '#777',
    fontSize: '0.68rem',
    letterSpacing: '0.5px',
    marginTop: '3px'
  },
  composeRecipientSchedule: {
    color: '#9acb92',
    fontSize: '0.66rem',
    marginTop: '4px'
  },
  composeSubject: {
    width: '100%',
    boxSizing: 'border-box',
    backgroundColor: '#0d0d0d',
    color: '#f5f1dd',
    border: '1px solid #2b2b2b',
    borderRadius: '8px',
    padding: '10px 12px',
    fontFamily: 'inherit',
    fontSize: '0.82rem'
  },
  composeTextarea: {
    width: '100%',
    boxSizing: 'border-box',
    minHeight: '120px',
    resize: 'vertical',
    backgroundColor: '#0d0d0d',
    color: '#f5f1dd',
    border: '1px solid #2b2b2b',
    borderRadius: '8px',
    padding: '10px 12px',
    fontFamily: 'inherit',
    fontSize: '0.82rem',
    lineHeight: 1.5
  },
  composeToneRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  composeEmpty: {
    color: '#333',
    letterSpacing: '2px',
    fontSize: '0.9rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  }
};
