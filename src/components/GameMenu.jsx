import { useState } from 'react';

// Global pause/menu: three horizontal dots. `inline` places the button in the
// game status bar (top right of the class indicator); otherwise it is fixed.
export default function GameMenu({ onSave, onExit, hasUnsavedChanges = false, inline = false }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('menu'); // 'menu' | 'exitWarning'
  const [savedFlash, setSavedFlash] = useState(false);
  const [settingsNote, setSettingsNote] = useState(false);

  const close = () => {
    setOpen(false);
    setView('menu');
    setSavedFlash(false);
    setSettingsNote(false);
  };

  const handleSave = () => {
    onSave?.();
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2000);
  };

  const handleExitClick = () => {
    if (hasUnsavedChanges) {
      setView('exitWarning');
      return;
    }
    close();
    onExit?.();
  };

  return (
    <>
      <button
        type="button"
        style={inline ? styles.dotsButtonInline : styles.dotsButton}
        title="MENU"
        aria-label="Menu"
        onClick={() => { setOpen(true); setView('menu'); setSavedFlash(false); setSettingsNote(false); }}
      >
        <span style={styles.dot} />
        <span style={styles.dot} />
        <span style={styles.dot} />
      </button>

      {open && (
        <div style={styles.overlay} onClick={close}>
          <div style={styles.panel} onClick={(event) => event.stopPropagation()}>
            {view === 'menu' ? (
              <>
                <div style={styles.heading}>MENU</div>
                <button style={styles.menuButton} onClick={close}>RESUME</button>
                <button style={styles.menuButton} onClick={handleSave}>SAVE GAME</button>
                <button
                  style={styles.menuButton}
                  onClick={() => setSettingsNote(true)}
                >
                  SETTINGS
                </button>
                {settingsNote && (
                  <div style={styles.note}>SETTINGS — NOTHING HERE YET.</div>
                )}
                <button style={{ ...styles.menuButton, ...styles.exitButton }} onClick={handleExitClick}>
                  EXIT GAME
                </button>
                {savedFlash && <div style={styles.savedNote}>GAME SAVED</div>}
              </>
            ) : (
              <>
                <div style={styles.heading}>UNSAVED PROGRESS</div>
                <div style={styles.warningText}>
                  You did not save your game. If you exit now, progress since your last save will be lost.
                </div>
                <button
                  style={styles.menuButton}
                  onClick={() => { onSave?.(); close(); onExit?.(); }}
                >
                  SAVE &amp; EXIT
                </button>
                <button
                  style={{ ...styles.menuButton, ...styles.exitButton }}
                  onClick={() => { close(); onExit?.(); }}
                >
                  EXIT WITHOUT SAVING
                </button>
                <button style={styles.menuButton} onClick={close}>RESUME</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  dotsButtonInline: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    width: '44px',
    height: '30px',
    padding: 0,
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    cursor: 'pointer',
    flexShrink: 0,
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.12)'
  },
  dotsButton: {
    position: 'fixed',
    top: '14px',
    right: '14px',
    zIndex: 180,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    width: '44px',
    height: '34px',
    padding: 0,
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    cursor: 'pointer',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.12)'
  },
  dot: {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    backgroundColor: '#39FF14',
    display: 'block'
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 190,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    padding: '58px 14px 0'
  },
  panel: {
    width: '100%',
    maxWidth: '300px',
    backgroundColor: '#141414',
    border: '2px solid #39FF14',
    borderRadius: '8px',
    padding: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '9px',
    fontFamily: '"Courier New", Courier, monospace',
    boxShadow: '0 0 20px rgba(57, 255, 20, 0.25)'
  },
  heading: {
    color: '#39FF14',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    textAlign: 'center',
    marginBottom: '2px'
  },
  menuButton: {
    fontFamily: 'inherit',
    fontSize: '0.82rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#39FF14',
    backgroundColor: '#1b1f18',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '10px 12px',
    cursor: 'pointer',
    textAlign: 'center'
  },
  exitButton: {
    color: '#ff5a5a',
    backgroundColor: '#271414',
    border: '1px solid #ff5a5a'
  },
  note: {
    color: '#9acb92',
    fontSize: '0.7rem',
    letterSpacing: '1px',
    textAlign: 'center',
    padding: '2px 0'
  },
  savedNote: {
    color: '#00FFFF',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    textAlign: 'center',
    padding: '2px 0'
  },
  warningText: {
    color: '#f5f1dd',
    fontSize: '0.74rem',
    lineHeight: 1.5,
    textAlign: 'center',
    padding: '2px 4px 6px'
  }
};
