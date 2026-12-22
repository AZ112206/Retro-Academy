// PreviewModal.jsx — shared read-only preview overlay used by Syllabus Maker
// and by every Studio assignment type (handout/doc, HW, quiz/test, slides).
// Same retro frame, CLOSE and PUBLISH buttons across all paper types.

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: '16px'
  },
  shell: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    width: 'min(880px, 100%)',
    maxHeight: '92vh',
    backgroundColor: '#101010',
    border: '2px solid #39FF14',
    borderRadius: '10px',
    boxShadow: '0 0 24px rgba(57,255,20,0.25)',
    overflow: 'hidden',
    fontFamily: '"Courier New", Courier, monospace'
  },
  bar: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '9px 14px',
    backgroundColor: '#131313',
    borderBottom: '2px solid #39FF14'
  },
  barTitle: {
    color: '#39FF14',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  warn: {
    color: '#f6d365',
    fontSize: '0.58rem',
    letterSpacing: '1px'
  },
  barActions: {
    marginLeft: 'auto',
    display: 'flex',
    gap: '8px'
  },
  closeButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '7px 14px',
    cursor: 'pointer'
  },
  publishButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 14px',
    cursor: 'pointer'
  },
  publishDisabled: {
    backgroundColor: '#333',
    color: '#777',
    cursor: 'not-allowed'
  },
  scroll: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    padding: '14px',
    backgroundColor: '#0a0a0a'
  }
};

export default function PreviewModal({
  title,
  warn = null,
  onClose,
  publishLabel = 'PUBLISH',
  publishDisabled = false,
  onPublish = null,
  children
}) {
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.shell} onClick={(event) => event.stopPropagation()}>
        <div style={styles.bar}>
          <span style={styles.barTitle}>{title}</span>
          {warn && <span style={styles.warn}>{warn}</span>}
          <div style={styles.barActions}>
            <button style={styles.closeButton} onClick={onClose}>CLOSE</button>
            {onPublish && (
              <button
                style={{ ...styles.publishButton, ...(publishDisabled ? styles.publishDisabled : {}) }}
                disabled={publishDisabled}
                onClick={onPublish}
              >
                {publishLabel}
              </button>
            )}
          </div>
        </div>
        <div className="no-scrollbar" style={styles.scroll}>
          {children}
        </div>
      </div>
    </div>
  );
}
