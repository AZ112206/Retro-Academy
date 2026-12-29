// Shared Studio UI pieces (chips, stats, inline editor, word bank) + the
// RETRO-OS studio style sheet. Used by VocabListsStudio and BookAssessmentStudio.
import { useState } from 'react';

export function WordBankBox({ terms = [] }) {
  if (!terms.length) return null;
  return (
    <div style={styles.wordBank}>
      <div style={styles.wordBankTitle}>WORD BANK</div>
      <div style={styles.wordBankTerms}>{terms.join('  ·  ')}</div>
    </div>
  );
}

// Click-to-edit inline text (same interaction as StudioTab's paper editor).
export function EditableText({ value, onCommit, style, multiline = false, minWidth = '40px' }) {
  const [draft, setDraft] = useState(null);
  const editing = draft !== null;

  const commit = () => {
    const next = String(draft ?? '').trim();
    setDraft(null);
    if (next && next !== String(value ?? '')) onCommit(next);
  };

  const shared = {
    autoFocus: true,
    value: draft ?? '',
    onFocus: (event) => event.target.select(),
    onChange: (event) => setDraft(event.target.value),
    onBlur: commit,
    style: {
      ...style,
      width: '100%',
      minWidth,
      boxSizing: 'border-box',
      fontFamily: 'inherit',
      fontSize: 'inherit',
      color: '#8a1f1f',
      background: 'rgba(57, 255, 20, 0.09)',
      border: '1px dashed #2f6f2f',
      outline: 'none',
      padding: multiline ? '3px 5px' : '0 4px',
      resize: 'vertical'
    },
    onKeyDown: (event) => {
      if (event.key === 'Enter' && !multiline) commit();
      if (event.key === 'Escape') setDraft(null);
    }
  };

  if (editing && multiline) return <textarea rows={2} {...shared} />;
  if (editing) return <input {...shared} />;
  return (
    <span
      style={{ ...style, cursor: 'text', borderBottom: '1px dotted rgba(40, 40, 40, 0.55)' }}
      title="CLICK TO EDIT"
      onClick={() => setDraft(String(value ?? ''))}
    >
      {value}
    </span>
  );
}

export function Chip({ active = false, disabled = false, onClick, children, title }) {
  return (
    <button
      type="button"
      disabled={disabled}
      title={title}
      style={{
        ...styles.chip,
        ...(active ? styles.chipActive : {}),
        ...(disabled ? styles.chipDisabled : {})
      }}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </button>
  );
}

