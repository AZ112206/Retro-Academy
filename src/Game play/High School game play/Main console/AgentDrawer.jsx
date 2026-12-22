// AgentDrawer.jsx — the GLOBAL RETRO-OS side copilot drawer. One shared chat
// history across every screen (CLASSROOM / ATTENDANCE / STUDIO / GRADEBOOK /
// EMAIL / PORTAL / WHITEBOARD). Presentational: input state lives here, the
// log/pending/costs/turns live in the shell (Main console.jsx).

import { useEffect, useRef, useState } from 'react';

const clamp100 = (value) => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));

export default function AgentDrawer({
  open,
  onClose,
  costFor = null,
  log = [],
  pending = false,
  badge = 'AI: OFFLINE',
  bias = 'PLAN',
  onBias,
  costLabel = '',
  onSend,
  onClear,
  footerLine = ''
}) {
  const [input, setInput] = useState('');
  const liveCost = costFor ? costFor(input).label : '';
  const logRef = useRef(null);
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log.length, pending, open]);

  if (!open) return null;
  return (
    <div style={styles.drawer}>
      <div style={styles.head}>
        <span style={styles.headTitle}>&#9673; AGENT · COPILOT</span>
        <span style={styles.badge}>{badge}</span>
        <button style={styles.clear} onClick={onClear}>CLEAR</button>
        <button style={styles.close} onClick={onClose} title="CLOSE THE AGENT DRAWER">✕</button>
      </div>
      <div ref={logRef} className="no-scrollbar" style={styles.log}>
        {log.length === 0 && (
          <div style={styles.empty}>
            {'Ask about your room, roster, schedule, or drafts — I read the live game state and DRAFT for your review. I never press HAND OUT, SEND, or CONFISCATE for you.'}
          </div>
        )}
        {log.map((entry, index) => (
          <div key={index} style={entry.role === 'you' ? styles.you : styles.bot}>
            <span style={styles.role}>{entry.role === 'you' ? 'YOU' : 'AGENT'}</span>
            <span style={{ ...styles.text, ...(entry.error ? styles.error : {}) }}>{entry.text}</span>
            {(entry.chips || []).map((chip, chipIndex) => (
              <span key={chipIndex} style={styles.chip}>{chip}</span>
            ))}
          </div>
        ))}
        {pending && <div style={styles.bot}><span style={styles.thinking}>{'AGENT THINKING...'}</span></div>}
      </div>
      <div style={styles.inputRow}>
        <button
          style={{ ...styles.biasChip, ...(bias === 'PLAN' ? styles.biasActive : {}) }}
          onClick={() => onBias?.('PLAN')}
          title="PLAN = OUTLINE + REVIEW FIRST"
        >PLAN</button>
        <button
          style={{ ...styles.biasChip, ...(bias === 'BUILD' ? styles.biasActive : {}) }}
          onClick={() => onBias?.('BUILD')}
          title="BUILD = DRAFT STRAIGHT INTO STUDIO"
        >BUILD</button>
        <input
          style={styles.input}
          value={input}
          maxLength={240}
          placeholder="Ask the AGENT — it reads your live game state..."
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !pending && input.trim()) {
              onSend?.(input.trim());
              setInput('');
            }
          }}
        />
        <span style={styles.costBadge} title="COST PER PROMPT">{liveCost || costLabel || '-1 EN'}</span>
        <button
          style={styles.send}
          disabled={pending}
          onClick={() => { if (input.trim()) { onSend?.(input.trim()); setInput(''); } }}
        >SEND</button>
      </div>
      {footerLine && <div style={styles.foot}>{footerLine}</div>}
    </div>
  );
}

const styles = {
  drawer: {
    position: 'fixed',
    top: '46px',
    right: '10px',
    bottom: '10px',
    width: '318px',
    zIndex: 120,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#0f130f',
    border: '2px solid #39FF14',
    borderRadius: '10px',
    boxShadow: '0 0 22px rgba(57, 255, 20, 0.3)',
    fontFamily: '"Courier New", Courier, monospace',
    overflow: 'hidden'
  },
  head: { display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 10px', borderBottom: '2px solid #39FF14' },
  headTitle: { color: '#39FF14', fontWeight: 'bold', fontSize: '0.66rem', letterSpacing: '2px' },
  badge: {
    color: '#9acb92',
    fontSize: '0.5rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '3px 8px',
    backgroundColor: '#0c0c0c',
    whiteSpace: 'nowrap'
  },
  clear: {
    marginLeft: 'auto',
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    letterSpacing: '1px',
    color: '#ff5a5a',
    backgroundColor: '#271414',
    border: '1px solid #7a2020',
    borderRadius: '5px',
    padding: '4px 7px',
    cursor: 'pointer'
  },
  close: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    color: '#bbb',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer'
  },
  log: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '10px'
  },
  empty: { color: '#4a5a4a', fontSize: '0.6rem', letterSpacing: '0.4px', lineHeight: 1.6 },
  you: {
    alignSelf: 'flex-end',
    maxWidth: '88%',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    backgroundColor: '#18281c',
    border: '1px solid #2f6f2f',
    borderRadius: '8px 8px 2px 8px',
    padding: '6px 9px'
  },
  bot: {
    alignSelf: 'flex-start',
    maxWidth: '90%',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    backgroundColor: '#101a10',
    border: '1px solid #39FF1444',
    borderRadius: '8px 8px 8px 2px',
    padding: '6px 9px'
  },
  role: { color: '#5e7a5e', fontSize: '0.46rem', fontWeight: 'bold', letterSpacing: '2px' },
  text: { color: '#e8e4d4', fontSize: '0.64rem', lineHeight: 1.5 },
  error: { color: '#ff8a7a', fontWeight: 'bold' },
  chip: {
    alignSelf: 'flex-start',
    color: '#0c0c0c',
    backgroundColor: '#00FFFF',
    borderRadius: '4px',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    padding: '2px 7px'
  },
  thinking: { color: '#f6d365', fontSize: '0.58rem', letterSpacing: '2px' },
  inputRow: { display: 'flex', alignItems: 'center', gap: '5px', padding: '8px', borderTop: '2px solid #243124' },
  biasChip: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#0c0c0c',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '7px 7px',
    cursor: 'pointer'
  },
  biasActive: { color: '#000', backgroundColor: '#39FF14', border: '1px solid #24a10e' },
  input: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '9px 8px',
    outline: 'none'
  },
  costBadge: {
    color: '#f6d365',
    fontSize: '0.46rem',
    fontWeight: 'bold',
    letterSpacing: '0.4px',
    border: '1px solid #5f4d1d',
    borderRadius: '4px',
    padding: '4px 5px',
    whiteSpace: 'nowrap'
  },
  send: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#00FFFF',
    border: 'none',
    borderRadius: '6px',
    padding: '9px 11px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  foot: {
    color: '#5e7a5e',
    fontSize: '0.5rem',
    letterSpacing: '0.4px',
    padding: '6px 10px',
    borderTop: '1px solid #243124',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
};
