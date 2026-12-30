// detailedFigures.js — detailed CRT-style diagrams for Biology [Standard] Units 1-4
// and all Biology [Advanced] units. Uses the same neon-green RETRO-OS look as figures.js.

const CRT = {
  green: '#39ff14',
  greenDim: '#1f6f1f',
  cyan: '#00ffff',
  amber: '#f6d365',
  red: '#ff5a5a',
  bg: '#050b05',
  panel: '#0a140a',
  muted: '#7f9f7f'
};
const FONT = 'Courier New, Courier, monospace';

const esc = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const label = (x, y, text, {
  fill = CRT.green,
  size = 9,
  anchor = 'start',
  weight = 'bold',
  opacity = 1
} = {}) => `<text x="${x}" y="${y}" fill="${fill}" fill-opacity="${opacity}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(text)}</text>`;

function arrow(x1, y1, x2, y2, color = CRT.green, width = 2.2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const head = 8;
  const half = 3.5;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const pts = [
    `${x2.toFixed(1)},${y2.toFixed(1)}`,
    `${(bx + px * half).toFixed(1)},${(by + py * half).toFixed(1)}`,
    `${(bx - px * half).toFixed(1)},${(by - py * half).toFixed(1)}`
  ].join(' ');
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><polygon points="${pts}" fill="${color}"/>`;
}

function frame(title, body, viewBox = '0 0 360 200') {
  const [, , w, h] = viewBox.split(' ').map(Number);
  const grid = [];
  for (let x = 20; x < w; x += 20) grid.push(`<line x1="${x}" y1="6" x2="${x}" y2="${h - 6}" stroke="${CRT.green}" stroke-opacity="0.06" stroke-width="1"/>`);
  for (let y = 20; y < h; y += 20) grid.push(`<line x1="6" y1="${y}" x2="${w - 6}" y2="${y}" stroke="${CRT.green}" stroke-opacity="0.06" stroke-width="1"/>`);
  const scan = [];
  for (let y = 3; y < h; y += 4) scan.push(`<line x1="2" y1="${y}" x2="${w - 2}" y2="${y}" stroke="#000" stroke-opacity="0.12" stroke-width="1"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(title)}" style="width:100%;height:auto;display:block;background:${CRT.bg};border-radius:6px"><title>${esc(title)}</title><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="7" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>${grid.join('')}${body}${scan.join('')}</svg>`;
}

// Reusable card with a heading and short detail lines, scaled to fit short cards.
function panel(x, y, w, h, title, lines = [], color = CRT.green) {
  const rect = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${color}" fill-opacity="0.05" stroke="${color}" stroke-width="1.5"/>`;
  if (h < 22) {
    return rect + label(x + 5, y + h / 2 + 2, `${title}: ${lines.join(' · ')}`, { fill: CRT.muted, size: 5.8, weight: 'normal' });
  }
  if (h < 30) {
    return rect + label(x + 6, y + 9, title, { fill: color, size: 6.6 }) + label(x + 6, y + 19, lines.join(' · '), { fill: CRT.muted, size: 5.8, weight: 'normal' });
  }
  const step = Math.max(8, Math.min(13, (h - 28) / Math.max(1, lines.length)));
  const startY = y + Math.min(32, 16 + step);
  const head = label(x + w / 2, y + (h < 44 ? 13 : 16), title, { fill: color, size: h < 44 ? 7.2 : 8.2, anchor: 'middle' });
  const body = lines.map((t, i) => label(x + 8, startY + i * step, t, { fill: CRT.muted, size: h < 44 ? 6.2 : 6.9, weight: 'normal' })).join('');
  return rect + head + body;
}

// Compact centered process node.
function node(x, y, w, h, text, color = CRT.cyan, sub = '') {
  const main = label(x + w / 2, y + h / 2 + (sub ? -2 : 3), text, { fill: color, size: 7.5, anchor: 'middle' });
  const extra = sub ? label(x + w / 2, y + h / 2 + 10, sub, { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }) : '';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-width="1.6"/>${main}${extra}`;
}

function footer(text, y = 190) {
  return label(180, y, text, { fill: CRT.muted, size: 7.1, anchor: 'middle', weight: 'normal' });
}

function heading(text, size = 8.5) {
  return label(180, 20, text, { fill: CRT.green, size, anchor: 'middle' });
}

// Simple labelled bar chart.
function bars(x, y, w, h, values, names, colors = []) {
  const max = Math.max(...values, 1);
  const gap = w / values.length;
  const out = [`<line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + h}" stroke="${CRT.green}" stroke-width="1.4"/>`];
  values.forEach((v, i) => {
    const bh = Math.max(2, (v / max) * (h - 12));
    const bx = x + gap * i + gap * 0.2;
    const bw = gap * 0.6;
    const c = colors[i % colors.length] || CRT.cyan;
    out.push(`<rect x="${bx.toFixed(1)}" y="${(y + h - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="1.4"/>`);
    out.push(label((bx + bw / 2).toFixed(1), y + h + 11, names[i], { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }));
  });
  return out.join('');
}

export const DETAILED_FIGURES = {};
function figStdSciMethod() {
  const body = [
    heading('SCIENTIFIC METHOD: TEST ONE VARIABLE AT A TIME'),
    ...['OBSERVE\nASK', 'HYPOTHESIS', 'EXPERIMENT', 'COLLECT\nDATA', 'ANALYZE\nRESULTS', 'CONCLUSION'].map((t, i) => {
      const x = 16 + i * 57;
      const [a, b] = t.split('\n');
      return node(x, 38, 46, 44, a, i === 1 ? CRT.amber : CRT.cyan, b || '') + (i < 5 ? arrow(x + 46, 60, x + 57, 60, CRT.green, 1.7) : '');
    }),
    panel(16, 96, 104, 78, 'VARIABLES', ['Independent: changed', 'Dependent: measured', 'Constants: kept same', 'Control: baseline'], CRT.cyan),
    panel(128, 96, 104, 78, 'GOOD DESIGN', ['One factor changed', 'Repeated trials', 'Measurable data', 'Compare to control'], CRT.green),
    panel(240, 96, 104, 78, 'DATA TYPES', ['Quantitative: numbers', 'Qualitative: words', 'Observation: direct', 'Inference: reasoned'], CRT.amber),
    footer('OBSERVATION -> HYPOTHESIS -> CONTROLLED TEST -> EVIDENCE-BASED CONCLUSION')
  ].join('');
  return { title: 'Scientific Method Cycle', caption: 'Controlled experiment flow from question and hypothesis to data analysis and conclusion, with variables and control group.', render: () => frame('Scientific method cycle', body) };
}

function figStdMicroscope() {
  const body = [
    heading('COMPOUND LIGHT MICROSCOPE: PARTS AND MAGNIFICATION'),
    label(40, 42, 'EYEPIECE 10x', { fill: CRT.cyan, size: 7.2 }),
    `<rect x="88" y="40" width="34" height="16" rx="4" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    `<rect x="98" y="56" width="14" height="50" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.8"/>`,
    `<circle cx="105" cy="64" r="5" fill="none" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<circle cx="105" cy="88" r="7" fill="none" stroke="${CRT.amber}" stroke-width="1.5"/>`,
    label(126, 92, 'OBJECTIVE LENS', { fill: CRT.amber, size: 7 }),
    `<rect x="66" y="112" width="78" height="8" rx="2" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.5"/>`,
    label(30, 119, 'STAGE', { fill: CRT.green, size: 7 }),
    `<rect x="98" y="120" width="14" height="40" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.8"/>`,
    `<circle cx="72" cy="136" r="8" fill="none" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    `<circle cx="138" cy="136" r="8" fill="none" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(42, 154, 'COARSE', { fill: CRT.cyan, size: 6.6 }),
    label(122, 154, 'FINE', { fill: CRT.amber, size: 6.6 }),
    `<rect x="104" y="160" width="2" height="22" stroke="${CRT.green}" stroke-width="2"/>`,
    `<path d="M 82 182 Q 105 170 128 182" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    label(58, 174, 'DIAPHRAGM', { fill: CRT.muted, size: 6.6, weight: 'normal' }),
    panel(176, 38, 86, 70, 'MAGNIFICATION', ['M_total = ocular x objective', '10x x 40x = 400x', 'Low power: 4x objective', 'High power: 40x objective'], CRT.cyan),
    panel(266, 38, 78, 70, 'FOCUS ORDER', ['Start on low power', 'Coarse adjustment', 'Then fine adjustment', 'Never coarse at high power'], CRT.amber),
    panel(176, 118, 168, 56, 'RESOLUTION AND LIGHT', ['Resolution: separate two close points', 'Diaphragm controls light reaching specimen', 'Wet mount: specimen + water + coverslip'], CRT.green),
    footer('TOTAL MAGNIFICATION = OCULAR x OBJECTIVE · DETAIL DEPENDS ON RESOLUTION')
  ].join('');
  return { title: 'Microscope Parts and Magnification', caption: 'Microscope parts with magnification calculation, focus order, diaphragm, and resolution notes.', render: () => frame('Microscope parts and magnification', body) };
}

function figStdWaterPolarity() {
  const body = [
    heading('WATER POLARITY, HYDROGEN BONDS AND THE pH SCALE'),
    `<circle cx="86" cy="62" r="17" fill="${CRT.cyan}" fill-opacity="0.18" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(86, 66, 'O', { fill: CRT.cyan, size: 11, anchor: 'middle' }),
    label(58, 46, 'partial -', { fill: CRT.cyan, size: 6.5 }),
    `<circle cx="58" cy="84" r="10" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="2"/>`,
    label(58, 88, 'H', { fill: CRT.green, size: 9, anchor: 'middle' }),
    `<circle cx="114" cy="84" r="10" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="2"/>`,
    label(114, 88, 'H', { fill: CRT.green, size: 9, anchor: 'middle' }),
    label(120, 66, 'partial +', { fill: CRT.green, size: 6.5 }),
    `<line x1="52" y1="94" x2="38" y2="104" stroke="${CRT.cyan}" stroke-width="1.5" stroke-dasharray="3 3"/>`,
    label(18, 116, 'H-BOND', { fill: CRT.muted, size: 6.5, weight: 'normal' }),
    panel(148, 34, 92, 86, 'WATER PROPERTIES', ['Cohesion: water to water', 'Adhesion: water to surface', 'High specific heat', 'Capillary action'], CRT.green),
    panel(248, 34, 96, 86, 'WHY IT MATTERS', ['Polar solvent in cells', 'Stable temperature', 'Surface tension', 'Transports water in plants'], CRT.cyan),
    label(180, 138, 'pH SCALE 0 - 14', { fill: CRT.amber, size: 8.6, anchor: 'middle' }),
    `<rect x="34" y="148" width="292" height="16" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<rect x="34" y="148" width="110" height="16" rx="4" fill="${CRT.red}" fill-opacity="0.28"/>`,
    `<rect x="180" y="148" width="50" height="16" fill="${CRT.green}" fill-opacity="0.25"/>`,
    `<rect x="230" y="148" width="96" height="16" rx="4" fill="${CRT.cyan}" fill-opacity="0.2"/>`,
    label(48, 160, 'ACID 0-6', { fill: CRT.red, size: 7 }),
    label(180, 160, '7 NEUTRAL', { fill: CRT.green, size: 7, anchor: 'middle' }),
    label(300, 160, 'BASE 8-14', { fill: CRT.cyan, size: 7, anchor: 'end' }),
    footer('pH = -log[H+] · BUFFERS RESIST pH CHANGE · ACIDS RELEASE H+ · BASES ACCEPT H+')
  ].join('');
  return { title: 'Water Polarity and pH Scale', caption: 'Polar water molecule with hydrogen bonding, water properties, and pH scale from acid to base with buffer note.', render: () => frame('Water polarity and pH scale', body) };
}

function figStdBbiomolecules() {
  const body = [
    heading('FOUR BIOMOLECULES: MONOMER, POLYMER AND FUNCTION'),
    panel(14, 34, 78, 94, 'CARBOHYDRATES', ['Monomer: monosaccharide', 'Polymer: polysaccharide', 'Quick energy', 'Starch, glycogen, cellulose'], CRT.amber),
    panel(97, 34, 78, 94, 'LIPIDS', ['Building blocks: fatty acids', 'Fats and oils', 'Long-term energy', 'Cell membranes'], CRT.cyan),
    panel(180, 34, 78, 94, 'PROTEINS', ['Monomer: amino acid', 'Chain: polypeptide', 'Structure and enzymes', 'Many folded shapes'], CRT.green),
    panel(263, 34, 82, 94, 'NUCLEIC ACIDS', ['Monomer: nucleotide', 'DNA and RNA', 'Store genetic code', 'Direct protein building'], CRT.red),
    node(28, 144, 120, 30, 'DEHYDRATION SYNTHESIS', CRT.green, 'removes water to join monomers'),
    arrow(148, 159, 194, 159, CRT.green, 2),
    node(198, 144, 134, 30, 'HYDROLYSIS', CRT.amber, 'adds water to split polymers'),
    footer('MONOMERS JOIN BY REMOVING WATER · POLYMERS BREAK BY ADDING WATER')
  ].join('');
  return { title: 'Four Biomolecules', caption: 'Carbohydrates, lipids, proteins, and nucleic acids with monomers, polymers, functions, and dehydration/hydrolysis reactions.', render: () => frame('Four biomolecules overview', body) };
}

