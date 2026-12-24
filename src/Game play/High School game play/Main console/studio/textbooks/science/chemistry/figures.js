// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// shared by the Chemistry [Standard], [Honors], and [Advanced] textbooks.
// Pure string builders (no React, no DOM) so every figure can be rendered in
// the reader, saved to the Studio library, and reused later in slides /
// handouts / HW / quizzes.

export const CRT = {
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

function arrow(x1, y1, x2, y2, color = CRT.green, width = 2.5) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const head = 9;
  const half = 4;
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
  for (let x = 20; x < w; x += 20) {
    grid.push(`<line x1="${x}" y1="6" x2="${x}" y2="${h - 6}" stroke="${CRT.green}" stroke-opacity="0.06" stroke-width="1"/>`);
  }
  for (let y = 20; y < h; y += 20) {
    grid.push(`<line x1="6" y1="${y}" x2="${w - 6}" y2="${y}" stroke="${CRT.green}" stroke-opacity="0.06" stroke-width="1"/>`);
  }
  const scan = [];
  for (let y = 3; y < h; y += 4) {
    scan.push(`<line x1="2" y1="${y}" x2="${w - 2}" y2="${y}" stroke="#000" stroke-opacity="0.12" stroke-width="1"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(title)}" style="width:100%;height:auto;display:block;background:${CRT.bg};border-radius:6px"><title>${esc(title)}</title><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="7" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>${grid.join('')}${body}${scan.join('')}</svg>`;
}

function axes(x0, y0, x1, y1, xLabel, yLabel) {
  return [
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(x0 - 2, y1 - 10, yLabel, { size: 8.5 }),
    label(x1, y0 + 15, xLabel, { size: 8.5, anchor: 'end' })
  ].join('');
}

function tick(x, y, text, color = CRT.muted) {
  return `<circle cx="${x}" cy="${y}" r="2" fill="${color}"/>${label(x + 5, y + 3, text, { fill: color, size: 7.2, weight: 'normal' })}`;
}

// ---------------------------------------------------------------------------
// 1. Bohr atom model
// ---------------------------------------------------------------------------
function renderBohrAtomModel() {
  const cx = 180;
  const cy = 104;
  const rings = [30, 54, 78];
  const dots = [
    [0, 30, 2], [120, 30, 2],
    [0, 54, 4], [90, 54, 4], [180, 54, 4], [270, 54, 4],
    [0, 78, 4], [72, 78, 4], [144, 78, 4], [216, 78, 4], [288, 78, 4]
  ];
  const body = [
    label(14, 20, 'BOHR MODEL: SHELLS HOLD 2 · 8 · 8 ELECTRONS', { fill: CRT.cyan, size: 9.5 }),
    rings.map((r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="4 4"/>`).join(''),
    dots.map(([deg, r, count]) => {
      const rad = (deg * Math.PI) / 180;
      const x = cx + Math.cos(rad) * r;
      const y = cy + Math.sin(rad) * r;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="${CRT.cyan}" fill-opacity="0.9" stroke="${CRT.bg}" stroke-width="1"/>`;
    }).join(''),
    `<circle cx="${cx}" cy="${cy}" r="17" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="2"/>`,
    label(cx, cy + 3, 'nucleus', { fill: CRT.red, size: 7.4, anchor: 'middle' }),
    label(14, 184, 'Electrons occupy fixed energy levels around the nucleus.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(250, 40, 'n = 1', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(250, 72, 'n = 2', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(250, 104, 'n = 3', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Bohr atom model with concentric electron shells', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 2. Periodic table trends
// ---------------------------------------------------------------------------
function renderPeriodicTableTrends() {
  const cells = [];
  const startX = 40;
  const startY = 42;
  const cellW = 30;
  const cellH = 28;
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      const special = (row === 0 && col === 0) || (row === 0 && col === 6) || (row === 3 && col === 0);
      cells.push(`<rect x="${startX + col * cellW}" y="${startY + row * cellH}" width="${cellW - 2}" height="${cellH - 2}" rx="3" fill="${special ? CRT.cyan : CRT.green}" fill-opacity="${special ? 0.16 : 0.05}" stroke="${special ? CRT.cyan : CRT.greenDim}" stroke-width="1.2"/>`);
    }
  }
  const body = [
    label(12, 20, 'PERIODIC TRENDS', { fill: CRT.cyan, size: 10 }),
    ...cells,
    label(48, 58, 'H', { size: 8, anchor: 'middle' }),
    label(198, 58, 'He', { size: 8, anchor: 'middle' }),
    label(48, 86, 'Li', { size: 8, anchor: 'middle' }),
    label(48, 114, 'Na', { size: 8, anchor: 'middle' }),
    label(48, 142, 'K', { size: 8, anchor: 'middle' }),
    label(252, 86, 'F', { size: 8, anchor: 'middle' }),
    label(282, 86, 'Ne', { size: 8, anchor: 'middle' }),
    arrow(90, 34, 245, 34, CRT.cyan, 2.2),
    label(252, 30, 'electronegativity ↑', { fill: CRT.cyan, size: 8 }),
    arrow(32, 52, 32, 142, CRT.amber, 2.2),
    label(12, 164, 'atomic radius ↑ down a group', { fill: CRT.amber, size: 8, weight: 'normal' }),
    label(12, 180, 'Electronegativity rises right and up; radius increases down a group.', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(12, 192, 'Metals sit left/below; nonmetals sit upper right.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Periodic table trends for atomic radius and electronegativity', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 3. Ionic vs covalent bonds
// ---------------------------------------------------------------------------
function renderIonicVsCovalentBond() {
  const body = [
    label(12, 20, 'IONIC BOND: ELECTRON TRANSFER', { fill: CRT.cyan, size: 9.4 }),
    `<circle cx="42" cy="78" r="20" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(42, 74, 'Na', { fill: CRT.amber, size: 11, anchor: 'middle' }),
    label(42, 88, 'metal', { fill: CRT.muted, size: 7, anchor: 'middle', weight: 'normal' }),
    arrow(68, 78, 118, 78, CRT.cyan, 2.4),
    label(92, 68, 'e⁻', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    `<circle cx="152" cy="78" r="26" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(152, 74, 'Cl', { fill: CRT.green, size: 11, anchor: 'middle' }),
    label(152, 88, 'nonmetal', { fill: CRT.muted, size: 7, anchor: 'middle', weight: 'normal' }),
    label(192, 82, 'Na⁺ Cl⁻', { fill: CRT.green, size: 10 }),
    label(12, 124, 'COVALENT BOND: ELECTRON SHARING', { fill: CRT.cyan, size: 9.4 }),
    `<circle cx="58" cy="154" r="20" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(58, 158, 'H', { fill: CRT.green, size: 11, anchor: 'middle' }),
    `<circle cx="126" cy="154" r="20" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(126, 158, 'H', { fill: CRT.green, size: 11, anchor: 'middle' }),
    `<circle cx="92" cy="154" r="6" fill="${CRT.cyan}"/><circle cx="92" cy="146" r="6" fill="${CRT.cyan}"/>`,
    label(84, 148, 'e⁻', { fill: CRT.bg, size: 7, anchor: 'middle' }),
    label(160, 158, 'shared pair', { fill: CRT.muted, size: 8, weight: 'normal' }),
    label(12, 190, 'Ionic: transfer makes ions. Covalent: atoms share a pair.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Ionic bond electron transfer compared with covalent electron sharing', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 4. Reaction energy diagram
// ---------------------------------------------------------------------------
function renderReactionEnergyDiagram() {
  const body = [
    axes(44, 32, 338, 168, 'reaction progress', 'energy'),
    `<path d="M 62 140 C 108 132, 120 76, 172 68 C 216 62, 246 118, 304 126" fill="none" stroke="${CRT.red}" stroke-width="2.6"/>`,
    label(198, 58, 'activation energy', { fill: CRT.red, size: 8 }),
    `<line x1="62" y1="140" x2="304" y2="126" stroke="${CRT.amber}" stroke-width="1.6" stroke-dasharray="5 4"/>`,
    label(314, 124, 'exothermic', { fill: CRT.amber, size: 8, anchor: 'end' }),
    `<path d="M 62 118 C 108 112, 132 52, 176 48 C 222 44, 250 74, 304 82" fill="none" stroke="${CRT.cyan}" stroke-width="2.6" stroke-dasharray="6 3"/>`,
    label(314, 96, 'endothermic', { fill: CRT.cyan, size: 8, anchor: 'end' }),
    label(84, 150, 'reactants', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(286, 112, 'products', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(44, 186, 'Exothermic releases heat (products lower). Endothermic absorbs heat.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Reaction energy diagram comparing exothermic and endothermic pathways', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 5. Phase change heating curve
// ---------------------------------------------------------------------------
function renderPhaseChangeHeatingCurve() {
  const points = [
    [48, 150], [104, 104], [134, 104], [190, 58], [220, 58], [304, 24]
  ];
  const path = points.map(([x, y], index) => `${index ? 'L' : 'M'} ${x} ${y}`).join(' ');
  const body = [
    axes(44, 30, 336, 168, 'time (heat added)', 'temperature'),
    `<path d="${path}" fill="none" stroke="${CRT.green}" stroke-width="2.6"/>`,
    label(76, 94, 'solid', { fill: CRT.cyan, size: 8 }),
    label(104, 94, 'melting plateau', { fill: CRT.amber, size: 7.4 }),
    label(156, 50, 'liquid', { fill: CRT.cyan, size: 8 }),
    label(198, 50, 'boiling plateau', { fill: CRT.amber, size: 7.4 }),
    label(274, 18, 'gas', { fill: CRT.cyan, size: 8 }),
    label(44, 186, 'Temperature stays flat during phase changes while heat breaks attractions.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Phase change heating curve with solid, liquid, and gas plateaus', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 6. pH scale
// ---------------------------------------------------------------------------
function renderPhScaleCrt() {
  const stops = [];
  const x0 = 34;
  const x1 = 326;
  const y = 88;
  for (let i = 0; i < 14; i += 1) {
    const t = i / 13;
    const x = x0 + t * (x1 - x0);
    const color = t < 0.45 ? CRT.red : t < 0.55 ? CRT.amber : CRT.cyan;
    stops.push(`<rect x="${x.toFixed(1)}" y="${y - 16}" width="${((x1 - x0) / 14) + 2}" height="32" fill="${color}" fill-opacity="0.18" stroke="${CRT.bg}" stroke-width="1"/>`);
  }
  const body = [
    label(12, 20, 'pH SCALE 0–14', { fill: CRT.cyan, size: 10 }),
    ...stops,
    `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${CRT.green}" stroke-width="2"/>`,
    [0, 2, 4, 6, 7, 8, 10, 12, 14].map((value) => {
      const x = x0 + (value / 14) * (x1 - x0);
      return `${`<line x1="${x}" y1="${y - 6}" x2="${x}" y2="${y + 6}" stroke="${CRT.green}" stroke-width="1.4"/>`}${label(x, y + 20, String(value), { size: 7.4, anchor: 'middle' })}`;
    }).join(''),
    tick(x0 + 12, 48, 'battery acid', CRT.red),
    tick(x0 + 108, 32, 'lemon juice', CRT.amber),
    tick(x0 + 162, 48, 'pure water', CRT.green),
    tick(x0 + 236, 32, 'baking soda', CRT.cyan),
    tick(x0 + 288, 48, 'bleach', CRT.cyan),
    label(12, 132, '0–6 acidic · 7 neutral · 8–14 basic', { fill: CRT.muted, size: 8, weight: 'normal' }),
    label(12, 150, 'Each step of 1 pH is a 10× change in [H⁺].', { fill: CRT.muted, size: 8, weight: 'normal' }),
    label(12, 174, 'ACIDIC', { fill: CRT.red, size: 9 }),
    label(180, 174, 'NEUTRAL', { fill: CRT.green, size: 9, anchor: 'middle' }),
    label(348, 174, 'BASIC', { fill: CRT.cyan, size: 9, anchor: 'end' })
  ].join('');
  return frame('pH scale from 0 to 14 with everyday reference markers', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 7. Titration curve
// ---------------------------------------------------------------------------
function renderTitrationCurve() {
  const body = [
    axes(48, 28, 334, 168, 'volume of titrant (mL)', 'pH'),
    `<path d="M 62 146 C 108 144, 138 140, 156 122 C 172 104, 180 62, 194 52 C 214 42, 266 46, 316 42" fill="none" stroke="${CRT.green}" stroke-width="2.6"/>`,
    `<line x1="186" y1="38" x2="186" y2="164" stroke="${CRT.amber}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    `<circle cx="186" cy="84" r="4.2" fill="${CRT.amber}"/>`,
    label(194, 36, 'equivalence point', { fill: CRT.amber, size: 8 }),
    label(54, 160, 'start', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(322, 32, 'plateau', { fill: CRT.muted, size: 7.4, anchor: 'end', weight: 'normal' }),
    label(48, 188, 'The steep rise marks the equivalence point where moles acid = moles base.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Titration curve of pH against volume with the equivalence point marked', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 8. Galvanic cell diagram
// ---------------------------------------------------------------------------
function renderGalvanicCellDiagram() {
  const body = [
    label(12, 20, 'GALVANIC (VOLTAIC) CELL', { fill: CRT.cyan, size: 10 }),
    `<rect x="34" y="58" width="106" height="102" rx="6" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(42, 76, 'ANODE (−)', { fill: CRT.cyan, size: 8 }),
    `<rect x="62" y="88" width="16" height="50" fill="${CRT.amber}" fill-opacity="0.3" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(42, 150, 'oxidation', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    `<rect x="220" y="58" width="106" height="102" rx="6" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="1.8"/>`,
    label(228, 76, 'CATHODE (+)', { fill: CRT.green, size: 8 }),
    `<rect x="248" y="88" width="16" height="50" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(228, 150, 'reduction', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    `<path d="M 140 98 C 166 96, 194 96, 220 98" fill="none" stroke="${CRT.amber}" stroke-width="2" stroke-dasharray="5 4"/>`,
    label(180, 90, 'salt bridge', { fill: CRT.amber, size: 7.5, anchor: 'middle' }),
    `<path d="M 70 88 L 70 44 L 280 44 L 280 88" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    arrow(112, 44, 154, 44, CRT.cyan, 2.2),
    label(160, 38, 'e⁻ flow', { fill: CRT.cyan, size: 8 }),
    `<circle cx="180" cy="44" r="8" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(180, 47, 'V', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    label(12, 180, 'Electrons flow anode → cathode through the wire; ions travel in the salt bridge.', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(12, 192, 'Oxidation at anode, reduction at cathode.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Galvanic cell with anode, cathode, salt bridge, and electron flow', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// Public figure library
// ---------------------------------------------------------------------------
export const FIGURES = {
  'bohr-atom-model': {
    id: 'bohr-atom-model',
    title: 'Bohr Atom Model',
    caption: 'The nucleus sits at the center and electrons fill fixed shells (2, 8, 8) at increasing energy levels.',
    render: renderBohrAtomModel
  },
  'periodic-table-trends': {
    id: 'periodic-table-trends',
    title: 'Periodic Table Trends',
    caption: 'Atomic radius increases down a group while electronegativity increases up a group and to the right across a period.',
    render: renderPeriodicTableTrends
  },
  'ionic-vs-covalent-bond': {
    id: 'ionic-vs-covalent-bond',
    title: 'Ionic vs. Covalent Bonding',
    caption: 'Ionic bonds transfer electrons to form ions; covalent bonds share an electron pair between atoms.',
    render: renderIonicVsCovalentBond
  },
  'reaction-energy-diagram': {
    id: 'reaction-energy-diagram',
    title: 'Reaction Energy Diagram',
    caption: 'Exothermic reactions release energy and end lower than reactants; endothermic reactions absorb energy and end higher.',
    render: renderReactionEnergyDiagram
  },
  'phase-change-heating-curve': {
    id: 'phase-change-heating-curve',
    title: 'Phase Change Heating Curve',
    caption: 'Temperature rises in each phase and stays flat at melting and boiling plateaus while heat breaks attractions.',
    render: renderPhaseChangeHeatingCurve
  },
  'ph-scale-crt': {
    id: 'ph-scale-crt',
    title: 'pH Scale 0–14',
    caption: 'Acids fall below 7, neutral is 7, and bases fall above 7; each pH unit is a tenfold change in hydrogen ion concentration.',
    render: renderPhScaleCrt
  },
  'titration-curve': {
    id: 'titration-curve',
    title: 'Titration Curve',
    caption: 'The steep pH jump marks the equivalence point where the moles of acid equal the moles of base.',
    render: renderTitrationCurve
  },
  'galvanic-cell-diagram': {
    id: 'galvanic-cell-diagram',
    title: 'Galvanic Cell Diagram',
    caption: 'Electrons leave the anode and travel through the wire to the cathode while ions move through the salt bridge.',
    render: renderGalvanicCellDiagram
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function getFigure(figureId) {
  return FIGURES[figureId] || null;
}

export function renderFigure(figureId) {
  const figure = FIGURES[figureId];
  return figure ? figure.render() : null;
}

export default FIGURES;
