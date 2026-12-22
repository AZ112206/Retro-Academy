// scripts/patch-notepad-resize.cjs — px-based resizable NOTEPAD app
const fs = require('fs');

const p = 'src/Game play/High School game play/Main console/Main console.jsx';
let src = fs.readFileSync(p, 'utf8');

const swap = (from, to) => {
  if (!src.includes(from)) throw new Error('anchor missing: ' + from.slice(0, 60));
  src = src.replace(from, to);
};

const BT = String.fromCharCode(96); // backtick
const DQ = String.fromCharCode(34); // double quote

// container back to auto height (the textarea height does the resizing)
swap(
  '<div style={{ ...styles.notepadApp, height: ' + BT + '${notepadFill}%' + BT + ' }}>',
  '<div style={styles.notepadApp}>'
);

// SHRINK button −40px
swap(
  "onClick={() => setNotepadFill((current) => Math.max(30, current - 10))}\n                    title=\"SHRINK THE PAD\"",
  "onClick={() => setNotepadPx((current) => Math.max(160, current - 40))}\n                    title=\"SHRINK THE PAD (−40PX)\""
);

// grip drag → px math (drag up = taller)
swap(
  "const startFill = notepadFill;",
  "const startPx = notepadPx;"
);
swap(
  "setNotepadFill(Math.max(30, Math.min(96, Math.round(startFill + ((startY - moveEvent.clientY) / (window.innerHeight || 800)) * 200))));",
  "setNotepadPx(Math.max(160, Math.min(900, Math.round(startPx + (startY - moveEvent.clientY)))));"
);

// GROW button +40px
swap(
  "onClick={() => setNotepadFill((current) => Math.min(96, current + 10))}\n                    title=\"GROW THE PAD\"",
  "onClick={() => setNotepadPx((current) => Math.min(900, current + 40))}\n                    title=\"GROW THE PAD (+40PX)\""
);

// chip shows px
swap(
  '{`PAD ${notepadFill}%`}</span>',
  '{`PAD ${notepadPx}PX`}</span>'
);

// textarea fixed px height, no rows
swap(
  "style={{ ...styles.notepadAppArea, flex: '" + BT + '${notepadFill} 1 0%' + BT + "' }}",
  "style={{ ...styles.notepadAppArea, flex: 'none', height: notepadPx }}"
);

fs.writeFileSync(p, src);
console.log('notepad px resize ok');