function figStdProkEuk() {
  const body = [
    heading('PROKARYOTIC CELL vs. EUKARYOTIC CELL'),
    `<rect x="18" y="40" width="146" height="110" rx="26" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="2.4"/>`,
    label(91, 58, 'PROKARYOTE', { fill: CRT.cyan, size: 8.6, anchor: 'middle' }),
    `<path d="M 58 96 Q 72 76 88 96 Q 102 112 120 90" fill="none" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(91, 126, 'NUCLEOID DNA (no nucleus)', { fill: CRT.amber, size: 6.7, anchor: 'middle' }),
    `<path d="M 156 120 Q 176 112 170 130 Q 164 142 184 140" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(168, 156, 'FLAGELLUM', { fill: CRT.cyan, size: 6.5, anchor: 'middle' }),
    ...[[46,78],[128,68],[74,132],[126,114]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${CRT.green}"/>`),
    `<rect x="196" y="40" width="146" height="110" rx="34" fill="${CRT.cyan}" fill-opacity="0.05" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    label(269, 58, 'EUKARYOTE', { fill: CRT.amber, size: 8.6, anchor: 'middle' }),
    `<circle cx="242" cy="92" r="20" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    label(242, 96, 'NUCLEUS', { fill: CRT.amber, size: 6.7, anchor: 'middle' }),
    ...[[300,74],[318,100],[292,126],[316,130],[276,136]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.5" fill="${i % 2 ? CRT.red : CRT.green}" fill-opacity="0.35" stroke="${i % 2 ? CRT.red : CRT.green}" stroke-width="1.2"/>`),
    label(269, 162, 'NUCLEUS + MEMBRANE-BOUND ORGANELLES', { fill: CRT.muted, size: 6.6, anchor: 'middle', weight: 'normal' }),
    footer('BOTH HAVE MEMBRANE, CYTOPLASM, RIBOSOMES, DNA · ONLY EUKARYOTES HAVE A NUCLEUS')
  ].join('');
  return { title: 'Prokaryotic vs Eukaryotic Cells', caption: 'Side-by-side prokaryotic and eukaryotic cell diagrams with nucleoid, nucleus, organelles, ribosomes, and flagellum.', render: () => frame('Prokaryotic vs eukaryotic cells', body) };
}

function figStdPlantAnimal() {
  const body = [
    heading('PLANT CELL vs. ANIMAL CELL ORGANELLES'),
    `<rect x="18" y="34" width="154" height="94" rx="10" fill="${CRT.green}" fill-opacity="0.04" stroke="${CRT.green}" stroke-width="2.4"/>`,
    label(95, 50, 'PLANT CELL', { fill: CRT.cyan, size: 8.6, anchor: 'middle' }),
    `<rect x="32" y="60" width="48" height="44" rx="10" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.7"/>`,
    label(56, 86, 'CENTRAL\nVACUOLE'.split('\n')[0], { fill: CRT.cyan, size: 6.6, anchor: 'middle' }),
    `<circle cx="132" cy="86" r="16" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(132, 90, 'N', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    ...[[104,108],[142,112],[102,120]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" fill="${i === 2 ? CRT.red : CRT.green}" fill-opacity="0.35" stroke="${i === 2 ? CRT.red : CRT.green}" stroke-width="1.2"/>`),
    label(95, 140, 'WALL + CHLOROPLASTS + LARGE VACUOLE', { fill: CRT.muted, size: 6.6, anchor: 'middle', weight: 'normal' }),
    `<rect x="190" y="34" width="152" height="94" rx="34" fill="${CRT.amber}" fill-opacity="0.04" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    label(266, 50, 'ANIMAL CELL', { fill: CRT.cyan, size: 8.6, anchor: 'middle' }),
    `<circle cx="242" cy="88" r="16" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(242, 92, 'N', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    ...[[296,70],[312,92],[280,108],[306,118]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="${i % 2 ? CRT.red : CRT.green}" fill-opacity="0.35" stroke="${i % 2 ? CRT.red : CRT.green}" stroke-width="1.2"/>`),
    label(266, 140, 'CENTRIOLES + SMALL VACUOLES + LYSOSOMES', { fill: CRT.muted, size: 6.6, anchor: 'middle', weight: 'normal' }),
    panel(18, 148, 154, 28, 'SHARED', ['Nucleus, mitochondria, ER, Golgi, ribosomes'], CRT.green),
    panel(190, 148, 152, 28, 'KEY DIFFERENCE', ['Plants: wall, chloroplasts, large vacuole'], CRT.amber),
    footer('ORGANELLES DIVIDE THE WORK OF THE CELL · PLANT AND ANIMAL CELLS SHARE MOST STRUCTURES')
  ].join('');
  return { title: 'Plant vs Animal Cell Organelles', caption: 'Plant and animal cell diagrams showing shared organelles and the key differences: cell wall, chloroplasts, and central vacuole.', render: () => frame('Plant vs animal cell organelles', body) };
}

function figStdBbMembrane() {
  const body = [
    heading('FLUID MOSAIC CELL MEMBRANE: SELECTIVE PERMEABILITY'),
    label(18, 36, 'OUTSIDE CELL', { fill: CRT.cyan, size: 7.2 }),
    label(342, 36, 'INSIDE CELL', { fill: CRT.amber, size: 7.2, anchor: 'end' }),
    `<rect x="16" y="44" width="328" height="56" rx="8" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    ...Array.from({ length: 20 }, (_, i) => {
      const x = 26 + i * 16;
      return `<circle cx="${x}" cy="56" r="5" fill="${CRT.green}" fill-opacity="0.22" stroke="${CRT.green}" stroke-width="1.2"/><path d="M ${x - 4} 61 L ${x - 2} 78 M ${x + 4} 61 L ${x + 2} 78" stroke="${CRT.cyan}" stroke-width="1.4"/>`;
    }),
    `<circle cx="58" cy="56" r="5" fill="${CRT.green}" fill-opacity="0.22" stroke="${CRT.green}" stroke-width="1.2"/><circle cx="58" cy="88" r="5" fill="${CRT.green}" fill-opacity="0.22" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M 52 58 L 46 76 M 64 58 L 70 76 M 52 86 L 46 70 M 64 86 L 70 70" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    `<ellipse cx="118" cy="72" rx="15" ry="24" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(118, 69, 'CHANNEL', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    arrow(118, 34, 118, 52, CRT.cyan, 1.8),
    `<ellipse cx="180" cy="72" rx="18" ry="23" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    label(180, 70, 'CARRIER', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    `<circle cx="242" cy="66" r="11" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="1.7"/>`,
    label(242, 70, 'R', { fill: CRT.red, size: 7, anchor: 'middle' }),
    label(242, 98, 'RECEPTOR', { fill: CRT.red, size: 6, anchor: 'middle' }),
    `<circle cx="286" cy="58" r="4" fill="${CRT.amber}" fill-opacity="0.6" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(286, 44, 'CHOLESTEROL', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    panel(18, 114, 104, 62, 'PASSIVE', ['Diffusion: high -> low', 'Facilitated: via protein', 'Osmosis: water only', 'No ATP needed'], CRT.green),
    panel(128, 114, 104, 62, 'ACTIVE', ['Against gradient', 'Requires ATP energy', 'Pump proteins', 'Creates gradients'], CRT.amber),
    panel(238, 114, 104, 62, 'BULK TRANSPORT', ['Endocytosis: into cell', 'Exocytosis: out of cell', 'Vesicles move cargo', 'Large materials'], CRT.cyan),
    footer('PHOSPHOLIPID BILAYER: HYDROPHILIC HEADS OUTSIDE · HYDROPHOBIC TAILS INSIDE')
  ].join('');
  return { title: 'Fluid Mosaic Cell Membrane', caption: 'Phospholipid bilayer with channel, carrier, receptor, cholesterol, passive/active transport, and bulk transport notes.', render: () => frame('Fluid mosaic cell membrane', body) };
}

function figStdBbTonicity() {
  const body = [
    heading('TONICITY: WATER MOVES TOWARD HIGHER SOLUTE'),
    ...['HYPOTONIC', 'ISOTONIC', 'HYPERTONIC'].map((t, i) => {
      const x = 14 + i * 94;
      const color = [CRT.cyan, CRT.green, CRT.amber][i];
      return panel(x, 34, 86, 64, t, [['Water enters cell', 'Cell swells', 'Plant: turgid'], ['Equal water in/out', 'Cell normal', 'Plant: stable'], ['Water leaves cell', 'Cell shrinks', 'Plant: plasmolysis']][i], color);
    }),
    `<circle cx="57" cy="118" r="16" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    arrow(18, 118, 32, 118, CRT.cyan, 1.8),
    `<circle cx="151" cy="118" r="14" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.8"/>`,
    arrow(118, 118, 132, 118, CRT.green, 1.8), arrow(184, 118, 170, 118, CRT.green, 1.8),
    `<path d="M 245 96 Q 232 102 238 118 Q 244 132 258 128 Q 270 122 264 106 Q 260 94 245 96 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    arrow(259, 118, 274, 118, CRT.amber, 1.8),
    panel(16, 138, 104, 42, 'PASSIVE TRANSPORT', ['Down concentration gradient', 'No energy needed'], CRT.green),
    panel(128, 138, 104, 42, 'ACTIVE TRANSPORT', ['Against concentration gradient', 'Uses ATP energy'], CRT.amber),
    panel(240, 138, 102, 42, 'BULK TRANSPORT', ['Endocytosis moves in', 'Exocytosis moves out'], CRT.cyan),
    footer('HYPOTONIC -> CELL SWELLS · HYPERTONIC -> CELL SHRINKS · OSMOSIS MOVES WATER')
  ].join('');
  return { title: 'Tonicity and Transport', caption: 'Hypotonic, isotonic, and hypertonic cells with water movement arrows plus passive, active, and bulk transport summaries.', render: () => frame('Tonicity and transport', body) };
}

function figStdEnzymeLock() {
  const body = [
    heading('ATP ENERGY CYCLE AND ENZYME LOCK-AND-KEY ACTION'),
    node(18, 36, 92, 30, 'ATP', CRT.amber, '3 phosphates'),
    arrow(110, 51, 148, 51, CRT.green, 1.8),
    node(150, 36, 92, 30, 'ADP + Pi', CRT.cyan, 'energy released'),
    arrow(242, 51, 280, 51, CRT.green, 1.8),
    node(282, 36, 62, 30, 'CELL WORK', CRT.green),
    `<path d="M 32 108 Q 58 78 84 108 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    label(58, 128, 'ENZYME', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    `<circle cx="58" cy="94" r="11" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.7"/>`,
    label(58, 97, 'ACTIVE\nSITE'.split('\n')[0], { fill: CRT.green, size: 5.6, anchor: 'middle' }),
    `<path d="M 112 92 L 126 98 L 124 108 L 108 110 Z" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(118, 124, 'SUBSTRATE', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
    arrow(132, 99, 78, 99, CRT.green, 1.8),
    `<rect x="148" y="84" width="70" height="34" rx="7" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(183, 99, 'ENZYME-SUBSTRATE\nCOMPLEX'.split('\n')[0], { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    arrow(218, 101, 248, 101, CRT.green, 1.8),
    node(250, 84, 94, 34, 'PRODUCTS + ENZYME', CRT.cyan, 'enzyme reused'),
    `<line x1="230" y1="150" x2="230" y2="126" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="230" y1="150" x2="342" y2="150" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<path d="M 238 146 Q 270 132 300 136 Q 326 138 340 130" fill="none" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    `<path d="M 238 146 Q 270 118 300 124 Q 326 126 340 122" fill="none" stroke="${CRT.cyan}" stroke-width="1.8" stroke-dasharray="4 3"/>`,
    label(288, 122, 'LOWER ACTIVATION ENERGY', { fill: CRT.cyan, size: 6.2, anchor: 'middle' }),
    label(286, 164, 'REACTION PROGRESS', { fill: CRT.muted, size: 6.3, anchor: 'middle', weight: 'normal' }),
    panel(16, 142, 130, 38, 'OPTIMAL CONDITIONS', ['Best temperature and pH', 'Extreme heat or pH denatures'], CRT.amber),
    footer('ENZYMES ARE CATALYSTS: THEY SPEED REACTIONS AND ARE NOT USED UP')
  ].join('');
  return { title: 'ATP Cycle and Enzyme Action', caption: 'ATP/ADP cycle, lock-and-key enzyme active site, reaction progress graph, and optimal condition notes.', render: () => frame('ATP cycle and enzyme action', body) };
}

function figStdPhotosynthesis() {
  const body = [
    heading('PHOTOSYNTHESIS INSIDE THE CHLOROPLAST'),
    `<rect x="18" y="34" width="178" height="130" rx="18" fill="${CRT.green}" fill-opacity="0.04" stroke="${CRT.green}" stroke-width="2.2"/>`,
    label(107, 50, 'CHLOROPLAST', { fill: CRT.green, size: 8.6, anchor: 'middle' }),
    ...Array.from({ length: 4 }, (_, i) => `<ellipse cx="${52 + i * 34}" cy="78" rx="14" ry="6" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1.4"/>`),
    label(107, 100, 'GRANA / THYLAKOIDS', { fill: CRT.cyan, size: 6.5, anchor: 'middle' }),
    `<rect x="38" y="112" width="138" height="36" rx="8" fill="${CRT.cyan}" fill-opacity="0.07" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(107, 127, 'STROMA: CALVIN CYCLE', { fill: CRT.cyan, size: 6.8, anchor: 'middle' }),
    label(107, 142, 'CO2 -> glucose', { fill: CRT.muted, size: 6.5, anchor: 'middle', weight: 'normal' }),
    panel(208, 34, 138, 56, 'LIGHT REACTIONS', ['Inputs: light + H2O', 'Outputs: O2 + ATP + NADPH', 'Location: thylakoid membrane'], CRT.amber),
    panel(208, 96, 138, 56, 'CALVIN CYCLE', ['Inputs: CO2 + ATP + NADPH', 'Output: glucose (C6H12O6)', 'Location: stroma'], CRT.cyan),
    arrow(208, 90, 208, 96, CRT.green, 1.8),
    arrow(346, 62, 346, 62, CRT.green, 1.8),
    label(18, 182, '6 CO2 + 6 H2O + LIGHT -> C6H12O6 + 6 O2', { fill: CRT.green, size: 7.4 }),
    footer('LIGHT REACTIONS MAKE ATP AND NADPH · CALVIN CYCLE FIXES CARBON INTO GLUCOSE')
  ].join('');
  return { title: 'Photosynthesis Overview', caption: 'Chloroplast cutaway with thylakoid light reactions, stroma Calvin cycle, inputs, outputs, and balanced equation.', render: () => frame('Photosynthesis overview', body) };
}

function figStdCellResp() {
  const body = [
    heading('AEROBIC CELLULAR RESPIRATION: GLUCOSE TO ATP'),
    `<rect x="18" y="34" width="148" height="110" rx="16" fill="${CRT.red}" fill-opacity="0.05" stroke="${CRT.red}" stroke-width="2.2"/>`,
    label(92, 50, 'MITOCHONDRION', { fill: CRT.red, size: 8.4, anchor: 'middle' }),
    `<path d="M 42 68 Q 58 54 74 68 Q 90 82 106 68 Q 122 54 138 68" fill="none" stroke="${CRT.red}" stroke-width="2"/>`,
    `<path d="M 42 94 Q 58 80 74 94 Q 90 108 106 94 Q 122 80 138 94" fill="none" stroke="${CRT.red}" stroke-width="2"/>`,
    label(92, 124, 'CRISTAE = FOLDED INNER MEMBRANE', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
    panel(178, 34, 78, 52, '1 GLYCOLYSIS', ['Cytoplasm', 'Glucose -> 2 pyruvate', 'Net: 2 ATP + NADH'], CRT.cyan),
    panel(262, 34, 82, 52, '2 KREBS CYCLE', ['Mitochondrial matrix', 'Pyruvate -> CO2', 'Makes NADH/FADH2/ATP'], CRT.amber),
    panel(178, 94, 78, 52, '3 ETC', ['Inner membrane', 'NADH/FADH2 -> ATP', 'Most ATP made here'], CRT.green),
    panel(262, 94, 82, 52, '4 OUTPUTS', ['CO2 + H2O', 'ATP energy', 'Requires O2'], CRT.red),
    arrow(256, 60, 262, 60, CRT.green, 1.7), arrow(300, 86, 300, 94, CRT.green, 1.7), arrow(256, 120, 262, 120, CRT.green, 1.7),
    label(18, 162, 'C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O + ATP', { fill: CRT.green, size: 7.4 }),
    footer('GLYCOLYSIS -> KREBS CYCLE -> ELECTRON TRANSPORT CHAIN · MOST ATP COMES FROM THE ETC')
  ].join('');
  return { title: 'Cellular Respiration', caption: 'Mitochondrion with cristae plus glycolysis, Krebs cycle, electron transport chain, outputs, and respiration equation.', render: () => frame('Cellular respiration', body) };
}

function figStdBbFermentation() {
  const body = [
    heading('ANAEROBIC RESPIRATION: FERMENTATION PATHWAYS'),
    node(18, 42, 84, 34, 'GLUCOSE', CRT.amber, '6 carbons'),
    arrow(102, 59, 138, 59, CRT.green, 1.8),
    node(140, 42, 88, 34, 'GLYCOLYSIS', CRT.cyan, 'net 2 ATP'),
    arrow(184, 76, 120, 108, CRT.green, 1.8),
    arrow(184, 76, 250, 108, CRT.green, 1.8),
    panel(34, 108, 124, 60, 'LACTIC ACID FERMENTATION', ['Muscle cells + some bacteria', 'Glucose -> 2 lactate', 'Regenerates NAD+', 'Small ATP yield'], CRT.amber),
    panel(202, 108, 124, 60, 'ALCOHOLIC FERMENTATION', ['Yeast and some microbes', 'Glucose -> ethanol + CO2', 'Regenerates NAD+', 'Used in baking and brewing'], CRT.cyan),
    label(267, 92, '2 ATP', { fill: CRT.green, size: 7.2, anchor: 'middle' }),
    label(92, 92, '2 ATP', { fill: CRT.green, size: 7.2, anchor: 'middle' }),
    footer('NO OXYGEN -> FERMENTATION REGENERATES NAD+ SO GLYCOLYSIS CAN CONTINUE')
  ].join('');
  return { title: 'Fermentation Pathways', caption: 'Anaerobic fermentation flow from glucose through glycolysis to lactic acid and alcoholic fermentation, with NAD+ regeneration and ATP yield.', render: () => frame('Fermentation pathways', body) };
}

function figStdBbCellCycle() {
  const body = [
    heading('CELL CYCLE: INTERPHASE, CHECKPOINTS AND CELL SIZE'),
    `<circle cx="104" cy="104" r="64" fill="none" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<path d="M 104 40 A 64 64 0 0 1 162 76" fill="none" stroke="${CRT.cyan}" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M 164 96 A 64 64 0 0 1 140 154" fill="none" stroke="${CRT.amber}" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M 126 162 A 64 64 0 0 1 58 140" fill="none" stroke="${CRT.green}" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M 46 132 A 64 64 0 0 1 52 62" fill="none" stroke="${CRT.red}" stroke-width="8" stroke-linecap="round"/>`,
    label(130, 54, 'G1 GROWTH', { fill: CRT.cyan, size: 7, anchor: 'middle' }),
    label(176, 108, 'S DNA COPY', { fill: CRT.amber, size: 6.8, anchor: 'middle' }),
    label(106, 174, 'G2 PREPARE', { fill: CRT.green, size: 6.8, anchor: 'middle' }),
    label(32, 96, 'M DIVIDE', { fill: CRT.red, size: 6.8, anchor: 'middle' }),
    panel(196, 34, 148, 64, 'INTERPHASE AND CHECKPOINTS', ['G1: cell grows', 'S: DNA is replicated', 'G2: cell prepares to divide', 'Checkpoints prevent damage'], CRT.green),
    panel(196, 106, 148, 28, 'APOPTOSIS', ['Programmed cell death removes damaged cells'], CRT.amber),
    panel(196, 140, 148, 28, 'CANCER', ['Uncontrolled cell division forms tumors'], CRT.red),
    `<rect x="24" y="176" width="12" height="12" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1"/>`,
    label(42, 186, 'SMALL CELL: HIGH SA:V = FAST EXCHANGE', { fill: CRT.muted, size: 6.4, weight: 'normal' }),
    `<rect x="210" y="172" width="22" height="22" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(238, 186, 'LARGE CELL: LOW SA:V', { fill: CRT.muted, size: 6.4, weight: 'normal' }),
    footer('SA:V = 6/s FOR A CUBE · CELLS STAY SMALL TO KEEP EXCHANGE FAST')
  ].join('');
  return { title: 'Cell Cycle and Cell Size', caption: 'Circular cell cycle with G1, S, G2, M phases, checkpoints, apoptosis, cancer, and surface-area-to-volume comparison.', render: () => frame('Cell cycle and cell size', body) };
}

function figStdMitosis() {
  const body = [
    heading('MITOSIS: PROPHASE -> METAPHASE -> ANAPHASE -> TELOPHASE'),
    ...['PROPHASE', 'METAPHASE', 'ANAPHASE', 'TELOPHASE'].map((t, i) => {
      const x = 14 + i * 85;
      const c = [CRT.cyan, CRT.amber, CRT.green, CRT.red][i];
      const cx = x + 37;
      return `<rect x="${x}" y="34" width="74" height="104" rx="8" fill="${c}" fill-opacity="0.05" stroke="${c}" stroke-width="1.4"/>${label(cx, 49, t, { fill: c, size: 7.4, anchor: 'middle' })}` +
        `<circle cx="${cx}" cy="94" r="28" fill="none" stroke="${CRT.green}" stroke-width="1.6"/>` +
        (i === 0 ? `<path d="M ${cx - 10} 82 L ${cx + 10} 106 M ${cx + 10} 82 L ${cx - 10} 106" stroke="${c}" stroke-width="2"/>` :
          i === 1 ? `<line x1="${cx - 16}" y1="84" x2="${cx + 16}" y2="90" stroke="${c}" stroke-width="2.2"/><line x1="${cx - 16}" y1="98" x2="${cx + 16}" y2="104" stroke="${CRT.cyan}" stroke-width="2.2"/><line x1="${cx}" y1="66" x2="${cx}" y2="122" stroke="${CRT.greenDim}" stroke-dasharray="2 3"/>` :
            i === 2 ? `<path d="M ${cx - 20} 82 L ${cx - 8} 88 M ${cx - 20} 104 L ${cx - 8} 98 M ${cx + 20} 82 L ${cx + 8} 88 M ${cx + 20} 104 L ${cx + 8} 98" stroke="${c}" stroke-width="2"/>` :
              `<circle cx="${cx - 12}" cy="94" r="10" fill="none" stroke="${CRT.amber}" stroke-width="1.4"/><circle cx="${cx + 12}" cy="94" r="10" fill="none" stroke="${CRT.cyan}" stroke-width="1.4"/><path d="M ${cx - 26} 94 L ${cx - 18} 94 M ${cx + 26} 94 L ${cx + 18} 94" stroke="${CRT.green}" stroke-width="1.2"/>`) +
        (i < 3 ? arrow(x + 74, 86, x + 85, 86, CRT.green, 1.5) : '');
    }),
    panel(16, 146, 104, 36, 'CYTOKINESIS', ['Animal: cleavage furrow', 'Plant: cell plate forms'], CRT.green),
    panel(128, 146, 104, 36, 'CHROMOSOME SIGNAL', ['Chromatids separate', 'Spindle fibers pull poles'], CRT.cyan),
    panel(240, 146, 102, 36, 'RESULT', ['2 genetically identical cells', 'Same diploid 2n number'], CRT.amber),
    footer('PMAT DIVIDES THE NUCLEUS · CYTOKINESIS DIVIDES THE CYTOPLASM')
  ].join('');
  return { title: 'Mitosis PMAT Stages', caption: 'Four mitotic stage panels with chromosome movements, cytokinesis, spindle action, and two identical diploid daughter cells.', render: () => frame('Mitosis PMAT stages', body) };
}

function figStdBbMeiosis() {
  const body = [
    heading('MEIOSIS: 2n -> 4 n HAPLOID CELLS'),
    panel(14, 34, 102, 104, 'MEIOSIS I', ['Homologous pairs align', 'Homologs separate', 'Reduction division', '2 cells with n chromosomes'], CRT.cyan),
    arrow(116, 86, 146, 86, CRT.green, 2),
    panel(148, 34, 102, 104, 'MEIOSIS II', ['Sister chromatids separate', 'No DNA replication', '4 haploid cells form', 'Each gamete is unique'], CRT.amber),
    panel(262, 34, 82, 104, 'FERTILIZATION', ['Sperm n + egg n', 'Zygote 2n', 'Restores diploid', 'Starts new organism'], CRT.green),
    node(30, 148, 92, 30, 'DIPLOID 2n', CRT.green, 'body cell'),
    arrow(122, 163, 154, 163, CRT.green, 1.7),
    node(156, 148, 68, 30, 'GAMETES n', CRT.cyan, 'sex cells'),
    arrow(224, 163, 258, 163, CRT.green, 1.7),
    node(260, 148, 82, 30, 'Zygote 2n', CRT.amber, 'fertilization'),
    footer('MEIOSIS HALVES CHROMOSOME NUMBER · FERTILIZATION RESTORES THE DIPLOID NUMBER')
  ].join('');
  return { title: 'Meiosis I and II', caption: 'Meiosis I and II panels showing homolog separation, chromatid separation, four haploid gametes, and fertilization restoring 2n.', render: () => frame('Meiosis I and II', body) };
}

function figStdCrossingOver() {
  const body = [
    heading('CROSSING OVER AND SOURCES OF GENETIC VARIATION'),
    `<line x1="28" y1="58" x2="176" y2="58" stroke="${CRT.cyan}" stroke-width="5" stroke-linecap="round"/>`,
    `<line x1="28" y1="88" x2="176" y2="88" stroke="${CRT.red}" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M 86 58 L 100 88 L 114 58" fill="none" stroke="${CRT.amber}" stroke-width="3"/>`,
    label(102, 44, 'HOMOLOGOUS PAIR / TETRAD', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    label(102, 112, 'CHIASMA: SEGMENTS EXCHANGE', { fill: CRT.muted, size: 6.5, anchor: 'middle', weight: 'normal' }),
    arrow(184, 72, 212, 72, CRT.green, 1.8),
    `<line x1="220" y1="58" x2="342" y2="58" stroke="${CRT.cyan}" stroke-width="5" stroke-linecap="round"/><line x1="276" y1="58" x2="300" y2="58" stroke="${CRT.red}" stroke-width="5" stroke-linecap="round"/>`,
    `<line x1="220" y1="88" x2="342" y2="88" stroke="${CRT.red}" stroke-width="5" stroke-linecap="round"/><line x1="276" y1="88" x2="300" y2="88" stroke="${CRT.cyan}" stroke-width="5" stroke-linecap="round"/>`,
    label(282, 112, 'RECOMBINANT CHROMATIDS', { fill: CRT.green, size: 6.6, anchor: 'middle' }),
    panel(16, 132, 102, 46, 'INDEPENDENT ASSORTMENT', ['Homologs sort randomly', 'New allele combinations'], CRT.cyan),
    panel(128, 132, 104, 46, 'RANDOM FERTILIZATION', ['Any sperm + any egg', 'Unique offspring'], CRT.amber),
    panel(242, 132, 102, 46, 'NONDISJUNCTION', ['Chromosomes fail to separate', 'Abnormal chromosome number'], CRT.red),
    footer('VARIATION: CROSSING OVER + INDEPENDENT ASSORTMENT + RANDOM FERTILIZATION')
  ].join('');
  return { title: 'Crossing Over and Genetic Variation', caption: 'Homologous chromosomes form a tetrad, exchange segments, and make recombinant chromatids, with sources of variation and nondisjunction.', render: () => frame('Crossing over and genetic variation', body) };
}

DETAILED_FIGURES['bio-std-sci-method'] = figStdSciMethod();
DETAILED_FIGURES['bio-std-microscope'] = figStdMicroscope();
DETAILED_FIGURES['bio-std-water-polarity'] = figStdWaterPolarity();
DETAILED_FIGURES['bio-std-biomolecules'] = figStdBbiomolecules();
DETAILED_FIGURES['bio-std-prok-euk'] = figStdProkEuk();
DETAILED_FIGURES['bio-std-plant-animal'] = figStdPlantAnimal();
DETAILED_FIGURES['bio-std-membrane'] = figStdBbMembrane();
DETAILED_FIGURES['bio-std-tonicity'] = figStdBbTonicity();
DETAILED_FIGURES['bio-std-enzyme-lock'] = figStdEnzymeLock();
DETAILED_FIGURES['bio-std-photosynthesis'] = figStdPhotosynthesis();
DETAILED_FIGURES['bio-std-cell-resp'] = figStdCellResp();
DETAILED_FIGURES['bio-std-fermentation'] = figStdBbFermentation();
DETAILED_FIGURES['bio-std-cell-cycle'] = figStdBbCellCycle();
DETAILED_FIGURES['bio-std-mitosis'] = figStdMitosis();
DETAILED_FIGURES['bio-std-meiosis'] = figStdBbMeiosis();
DETAILED_FIGURES['bio-std-crossing-over'] = figStdCrossingOver();

function dfig(title, caption, body, frameTitle = title) {
  return { title, caption, render: () => frame(frameTitle, body) };
}

DETAILED_FIGURES['bio-adv-ci-bars'] = dfig('Biostatistics: Confidence Intervals and Error Bars', 'Bar graph with mean and 95% confidence intervals for control and treatment groups, plus null hypothesis, SEM, and p-value logic.', [
  heading('BIOSTATISTICS: MEAN, SEM, 95% CI AND HYPOTHESIS TEST'),
  `<line x1="52" y1="150" x2="206" y2="150" stroke="${CRT.green}" stroke-width="1.5"/><line x1="52" y1="44" x2="52" y2="150" stroke="${CRT.green}" stroke-width="1.5"/>`,
  `<rect x="74" y="90" width="34" height="60" fill="${CRT.cyan}" fill-opacity="0.22" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
  `<line x1="91" y1="78" x2="91" y2="102" stroke="${CRT.cyan}" stroke-width="2"/><line x1="83" y1="78" x2="99" y2="78" stroke="${CRT.cyan}" stroke-width="1.5"/><line x1="83" y1="102" x2="99" y2="102" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
  `<rect x="142" y="62" width="34" height="88" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1.6"/>`,
  `<line x1="159" y1="48" x2="159" y2="76" stroke="${CRT.amber}" stroke-width="2"/><line x1="151" y1="48" x2="167" y2="48" stroke="${CRT.amber}" stroke-width="1.5"/><line x1="151" y1="76" x2="167" y2="76" stroke="${CRT.amber}" stroke-width="1.5"/>`,
  label(91, 164, 'CONTROL', { fill: CRT.cyan, size: 6.8, anchor: 'middle' }), label(159, 164, 'TREATED', { fill: CRT.amber, size: 6.8, anchor: 'middle' }),
  label(39, 60, 'MEAN', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  panel(220, 34, 126, 54, 'NULL HYPOTHESIS', ['H0: no true difference', 'Alternative: groups differ', 'Compare CI overlap', 'p < 0.05 = significant'], CRT.green),
  panel(220, 94, 126, 54, 'SPREAD AND ERROR', ['SEM = s / sqrt(n)', '95% CI around the mean', 'Smaller SEM = more precise', 'Larger n narrows the CI'], CRT.cyan),
  panel(52, 172, 294, 18, 'DECISION', ['Fail to reject H0 when CI overlaps / chi-square below critical value.'], CRT.amber),
  footer('DATA -> MEAN + ERROR BAR -> STATISTICAL TEST -> CER CONCLUSION', 197)
], 'Confidence intervals and error bars');

DETAILED_FIGURES['bio-adv-functional-groups'] = dfig('Carbon Skeletons and Functional Groups', 'Carbon skeleton diagram with the six common functional groups, their polarity, acid-base behavior, and biological examples.', [
  heading('CARBON SKELETONS AND FUNCTIONAL GROUPS'),
  `<path d="M 32 56 L 66 40 L 100 56 L 134 40 L 168 56" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
  ...[[32,56],[66,40],[100,56],[134,40],[168,56]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${CRT.green}" fill-opacity="0.4" stroke="${CRT.green}"/>`),
  label(100, 78, 'CARBON CAN FORM 4 BONDS: CHAINS, BRANCHES, RINGS', { fill: CRT.muted, size: 6.6, anchor: 'middle', weight: 'normal' }),
  panel(18, 92, 76, 58, 'HYDROXYL -OH', ['Polar', 'Hydrogen bonding', 'Sugars, alcohols'], CRT.cyan),
  panel(100, 92, 76, 58, 'CARBONYL C=O', ['Polar', 'Ketone or aldehyde', 'Sugars, steroids'], CRT.cyan),
  panel(182, 92, 76, 58, 'CARBOXYL -COOH', ['Acidic', 'Releases H+', 'Fatty acids, amino acids'], CRT.red),
  panel(264, 92, 82, 58, 'AMINO -NH2', ['Basic', 'Accepts H+', 'Amino acids, bases'], CRT.green),
  panel(18, 156, 102, 34, 'PHOSPHATE -PO4', ['Charged, ATP and DNA backbone'], CRT.amber),
  panel(126, 156, 104, 34, 'METHYL -CH3', ['Nonpolar, affects gene expression'], CRT.muted),
  panel(236, 156, 110, 34, 'SULFHYDRYL -SH', ['Forms disulfide bonds in proteins'], CRT.cyan),
  footer('FUNCTIONAL GROUP CHEMISTRY SETS MOLECULE PROPERTIES AND REACTIVITY', 197)
], 'Carbon skeletons and functional groups');

DETAILED_FIGURES['bio-adv-chaperonin'] = dfig('Chaperonin-Assisted Protein Folding', 'Unfolded polypeptide enters the chaperonin barrel, folds without aggregation, and forms its native protein shape.', [
  heading('PROTEIN FOLDING AND CHAPERONIN ASSISTANCE'),
  `<path d="M 24 70 Q 40 48 56 70 Q 72 92 88 68" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
  label(58, 100, 'UNFOLDED CHAIN', { fill: CRT.cyan, size: 6.6, anchor: 'middle' }),
  arrow(92, 70, 122, 70, CRT.green, 1.8),
  `<ellipse cx="154" cy="70" rx="28" ry="34" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="2"/>`,
  `<ellipse cx="154" cy="70" rx="14" ry="20" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
  label(154, 112, 'CHAPERONIN BARREL', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
  arrow(186, 70, 214, 70, CRT.green, 1.8),
  `<circle cx="246" cy="66" r="18" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
  label(246, 94, 'NATIVE PROTEIN', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
  panel(270, 34, 76, 66, 'FOLDING RULE', ['Primary sequence', 'Local secondary bonds', '3D tertiary shape', 'Quaternary subunits'], CRT.green),
  panel(18, 126, 104, 56, 'WHAT CAN GO WRONG', ['Heat or pH denatures', 'Hydrophobic patches clump', 'Misfolded protein is degraded', 'Chaperones prevent aggregation'], CRT.red),
  panel(128, 126, 104, 56, 'WHY IT MATTERS', ['Shape = function', 'Enzyme active site depends on fold', 'Chaperonins are ATP-powered', 'Quality control in cells'], CRT.cyan),
  panel(238, 126, 106, 56, 'LEVELS REVIEW', ['Primary: chain order', 'Secondary: helix/sheet', 'Tertiary: 3D fold', 'Quaternary: several chains'], CRT.amber),
  footer('CHAPERONINS HELP PROTEINS FOLD CORRECTLY WITHOUT CLUMPING', 197)
], 'Chaperonin protein folding');

DETAILED_FIGURES['bio-adv-michaelis-menten'] = dfig('Michaelis-Menten Kinetics and Free Energy Coupling', 'Michaelis-Menten saturation curve with Vmax and Km, plus Gibbs free energy and ATP coupling panels.', [
  heading('ENZYME KINETICS AND FREE ENERGY COUPLING'),
  `<line x1="44" y1="150" x2="190" y2="150" stroke="${CRT.green}" stroke-width="1.5"/><line x1="44" y1="44" x2="44" y2="150" stroke="${CRT.green}" stroke-width="1.5"/>`,
  `<path d="M 48 142 Q 80 86 118 72 Q 154 62 184 66" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
  `<line x1="44" y1="66" x2="184" y2="66" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="4 3"/>`,
  `<line x1="44" y1="108" x2="184" y2="108" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="4 3"/>`,
  label(185, 62, 'Vmax', { fill: CRT.amber, size: 6.8, anchor: 'end' }), label(185, 104, 'Vmax / 2', { fill: CRT.amber, size: 6.8, anchor: 'end' }),
  label(190, 164, '[S] SUBSTRATE', { fill: CRT.muted, size: 6.5, anchor: 'end', weight: 'normal' }),
  label(34, 44, 'RATE v', { fill: CRT.muted, size: 6.5, anchor: 'middle', weight: 'normal' }),
  label(104, 140, 'Km = [S] at Vmax/2', { fill: CRT.green, size: 6.6 }),
  panel(208, 34, 138, 54, 'MICHAELIS-MENTEN', ['v0 = Vmax[S] / (Km + [S])', 'Km = substrate at half Vmax', 'Low Km = high affinity', 'Vmax = all enzymes saturated'], CRT.cyan),
  panel(208, 94, 138, 54, 'FREE ENERGY (ΔG)', ['ΔG = ΔH - TΔS', 'Negative ΔG = spontaneous', 'Enzymes lower activation energy', 'Enzymes do not change ΔG'], CRT.amber),
  node(20, 172, 86, 22, 'ENDERGONIC', CRT.red), arrow(108, 183, 132, 183, CRT.green, 1.6), node(136, 172, 86, 22, 'ATP COUPLED', CRT.green), arrow(224, 183, 248, 183, CRT.green, 1.6), node(252, 172, 90, 22, 'EXERGONIC', CRT.cyan),
  footer('COUPLED REACTIONS: ENERGY-RELEASING ATP HYDROLYSIS DRIVES ENERGY-REQUIRING WORK', 199)
], 'Michaelis-Menten kinetics and free energy');

DETAILED_FIGURES['bio-adv-motor-protein'] = dfig('Vesicle Transport Along Cytoskeletal Motors', 'Motor proteins carry vesicles along microtubules using ATP, with kinesin moving outward and dynein moving inward.', [
  heading('CYTOSKELETAL MOTORS AND ENDOMEMBRANE TRAFFICKING'),
  `<line x1="18" y1="82" x2="342" y2="82" stroke="${CRT.green}" stroke-width="6" stroke-linecap="round"/>`,
  ...Array.from({ length: 10 }, (_, i) => `<line x1="${28 + i * 34}" y1="74" x2="${28 + i * 34}" y2="90" stroke="${CRT.greenDim}" stroke-width="1.2"/>`),
  label(180, 102, 'MICROTUBULE TRACK (- END LEFT / + END RIGHT)', { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }),
  `<circle cx="278" cy="48" r="14" fill="${CRT.cyan}" fill-opacity="0.15" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
  label(278, 51, 'CARGO', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
  `<path d="M 244 62 L 250 78 M 264 62 L 258 78" stroke="${CRT.amber}" stroke-width="2"/>`,
  label(256, 32, 'KINESIN -> PLUS END', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
  arrow(304, 48, 336, 48, CRT.amber, 1.6),
  `<circle cx="86" cy="116" r="13" fill="${CRT.red}" fill-opacity="0.15" stroke="${CRT.red}" stroke-width="1.8"/>`,
  label(86, 119, 'VESICLE', { fill: CRT.red, size: 5.6, anchor: 'middle' }),
  `<path d="M 54 102 L 60 88 M 74 102 L 68 88" stroke="${CRT.red}" stroke-width="2"/>`,
  label(64, 132, 'DYNEIN -> MINUS END', { fill: CRT.red, size: 6.4, anchor: 'middle' }),
  arrow(46, 116, 16, 116, CRT.red, 1.6),
  panel(16, 142, 104, 42, 'ATP DRIVES THE STEP', ['ATP -> ADP + Pi', 'Motor changes shape', 'Walks along filament'], CRT.green),
  panel(128, 142, 104, 42, 'ENDOMEMBRANE ROUTE', ['ER -> Golgi -> membrane', 'Budding forms vesicles', 'Fusion delivers cargo'], CRT.cyan),
  panel(240, 142, 104, 42, 'CYTOSKELETON', ['Microtubules: tracks', 'Microfilaments: shape', 'Intermediate: anchor'], CRT.amber),
  footer('VESICLES RIDE CYTOSKELETAL MOTORS · KINESIN OUT · DYNEIN IN · ATP POWERS EACH STEP', 197)
], 'Motor proteins and vesicle trafficking');

DETAILED_FIGURES['bio-adv-sav-villi'] = dfig('Surface Area to Volume Scaling and Semiautonomous Organelles', 'Rectangular solid, cylinder, and sphere surface-area-to-volume formulas plus organelle and microvilli scaling notes.', [
  heading('MEMBRANE-TO-VOLUME SCALING AND SEMIAUTONOMOUS ORGANELLES'),
  `<rect x="22" y="44" width="74" height="54" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
  label(59, 114, 'RECTANGULAR SOLID', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
  panel(20, 124, 80, 42, 'SA AND VOLUME', ['SA = 2(lh + lw + wh)', 'V = lwh'], CRT.cyan),
  `<ellipse cx="146" cy="56" rx="30" ry="10" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.8"/>`,
  `<path d="M 116 56 L 116 94 M 176 56 L 176 94" stroke="${CRT.amber}" stroke-width="1.8"/>`,
  `<ellipse cx="146" cy="94" rx="30" ry="10" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.8"/>`,
  label(146, 114, 'CYLINDER', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
  panel(108, 124, 80, 42, 'SA AND VOLUME', ['SA = 2pi rh + 2pi r^2', 'V = pi r^2 h'], CRT.amber),
  `<circle cx="242" cy="74" r="31" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1.8"/>`,
  label(242, 114, 'SPHERE', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
  panel(198, 124, 80, 42, 'SA:V RATIO', ['SA = 4pi r^2', 'V = 4/3 pi r^3', 'SA:V = 3 / r'], CRT.green),
  panel(288, 34, 58, 132, 'WHY FOLDS HELP', ['Smaller cell', 'Higher SA:V', 'Faster exchange', 'Cristae add', 'inner membrane', 'Thylakoids add', 'light area', 'Microvilli add', 'absorption area'], CRT.red),
  footer('SMALLER CELLS AND FOLDED MEMBRANES KEEP EXCHANGE FAST', 180),
  label(180, 196, 'SEMIAUTONOMOUS: DOUBLE MEMBRANE + CIRCULAR DNA + 70S RIBOSOMES', { fill: CRT.muted, size: 6.6, anchor: 'middle', weight: 'normal' })
], 'SA:V scaling and semiautonomous organelles');

DETAILED_FIGURES['bio-adv-cotransport'] = dfig('Secondary Active Transport and Membrane Fluidity', 'Sodium-potassium pump creates a gradient that powers cotransport, with lipid raft, aquaporin, and cholesterol notes.', [
  heading('PRIMARY PUMP, SECONDARY COTRANSPORT AND MEMBRANE FLUIDITY'),
  `<rect x="16" y="56" width="328" height="56" rx="8" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
  ...Array.from({ length: 18 }, (_, i) => `<circle cx="${28 + i * 18}" cy="68" r="5" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1"/>`),
  ...Array.from({ length: 18 }, (_, i) => `<circle cx="${28 + i * 18}" cy="100" r="5" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1"/>`),
  `<ellipse cx="78" cy="84" rx="18" ry="23" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.8"/>`,
  label(78, 80, 'Na+/K+', { fill: CRT.amber, size: 6, anchor: 'middle' }), label(78, 91, 'ATPase', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
  arrow(94, 84, 114, 84, CRT.cyan, 1.6),
  `<ellipse cx="172" cy="84" rx="18" ry="23" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
  label(172, 80, 'Sucrose', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }), label(172, 91, '+ H+', { fill: CRT.cyan, size: 6, anchor: 'middle' }),
  arrow(154, 84, 126, 84, CRT.cyan, 1.6),
  `<ellipse cx="262" cy="84" rx="12" ry="24" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
  label(262, 116, 'AQUAPORIN', { fill: CRT.green, size: 6, anchor: 'middle' }),
  `<circle cx="318" cy="64" r="5" fill="${CRT.amber}" fill-opacity="0.6" stroke="${CRT.amber}" stroke-width="1.2"/>`,
  label(318, 46, 'LIPID RAFT', { fill: CRT.amber, size: 6, anchor: 'middle' }),
  panel(16, 126, 104, 56, 'PRIMARY ACTIVE', ['Na+/K+ pump uses ATP', '3 Na+ out, 2 K+ in', 'Creates membrane voltage', 'Stores gradient energy'], CRT.amber),
  panel(128, 126, 104, 56, 'SECONDARY ACTIVE', ['Cotransporter uses gradient', 'H+ or Na+ down gradient', 'Sucrose or glucose up gradient', 'No direct ATP at carrier'], CRT.cyan),
  panel(240, 126, 104, 56, 'FLUIDITY CONTROL', ['Cholesterol buffers fluidity', 'Unsaturated tails keep kinks', 'Lipid rafts cluster proteins', 'Gated channels open on signal'], CRT.green),
  footer('ELECTROCHEMICAL GRADIENT = STORED ENERGY USED BY COTRANSPORT', 197)
], 'Cotransport and membrane fluidity');

DETAILED_FIGURES['bio-adv-water-pot-calc'] = dfig('Water Potential Quantitative Analysis', 'Water potential equation with solute and pressure terms, and diagrams of turgid, flaccid, and plasmolyzed plant cells.', [
  heading('WATER POTENTIAL: Ψ = Ψs + Ψp'),
  panel(16, 34, 104, 62, 'WATER POTENTIAL', ['Ψ = Ψs + Ψp', 'Ψs = -iCRT', 'Ψp = pressure potential', 'Water moves high -> low Ψ'], CRT.cyan),
  `<rect x="136" y="38" width="208" height="56" rx="8" fill="${CRT.amber}" fill-opacity="0.05" stroke="${CRT.amber}" stroke-width="1.4"/>`,
  label(240, 54, 'SOLUTE POTENTIAL (Ψs) IS NEGATIVE', { fill: CRT.amber, size: 7, anchor: 'middle' }),
  label(240, 70, 'i = ionization, C = concentration, R = gas constant, T = Kelvin', { fill: CRT.muted, size: 6.5, anchor: 'middle', weight: 'normal' }),
  label(240, 84, 'More solute -> more negative Ψs -> lower Ψ', { fill: CRT.muted, size: 6.5, anchor: 'middle', weight: 'normal' }),
  ...['TURGID', 'FLACCID', 'PLASMOLYZED'].map((t, i) => {
    const x = 20 + i * 108;
    return panel(x, 110, 100, 66, t, [['Ψp high, cell full', 'Cell wall resists lysis', 'Water enters hypotonic'], ['Ψp = 0, no pressure', 'Cell at equilibrium', 'Isotonic solution'], ['Water leaves cell', 'Central vacuole shrinks', 'Plasma membrane pulls away']][i], [CRT.green, CRT.cyan, CRT.red][i]);
  }),
  footer('WATER MOVES FROM HIGH WATER POTENTIAL TO LOW WATER POTENTIAL', 190)
], 'Water potential quantitative analysis');

DETAILED_FIGURES['bio-adv-gpcr-rtk'] = dfig('GPCR and Receptor Tyrosine Kinase Signaling', 'Side-by-side GPCR pathway through G protein and cAMP, and RTK dimer pathway through autophosphorylation and MAPK.', [
  heading('RECEPTOR CLASSES: GPCR vs. RECEPTOR TYROSINE KINASE'),
  `<path d="M 32 56 Q 32 38 46 38 Q 60 38 60 56 L 60 94 Q 60 112 46 112 Q 32 112 32 94 Z" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
  `<circle cx="38" cy="48" r="5" fill="${CRT.amber}" fill-opacity="0.5" stroke="${CRT.amber}" stroke-width="1.4"/>`,
  label(46, 128, 'GPCR: 7 PASSES', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
  arrow(64, 74, 88, 74, CRT.green, 1.7), node(90, 58, 48, 32, 'G PROTEIN', CRT.green, 'GTP switch'), arrow(138, 74, 160, 74, CRT.green, 1.7), node(162, 58, 58, 32, 'ADENYLYL\nCYCLASE'.split('\n')[0], CRT.amber, 'ATP -> cAMP'),
  `<path d="M 206 42 L 206 110 M 224 42 L 224 110" stroke="${CRT.amber}" stroke-width="2"/>`,
  label(215, 128, 'RTK DIMER', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
  `<circle cx="198" cy="36" r="5" fill="${CRT.red}" fill-opacity="0.5" stroke="${CRT.red}" stroke-width="1.2"/>`,
  label(244, 48, 'LIGAND BINDS', { fill: CRT.green, size: 6.5 }), arrow(236, 62, 262, 62, CRT.green, 1.6), node(264, 48, 76, 28, 'AUTOPHOSPHORYL', CRT.red),
  arrow(302, 76, 302, 96, CRT.red, 1.6), node(252, 98, 92, 30, 'MAPK CASCADE', CRT.cyan, 'signal to nucleus'),
  panel(16, 142, 104, 42, 'LOCAL SIGNALING', ['Paracrine: nearby cells', 'Synaptic: across synapse'], CRT.green),
  panel(128, 142, 104, 42, 'LONG-DISTANCE', ['Endocrine: blood hormone', 'Slow but reaches whole body'], CRT.amber),
  panel(240, 142, 104, 42, 'RECEPTOR LOGIC', ['Ligand -> shape change', 'Relay -> amplify -> respond', 'Termination stops signal'], CRT.cyan),
  footer('GPCR: G PROTEIN + SECOND MESSENGER · RTK: DIMERIZATION + PHOSPHORYLATION CASCADE', 197)
], 'GPCR and RTK signaling');

DETAILED_FIGURES['bio-adv-camp-cascade'] = dfig('cAMP Phosphorylation Cascade and Signal Amplification', 'Epinephrine signal moves from receptor to G protein, adenylyl cyclase, cAMP, PKA, and glycogen phosphorylase with amplification.', [
  heading('cAMP SECOND MESSENGER AND PHOSPHORYLATION CASCADE'),
  node(14, 42, 54, 30, 'EPINEPHRINE', CRT.amber, 'ligand'), arrow(68, 57, 82, 57, CRT.green, 1.6),
  node(84, 42, 54, 30, 'GPCR', CRT.cyan), arrow(138, 57, 152, 57, CRT.green, 1.6),
  node(154, 42, 60, 30, 'Gs PROTEIN', CRT.green, 'GTP active'), arrow(214, 57, 228, 57, CRT.green, 1.6),
  node(230, 42, 70, 30, 'ADENYLYL CYCLASE', CRT.amber, 'ATP -> cAMP'),
  arrow(300, 72, 300, 92, CRT.amber, 1.8), node(260, 94, 84, 28, 'cAMP', CRT.amber, 'second messenger'),
  arrow(260, 108, 228, 108, CRT.amber, 1.6), node(150, 94, 76, 28, 'PKA', CRT.cyan, 'protein kinase A'),
  arrow(150, 108, 118, 108, CRT.cyan, 1.6), node(30, 94, 86, 28, 'PHOSPHORYLASE KINASE', CRT.green),
  arrow(72, 122, 72, 142, CRT.green, 1.6), node(30, 144, 86, 28, 'GLYCOGEN PHOSPHORYLASE', CRT.red, 'breaks glycogen down'),
  panel(174, 132, 76, 40, 'RESPONSE', ['Glucose released', 'ATP made'], CRT.green),
  panel(258, 132, 88, 40, 'AMPLIFICATION', ['1 ligand -> many cAMP', 'Many enzymes activated'], CRT.amber),
  panel(128, 174, 104, 16, 'TERMINATION', ['PDE breaks cAMP down; phosphatase removes Pi'], CRT.muted),
  footer('RECEPTOR -> G PROTEIN -> cAMP -> PKA -> ENZYME ACTIVATION -> CELL RESPONSE', 197)
], 'cAMP cascade and amplification');

DETAILED_FIGURES['bio-adv-feedback-loops'] = dfig('Negative and Positive Feedback Loops', 'Negative feedback restores a set point while positive feedback amplifies change, shown as loop diagrams and response curves.', [
  heading('FEEDBACK LOOPS: NEGATIVE RESTORES, POSITIVE AMPLIFIES'),
  `<ellipse cx="94" cy="92" rx="68" ry="42" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="1.6" stroke-dasharray="5 4"/>`,
  label(94, 40, 'NEGATIVE FEEDBACK', { fill: CRT.green, size: 7.6, anchor: 'middle' }),
  `<circle cx="60" cy="84" r="15" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.6"/>`,
  label(60, 87, 'HIGH', { fill: CRT.amber, size: 6, anchor: 'middle' }),
  arrow(76, 84, 104, 84, CRT.green, 1.6),
  `<circle cx="122" cy="84" r="17" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
  label(122, 87, 'INSULIN', { fill: CRT.cyan, size: 5.6, anchor: 'middle' }),
  arrow(122, 102, 90, 122, CRT.green, 1.6),
  label(70, 136, 'GLUCOSE FALLS -> SET POINT', { fill: CRT.muted, size: 6, anchor: 'middle', weight: 'normal' }),
  `<ellipse cx="264" cy="92" rx="68" ry="42" fill="${CRT.red}" fill-opacity="0.05" stroke="${CRT.red}" stroke-width="1.6" stroke-dasharray="5 4"/>`,
  label(264, 40, 'POSITIVE FEEDBACK', { fill: CRT.red, size: 7.6, anchor: 'middle' }),
  `<circle cx="232" cy="84" r="15" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.6"/>`,
  label(232, 87, 'LABOR', { fill: CRT.amber, size: 6, anchor: 'middle' }),
  arrow(248, 84, 276, 84, CRT.red, 1.6),
  `<circle cx="294" cy="84" r="17" fill="${CRT.red}" fill-opacity="0.14" stroke="${CRT.red}" stroke-width="1.6"/>`,
  label(294, 87, 'OXYTOCIN', { fill: CRT.red, size: 5.6, anchor: 'middle' }),
  arrow(294, 102, 258, 122, CRT.red, 1.6),
  label(264, 136, 'STRONGER CONTRACTIONS -> AMPLIFY', { fill: CRT.muted, size: 6, anchor: 'middle', weight: 'normal' }),
  panel(16, 150, 104, 38, 'NEGATIVE LOOP', ['High glucose -> insulin', 'Lower glucose -> stop insulin'], CRT.green),
  panel(128, 150, 104, 38, 'POSITIVE LOOP', ['Oxytocin -> contractions', 'Contractions -> more oxytocin'], CRT.red),
  panel(240, 150, 104, 38, 'HOMEOSTASIS', ['Set point stays stable', 'Positive loop drives a finish'], CRT.cyan),
  footer('NEGATIVE FEEDBACK OPPOSES THE STIMULUS · POSITIVE FEEDBACK REINFORCES THE STIMULUS', 197)
], 'Feedback loops');

DETAILED_FIGURES['bio-adv-cholera-signal'] = dfig('Cholera Toxin and Disrupted Signaling', 'Cholera toxin locks Gs active and keeps cAMP high, causing CFTR chloride and water loss, with cancer signaling notes.', [
  heading('SIGNAL DISRUPTION: CHOLERA TOXIN AND ONCOGENES'),
  node(16, 42, 62, 28, 'CHOLERA TOXIN', CRT.red, 'locks Gs on'), arrow(78, 56, 96, 56, CRT.red, 1.6),
  node(98, 42, 60, 28, 'Gs ALWAYS ACTIVE', CRT.amber), arrow(158, 56, 176, 56, CRT.red, 1.6),
  node(178, 42, 68, 28, 'cAMP HIGH', CRT.cyan, 'not stopped'), arrow(246, 56, 264, 56, CRT.red, 1.6),
  node(266, 42, 78, 28, 'CFTR OPEN', CRT.green, 'Cl- + water out'),
  panel(16, 88, 104, 58, 'EFFECT IN GUT', ['Cl- leaves cells', 'Water follows by osmosis', 'Massive watery diarrhea', 'Severe dehydration'], CRT.red),
  panel(128, 88, 104, 58, 'NORMAL CONTROL', ['Ligand activated briefly', 'GTP hydrolyzed to GDP', 'cAMP falls', 'Signal stops'], CRT.green),
  panel(240, 88, 104, 58, 'CANCER LINK', ['Oncogene: stuck ON', 'Tumor suppressor: lost OFF', 'Ras stays active', 'Cells divide too much'], CRT.amber),
  arrow(60, 158, 60, 174, CRT.green, 1.4), label(60, 188, 'TREATMENT: FLUIDS + ELECTROLYTES', { fill: CRT.muted, size: 6.5, anchor: 'middle', weight: 'normal' }),
  footer('TOXINS OR MUTATIONS CAN LOCK A SIGNAL PATHWAY ON OR OFF', 197)
], 'Cholera toxin and disrupted signaling');

DETAILED_FIGURES['bio-adv-z-scheme'] = dfig('Z-Scheme Light Reactions and Cyclic Electron Flow', 'Z-scheme energy diagram from Photosystem II through the electron transport chain to Photosystem I, with cyclic flow and ATP.', [
  heading('Z-SCHEME: LINEAR AND CYCLIC ELECTRON FLOW'),
  `<line x1="42" y1="150" x2="330" y2="150" stroke="${CRT.green}" stroke-width="1.4"/><line x1="42" y1="44" x2="42" y2="150" stroke="${CRT.green}" stroke-width="1.4"/>`,
  label(34, 44, 'ENERGY', { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }),
  `<rect x="62" y="112" width="54" height="22" rx="5" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
  label(89, 126, 'PS II', { fill: CRT.cyan, size: 7.5, anchor: 'middle' }),
  arrow(89, 112, 89, 74, CRT.green, 1.5), label(112, 74, 'e- energized', { fill: CRT.green, size: 6 }),
  `<path d="M 116 72 L 168 88 L 220 76 L 274 88 L 318 60" fill="none" stroke="${CRT.amber}" stroke-width="2"/>`,
  ...[[168,88],[220,76],[274,88]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${CRT.amber}" fill-opacity="0.5" stroke="${CRT.amber}" stroke-width="1.2"/>`),
  label(168, 104, 'PQ / cyt b6f', { fill: CRT.muted, size: 5.8, anchor: 'middle', weight: 'normal' }),
  `<rect x="274" y="56" width="54" height="22" rx="5" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.6"/>`,
  label(301, 70, 'PS I', { fill: CRT.green, size: 7.5, anchor: 'middle' }),
  label(302, 44, 'NADP+ -> NADPH', { fill: CRT.cyan, size: 6, anchor: 'middle' }),
  label(52, 164, 'H2O -> O2 + H+', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
  `<path d="M 282 56 Q 220 150 96 112" fill="none" stroke="${CRT.red}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
  label(190, 142, 'CYCLIC FLOW: PS I returns electrons; only ATP made', { fill: CRT.red, size: 6.2, anchor: 'middle', weight: 'normal' }),
  panel(16, 170, 104, 18, 'LINEAR', ['H2O -> O2 + ATP + NADPH'], CRT.green),
  panel(128, 170, 104, 18, 'CYCLIC', ['No O2, no NADPH, ATP only'], CRT.red),
  panel(240, 170, 104, 18, 'PROTON GRADIENT', ['H+ builds in thylakoid lumen'], CRT.amber),
  footer('LIGHT DRIVES ELECTRONS UP IN ENERGY THROUGH PS II AND PS I', 197)
], 'Z-scheme and cyclic electron flow');

DETAILED_FIGURES['bio-adv-c4-cam'] = dfig('C3, C4 and CAM Photosynthesis Adaptations', 'Comparison of C3, C4, and CAM carbon fixation with leaf anatomy, PEP carboxylase, bundle sheath cells, and day/night stomata.', [
  heading('C3 vs. C4 vs. CAM: CARBON FIXATION ADAPTATIONS'),
  panel(14, 34, 104, 74, 'C3 PATHWAY', ['Rubisco fixes CO2 directly', 'First product: 3-carbon', 'Stomata open in day', 'Photorespiration in hot dry air'], CRT.cyan),
  `<rect x="128" y="34" width="104" height="74" rx="7" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="1.5"/>`,
  label(180, 50, 'C4 PATHWAY', { fill: CRT.green, size: 8, anchor: 'middle' }),
  label(138, 68, 'Mesophyll: PEP + CO2 -> OAA', { fill: CRT.muted, size: 6, weight: 'normal' }),
  label(138, 82, 'Malate -> bundle sheath', { fill: CRT.muted, size: 6, weight: 'normal' }),
  label(138, 96, 'Rubisco in bundle sheath', { fill: CRT.muted, size: 6, weight: 'normal' }),
  panel(242, 34, 104, 74, 'CAM PATHWAY', ['Stomata open at night', 'CO2 stored as malate', 'Stomata closed in day', 'Saves water in deserts'], CRT.amber),
  `<rect x="24" y="126" width="90" height="40" rx="6" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
  label(69, 142, 'MESOPHYLL CELL', { fill: CRT.cyan, size: 6.2, anchor: 'middle' }),
  arrow(114, 146, 144, 146, CRT.green, 1.6),
  `<rect x="146" y="126" width="90" height="40" rx="6" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1.4"/>`,
  label(191, 142, 'BUNDLE SHEATH', { fill: CRT.green, size: 6.2, anchor: 'middle' }),
  `<circle cx="276" cy="146" r="18" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.4"/><path d="M 276 128 A 18 18 0 0 1 276 164 Z" fill="${CRT.amber}" fill-opacity="0.35"/>`,
  label(276, 176, 'DAY / NIGHT', { fill: CRT.amber, size: 6, anchor: 'middle' }),
  footer('C4 SEPARATES CO2 CAPTURE BY SPACE · CAM SEPARATES IT BY TIME · BOTH REDUCE PHOTORESPIRATION', 197)
], 'C3, C4 and CAM photosynthesis');

DETAILED_FIGURES['bio-adv-krebs-detail'] = dfig('Glycolysis, Pyruvate Oxidation, and the Citric Acid Cycle', 'Detailed flow from glucose through pyruvate and acetyl-CoA into the Krebs cycle, with CO2, NADH, FADH2, and GTP outputs.', [
  heading('GLYCOLYSIS -> PYRUVATE OXIDATION -> CITRIC ACID CYCLE'),
  node(14, 40, 62, 30, 'GLUCOSE', CRT.amber, '6C'), arrow(76, 55, 90, 55, CRT.green, 1.6),
  node(92, 40, 66, 30, 'GLYCOLYSIS', CRT.cyan, '2 pyruvate'), arrow(158, 55, 172, 55, CRT.green, 1.6),
  node(174, 40, 72, 30, 'PYRUVATE', CRT.amber, '3C'), arrow(246, 55, 260, 55, CRT.green, 1.6),
  node(262, 40, 82, 30, 'ACETYL-CoA', CRT.green, '2C enters cycle'),
  `<circle cx="180" cy="112" r="46" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
  label(180, 78, 'CITRIC ACID CYCLE', { fill: CRT.green, size: 7.2, anchor: 'middle' }),
  ...['CITRATE', 'ISOCITRATE', 'a-KG', 'SUCCINYL-CoA', 'SUCCINATE', 'FUMARATE', 'MALATE', 'OAA'].map((t, i) => {
    const a = (-90 + i * 45) * Math.PI / 180;
    const x = 180 + Math.cos(a) * 36, y = 112 + Math.sin(a) * 36;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.1"/>${label(x.toFixed(1), (y + 2).toFixed(1), t, { fill: CRT.cyan, size: 4.8, anchor: 'middle', weight: 'normal' })}`;
  }),
  label(180, 176, 'PER CYCLE: 3 NADH + 1 FADH2 + 1 GTP + 2 CO2', { fill: CRT.amber, size: 6.8, anchor: 'middle' }),
  panel(252, 88, 94, 78, 'ENERGY ACCOUNTING', ['NADH -> ETC', 'FADH2 -> ETC', 'GTP -> ATP', 'CO2 released'], CRT.green),
  footer('GLYCOLYSIS IN CYTOPLASM · KREBS CYCLE IN MITOCHONDRIAL MATRIX · ETC ON INNER MEMBRANE', 195)
], 'Krebs cycle details');

DETAILED_FIGURES['bio-adv-uncoupler'] = dfig('Oxidative Phosphorylation, Uncoupling, and Anaerobic Pathways', 'Electron transport chain and ATP synthase with proton gradient, uncoupling protein heat production, cyanide block, and fermentation.', [
  heading('OXIDATIVE PHOSPHORYLATION AND UNCOUPLING'),
  `<rect x="30" y="58" width="200" height="70" rx="8" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
  ...['I', 'II', 'III', 'IV'].map((t, i) => `<ellipse cx="${54 + i * 46}" cy="88" rx="14" ry="22" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.5"/>${label(54 + i * 46, 92, t, { fill: CRT.cyan, size: 8, anchor: 'middle' })}`),
  arrow(66, 72, 240, 72, CRT.green, 1.6), label(155, 54, 'H+ PUMPED OUT', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
  `<circle cx="294" cy="88" r="23" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.8"/>`,
  label(294, 86, 'ATP\nSYNTHASE'.split('\n')[0], { fill: CRT.amber, size: 6.4, anchor: 'middle' }), label(294, 97, 'ADP -> ATP', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
  arrow(294, 62, 294, 44, CRT.amber, 1.8), label(294, 38, 'H+ BACK IN', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
  panel(16, 132, 104, 52, 'UNCUPLING', ['Proton gradient leaks', 'Energy lost as heat', 'Brown fat thermogenin', 'No ATP from leak'], CRT.red),
  panel(128, 132, 104, 52, 'INHIBITORS', ['Cyanide blocks complex IV', 'O2 cannot accept electrons', 'ETC stops', 'ATP falls'], CRT.amber),
  panel(240, 132, 104, 52, 'ANAEROBIC', ['No O2 terminal acceptor', 'Fermentation regenerates NAD+', 'Lactate or ethanol made', 'Only glycolysis ATP'], CRT.cyan),
  footer('CHEMIOSMOSIS: H+ GRADIENT POWERS ATP SYNTHASE · UNCOUPLING MAKES HEAT', 197)
], 'Oxidative phosphorylation and uncoupling');

DETAILED_FIGURES['bio-adv-kinetochore'] = dfig('Mitotic Spindle and Kinetochore Attachment', 'Spindle poles, kinetochore microtubules, centromeres, cohesin, and the spindle assembly checkpoint during anaphase.', [
  heading('MITOTIC APPARATUS AND CHROMOSOME SEGREGATION'),
  `<circle cx="38" cy="92" r="12" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.8"/>`,
  `<circle cx="322" cy="92" r="12" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.8"/>`,
  label(38, 118, 'CENTROSOME', { fill: CRT.amber, size: 6, anchor: 'middle' }), label(322, 118, 'CENTROSOME', { fill: CRT.amber, size: 6, anchor: 'middle' }),
  ...Array.from({ length: 10 }, (_, i) => {
    const id = i < 5 ? CRT.cyan : CRT.green;
    return `<line x1="52" y1="90" x2="${158 + (i % 5) * 8}" y2="${54 + (i % 5) * 16}" stroke="${id}" stroke-width="1" stroke-opacity="0.7"/>` +
      `<line x1="308" y1="90" x2="${202 - (i % 5) * 8}" y2="${54 + (i % 5) * 16}" stroke="${id}" stroke-width="1" stroke-opacity="0.7"/>`;
  }),
  `<rect x="166" y="64" width="28" height="48" rx="10" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
  `<rect x="166" y="84" width="28" height="10" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="1.5"/>`,
  label(180, 136, 'CENTROMERE + KINETOCHORE', { fill: CRT.red, size: 6.4, anchor: 'middle' }),
  `<line x1="170" y1="64" x2="170" y2="112" stroke="${CRT.cyan}" stroke-width="2.4"/><line x1="190" y1="64" x2="190" y2="112" stroke="${CRT.green}" stroke-width="2.4"/>`,
  panel(16, 148, 102, 38, 'SPINDLE CHECKPOINT', ['Check attachment + tension', 'Mad2 stops APC until ready'], CRT.amber),
  panel(128, 148, 104, 38, 'ANAPHASE TRIGGER', ['APC activates separase', 'Cohesin is cut', 'Chromatids separate'], CRT.cyan),
  panel(242, 148, 102, 38, 'RESULT', ['One chromatid per pole', 'Cell plate or furrow forms'], CRT.green),
  footer('MICROTUBULES PULL SISTER CHROMATIDS TO OPPOSITE POLES', 197)
], 'Mitotic apparatus and kinetochores');

DETAILED_FIGURES['bio-adv-p53-pathway'] = dfig('Cyclin-CDK Control and p53 DNA Damage Pathway', 'Cyclin-CDK activates cell cycle steps, while DNA damage signals through p53 and p21 to pause the cycle or trigger apoptosis.', [
  heading('CELL CYCLE CONTROL: CYCLIN-CDK, CHECKPOINTS AND p53'),
  node(16, 42, 56, 30, 'DNA DAMAGE', CRT.red, 'breaks or errors'), arrow(72, 57, 88, 57, CRT.red, 1.6),
  node(90, 42, 54, 30, 'ATM / ATR', CRT.amber), arrow(144, 57, 160, 57, CRT.amber, 1.6),
  node(162, 42, 60, 30, 'p53', CRT.green, 'main guardian'), arrow(222, 57, 238, 57, CRT.green, 1.6),
  node(240, 42, 62, 30, 'p21', CRT.cyan, 'CDK inhibitor'), arrow(302, 72, 302, 92, CRT.cyan, 1.6),
  node(252, 94, 96, 28, 'CDK BLOCKED', CRT.cyan, 'G1 arrest'),
  panel(16, 88, 104, 58, 'NORMAL CYCLE', ['Cyclin rises -> CDK active', 'Rb phosphorylated -> E2F', 'S phase genes turn on', 'Cells divide once'], CRT.green),
  panel(128, 88, 104, 58, 'REPAIR OR DEATH', ['p53 pauses for repair', 'If damage is fixed: resume', 'If not: Bax -> apoptosis', 'Stops damaged cells'], CRT.amber),
  panel(16, 158, 104, 30, 'ONCOGENE', ['Mutation turns protein ON'], CRT.red),
  panel(128, 158, 104, 30, 'TUMOR SUPPRESSOR', ['Mutation loses brake'], CRT.red),
  panel(240, 158, 104, 30, 'MDM2 LOOP', ['p53 turns MDM2 on'], CRT.muted),
  footer('CYCLIN-CDK DRIVES THE CYCLE · p53 STOPS IT WHEN DNA IS DAMAGED', 197)
], 'p53 and cell cycle control');

DETAILED_FIGURES['bio-adv-synapsis'] = dfig('Meiosis I Synapsis and the Synaptonemal Complex', 'Homologous chromosomes pair with a synaptonemal complex, form chiasmata, and separate in meiosis I to make haploid cells.', [
  heading('MEIOSIS I: SYNAPSIS, CROSSING OVER AND REDUCTION'),
  `<path d="M 32 52 Q 180 26 328 52" fill="none" stroke="${CRT.green}" stroke-width="1.4"/>`,
  `<path d="M 32 74 Q 180 48 328 74" fill="none" stroke="${CRT.red}" stroke-width="1.4"/>`,
  `<path d="M 32 52 Q 180 60 328 52 M 32 74 Q 180 66 328 74" fill="none" stroke="${CRT.amber}" stroke-width="2"/>`,
  label(180, 94, 'SYNAPTONEMAL COMPLEX HOLDS HOMOLOGS TOGETHER', { fill: CRT.amber, size: 6.8, anchor: 'middle' }),
  `<line x1="40" y1="122" x2="128" y2="122" stroke="${CRT.cyan}" stroke-width="5"/><line x1="40" y1="136" x2="128" y2="136" stroke="${CRT.red}" stroke-width="5"/>`,
  `<line x1="232" y1="122" x2="320" y2="122" stroke="${CRT.cyan}" stroke-width="5"/><line x1="232" y1="136" x2="320" y2="136" stroke="${CRT.red}" stroke-width="5"/>`,
  arrow(136, 129, 224, 129, CRT.green, 1.8), label(180, 114, 'CHIASMA + EXCHANGE', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
  panel(16, 152, 102, 34, 'PROPHASE I', ['Pairing, synapsis, crossing over'], CRT.cyan),
  panel(128, 152, 104, 34, 'METAPHASE I', ['Homologs line up as pairs'], CRT.amber),
  panel(242, 152, 102, 34, 'ANAPHASE I', ['Homologs separate; 2n -> n'], CRT.green),
  footer('SYNAPSIS + CROSSING OVER + INDEPENDENT ASSORTMENT CREATE GENETIC VARIATION', 197)
], 'Meiosis synapsis and crossing over');

DETAILED_FIGURES['bio-adv-chrom-mut'] = dfig('Nondisjunction, Chromosomal Rearrangements, and Ploidy', 'Nondisjunction causes trisomy or monosomy, while deletion, duplication, inversion, translocation, and polyploidy change chromosomes.', [
  heading('CHROMOSOME NUMBER AND STRUCTURAL CHANGES'),
  panel(14, 34, 104, 70, 'NONDISJUNCTION', ['Homologs fail to separate', 'Trisomy = 2n + 1', 'Monosomy = 2n - 1', 'Karyotype shows change'], CRT.red),
  panel(128, 34, 104, 70, 'STRUCTURAL MUTATIONS', ['Deletion: segment lost', 'Duplication: segment repeated', 'Inversion: segment reversed', 'Translocation: exchange'], CRT.amber),
  panel(242, 34, 104, 70, 'POLYPLOIDY', ['Extra whole sets', '3n, 4n, 6n', 'Common in plants', 'Allopolyploid = mixed sets'], CRT.green),
  `<line x1="36" y1="128" x2="100" y2="128" stroke="${CRT.cyan}" stroke-width="6" stroke-linecap="round"/>`,
  `<line x1="36" y1="150" x2="100" y2="150" stroke="${CRT.red}" stroke-width="6" stroke-linecap="round"/>`,
  `<line x1="150" y1="128" x2="214" y2="128" stroke="${CRT.cyan}" stroke-width="6" stroke-linecap="round"/>`,
  `<path d="M 180 128 L 214 150" stroke="${CRT.red}" stroke-width="6"/>`,
  label(68, 170, 'NORMAL PAIR', { fill: CRT.muted, size: 6, anchor: 'middle', weight: 'normal' }),
  label(182, 170, 'TRANSLOCATION', { fill: CRT.muted, size: 6, anchor: 'middle', weight: 'normal' }),
  panel(242, 112, 104, 52, 'EFFECTS', ['Down syndrome trisomy 21', 'Turner 45,X', 'Philadelphia translocation', 'New plant species'], CRT.cyan),
  footer('CHECK KARYOTYPE: COUNT CHROMOSOMES AND CHECK LARGE SEGMENTS', 197)
], 'Chromosomal mutations and ploidy');

DETAILED_FIGURES['bio-adv-chi-square'] = dfig('Dihybrid Cross and Chi-Square Test', 'Dihybrid 9:3:3:1 expected counts compared with observed data, chi-square formula, degrees of freedom, and conclusion logic.', [
  heading('DIHYBRID CROSS AND CHI-SQUARE GOODNESS OF FIT'),
  `<rect x="22" y="44" width="180" height="78" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.3"/>`,
  ...['PHENOTYPE', 'EXPECTED', 'OBSERVED', '(O-E)^2/E'].map((t, i) => label(34 + i * 46, 60, t, { fill: CRT.cyan, size: 6.2 })),
  ...['A_B_ 9/16', 'A_bb 3/16', 'aaB_ 3/16', 'aabb 1/16'].map((t, r) => {
    const y = 76 + r * 11;
    return [label(34, y, t, { fill: CRT.muted, size: 6, weight: 'normal' }), label(80, y, String([9,3,3,1][r] * 10), { fill: CRT.muted, size: 6, weight: 'normal' }), label(126, y, String([84,28,32,16][r]), { fill: CRT.amber, size: 6, weight: 'normal' }), label(172, y, String([0.36,0.14,0.14,1.0][r]), { fill: CRT.green, size: 6, weight: 'normal' })].join('');
  }),
  panel(214, 34, 132, 58, 'CHI-SQUARE FORMULA', ['chi-square = sum (O - E)^2 / E', 'df = categories - 1', 'Compare to critical value', 'p < 0.05 = reject H0'], CRT.cyan),
  panel(214, 98, 132, 48, 'CONCLUSION', ['Below critical: fail to reject', 'Above critical: data differ', 'Check sample size and assumptions'], CRT.green),
  panel(22, 132, 180, 48, 'DIHYBRID RATIO', ['RrYy x RrYy -> 9:3:3:1', 'Independent assortment expected', 'Probability rules predict counts'], CRT.amber),
  footer('CHI-SQUARE MEASURES HOW FAR OBSERVED DATA DEVIATE FROM EXPECTED', 197)
], 'Chi-square goodness of fit');

DETAILED_FIGURES['bio-adv-gene-map'] = dfig('Gene Mapping, Linkage, and Recombination Frequency', 'Linked genes on a chromosome with map distances in map units, recombination frequency calculation, and testcross logic.', [
  heading('GENE MAP: LINKAGE AND RECOMBINATION FREQUENCY'),
  `<line x1="24" y1="70" x2="336" y2="70" stroke="${CRT.green}" stroke-width="4" stroke-linecap="round"/>`,
  ...['A', 'B', 'C', 'D'].map((g, i) => {
    const x = 52 + i * 82;
    return `<line x1="${x}" y1="58" x2="${x}" y2="82" stroke="${CRT.amber}" stroke-width="2"/>${label(x, 52, g, { fill: CRT.amber, size: 8, anchor: 'middle' })}`;
  }),
  label(93, 96, '12 MU', { fill: CRT.cyan, size: 6.5, anchor: 'middle' }), label(175, 96, '8 MU', { fill: CRT.cyan, size: 6.5, anchor: 'middle' }), label(257, 96, '15 MU', { fill: CRT.cyan, size: 6.5, anchor: 'middle' }),
  label(180, 116, '1 MAP UNIT = 1% RECOMBINANT OFFSPRING', { fill: CRT.muted, size: 6.6, anchor: 'middle', weight: 'normal' }),
  panel(16, 130, 104, 54, 'RECOMBINATION', ['RF = recombinants / total x 100', 'Higher RF: far apart', 'Low RF: closely linked'], CRT.cyan),
  panel(128, 130, 104, 54, 'TESTCROSS', ['Heterozygote x recessive', 'Reveals gamete types', 'Parental vs recombinant'], CRT.green),
  panel(240, 130, 104, 54, 'LINKAGE MAP', ['Order genes by RF', 'Add map units along chromosome', 'Crossing over breaks linkage'], CRT.amber),
  footer('GENES FAR APART RECOMBINE MORE OFTEN THAN GENES CLOSE TOGETHER', 197)
], 'Gene mapping and recombination');

DETAILED_FIGURES['bio-adv-x-inactivation'] = dfig('Sex-Linked Inheritance and X-Inactivation', 'X-linked pedigree with affected males, carrier females, and X-inactivation forming a Barr body in female cells.', [
  heading('SEX-LINKED TRAITS AND X-INACTIVATION'),
  `<rect x="24" y="46" width="24" height="24" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
  `<circle cx="92" cy="58" r="12" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
  `<rect x="44" y="102" width="24" height="24" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="2"/>`,
  `<circle cx="112" cy="114" r="12" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="2"/>`,
  `<line x1="36" y1="70" x2="36" y2="102" stroke="${CRT.green}" stroke-width="1.4"/><line x1="36" y1="86" x2="92" y2="86" stroke="${CRT.green}" stroke-width="1.4"/><line x1="92" y1="70" x2="92" y2="86" stroke="${CRT.green}" stroke-width="1.4"/>`,
  label(70, 150, 'SQUARE = MALE (XY)', { fill: CRT.cyan, size: 6.4 }), label(70, 162, 'SHADED = AFFECTED', { fill: CRT.red, size: 6.4 }), label(70, 174, 'HALF = CARRIER FEMALE', { fill: CRT.amber, size: 6.4 }),
  `<circle cx="224" cy="94" r="20" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="2"/>`,
  label(224, 98, 'X', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
  `<circle cx="270" cy="94" r="20" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="2"/>`,
  label(270, 98, 'X', { fill: CRT.cyan, size: 8, anchor: 'middle' }), label(270, 118, 'BARR BODY', { fill: CRT.amber, size: 6, anchor: 'middle' }),
  arrow(252, 94, 260, 94, CRT.amber, 1.6),
  panel(16, 132, 104, 52, 'X-LINKED CROSS', ['Males have one X', 'One recessive allele shows', 'Carrier mother passes allele'], CRT.cyan),
  panel(128, 132, 104, 52, 'X-INACTIVATION', ['One X condenses', 'Forms Barr body', 'Females are mosaics'], CRT.amber),
  panel(240, 132, 104, 52, 'EXAMPLES', ['Red-green colorblindness', 'Hemophilia', 'Tortoiseshell cat'], CRT.green),
  footer('MALES ARE HEMIZYGOUS FOR X-LINKED GENES · FEMALES INACTIVATE ONE X', 197)
], 'X-linked inheritance and X-inactivation');

DETAILED_FIGURES['bio-adv-imprinting'] = dfig('Extranuclear Inheritance and Genomic Imprinting', 'Mitochondrial and chloroplast DNA pass through the maternal line, while genomic imprinting marks alleles by parent of origin.', [
  heading('EXTRANUCLEAR INHERITANCE AND GENOMIC IMPRINTING'),
  `<ellipse cx="62" cy="70" rx="42" ry="30" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="2"/>`,
  `<circle cx="52" cy="66" r="8" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1.4"/><circle cx="72" cy="80" r="8" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1.4"/>`,
  label(62, 114, 'MITOCHONDRIAL DNA', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
  `<circle cx="150" cy="70" r="22" fill="${CRT.red}" fill-opacity="0.15" stroke="${CRT.red}" stroke-width="1.6"/>`,
  label(150, 74, 'EGG', { fill: CRT.red, size: 7, anchor: 'middle' }),
  `<circle cx="210" cy="70" r="12" fill="${CRT.cyan}" fill-opacity="0.15" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
  label(210, 73, 'SPERM', { fill: CRT.cyan, size: 5.4, anchor: 'middle' }),
  label(150, 110, 'MITOCHONDRIA MOSTLY FROM EGG (MATERNAL)', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  `<rect x="252" y="44" width="90" height="60" rx="8" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
  label(297, 58, 'IMPRINTING', { fill: CRT.amber, size: 7.4, anchor: 'middle' }),
  label(262, 76, 'PATERNAL ALLELE', { fill: CRT.cyan, size: 6, weight: 'normal' }), label(262, 90, 'MATERNAL ALLELE', { fill: CRT.red, size: 6, weight: 'normal' }),
  `<circle cx="336" cy="74" r="4" fill="${CRT.amber}"/><circle cx="336" cy="90" r="4" fill="${CRT.muted}"/>`,
  panel(16, 130, 104, 54, 'EPIGENETIC MARK', ['DNA methylation', 'Silences one allele', 'Mark is inherited', 'Does not change bases'], CRT.cyan),
  panel(128, 130, 104, 54, 'EXAMPLES', ['Prader-Willi', 'Angelman', 'Parent-of-origin effect'], CRT.amber),
  panel(240, 130, 104, 54, 'EXTRANUCLEAR', ['Mitochondrial disease', 'Maternal inheritance', 'Chloroplast DNA in plants'], CRT.green),
  footer('EXTRANUCLEAR DNA FOLLOWS THE MOTHER · IMPRINTING SILENCES ONE PARENTAL ALLELE', 197)
], 'Extranuclear inheritance and imprinting');

DETAILED_FIGURES['bio-adv-rep-complex'] = dfig('DNA Replication Fork and Proofreading', 'Replication fork with helicase, topoisomerase, primase, DNA polymerase, leading and lagging strands, ligase, and telomerase.', [
  heading('REPLICATION FORK: ENZYMES AND PROOFREADING'),
  `<path d="M 32 56 L 160 88 L 32 120" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
  `<path d="M 32 132 L 160 92 L 32 148" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
  `<path d="M 44 56 L 158 88" fill="none" stroke="${CRT.amber}" stroke-width="1.4" stroke-dasharray="3 3"/>`,
  label(92, 44, 'HELICASE UNWINDS', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
  label(26, 54, '5\'', { fill: CRT.cyan, size: 7 }), label(26, 150, '3\'', { fill: CRT.green, size: 7 }),
  arrow(92, 132, 164, 116, CRT.green, 1.8), label(126, 132, 'LEADING: continuous', { fill: CRT.green, size: 6.2 }),
  arrow(92, 72, 164, 82, CRT.cyan, 1.8), label(122, 64, 'LAGGING: Okazaki', { fill: CRT.cyan, size: 6.2 }),
  panel(184, 34, 72, 70, 'FORK ENZYMES', ['Helicase unwinds', 'Topoisomerase relaxes', 'Primase makes primer', 'Polymerase adds bases', 'Ligase seals nicks'], CRT.cyan),
  panel(262, 34, 84, 70, 'ACCURACY', ['Complementary A-T, C-G', '3\' -> 5\' proofreading', 'Mismatch repair fixes', 'Errors are rare'], CRT.green),
  panel(184, 114, 72, 64, 'TELOMERES', ['Ends shorten each copy', 'Telomerase extends', 'Active in stem cells', 'Telomeres cap ends'], CRT.amber),
  panel(262, 114, 84, 64, 'RESULT', ['Semi-conservative', 'Each strand is template', 'Two identical duplexes', 'One old + one new strand'], CRT.cyan),
  footer('REPLICATION: COMPLEMENTARY BASE PAIRING + PROOFREADING KEEPS DNA ACCURATE', 197)
], 'DNA replication fork');

DETAILED_FIGURES['bio-adv-spliceosome'] = dfig('Transcription, RNA Processing, and Translation', 'Eukaryotic pre-mRNA gets a 5-prime cap, poly-A tail, and intron removal by the spliceosome before ribosome translation.', [
  heading('TRANSCRIPTION -> RNA PROCESSING -> TRANSLATION'),
  `<rect x="18" y="40" width="142" height="86" rx="8" fill="${CRT.cyan}" fill-opacity="0.05" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
  label(89, 56, 'NUCLEUS: PRE-mRNA', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
  ...['EXON 1', 'INTRON', 'EXON 2', 'INTRON', 'EXON 3'].map((t, i) => `<rect x="${28 + i * 25}" y="70" width="24" height="16" fill="${i % 2 ? CRT.red : CRT.green}" fill-opacity="0.16" stroke="${i % 2 ? CRT.red : CRT.green}" stroke-width="1.1"/>${label(40 + i * 25, 81, t, { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' })}`),
  label(89, 102, '5\' CAP + POLY-A TAIL ADDED', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  label(89, 116, 'SPLICEOSOME REMOVES INTRONS', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
  arrow(162, 84, 186, 84, CRT.green, 1.8),
  `<rect x="190" y="40" width="152" height="86" rx="8" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="1.6"/>`,
  label(266, 56, 'CYTOPLASM: RIBOSOME', { fill: CRT.green, size: 7.4, anchor: 'middle' }),
  `<ellipse cx="238" cy="82" rx="28" ry="18" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.5"/>`,
  `<ellipse cx="294" cy="82" rx="28" ry="18" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
  label(266, 86, 'mRNA CODONS', { fill: CRT.amber, size: 6, anchor: 'middle' }), label(266, 110, 'tRNA BRINGS AMINO ACIDS', { fill: CRT.muted, size: 6, anchor: 'middle', weight: 'normal' }),
  panel(18, 140, 104, 40, 'RNA PROCESSING', ['5\' cap protects', 'Poly-A tail exports', 'Introns spliced out', 'Alternative splicing'], CRT.amber),
  panel(128, 140, 104, 40, 'TRANSLATION', ['Codon = 3 bases', 'AUG = start', 'Stop codon ends', 'Polypeptide folds'], CRT.green),
  panel(240, 140, 104, 40, 'MUTATIONS', ['Point: one base', 'Frameshift: add/drop', 'May change protein'], CRT.red),
  footer('DNA -> PRE-mRNA -> MATURE mRNA -> PROTEIN (CENTRAL DOGMA)', 197)
], 'Transcription, RNA processing, translation');

DETAILED_FIGURES['bio-adv-trp-lac'] = dfig('Lac and trp Operons and Eukaryotic Gene Regulation', 'Comparison of inducible lac operon and repressible trp operon with enhancer, activator, and ncRNA control.', [
  heading('PROKARYOTIC OPERONS AND EUKARYOTIC ENHANCERS'),
  `<rect x="16" y="40" width="164" height="72" rx="7" fill="${CRT.cyan}" fill-opacity="0.05" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
  label(98, 55, 'LAC OPERON: INDUCIBLE', { fill: CRT.cyan, size: 7.2, anchor: 'middle' }),
  ...['P', 'O', 'lacZ', 'lacY', 'lacA'].map((t, i) => `<rect x="${26 + i * 29}" y="68" width="26" height="18" fill="${i < 2 ? CRT.amber : CRT.green}" fill-opacity="0.16" stroke="${i < 2 ? CRT.amber : CRT.green}" stroke-width="1.2"/>${label(39 + i * 29, 80, t, { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' })}`),
  label(98, 100, 'LACTOSE -> ALLOLACTOSE REMOVES REPRESSOR', { fill: CRT.muted, size: 5.8, anchor: 'middle', weight: 'normal' }),
  `<rect x="192" y="40" width="152" height="72" rx="7" fill="${CRT.amber}" fill-opacity="0.05" stroke="${CRT.amber}" stroke-width="1.5"/>`,
  label(268, 55, 'TRP OPERON: REPRESSIBLE', { fill: CRT.amber, size: 7.2, anchor: 'middle' }),
  ...['P', 'O', 'trpE', 'trpD', 'trpC'].map((t, i) => {
    const tx = 214 + i * 27;
    return `<rect x="${202 + i * 27}" y="68" width="24" height="18" fill="${i < 2 ? CRT.red : CRT.green}" fill-opacity="0.16" stroke="${i < 2 ? CRT.red : CRT.green}" stroke-width="1.2"/>${label(tx, 80, t, { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' })}`;
  }),
  label(268, 100, 'HIGH TRYPTOPHAN -> COREPRESSOR BINDS', { fill: CRT.muted, size: 5.8, anchor: 'middle', weight: 'normal' }),
  panel(16, 124, 104, 54, 'CAP-cAMP CONTROL', ['Low glucose: CAP active', 'Helps RNA polymerase bind', 'Positive control'], CRT.green),
  panel(128, 124, 104, 54, 'ENHANCER/ACTIVATOR', ['Activator binds enhancer', 'Loops DNA to promoter', 'Increases transcription'], CRT.cyan),
  panel(240, 124, 104, 54, 'ncRNA AND EPIGENETICS', ['miRNA blocks mRNA', 'RNAi degrades mRNA', 'Methylation silences genes'], CRT.amber),
  footer('INDUCIBLE: NORMALLY OFF, TURNED ON · REPRESSIBLE: NORMALLY ON, TURNED OFF', 197)
], 'Lac and trp operons');

DETAILED_FIGURES['bio-adv-crispr'] = dfig('Recombinant DNA, PCR, Gel Electrophoresis, and CRISPR', 'Biotechnology workflow with restriction digest and ligation, PCR cycles, gel band separation, and CRISPR-Cas9 gene editing.', [
  heading('RECOMBINANT DNA AND CRISPR-Cas9 WORKFLOW'),
  node(14, 42, 60, 30, 'PLASMID', CRT.cyan, 'vector cut'), arrow(74, 57, 90, 57, CRT.green, 1.6),
  node(92, 42, 64, 30, 'LIGASE', CRT.amber, 'joins inserts'), arrow(156, 57, 172, 57, CRT.green, 1.6),
  node(174, 42, 76, 30, 'RECOMBINANT DNA', CRT.green, 'transformation'),
  `<rect x="268" y="40" width="78" height="36" rx="6" fill="${CRT.amber}" fill-opacity="0.06" stroke="${CRT.amber}" stroke-width="1.4"/>`,
  ...Array.from({ length: 4 }, (_, i) => `<line x1="278" y1="${46 + i * 7}" x2="336" y2="${46 + i * 7}" stroke="${CRT.amber}" stroke-width="2"/>`),
  label(307, 88, 'GEL: BANDS BY SIZE', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
  panel(16, 110, 104, 68, 'PCR CYCLES', ['Denature: heat splits DNA', 'Anneal: primers bind', 'Extend: polymerase copies', 'Repeat: N = N0 x 2^n'], CRT.cyan),
  panel(128, 110, 104, 68, 'CRISPR-Cas9', ['Guide RNA finds target', 'Cas9 cuts DNA', 'Cell repairs cut', 'Gene can be disabled or edited'], CRT.red),
  panel(240, 110, 104, 68, 'SEQUENCING / CLONING', ['Read base order', 'Compare genomes', 'GMO organisms', 'Gene therapy potential'], CRT.green),
  footer('CUT -> JOIN -> COPY -> SEPARATE -> EDIT: TOOLS READ AND CHANGE DNA', 197)
], 'Biotechnology and CRISPR');

DETAILED_FIGURES['bio-adv-hw-deviation'] = dfig('Hardy-Weinberg Equilibrium and Deviation', 'Hardy-Weinberg allele and genotype equations, expected versus observed genotype frequencies, and chi-square deviation.', [
  heading('HARDY-WEINBERG EQUILIBRIUM AND CHI-SQUARE DEVIATION'),
  panel(16, 34, 104, 60, 'HARDY-WEINBERG', ['p + q = 1', 'p^2 + 2pq + q^2 = 1', 'p = dominant allele', 'q = recessive allele'], CRT.cyan),
  panel(16, 102, 104, 46, 'ASSUMPTIONS', ['No selection', 'No mutation', 'No migration', 'Random mating'], CRT.green),
  panel(128, 34, 104, 76, 'GENOTYPE MATH', ['AA = p^2', 'Aa = 2pq', 'aa = q^2', 'Phenotype ratios follow'], CRT.amber),
  `<rect x="242" y="34" width="104" height="76" rx="7" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.3"/>`,
  label(294, 50, 'OBSERVED vs EXPECTED', { fill: CRT.green, size: 7.2, anchor: 'middle' }),
  ...['P', 'PQ', 'Q'].map((t, i) => `<rect x="${254 + i * 28}" y="62" width="18" height="2" fill="transparent"/>${label(263 + i * 28, 76, t, { fill: CRT.muted, size: 6, anchor: 'middle', weight: 'normal' })}`),
  `<rect x="254" y="84" width="18" height="14" fill="${CRT.cyan}" fill-opacity="0.25" stroke="${CRT.cyan}"/>`,
  `<rect x="282" y="92" width="18" height="6" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}"/>`,
  `<rect x="310" y="80" width="18" height="18" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}"/>`,
  panel(128, 146, 104, 36, 'CHI-SQUARE', ['Compare O and E counts', 'df = categories - 1'], CRT.red),
  panel(240, 146, 106, 36, 'IF SIGNIFICANT', ['Evolution is occurring', 'Find the mechanism'], CRT.green),
  footer('HARDY-WEINBERG IS THE NULL MODEL FOR A NON-EVOLVING POPULATION', 197)
], 'Hardy-Weinberg deviation');

DETAILED_FIGURES['bio-adv-selection-curves'] = dfig('Selection Modes, Sexual Selection, and Neutral Theory', 'Three natural selection curves: directional, stabilizing, and disruptive, plus sexual selection and neutral molecular evolution.', [
  heading('NATURAL SELECTION MODES AND NEUTRAL THEORY'),
  ...['DIRECTIONAL', 'STABILIZING', 'DISRUPTIVE'].map((t, i) => {
    const x = 14 + i * 114;
    const c = [CRT.cyan, CRT.green, CRT.amber][i];
    const path = i === 0 ? 'M 26 76 Q 44 40 66 40 Q 82 42 96 54' : i === 1 ? 'M 26 66 Q 42 34 62 62 Q 82 34 96 66' : 'M 26 66 Q 42 34 54 58 Q 62 40 70 58 Q 82 34 96 66';
    return `<rect x="${x}" y="34" width="104" height="62" rx="7" fill="${c}" fill-opacity="0.05" stroke="${c}" stroke-width="1.4"/>${label(x + 52, 48, t, { fill: c, size: 7, anchor: 'middle' })}<path d="${path}" fill="none" stroke="${c}" stroke-width="2"/>${label(x + 52, 86, ['Mean shifts', 'Extremes removed', 'Two peaks form'][i], { fill: CRT.muted, size: 5.8, anchor: 'middle', weight: 'normal' })}`;
  }),
  panel(14, 112, 104, 66, 'SEXUAL SELECTION', ['Mate choice', 'Showy traits trade survival', 'Sexual dimorphism'], CRT.red),
  panel(128, 112, 104, 66, 'NEUTRAL THEORY', ['Most mutations neutral', 'Drift changes allele frequency', 'Molecular clock'], CRT.cyan),
  panel(242, 112, 104, 66, 'FITNESS AND DRIFT', ['Fitness = survival + offspring', 'Drift is random in small populations', 'Gene flow moves alleles'], CRT.green),
  footer('SELECTION SHIFTS, NARROWS, OR SPLITS TRAIT DISTRIBUTIONS', 197)
], 'Selection modes and neutral theory');

DETAILED_FIGURES['bio-adv-hybrid-zones'] = dfig('Species Concepts, Isolating Barriers, and Hybrid Zones', 'Biological, morphological, and phylogenetic species concepts with prezygotic and postzygotic barriers and hybrid zone outcomes.', [
  heading('SPECIATION: ISOLATING BARRIERS AND HYBRID ZONES'),
  panel(14, 34, 104, 66, 'SPECIES CONCEPTS', ['Biological: viable offspring', 'Morphological: structure', 'Phylogenetic: ancestry'], CRT.cyan),
  panel(128, 34, 104, 66, 'PREZYGOTIC BARRIERS', ['Habitat or timing', 'Behavior cues', 'Mechanical mismatch', 'Gametes fail to fuse'], CRT.amber),
  panel(242, 34, 104, 66, 'POSTZYGOTIC BARRIERS', ['Hybrid inviability', 'Hybrid sterility', 'Hybrid breakdown', 'Zygote cannot continue'], CRT.red),
  `<rect x="24" y="126" width="90" height="40" rx="14" fill="${CRT.green}" fill-opacity="0.07" stroke="${CRT.green}" stroke-width="1.6"/>${label(69, 150, 'POPULATION A', { fill: CRT.green, size: 6.4, anchor: 'middle' })}`,
  arrow(114, 146, 144, 146, CRT.amber, 1.7),
  `<ellipse cx="180" cy="146" rx="34" ry="20" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.6" stroke-dasharray="4 3"/>${label(180, 150, 'HYBRID ZONE', { fill: CRT.amber, size: 6, anchor: 'middle' })}`,
  arrow(214, 146, 242, 146, CRT.cyan, 1.7),
  `<rect x="244" y="126" width="90" height="40" rx="14" fill="${CRT.cyan}" fill-opacity="0.07" stroke="${CRT.cyan}" stroke-width="1.6"/>${label(289, 150, 'POPULATION B', { fill: CRT.cyan, size: 6.4, anchor: 'middle' })}`,
  footer('HYBRID ZONE OUTCOMES: FUSION, REINFORCEMENT, OR STABLE HYBRIDS', 197)
], 'Hybrid zones and speciation');

DETAILED_FIGURES['bio-adv-hox-genes'] = dfig('Evo-Devo, Hox Genes, and Mass Extinctions', 'Hox gene clusters with colinear body plan control, heterochrony, adaptive radiation, and the five major mass extinctions.', [
  heading('EVO-DEVO: HOX GENES AND MASS EXTINCTIONS'),
  `<line x1="22" y1="66" x2="222" y2="66" stroke="${CRT.green}" stroke-width="3"/>`,
  ...['Head', 'Thorax', 'Abdomen'].map((t, i) => `<rect x="${34 + i * 62}" y="46" width="52" height="18" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.3"/>${label(60 + i * 62, 59, t, { fill: CRT.amber, size: 6.2, anchor: 'middle' })}`),
  label(122, 88, 'HOX ORDER MATCHES BODY ORDER (COLINEARITY)', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  label(122, 102, 'Hox genes are master switches of development', { fill: CRT.cyan, size: 6.2, anchor: 'middle' }),
  panel(244, 34, 102, 70, 'EVO-DEVO', ['Small genetic changes', 'Big morphology changes', 'Heterochrony changes timing', 'Shared toolkit across animals'], CRT.cyan),
  panel(16, 114, 104, 34, 'MASS EXTINCTIONS', ['End-Permian', 'End-Cretaceous'], CRT.red),
  panel(128, 114, 104, 34, 'ADAPTIVE RADIATION', ['New niches fill quickly'], CRT.green),
  panel(240, 114, 106, 34, 'AFTER EXTINCTION', ['Ecosystems reorganize'], CRT.amber),
  ...Array.from({ length: 5 }, (_, i) => `<line x1="${30 + i * 28}" y1="166" x2="${30 + i * 28}" y2="182" stroke="${CRT.red}" stroke-width="${4 + i}" stroke-opacity="0.6"/>`),
  label(186, 178, 'BIG FIVE MASS EXTINCTIONS', { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }),
  footer('DEVELOPMENTAL GENES LINK EVOLUTION TO CHANGES IN BODY PLAN', 197)
], 'Hox genes and mass extinctions');

DETAILED_FIGURES['bio-adv-parsimony'] = dfig('Cladograms, Synapomorphies, and Maximum Parsimony', 'Cladogram with outgroup, derived traits, and the principle of choosing the tree with the fewest evolutionary changes.', [
  heading('CLADOGRAM: SHARED DERIVED TRAITS AND PARSIMONY'),
  `<line x1="52" y1="150" x2="52" y2="58" stroke="${CRT.green}" stroke-width="2"/>`,
  `<line x1="52" y1="58" x2="320" y2="58" stroke="${CRT.green}" stroke-width="2"/>`,
  ...['LAMPREY', 'SHARK', 'FROG', 'HUMAN'].map((t, i) => {
    const y = 74 + i * 22, x = 320 - i * 42;
    return `<line x1="${x}" y1="58" x2="${x}" y2="${y}" stroke="${CRT.cyan}" stroke-width="1.4"/>${label(x, y + 4, t, { fill: CRT.cyan, size: 6.4, anchor: 'end' })}`;
  }),
  ...[[110, 76, 'Jaws'], [170, 98, 'Lungs'], [230, 120, 'Amniotic egg'], [286, 142, 'Hair']].map(([x, y, t]) => `<circle cx="${x}" cy="58" r="4" fill="${CRT.amber}"/>${label(x + 8, y, t, { fill: CRT.amber, size: 6, weight: 'normal' })}`),
  panel(16, 34, 80, 72, 'PARSIMONY', ['Fewest changes wins', 'Count character changes', 'Simplest tree preferred'], CRT.green),
  panel(16, 116, 80, 46, 'HOMOLOGY', ['Shared ancestry', 'Same origin'], CRT.cyan),
  panel(16, 168, 80, 22, 'ANALOGY', ['Convergent, not related'], CRT.red),
  footer('CLADOGRAM BRANCHES SHOW SHARED DERIVED CHARACTERS AND COMMON ANCESTORS', 197)
], 'Cladograms and parsimony');

DETAILED_FIGURES['bio-adv-three-domains'] = dfig('Molecular Phylogeny and the Three Domains of Life', 'Phylogenetic tree of Bacteria, Archaea, and Eukarya, with orthologs, paralogs, molecular clocks, and endosymbiosis.', [
  heading('MOLECULAR PHYLOGENY AND THE THREE DOMAINS'),
  `<path d="M 40 160 Q 40 90 86 76 Q 140 60 196 70 Q 250 80 292 56" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
  `<path d="M 86 76 Q 136 112 210 112 Q 270 112 318 124" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
  `<path d="M 196 70 Q 240 40 310 42" fill="none" stroke="${CRT.amber}" stroke-width="2.4"/>`,
  label(114, 60, 'BACTERIA', { fill: CRT.green, size: 7.4 }), label(238, 130, 'ARCHAEA', { fill: CRT.cyan, size: 7.4 }), label(286, 34, 'EUKARYA', { fill: CRT.amber, size: 7.4 }),
  label(66, 176, 'COMMON ANCESTOR', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  panel(176, 146, 168, 38, 'ORTHOLOGS vs. PARALOGS', ['Orthologs: same gene by speciation', 'Paralogs: copied genes in one lineage'], CRT.cyan),
  panel(16, 34, 116, 48, 'MOLECULAR CLOCK', ['Sequence differences estimate time', 'Ribosomal RNA is widely compared'], CRT.green),
  panel(16, 88, 116, 48, 'ENDOSYMBIOSIS', ['Mitochondria and chloroplasts', 'From engulfed bacteria'], CRT.amber),
  footer('THREE DOMAINS: BACTERIA, ARCHAEA, EUKARYA · rRNA AND GENES REVEAL RELATIONSHIPS', 197)
], 'Three domains and molecular phylogeny');

DETAILED_FIGURES['bio-adv-hiv-retrovirus'] = dfig('Viral Structure, Retroviruses, and Emerging Pathogens', 'Virus particle with capsid and envelope, lytic and lysogenic cycles, and retrovirus reverse transcription into provirus.', [
  heading('VIRAL REPLICATION: LYTIC, LYSOGENIC AND RETROVIRUS'),
  `<circle cx="76" cy="84" r="34" fill="${CRT.red}" fill-opacity="0.08" stroke="${CRT.red}" stroke-width="2"/>`,
  ...Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return `<circle cx="${(76 + Math.cos(a) * 34).toFixed(1)}" cy="${(84 + Math.sin(a) * 34).toFixed(1)}" r="3" fill="${CRT.amber}"/>`; }),
  `<path d="M 58 74 Q 76 60 94 74 Q 84 94 68 94 Z" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
  label(76, 130, 'ENVELOPE + CAPSID + RNA', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  panel(126, 34, 104, 70, 'LYTIC CYCLE', ['Attach and enter', 'DNA/RNA replicated', 'New viruses assembled', 'Host cell lyses'], CRT.cyan),
  panel(240, 34, 106, 70, 'LYSOGENIC CYCLE', ['Viral DNA inserts', 'Lysogenic state', 'Copies with host genome', 'Can later exit to lytic'], CRT.amber),
  panel(126, 112, 104, 68, 'RETROVIRUS (HIV)', ['RNA -> reverse transcriptase', 'Makes DNA copy', 'Integrase inserts provirus', 'Host makes new virus'], CRT.red),
  panel(240, 112, 106, 68, 'EMERGING PATHOGENS', ['Spillover from animals', 'Mutation changes hosts', 'Deforestation and travel', 'Vaccines and tests matter'], CRT.green),
  footer('VIRUSES NEED A HOST CELL · RETROVIRUSES COPY RNA INTO DNA AND INTEGRATE', 197)
], 'Viral structure and retrovirus');

DETAILED_FIGURES['bio-adv-hgt-bacteria'] = dfig('Horizontal Gene Transfer and Quorum Sensing', 'Three horizontal gene transfer routes in bacteria: transformation, transduction, and conjugation through a pilus.', [
  heading('HORIZONTAL GENE TRANSFER AND QUORUM SENSING'),
  `<ellipse cx="72" cy="66" rx="38" ry="24" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="2"/>`,
  label(72, 69, 'RECIPIENT', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
  `<circle cx="44" cy="58" r="5" fill="${CRT.red}" fill-opacity="0.5" stroke="${CRT.red}" stroke-width="1.2"/>`,
  `<ellipse cx="272" cy="66" rx="38" ry="24" fill="${CRT.amber}" fill-opacity="0.08" stroke="${CRT.amber}" stroke-width="2"/>`,
  label(272, 69, 'DONOR', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
  `<path d="M 112 66 Q 180 50 234 66" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
  label(180, 46, 'CONJUGATION PILUS', { fill: CRT.green, size: 6.2, anchor: 'middle' }),
  panel(16, 108, 104, 70, 'TRANSFORMATION', ['Uptake of free DNA', 'From dead bacteria', 'Can acquire new genes'], CRT.cyan),
  panel(128, 108, 104, 70, 'TRANSDUCTION', ['Bacteriophage carries DNA', 'Virus infects new cell', 'Gene transfer by virus'], CRT.green),
  panel(240, 108, 106, 70, 'CONJUGATION', ['Pilus connects cells', 'Plasmid DNA transferred', 'Spreads antibiotic resistance'], CRT.amber),
  `<circle cx="24" cy="190" r="4" fill="${CRT.amber}"/><circle cx="40" cy="190" r="4" fill="${CRT.amber}"/><circle cx="56" cy="190" r="4" fill="${CRT.amber}"/>`,
  label(72, 193, 'QUORUM SENSING: HIGH CELL DENSITY -> BIOFILM / VIRULENCE GENES ON', { fill: CRT.muted, size: 6.4, weight: 'normal' }),
  footer('BACTERIA SHARE GENES BY TRANSFORMATION, TRANSDUCTION AND CONJUGATION', 197)
], 'Horizontal gene transfer');

DETAILED_FIGURES['bio-adv-leaf-cross'] = dfig('Leaf Cross Section and Plant Meristems', 'Leaf cross section with cuticle, epidermis, palisade and spongy mesophyll, vascular bundle, stomata, and meristem locations.', [
  heading('PLANT TISSUES: LEAF CROSS SECTION AND MERISTEMS'),
  `<rect x="28" y="42" width="184" height="18" rx="3" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.4"/>${label(120, 55, 'UPPER EPIDERMIS + CUTICLE', { fill: CRT.green, size: 6.2, anchor: 'middle' })}`,
  `<rect x="28" y="62" width="184" height="36" rx="3" fill="${CRT.green}" fill-opacity="0.16" stroke="${CRT.green}" stroke-width="1.2"/>`,
  ...Array.from({ length: 9 }, (_, i) => `<rect x="${38 + i * 19}" y="66" width="8" height="28" rx="3" fill="${CRT.green}" fill-opacity="0.35" stroke="${CRT.green}" stroke-width="1"/>`),
  label(120, 112, 'PALISADE MESOPHYLL: MOST CHLOROPLASTS', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  `<rect x="28" y="120" width="184" height="34" rx="3" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
  ...Array.from({ length: 16 }, (_, i) => `<circle cx="${38 + (i % 8) * 22}" cy="${130 + Math.floor(i / 8) * 14}" r="4" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1"/>`),
  label(120, 168, 'SPONGY MESOPHYLL + AIR SPACES', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  `<rect x="186" y="80" width="26" height="50" rx="10" fill="${CRT.amber}" fill-opacity="0.15" stroke="${CRT.amber}" stroke-width="1.4"/>`,
  label(199, 104, 'VEIN', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
  label(199, 142, 'XYLEM + PHLOEM', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
  `<ellipse cx="60" cy="158" rx="10" ry="5" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.4"/><ellipse cx="150" cy="158" rx="10" ry="5" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.4"/>`,
  label(60, 180, 'STOMATA + GUARD CELLS', { fill: CRT.green, size: 6, anchor: 'middle' }),
  panel(244, 34, 102, 50, 'MERISTEMS', ['Apical: length growth', 'Lateral: width growth', 'Vascular cambium'], CRT.cyan),
  panel(244, 94, 102, 50, 'TRANSPORT', ['Xylem: water one way', 'Phloem: sugars source-sink', 'Stomata control gas'], CRT.amber),
  panel(244, 154, 102, 34, 'PHOTOSYNTHESIS', ['Palisade captures light', 'Spongy allows gas flow'], CRT.green),
  footer('LEAF LAYERS MATCH THEIR JOBS: LIGHT CAPTURE, GAS EXCHANGE, AND TRANSPORT', 197)
], 'Leaf cross section and meristems');

DETAILED_FIGURES['bio-adv-xylem-phloem'] = dfig('Cohesion-Tension and Pressure-Flow Transport', 'Cohesion-tension pulls water up xylem while pressure-flow moves sugars through phloem from source to sink.', [
  heading('XYLEM: COHESION-TENSION · PHLOEM: PRESSURE-FLOW'),
  `<rect x="36" y="38" width="34" height="128" rx="8" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
  ...Array.from({ length: 5 }, (_, i) => `<circle cx="53" cy="${52 + i * 24}" r="5" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="1"/>`),
  label(53, 180, 'XYLEM', { fill: CRT.cyan, size: 7, anchor: 'middle' }),
  arrow(53, 150, 53, 44, CRT.cyan, 1.6), label(80, 54, 'WATER UP', { fill: CRT.cyan, size: 6 }),
  `<rect x="126" y="38" width="44" height="128" rx="8" fill="${CRT.amber}" fill-opacity="0.08" stroke="${CRT.amber}" stroke-width="1.8"/>`,
  label(148, 54, 'SOURCE', { fill: CRT.green, size: 6.2, anchor: 'middle' }), label(148, 112, 'SUGARS', { fill: CRT.amber, size: 6.4, anchor: 'middle' }), label(148, 158, 'SINK', { fill: CRT.red, size: 6.2, anchor: 'middle' }),
  arrow(148, 64, 148, 148, CRT.amber, 1.8), label(184, 112, 'PRESSURE FLOW', { fill: CRT.amber, size: 6.2 }),
  panel(240, 34, 106, 60, 'COHESION-TENSION', ['Transpiration pulls water', 'Cohesion holds water column', 'Adhesion to xylem wall', 'Tension in narrow tubes'], CRT.cyan),
  panel(240, 100, 106, 60, 'PRESSURE-FLOW', ['Sucrose loaded at source', 'Water follows by osmosis', 'Pressure pushes sap', 'Unloaded at sink'], CRT.amber),
  panel(16, 176, 108, 18, 'ROOT PRESSURE', ['Pushes water up at night'], CRT.green),
  panel(128, 176, 112, 18, 'STOMATA DRIVE', ['Transpiration starts pull'], CRT.red),
  footer('WATER MOVES UP XYLEM · SUGARS MOVE SOURCE TO SINK IN PHLOEM', 197)
], 'Xylem and phloem transport');

DETAILED_FIGURES['bio-adv-auxin-tropism'] = dfig('Plant Hormones, Auxin Transport, and Tropisms', 'Shoot phototropism and root gravitropism with polar auxin transport, plus gibberellin, cytokinin, ABA, and ethylene roles.', [
  heading('AUXIN, TROPISMS AND PLANT HORMONES'),
  `<path d="M 78 156 Q 78 96 104 64" fill="none" stroke="${CRT.green}" stroke-width="3"/>`,
  ...[[86,132],[92,108],[98,84],[104,64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${CRT.green}" fill-opacity="0.3" stroke="${CRT.green}" stroke-width="1.1"/>`),
  `<circle cx="140" cy="58" r="12" fill="${CRT.amber}" fill-opacity="0.25" stroke="${CRT.amber}" stroke-width="1.4"/>`,
  label(164, 62, 'LIGHT', { fill: CRT.amber, size: 6.4 }), label(60, 176, 'SHOOT BENDS TO LIGHT', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
  `<path d="M 210 40 L 210 88" stroke="${CRT.cyan}" stroke-width="3"/>`,
  `<path d="M 210 88 L 194 130 M 210 88 L 226 130" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
  label(264, 84, 'AUXIN HIGH ON LOWER SIDE', { fill: CRT.cyan, size: 6 }), label(264, 100, 'ROOT BENDS DOWN', { fill: CRT.muted, size: 6, weight: 'normal' }),
  panel(16, 124, 102, 28, 'AUXIN', ['Cell elongation, apical dominance'], CRT.cyan),
  panel(128, 124, 104, 28, 'GIBBERELLIN', ['Stem elongation, seed germination'], CRT.green),
  panel(240, 124, 106, 28, 'CYTOKININ', ['Cell division, delays aging'], CRT.amber),
  panel(16, 158, 102, 24, 'ABA', ['Stress, closes stomata, dormancy'], CRT.red),
  panel(128, 158, 104, 24, 'ETHYLENE', ['Fruit ripening, leaf drop'], CRT.amber),
  panel(240, 158, 106, 24, 'POLAR TRANSPORT', ['Auxin moves cell to cell'], CRT.cyan),
  footer('HORMONES CONTROL GROWTH, TROPISMS, RIPENING AND STRESS RESPONSES', 197)
], 'Plant hormones and tropisms');

DETAILED_FIGURES['bio-adv-phytochrome'] = dfig('Phytochromes, Circadian Rhythms, and Photoperiodism', 'Phytochrome switches between Pr and Pfr under red and far-red light, controlling photoperiod responses and the circadian clock.', [
  heading('PHYTOCHROME SWITCH, CIRCADIAN RHYTHM AND PHOTOPERIOD'),
  node(20, 48, 72, 34, 'Pr INACTIVE', CRT.cyan, 'absorbs red 660 nm'),
  arrow(92, 65, 136, 65, CRT.red, 1.8), label(114, 56, 'RED', { fill: CRT.red, size: 6.2, anchor: 'middle' }),
  node(138, 48, 76, 34, 'Pfr ACTIVE', CRT.green, 'absorbs far-red 730 nm'),
  arrow(176, 48, 132, 42, CRT.amber, 1.4), label(168, 34, 'FAR-RED -> Pr', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
  panel(238, 34, 108, 70, 'WHAT Pfr DOES', ['Signals light presence', 'Turns on genes', 'Sets flowering timing', 'Controls shade avoidance'], CRT.green),
  panel(20, 112, 104, 64, 'CIRCADIAN CLOCK', ['24-hour internal rhythm', 'Light resets clock', 'Sleep and stomata cycles'], CRT.cyan),
  panel(138, 112, 104, 64, 'PHOTOPERIODISM', ['Short-day plants flower', 'when night is long', 'Long-day plants flower', 'when night is short'], CRT.amber),
  panel(256, 112, 90, 64, 'FLOWERING', ['Leaf signals florigen', 'Bud changes to flower'], CRT.red),
  footer('PLANTS MEASURE NIGHT LENGTH AND LIGHT QUALITY TO TIME GROWTH', 197)
], 'Phytochrome and photoperiodism');

DETAILED_FIGURES['bio-adv-synapse-nt'] = dfig('Action Potential and Synaptic Transmission', 'Action potential curve with resting potential, threshold, peak, repolarization, and hyperpolarization, plus synaptic vesicle release.', [
  heading('ACTION POTENTIAL AND SYNAPTIC TRANSMISSION'),
  `<line x1="42" y1="150" x2="206" y2="150" stroke="${CRT.green}" stroke-width="1.4"/><line x1="42" y1="44" x2="42" y2="150" stroke="${CRT.green}" stroke-width="1.4"/>`,
  `<path d="M 46 110 L 86 110 L 102 44 L 118 110 L 146 128 L 198 110" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
  label(92, 92, 'THRESHOLD -55 mV', { fill: CRT.amber, size: 5.8, anchor: 'middle', weight: 'normal' }),
  label(104, 38, 'PEAK +30 mV', { fill: CRT.cyan, size: 5.8, anchor: 'middle', weight: 'normal' }),
  label(168, 140, 'HYPERPOLARIZE', { fill: CRT.red, size: 5.8, anchor: 'middle', weight: 'normal' }),
  label(28, 114, 'REST -70 mV', { fill: CRT.green, size: 5.8, anchor: 'end', weight: 'normal' }),
  label(42, 176, 'TIME ->', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
  panel(228, 34, 118, 54, 'ACTION POTENTIAL', ['Na+ in: depolarization', 'K+ out: repolarization', 'All-or-none signal', 'Refractory period follows'], CRT.cyan),
  panel(228, 94, 118, 54, 'SYNAPSE', ['Vesicles fuse via SNAREs', 'Neurotransmitter released', 'Binds ligand channels', 'Signal crosses cleft'], CRT.amber),
  panel(16, 174, 104, 18, 'MYELIN', ['Speeds saltatory conduction'], CRT.green),
  panel(128, 174, 104, 18, 'EPSP / IPSP', ['Excite or inhibit next cell'], CRT.red),
  panel(240, 174, 106, 18, 'FERTILIZATION', ['Membrane potential blocks polyspermy'], CRT.cyan),
  footer('REST -> THRESHOLD -> DEPOLARIZE -> REPOLARIZE -> RETURN TO REST', 197)
], 'Action potential and synapse');

DETAILED_FIGURES['bio-adv-bohr-shift'] = dfig('Gas Exchange, Bohr Shift, and Countercurrent Flow', 'Sigmoid hemoglobin oxygen curve with Bohr right shift at low pH and high CO2, fetal hemoglobin left shift, and countercurrent gill exchange.', [
  heading('GAS EXCHANGE: BOHR SHIFT AND COUNTERCURRENT FLOW'),
  `<line x1="40" y1="146" x2="206" y2="146" stroke="${CRT.green}" stroke-width="1.4"/><line x1="40" y1="42" x2="40" y2="146" stroke="${CRT.green}" stroke-width="1.4"/>`,
  `<path d="M 44 138 Q 96 136 128 82 Q 160 42 198 44" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
  `<path d="M 44 138 Q 110 138 148 88 Q 178 54 198 48" fill="none" stroke="${CRT.amber}" stroke-width="2.2" stroke-dasharray="4 3"/>`,
  `<path d="M 44 138 Q 80 132 102 76 Q 126 46 198 44" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
  label(42, 40, '% O2 SATURATION', { fill: CRT.muted, size: 5.8, weight: 'normal' }), label(202, 160, 'pO2', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),
  label(138, 62, 'BOHR RIGHT SHIFT', { fill: CRT.amber, size: 6, anchor: 'middle' }), label(100, 116, 'FETAL Hb LEFT', { fill: CRT.green, size: 6, anchor: 'middle' }),
  panel(220, 34, 126, 54, 'BOHR SHIFT', ['Low pH / high CO2', 'High temperature', 'Oxygen released to tissues', 'Curve shifts RIGHT'], CRT.amber),
  panel(220, 94, 126, 54, 'COUNTERCURRENT', ['Fish gill flow opposite', 'Maintains O2 gradient', 'Extracts more oxygen'], CRT.cyan),
  panel(220, 154, 126, 36, 'CIRCULATION', ['Open or closed systems', 'Hemoglobin carries O2', 'Myoglobin stores O2 in muscle'], CRT.green),
  panel(16, 158, 104, 32, 'FETAL Hb', ['Higher O2 affinity', 'Curve shifts LEFT'], CRT.green),
  footer('LOW pH AND HIGH CO2 MAKE HEMOGLOBIN RELEASE OXYGEN WHERE IT IS NEEDED', 197)
], 'Bohr shift and gas exchange');

DETAILED_FIGURES['bio-adv-hpa-axis'] = dfig('Hypothalamic-Pituitary Axes and Osmoregulation', 'HPA stress axis with CRH, ACTH, cortisol and negative feedback, plus ADH and aldosterone control of water and salt balance.', [
  heading('HYPOTHALAMUS -> PITUITARY -> ADRENAL CORTEX'),
  node(14, 42, 78, 32, 'HYPOTHALAMUS', CRT.cyan, 'releases CRH'), arrow(92, 58, 112, 58, CRT.green, 1.6),
  node(114, 42, 82, 32, 'ANTERIOR PITUITARY', CRT.amber, 'releases ACTH'), arrow(196, 58, 216, 58, CRT.green, 1.6),
  node(218, 42, 82, 32, 'ADRENAL CORTEX', CRT.red, 'releases cortisol'),
  `<path d="M 306 58 Q 344 100 250 112 Q 150 124 70 112 Q 42 100 54 74" fill="none" stroke="${CRT.red}" stroke-width="1.6" stroke-dasharray="5 3"/>`,
  label(180, 128, 'CORTISOL NEGATIVE FEEDBACK ON HYPOTHALAMUS AND PITUITARY', { fill: CRT.red, size: 6.2, anchor: 'middle' }),
  panel(16, 142, 102, 46, 'WATER BALANCE', ['ADH from posterior pituitary', 'Kidneys reabsorb water', 'High solute -> more ADH'], CRT.cyan),
  panel(128, 142, 104, 46, 'SALT BALANCE', ['Aldosterone: retain Na+', 'Water follows sodium', 'Raises blood volume'], CRT.amber),
  panel(242, 142, 104, 46, 'OSMOREGULATION', ['Hypertonic: water saved', 'Hypotonic: dilute urine', 'Freshwater vs saltwater fish'], CRT.green),
  footer('HORMONE AXES USE NEGATIVE FEEDBACK TO KEEP BLOOD AND WATER STABLE', 197)
], 'HPA axis and osmoregulation');

DETAILED_FIGURES['bio-adv-mhc-compare'] = dfig('MHC Classes and Adaptive Immunity', 'MHC I presents endogenous antigen to CD8 cytotoxic T cells while MHC II presents exogenous antigen to CD4 helper T cells.', [
  heading('MHC I vs. MHC II AND ADAPTIVE IMMUNITY'),
  `<rect x="18" y="40" width="142" height="86" rx="8" fill="${CRT.cyan}" fill-opacity="0.05" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
  label(89, 56, 'MHC I PATHWAY', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
  label(28, 74, 'All nucleated cells', { fill: CRT.muted, size: 6.2, weight: 'normal' }), label(28, 88, 'Endogenous antigen', { fill: CRT.muted, size: 6.2, weight: 'normal' }), label(28, 102, 'Presents to CD8 T cell', { fill: CRT.green, size: 6.2 }), label(28, 116, 'Cytotoxic T kills infected cell', { fill: CRT.red, size: 6.2 }),
  `<rect x="176" y="40" width="168" height="86" rx="8" fill="${CRT.amber}" fill-opacity="0.05" stroke="${CRT.amber}" stroke-width="1.5"/>`,
  label(260, 56, 'MHC II PATHWAY', { fill: CRT.amber, size: 7.4, anchor: 'middle' }),
  label(186, 74, 'Antigen-presenting cells', { fill: CRT.muted, size: 6.2, weight: 'normal' }), label(186, 88, 'Exogenous antigen', { fill: CRT.muted, size: 6.2, weight: 'normal' }), label(186, 102, 'Presents to CD4 T cell', { fill: CRT.green, size: 6.2 }), label(186, 116, 'Helper T activates B and T cells', { fill: CRT.red, size: 6.2 }),
  `<circle cx="74" cy="156" r="18" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.5"/>${label(74, 159, 'CD8', { fill: CRT.cyan, size: 6.2, anchor: 'middle' })}`,
  `<circle cx="222" cy="156" r="18" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.5"/>${label(222, 159, 'CD4', { fill: CRT.amber, size: 6.2, anchor: 'middle' })}`,
  panel(16, 176, 104, 16, 'HUMORAL', ['B cells make antibodies'], CRT.green),
  panel(128, 176, 104, 16, 'CELL-MEDIATED', ['T cells destroy infected cells'], CRT.red),
  panel(240, 176, 104, 16, 'MEMORY', ['Memory cells respond faster'], CRT.cyan),
  footer('MHC I = CD8 CYTOTOXIC · MHC II = CD4 HELPER · V(D)J MAKES DIVERSE RECEPTORS', 197)
], 'MHC classes and adaptive immunity');

DETAILED_FIGURES['bio-adv-log-growth-rate'] = dfig('Population Models, Life Tables, and Metapopulations', 'Exponential J curve and logistic S curve with carrying capacity K, plus life tables, survivorship curves, metapopulations, and mark-recapture.', [
  heading('POPULATION MODELS AND SURVIVORSHIP'),
  `<line x1="30" y1="146" x2="168" y2="146" stroke="${CRT.green}" stroke-width="1.4"/><line x1="30" y1="44" x2="30" y2="146" stroke="${CRT.green}" stroke-width="1.4"/>`,
  `<path d="M 34 142 Q 88 132 130 58 Q 152 40 166 38" fill="none" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
  `<path d="M 34 142 Q 80 94 118 86 Q 146 84 164 100" fill="none" stroke="${CRT.amber}" stroke-width="2.2"/>`,
  label(152, 54, 'J: EXPONENTIAL', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }), label(150, 116, 'S: LOGISTIC', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
  label(34, 164, 'TIME ->', { fill: CRT.muted, size: 6, weight: 'normal' }), label(30, 40, 'N', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
  panel(184, 34, 80, 58, 'GROWTH MODEL', ['dN/dt = rmax N', 'Logistic adds K', 'Fastest at K/2', 'K = carrying capacity'], CRT.cyan),
  panel(270, 34, 76, 58, 'LIFE TABLE', ['Cohort survival', 'Age-specific births', 'Survivorship curve'], CRT.green),
  panel(16, 172, 102, 18, 'TYPE I', ['Low early death'], CRT.green),
  panel(128, 172, 104, 18, 'TYPE II', ['Constant death rate'], CRT.amber),
  panel(240, 172, 106, 18, 'TYPE III', ['High early death'], CRT.red),
  `<path d="M 190 168 Q 230 126 282 168" fill="none" stroke="${CRT.cyan}" stroke-width="1.4" stroke-dasharray="3 3"/>`,
  panel(184, 100, 80, 54, 'METAPOPULATION', ['Source and sink patches', 'Migration connects patches', 'Local extinctions rescued'], CRT.amber),
  panel(270, 100, 76, 54, 'MARK-RECAPTURE', ['N = (M x n) / m', 'Tag and release', 'Estimate population size'], CRT.cyan),
  footer('POPULATION SIZE CHANGES BY BIRTHS, DEATHS, IMMIGRATION AND EMIGRATION', 197)
], 'Population models and life tables');

DETAILED_FIGURES['bio-adv-island-bio'] = dfig('Trophic Cascades, Productivity, and Island Biogeography', 'Island area species richness curve, immigration-extinction balance, trophic cascade, and productivity and diversity measures.', [
  heading('TROPHIC CASCADES, PRODUCTIVITY AND ISLAND BIOGEOGRAPHY'),
  `<line x1="36" y1="136" x2="168" y2="136" stroke="${CRT.green}" stroke-width="1.4"/><line x1="36" y1="44" x2="36" y2="136" stroke="${CRT.green}" stroke-width="1.4"/>`,
  `<path d="M 40 130 Q 80 90 120 70 Q 146 58 164 54" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
  label(36, 154, 'ISLAND AREA ->', { fill: CRT.muted, size: 6, weight: 'normal' }), label(100, 40, 'SPECIES RICHNESS', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
  `<rect x="184" y="34" width="72" height="62" rx="6" fill="${CRT.amber}" fill-opacity="0.05" stroke="${CRT.amber}" stroke-width="1.4"/>${label(220, 48, 'ISLAND BALANCE', { fill: CRT.amber, size: 6.4, anchor: 'middle' })}${label(194, 64, 'Immigration falls', { fill: CRT.muted, size: 5.8, weight: 'normal' })}${label(194, 76, 'Extinction rises', { fill: CRT.muted, size: 5.8, weight: 'normal' })}${label(194, 88, 'Equilibrium richness', { fill: CRT.green, size: 5.8 })}`,
  panel(264, 34, 82, 62, 'PRODUCTIVITY', ['GPP: total capture', 'NPP = GPP - R', 'Trophic efficiency ~10%'], CRT.green),
  `<path d="M 58 100 L 116 86 L 170 100" fill="none" stroke="${CRT.red}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
  label(116, 82, 'TROPHIC CASCADE', { fill: CRT.red, size: 5.8, anchor: 'middle' }),
  panel(16, 160, 102, 28, 'KEYSTONE SPECIES', ['Large effect on community'], CRT.cyan),
  panel(128, 160, 104, 28, 'TOP-DOWN vs BOTTOM-UP', ['Predators vs resources'], CRT.amber),
  panel(242, 160, 104, 28, 'DIVERSITY', ['Simpson D = 1 - sum p^2'], CRT.green),
  footer('ISLANDS BALANCE IMMIGRATION AND EXTINCTION; PREDATORS CAN SHAPE WHOLE COMMUNITIES', 197)
], 'Trophic cascades and island biogeography');

DETAILED_FIGURES['bio-adv-carbon-flux'] = dfig('Carbon, Nitrogen, and Phosphorus Biogeochemical Cycles', 'Carbon cycle reservoirs and fluxes, nitrogen fixation and nitrification, phosphorus weathering, and human greenhouse impacts.', [
  heading('BIOGEOCHEMICAL CYCLES: CARBON, NITROGEN AND PHOSPHORUS'),
  `<circle cx="78" cy="86" r="30" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="1.8"/>${label(78, 89, 'CO2 AIR', { fill: CRT.cyan, size: 6.4, anchor: 'middle' })}`,
  arrow(108, 74, 150, 54, CRT.green, 1.6), label(136, 46, 'photosynthesis', { fill: CRT.green, size: 5.8 }),
  `<circle cx="176" cy="56" r="24" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1.8"/>${label(176, 59, 'PLANTS', { fill: CRT.green, size: 6, anchor: 'middle' })}`,
  arrow(198, 72, 160, 116, CRT.amber, 1.6), label(200, 100, 'respiration', { fill: CRT.amber, size: 5.8 }),
  `<circle cx="128" cy="124" r="24" fill="${CRT.amber}" fill-opacity="0.08" stroke="${CRT.amber}" stroke-width="1.8"/>${label(128, 127, 'SOIL / FOSSIL', { fill: CRT.amber, size: 5.8, anchor: 'middle' })}`,
  arrow(104, 124, 76, 108, CRT.red, 1.6), label(78, 136, 'combustion', { fill: CRT.red, size: 5.8 }),
  panel(228, 34, 118, 62, 'NITROGEN CYCLE', ['Fixation: bacteria make NH3', 'Nitrification -> NO3-', 'Assimilation into proteins', 'Denitrification -> N2'], CRT.cyan),
  panel(228, 104, 118, 62, 'PHOSPHORUS CYCLE', ['Weathering releases PO4', 'Plants absorb phosphate', 'Runs off to water', 'Sediment returns slowly'], CRT.amber),
  panel(16, 158, 104, 30, 'GREENHOUSE', ['CO2 and CH4 trap heat'], CRT.red),
  panel(128, 158, 104, 30, 'EUTROPHICATION', ['Excess nutrients cause blooms'], CRT.green),
  panel(240, 158, 104, 30, 'OCEAN ACIDIFICATION', ['CO2 lowers ocean pH'], CRT.cyan),
  footer('MATTER CYCLES THROUGH LIVING AND NONLIVING RESERVOIRS; ENERGY FLOWS ONE WAY', 197)
], 'Carbon, nitrogen and phosphorus cycles');

DETAILED_FIGURES['bio-adv-extinction-vortex'] = dfig('Conservation Genetics, Extinction Vortex, and Climate Feedbacks', 'Small population genetic drift and inbreeding spiral into an extinction vortex, with effective population size and conservation actions.', [
  heading('EXTINCTION VORTEX AND CONSERVATION GENETICS'),
  `<path d="M 60 80 Q 94 38 142 56 Q 182 72 164 112 Q 148 144 112 132 Q 86 122 96 98 Q 104 78 126 82" fill="none" stroke="${CRT.red}" stroke-width="2.4"/>`,
  label(112, 164, 'SMALL POPULATION -> DRIFT -> INBREEDING -> LOWER FITNESS -> SMALLER POPULATION', { fill: CRT.red, size: 6.2, anchor: 'middle' }),
  `<circle cx="36" cy="56" r="8" fill="${CRT.cyan}" fill-opacity="0.25" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
  `<circle cx="52" cy="48" r="8" fill="${CRT.cyan}" fill-opacity="0.25" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
  panel(196, 34, 148, 54, 'GENETIC DRIFT', ['Random allele changes', 'Stronger in small populations', 'Loss of diversity'], CRT.cyan),
  panel(196, 94, 148, 54, 'EFFECTIVE POPULATION SIZE', ['Ne = 4NfNm / (Nf + Nm)', 'Sex ratio lowers Ne', 'Small Ne speeds inbreeding'], CRT.amber),
  panel(16, 174, 102, 18, 'CORRIDORS', ['Connect habitats'], CRT.green),
  panel(128, 174, 104, 18, 'CAPTIVE BREEDING', ['Protect gene pool'], CRT.cyan),
  panel(242, 174, 104, 18, 'CLIMATE FEEDBACK', ['Albedo, permafrost, CO2'], CRT.red),
  footer('PROTECT SMALL POPULATIONS: CONNECT HABITAT, KEEP NE HIGH, PRESERVE VARIATION', 197)
], 'Extinction vortex and conservation');

// __NEXT__
