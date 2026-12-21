// Main console.jsx — outer retro-OS shell for the Teacher gameplay console.
// Owns shared state (email threads, vitals, clock, colleague pool) so future apps
// (Attendance, Gradebook, Classroom Live, Planner) can plug into the dock without rewrites.

import { useCallback, useMemo, useState } from 'react';
import InboxTab from './components/InboxTab.jsx';
import { generateFacultyRoster } from '../../../../services/staffGenerator.js';
import { buildFallbackEmail, generateColleagueEmail, generateColleagueReply } from './services/emailAIService.js';

const APPS = [
  { key: 'email', label: 'EMAIL', sub: 'Inbox', available: true },
  { key: 'attendance', label: 'ATTENDANCE', sub: 'Rosters', available: false },
  { key: 'gradebook', label: 'GRADEBOOK', sub: 'Grades', available: false },
  { key: 'classroom', label: 'CLASSROOM LIVE', sub: 'Students', available: false },
  { key: 'planner', label: 'PLANNER', sub: 'Schedule', available: false }
];

const INITIAL_STATS = {
  sanity: 70,
  energy: 80,
  adminApproval: 50,
  deptTrust: 50,
  budget: 500
};

const CLOCK = { day: 1, week: 1, quarter: 1, period: 1, periodLabel: 'P1 — Free' };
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

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function MainConsole({ facultyRoster = null, playerAvatar = null, playerDepartment = null, schoolType = null, playerGrade = null, onExit }) {
  const [colleagues] = useState(() => (
    buildColleaguePool({ facultyRoster, playerAvatar, playerDepartment, schoolType, playerGrade })
  ));
  const [activeApp, setActiveApp] = useState('email');
  const [stats, setStats] = useState(INITIAL_STATS);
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
                onClick={() => app.available && setActiveApp(app.key)}
              >
                <span style={styles.dockLabel}>{app.label}</span>
                <span style={styles.dockSub}>
                  {app.available ? 'OPEN' : 'SOON'}
                </span>
                {app.key === 'email' && unreadCount > 0 && (
                  <span style={styles.dockBadge}>{unreadCount}</span>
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
            ) : (
              <div style={styles.appPlaceholder}>APP NOT INSTALLED</div>
            )}
          </div>
        </div>
      </div>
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
    minHeight: '100vh',
    width: '100%',
    backgroundColor: '#0a0a0a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    boxSizing: 'border-box',
    fontFamily: '"Courier New", Courier, monospace'
  },
  osFrame: {
    width: '100%',
    maxWidth: '1280px',
    height: 'calc(100vh - 32px)',
    minHeight: '640px',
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