export function Stat({ label, value, color }) {
  return (
    <div style={styles.statBox}>
      <span style={styles.statLabel}>{label}</span>
      <span style={{ ...styles.statValue, color }}>{value}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Styles — RETRO-OS CRT frame consistent with StudioTab / TextbookView.
// ---------------------------------------------------------------------------

export const studioStyles = {
  root: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010',
    overflow: 'hidden'
  },
  topBar: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '9px 12px',
    backgroundColor: '#131313',
    borderBottom: '2px solid #39FF14'
  },
  backButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '8px 11px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  brandBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1px',
    minWidth: 0
  },
  brandTitle: {
    color: '#39FF14',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    letterSpacing: '2.5px',
    lineHeight: 1.1
  },
  brandSub: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  topField: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    minWidth: 0
  },
  topLabel: {
    color: '#6f8f6f',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1.3px'
  },
  courseSelect: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#f6d365',
    backgroundColor: '#0d130d',
    border: '1px solid #3a4a2a',
    borderRadius: '5px',
    padding: '7px 8px',
    cursor: 'pointer',
    maxWidth: '260px'
  },
  rigorBadge: {
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#0d0d0d',
    whiteSpace: 'nowrap'
  },
  rigorBadgeSm: {
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: '999px',
    padding: '3px 8px',
    backgroundColor: '#0d0d0d',
    whiteSpace: 'nowrap'
  },
  topHint: {
    marginLeft: 'auto',
    color: '#7ca37f',
    fontSize: '0.52rem',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  workspace: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 3fr) minmax(360px, 2.4fr)',
    gap: '12px',
    padding: '12px',
    overflow: 'hidden',
    alignItems: 'stretch'
  },
  leftCol: {
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    overflowY: 'auto',
    paddingRight: '2px'
  },
  rightCol: {
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    overflowY: 'auto',
    paddingRight: '2px'
  },
  panel: {
    flexShrink: 0,
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '12px'
  },
  panelTitleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px'
  },
  panelTitle: {
    color: '#39FF14',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  panelSub: {
    color: '#5e6e5e',
    fontSize: '0.56rem',
    letterSpacing: '0.5px',
    lineHeight: 1.5,
    marginTop: '6px'
  },
  subLabel: {
    color: '#6f7f6f',
    fontSize: '0.56rem',
    letterSpacing: '1.5px',
    marginTop: '10px',
    marginBottom: '5px'
  },
  smallLabel: {
    color: '#6f7f6f',
    fontSize: '0.56rem',
    letterSpacing: '1.2px',
    whiteSpace: 'nowrap'
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    marginTop: '4px'
  },
  chip: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#888',
    backgroundColor: '#111',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#2b2b2b',
    borderRadius: '999px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  chipActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)'
  },
  chipDisabled: {
    color: '#4a4a4a',
    backgroundColor: '#0c0c0c',
    borderColor: '#1f1f1f',
    cursor: 'not-allowed',
    opacity: 0.8
  },
  customTag: {
    color: '#00FFFF',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #006666',
    borderRadius: '999px',
    padding: '5px 9px',
    backgroundColor: '#0c1a1a'
  },
  pullLine: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    marginTop: '10px',
    flexWrap: 'wrap'
  },
  pullHint: {
    color: '#9acb92',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  pullNote: {
    color: '#6f7f6f',
    fontSize: '0.5rem',
    letterSpacing: '0.8px',
    whiteSpace: 'nowrap'
  },
  extraBlankRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    width: '100%',
    marginTop: '6px'
  },
  generateRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '8px'
  },
  generateBtn: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 12px',
    cursor: 'pointer',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)'
  },
  generateMeta: {
    color: '#7a8a8a',
    fontSize: '0.52rem',
    letterSpacing: '0.8px',
    lineHeight: 1.5
  },
  tinyButton: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#f6d365',
    backgroundColor: '#1a1608',
    border: '1px dashed #7a5f1d',
    borderRadius: '5px',
    padding: '4px 8px',
    cursor: 'pointer'
  },
  customBox: {
    marginTop: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '8px',
    border: '1px dashed #2f6f2f',
    borderRadius: '6px',
    backgroundColor: '#0f140f'
  },
  customRow: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center'
  },
  input: {
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f4a2f',
    borderRadius: '5px',
    padding: '6px 8px',
    outline: 'none'
  },
  selectSm: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    color: '#f6d365',
    backgroundColor: '#0d130d',
    border: '1px solid #3a4a2a',
    borderRadius: '5px',
    padding: '6px 6px',
    cursor: 'pointer'
  },
  addWordBtn: {
    alignSelf: 'flex-start',
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 10px',
    cursor: 'pointer'
  },
  customList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  customChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    color: '#9acb92',
    fontSize: '0.56rem',
    backgroundColor: '#121a12',
    border: '1px solid #2f4a2f',
    borderRadius: '999px',
    padding: '2px 7px'
  },
  customRemove: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    color: '#ff8080',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0 1px',
    lineHeight: 1
  },
  sliderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '8px'
  },
  countInput: {
    width: '58px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '6px 6px',
    textAlign: 'center',
    outline: 'none'
  },
  range: {
    flex: 1,
    minWidth: 0,
    accentColor: '#39FF14',
    cursor: 'pointer'
  },
  orderBlock: {
    marginTop: '10px',
    border: '1px dashed #2f6f2f',
    borderRadius: '6px',
    backgroundColor: 'rgba(57, 255, 20, 0.04)',
    padding: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  orderTitle: {
    color: '#9acb92',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginBottom: '2px'
  },
  orderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    padding: '5px 7px',
    backgroundColor: '#141414',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    cursor: 'grab',
    userSelect: 'none'
  },
  orderRowActive: {
    border: '1px solid #39FF14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.25)'
  },
  orderHandle: {
    color: '#666',
    fontSize: '0.78rem',
    lineHeight: 1
  },
  orderIndex: {
    color: '#39FF14',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    minWidth: '16px'
  },
  orderLabel: {
    color: '#ccc',
    fontSize: '0.62rem',
    letterSpacing: '0.8px',
    flex: 1
  },
  orderCount: {
    color: '#888',
    fontSize: '0.56rem',
    whiteSpace: 'nowrap'
  },
  sectionStepper: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
    flexShrink: 0
  },
  stepperBtn: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    lineHeight: 1,
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '4px',
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    padding: 0
  },
  stepperBtnDisabled: {
    backgroundColor: '#333',
    color: '#777',
    cursor: 'not-allowed'
  },
  stepperInput: {
    width: '36px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '3px 2px',
    textAlign: 'center',
    outline: 'none'
  },
  allocRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '4px'
  },
  allocChip: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#9acb92',
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '999px',
    padding: '4px 8px',
    whiteSpace: 'nowrap'
  },
  allocOver: {
    color: '#ff5a5a',
    borderColor: '#7a2020'
  },
  unassignedChip: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#a8b0a8',
    backgroundColor: '#151515',
    border: '1px solid #3a3a3a',
    borderRadius: '999px',
    padding: '4px 8px',
    whiteSpace: 'nowrap'
  },
  allocNote: {
    color: '#5e6e5e',
    fontSize: '0.5rem',
    letterSpacing: '0.5px',
    lineHeight: 1.5,
    marginTop: '2px'
  },
  letterRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '4px'
  },
  availableChip: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#9acb92',
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '999px',
    padding: '4px 8px',
    whiteSpace: 'nowrap'
  },
  tipBox: {
    flexShrink: 0,
    color: '#5e6e5e',
    fontSize: '0.56rem',
    letterSpacing: '0.6px',
    lineHeight: 1.6,
    border: '1px dashed #2b2b2b',
    borderRadius: '6px',
    padding: '8px 10px'
  },
  previewBar: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '8px 10px'
  },
  previewBarTitle: {
    color: '#39FF14',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  previewBarMeta: {
    color: '#5e6e5e',
    fontSize: '0.5rem',
    letterSpacing: '1px',
    fontWeight: 'normal'
  },
  previewBarActions: {
    marginLeft: 'auto',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  actionPrimary: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#00FFFF',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer'
  },
  actionSave: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer'
  },
  actionGhost: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#999',
    backgroundColor: 'transparent',
    border: '1px solid #444',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer'
  },
  actionDisabled: {
    opacity: 0.4,
    cursor: 'not-allowed'
  },
  noticeChip: {
    alignSelf: 'flex-start',
    color: '#39FF14',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '5px 9px',
    backgroundColor: '#0f1a0f'
  },
  telemetryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '6px',
    marginTop: '8px'
  },
  statBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    backgroundColor: '#0d0d0d',
    border: '1px solid #232323',
    borderRadius: '5px',
    padding: '6px'
  },
  statLabel: {
    color: '#6f7f6f',
    fontSize: '0.48rem',
    letterSpacing: '1px'
  },
  statValue: {
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  rosterRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '8px',
    marginBottom: '4px'
  },
  rosterNote: {
    color: '#7a8a8a',
    fontSize: '0.52rem',
    letterSpacing: '0.5px'
  },
  costRow: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: '8px',
    fontSize: '0.58rem',
    letterSpacing: '0.5px',
    marginTop: '4px'
  },
  costLabel: {
    color: '#7a8a8a'
  },
  costValue: {
    color: '#f5f1dd',
    fontWeight: 'bold',
    whiteSpace: 'nowrap'
  },
  wasteTrack: {
    marginTop: '8px',
    height: '8px',
    borderRadius: '999px',
    backgroundColor: '#1b1b1b',
    border: '1px solid #2b2b2b',
    overflow: 'hidden'
  },
  wasteFill: {
    height: '100%',
    borderRadius: '999px',
    transition: 'width 120ms ease'
  },
  wasteTicks: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '4px',
    marginTop: '4px'
  },
  wasteTick: {
    fontSize: '0.42rem',
    letterSpacing: '0.4px',
    textAlign: 'center',
    flex: 1
  },
  pageNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    margin: '8px 0 2px'
  },
  pageNavBtn: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '5px 12px',
    cursor: 'pointer'
  },
  pageNavDisabled: {
    backgroundColor: '#333',
    color: '#777',
    cursor: 'not-allowed'
  },
  pageNavLabel: {
    color: '#39FF14',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px',
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '5px 10px',
    whiteSpace: 'nowrap'
  },
  // --- printed paper interior (colors live on the cream sheet) ---
  paperSheetFixed: {
    width: '100%',
    maxWidth: '820px',
    aspectRatio: '8.5 / 11',
    height: 'auto',
    overflow: 'hidden',
    position: 'relative',
    flexShrink: 0
  },
  paperEmpty: {
    textAlign: 'center',
    fontSize: '0.7rem',
    letterSpacing: '1px',
    padding: '30px 10px',
    color: '#555'
  },
  wordBank: {
    border: '2px solid #1c1c1c',
    borderRadius: '4px',
    backgroundColor: '#ffffff',
    padding: '8px',
    marginTop: '10px',
    marginBottom: '10px'
  },
  wordBankTitle: {
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    borderBottom: '1px solid #1c1c1c',
    paddingBottom: '3px',
    marginBottom: '4px'
  },
  wordBankTerms: {
    fontSize: '0.68rem',
    lineHeight: 1.7,
    wordSpacing: '1px'
  },
  paperSectionHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '8px',
    borderBottom: '2px solid #1c1c1c',
    paddingBottom: '3px',
    marginTop: '14px'
  },
  paperSectionTitle: {
    fontWeight: 'bold',
    fontSize: '0.78rem',
    letterSpacing: '1.5px'
  },
  paperSectionPoints: {
    fontSize: '0.58rem',
    letterSpacing: '1px',
    fontWeight: 'bold'
  },
  paperSectionInstructions: {
    fontSize: '0.62rem',
    fontStyle: 'italic',
    marginTop: '3px',
    lineHeight: 1.5
  },
  wordBlock: {
    marginTop: '10px',
    paddingBottom: '6px',
    borderBottom: '1px dashed rgba(28, 28, 28, 0.25)'
  },
  wordHead: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
    fontSize: '0.8rem'
  },
  itemNo: {
    fontWeight: 'bold',
    flex: '0 0 auto'
  },
  wordTerm: {
    fontWeight: 'bold',
    flex: '0 1 auto',
    minWidth: '60px'
  },
  wordPos: {
    fontStyle: 'italic',
    fontSize: '0.68rem',
    color: '#444'
  },
  wordLine: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    fontSize: '0.7rem',
    lineHeight: 1.55,
    marginTop: '3px'
  },
  wordField: {
    fontWeight: 'bold',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    flex: '0 0 34px',
    paddingTop: '1px'
  },
  wordBody: {
    flex: '1 1 auto',
    minWidth: 0
  },
  blankRow: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '6px',
    marginTop: '4px'
  },
  blankLine: {
    flex: '1 1 auto',
    borderBottom: '1px solid #6a6a6a',
    height: '18px',
    minWidth: '80px'
  },
  answerLine: {
    borderBottom: '1px solid #b9b3a2',
    height: '22px',
    marginTop: '2px'
  },
  matchingGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)',
    gap: '14px',
    marginTop: '8px'
  },
  matchCol: {
    minWidth: 0
  },
  matchColTitle: {
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px',
    borderBottom: '1px solid #1c1c1c',
    paddingBottom: '2px',
    marginBottom: '4px',
    color: '#444'
  },
  matchRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '5px',
    fontSize: '0.7rem',
    lineHeight: 1.6,
    minHeight: '22px'
  },
  matchTerm: {
    flex: '1 1 auto',
    minWidth: 0
  },
  matchBlank: {
    flex: '0 0 auto',
    fontWeight: 'bold',
    letterSpacing: '1px',
    padding: '0 3px'
  },
  matchLetter: {
    fontWeight: 'bold',
    flex: '0 0 18px'
  },
  matchDef: {
    flex: '1 1 auto',
    minWidth: 0
  },
  quizItem: {
    marginTop: '10px'
  },
  quizPromptRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
    fontSize: '0.74rem',
    lineHeight: 1.55
  },
  quizPrompt: {
    flex: '1 1 auto',
    minWidth: 0
  },
  mcList: {
    margin: '4px 0 0 22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  mcOption: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '5px',
    fontSize: '0.68rem',
    lineHeight: 1.55,
    padding: '1px 4px',
    borderRadius: '3px'
  },
  mcLetter: {
    fontWeight: 'bold',
    flex: '0 0 18px'
  },
  mcText: {
    flex: '1 1 auto',
    minWidth: 0
  },
  keyHighlight: {
    backgroundColor: 'rgba(57, 255, 20, 0.28)',
    outline: '1px solid rgba(47, 111, 47, 0.55)'
  },
  keyCheck: {
    color: '#1f6f1f',
    fontWeight: 'bold',
    marginLeft: 'auto'
  },
  keyAnswer: {
    margin: '4px 0 0 22px',
    padding: '4px 7px',
    fontSize: '0.66rem',
    lineHeight: 1.55,
    backgroundColor: 'rgba(57, 255, 20, 0.16)',
    borderLeft: '3px solid #2f6f2f',
    color: '#1c3d1c'
  },
  keyTag: {
    display: 'inline-block',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#f2eddf',
    backgroundColor: '#2f6f2f',
    borderRadius: '3px',
    padding: '1px 5px',
    marginRight: '5px',
    verticalAlign: 'baseline'
  },
  keyAnswerText: {
    marginLeft: '18px',
    fontStyle: 'italic'
  },
  scrapHint: {
    fontSize: '0.6rem',
    fontStyle: 'italic',
    marginTop: '4px',
    letterSpacing: '1px',
    color: '#555'
  }
};

const styles = studioStyles;
