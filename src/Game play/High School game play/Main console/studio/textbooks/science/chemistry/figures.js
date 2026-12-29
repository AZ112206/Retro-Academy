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
  // If the caller omitted the vertical extent, draw a sensible upward axis.
  let yTop = y1;
  if (Math.abs(y1 - y0) < 5) yTop = y0 - 90;
  return [
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${yTop}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(x0 - 2, (yTop - 10 < 8 ? 8 : yTop - 10), yLabel, { size: 8.5 }),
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
// 9. Chemistry Standard: glassware
// ---------------------------------------------------------------------------
function renderChemStdGlassware() {
  const body = [
    label(12, 16, 'LAB GLASSWARE', { fill: CRT.cyan, size: 10 }),
    `<path d="M 40 60 L 40 150 L 90 150 L 90 60 Z" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="1.8"/>`,
    label(65, 170, 'beaker', { size: 7.4, anchor: 'middle', fill: CRT.muted, weight: 'normal' }),
    `<rect x="110" y="50" width="26" height="110" rx="3" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    `<ellipse cx="123" cy="78" rx="10" ry="3" fill="none" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(123, 74, 'meniscus', { size: 7, anchor: 'middle', fill: CRT.amber }),
    label(123, 170, 'grad. cylinder', { size: 7.4, anchor: 'middle', fill: CRT.muted, weight: 'normal' }),
    `<path d="M 160 60 L 175 150 L 225 150 L 240 60 Z" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="1.8"/>`,
    `<rect x="190" y="40" width="20" height="22" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="1.8"/>`,
    label(200, 170, 'Erlenmeyer', { size: 7.4, anchor: 'middle', fill: CRT.muted, weight: 'normal' }),
    `<path d="M 270 50 L 310 50 L 295 95 L 295 150 L 285 150 L 285 95 Z" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(290, 170, 'funnel', { size: 7.4, anchor: 'middle', fill: CRT.muted, weight: 'normal' }),
    label(12, 188, 'Read the meniscus at the bottom of the curve for an accurate volume.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Common chemistry glassware: beaker, graduated cylinder, Erlenmeyer flask, funnel', body, '0 0 360 200');
}

function renderChemStdMatterTree() {
  const body = [
    label(12, 16, 'MATTER', { fill: CRT.cyan, size: 10 }),
    `<rect x="140" y="30" width="80" height="24" rx="4" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180, 46, 'Matter', { size: 8.5, anchor: 'middle' }),
    `<line x1="160" y1="54" x2="100" y2="80" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="200" y1="54" x2="260" y2="80" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<rect x="50" y="80" width="100" height="24" rx="4" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(100, 96, 'Pure Substances', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    `<rect x="210" y="80" width="100" height="24" rx="4" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(260, 96, 'Mixtures', { size: 8, anchor: 'middle', fill: CRT.amber }),
    `<line x1="75" y1="104" x2="60" y2="130" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<line x1="125" y1="104" x2="140" y2="130" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<rect x="30" y="130" width="60" height="22" rx="3" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(60, 145, 'Elements', { size: 7.4, anchor: 'middle' }),
    `<rect x="110" y="130" width="70" height="22" rx="3" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(145, 145, 'Compounds', { size: 7.4, anchor: 'middle' }),
    `<line x1="235" y1="104" x2="220" y2="130" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<line x1="285" y1="104" x2="300" y2="130" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<rect x="190" y="130" width="60" height="22" rx="3" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(220, 145, 'Homogeneous', { size: 7.4, anchor: 'middle' }),
    `<rect x="270" y="130" width="70" height="22" rx="3" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(305, 145, 'Heterogeneous', { size: 7.4, anchor: 'middle' }),
    label(12, 188, 'Pure substances have fixed composition; mixtures can vary.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Classification of matter: pure substances and mixtures', body, '0 0 360 200');
}

function renderChemStdAtomicModels() {
  const body = [
    label(12, 16, 'ATOMIC MODELS TIMELINE', { fill: CRT.cyan, size: 10 }),
    `<circle cx="45" cy="90" r="26" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(45, 93, 'solid sphere', { size: 7, anchor: 'middle' }),
    label(45, 130, 'Dalton', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    `<circle cx="135" cy="90" r="26" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<circle cx="125" cy="82" r="3" fill="${CRT.cyan}"/><circle cx="145" cy="95" r="3" fill="${CRT.cyan}"/><circle cx="130" cy="100" r="3" fill="${CRT.cyan}"/>`,
    label(135, 130, 'Thomson', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    `<circle cx="225" cy="90" r="26" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<circle cx="225" cy="90" r="5" fill="${CRT.red}" fill-opacity="0.4" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(225, 130, 'Rutherford', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    `<circle cx="315" cy="90" r="26" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<circle cx="315" cy="90" r="18" fill="none" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="3 3"/>`,
    `<circle cx="315" cy="90" r="5" fill="${CRT.red}" fill-opacity="0.4" stroke="${CRT.red}" stroke-width="1.6"/>`,
    `<circle cx="333" cy="90" r="3" fill="${CRT.cyan}"/>`,
    label(315, 130, 'Bohr', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    label(12, 188, 'Dalton -> Thomson -> Rutherford -> Bohr: models improved with new evidence.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('History of atomic models from Dalton to Bohr', body, '0 0 360 200');
}

function renderChemStdBohrAtom() {
  const cx = 180; const cy = 100;
  const body = [
    label(12, 16, 'CARBON-12 ATOM', { fill: CRT.cyan, size: 10 }),
    `<circle cx="${cx}" cy="${cy}" r="34" fill="none" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    `<circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    `<circle cx="${cx}" cy="${cy}" r="16" fill="${CRT.red}" fill-opacity="0.25" stroke="${CRT.red}" stroke-width="2"/>`,
    label(cx, cy - 2, '6p+', { size: 7.4, anchor: 'middle', fill: CRT.red }),
    label(cx, cy + 10, '6n0', { size: 7.4, anchor: 'middle', fill: CRT.red }),
    `<circle cx="${cx + 34}" cy="${cy}" r="4" fill="${CRT.cyan}"/>`,
    `<circle cx="${cx - 34}" cy="${cy}" r="4" fill="${CRT.cyan}"/>`,
    ...[0, 90, 180, 270].map((deg) => {
      const r = (deg * Math.PI) / 180;
      const x = cx + Math.cos(r) * 62; const y = cy + Math.sin(r) * 62;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${CRT.cyan}"/>`;
    }),
    label(cx + 34, cy + 12, '2 e-', { size: 7, anchor: 'middle', fill: CRT.muted }),
    label(cx + 70, cy - 50, '4 e-', { size: 7, anchor: 'middle', fill: CRT.muted }),
    label(12, 188, 'Carbon-12: 6 protons, 6 neutrons, 6 electrons (2 inner, 4 outer).', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Carbon-12 Bohr atom with labeled nucleus and shells', body, '0 0 360 200');
}

function renderChemStdBohrShells() {
  const cx = 180; const cy = 110;
  const body = [
    label(12, 16, 'ELECTRON JUMP & LIGHT', { fill: CRT.cyan, size: 10 }),
    `<circle cx="${cx}" cy="${cy}" r="28" fill="none" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    `<circle cx="${cx}" cy="${cy}" r="56" fill="none" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    `<circle cx="${cx}" cy="${cy}" r="12" fill="${CRT.red}" fill-opacity="0.25" stroke="${CRT.red}" stroke-width="2"/>`,
    label(cx, cy + 3, 'nucleus', { size: 7, anchor: 'middle', fill: CRT.red }),
    `<circle cx="${cx + 28}" cy="${cy}" r="4" fill="${CRT.cyan}"/>`,
    label(cx + 40, cy, 'low', { size: 7, fill: CRT.muted }),
    `<circle cx="${cx - 40}" cy="${cy - 40}" r="4" fill="${CRT.amber}"/>`,
    label(cx - 52, cy - 44, 'high', { size: 7, fill: CRT.muted }),
    `<line x1="${cx + 20}" y1="${cy - 10}" x2="${cx - 30}" y2="${cy - 30}" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(cx - 10, cy - 28, 'absorb E up', { size: 7, fill: CRT.cyan }),
    `<line x1="${cx - 30}" y1="${cy - 24}" x2="${cx + 20}" y2="${cy - 4}" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(cx - 10, cy - 8, 'emit photon down', { size: 7, fill: CRT.amber }),
    label(12, 188, 'Absorb energy to jump up; emit colored light when falling back.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Bohr shells showing absorption up and photon emission down', body, '0 0 360 200');
}

function renderChemStdPeriodicFamilies() {
  const cellW = 26; const cellH = 22; const startX = 40; const startY = 40;
  const rows = 4; const cols = 7;
  const cells = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = startX + c * cellW; const y = startY + r * cellH;
      let fill = CRT.greenDim; let stroke = CRT.greenDim; let op = 0.08;
      if (c === 0) { fill = CRT.red; stroke = CRT.red; op = 0.12; }
      else if (c === 1) { fill = CRT.amber; stroke = CRT.amber; op = 0.12; }
      else if (c === 5) { fill = CRT.cyan; stroke = CRT.cyan; op = 0.12; }
      else if (c === 6) { fill = CRT.green; stroke = CRT.green; op = 0.18; }
      cells.push(`<rect x="${x}" y="${y}" width="${cellW - 2}" height="${cellH - 2}" rx="2" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1"/>`);
    }
  }
  const body = [
    label(12, 16, 'PERIODIC FAMILIES', { fill: CRT.cyan, size: 10 }),
    ...cells,
    label(52, 34, 'alkali', { size: 6.5, fill: CRT.red }),
    label(78, 34, 'alk. earth', { size: 6.5, fill: CRT.amber }),
    label(182, 34, 'halogens', { size: 6.5, fill: CRT.cyan }),
    label(208, 34, 'noble', { size: 6.5, fill: CRT.green }),
    `<line x1="30" y1="170" x2="330" y2="170" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(332, 166, 'radius ->', { size: 7, fill: CRT.cyan }),
    `<line x1="30" y1="170" x2="30" y2="50" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(14, 46, 'IE up', { size: 7, fill: CRT.amber }),
    label(12, 188, 'Color-coded families: alkali, alkaline earth, transition, halogens, noble gases.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Periodic table families and trend arrows', body, '0 0 360 200');
}

function renderChemStdIonicTransfer() {
  const body = [
    label(12, 16, 'IONIC BOND: ELECTRON TRANSFER', { fill: CRT.cyan, size: 10 }),
    `<circle cx="60" cy="90" r="24" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(60, 86, 'Na', { size: 11, anchor: 'middle', fill: CRT.amber }),
    label(60, 100, 'metal', { size: 7, anchor: 'middle', fill: CRT.muted, weight: 'normal' }),
    `<circle cx="52" cy="78" r="3" fill="${CRT.cyan}"/>`,
    label(44, 74, 'e-', { size: 7, fill: CRT.cyan }),
    `<line x1="88" y1="90" x2="138" y2="90" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    label(113, 82, 'e-', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    `<circle cx="170" cy="90" r="28" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(170, 86, 'Cl', { size: 11, anchor: 'middle', fill: CRT.green }),
    label(170, 100, 'nonmetal', { size: 7, anchor: 'middle', fill: CRT.muted, weight: 'normal' }),
    `<circle cx="170" cy="90" r="6" fill="${CRT.cyan}" fill-opacity="0.4"/>`,
    label(210, 86, 'Na+ Cl-', { size: 10, fill: CRT.green }),
    label(12, 130, 'Ionic transfer makes oppositely charged ions that attract.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 146, 'Metal loses e- (cation +), nonmetal gains e- (anion -).', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Na -> Na+ + e- ; Cl + e- -> Cl- ; Na+ + Cl- -> NaCl', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Sodium transferring one valence electron to chlorine', body, '0 0 360 200');
}

function renderChemStdLewisCovalent() {
  const body = [
    label(12, 16, 'LEWIS DOT STRUCTURES', { fill: CRT.cyan, size: 10 }),
    label(40, 34, 'H2O', { size: 8, fill: CRT.cyan }),
    `<circle cx="40" cy="70" r="14" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(40, 73, 'O', { size: 9, anchor: 'middle' }),
    `<circle cx="18" cy="70" r="10" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(18, 73, 'H', { size: 8, anchor: 'middle' }),
    `<circle cx="62" cy="70" r="10" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(62, 73, 'H', { size: 8, anchor: 'middle' }),
    label(130, 34, 'CO2', { size: 8, fill: CRT.cyan }),
    `<circle cx="150" cy="70" r="14" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(150, 73, 'C', { size: 9, anchor: 'middle' }),
    `<circle cx="118" cy="70" r="14" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(118, 73, 'O', { size: 9, anchor: 'middle' }),
    `<circle cx="182" cy="70" r="14" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(182, 73, 'O', { size: 9, anchor: 'middle' }),
    `<line x1="132" y1="64" x2="136" y2="64" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="132" y1="76" x2="136" y2="76" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="164" y1="64" x2="168" y2="64" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="164" y1="76" x2="168" y2="76" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(240, 34, 'N2', { size: 8, fill: CRT.cyan }),
    `<circle cx="260" cy="70" r="14" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(260, 73, 'N', { size: 9, anchor: 'middle' }),
    `<circle cx="292" cy="70" r="14" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(292, 73, 'N', { size: 9, anchor: 'middle' }),
    `<line x1="274" y1="62" x2="278" y2="62" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="274" y1="70" x2="278" y2="70" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="274" y1="78" x2="278" y2="78" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(12, 110, 'Single, double, and triple bonds share 1, 2, or 3 electron pairs.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 128, 'H2O: single bonds; CO2: double bonds; N2: triple bond.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Lewis structures show valence electrons as dots or shared pairs.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Simple Lewis dot molecules: H2O, CO2, and N2', body, '0 0 360 200');
}

function renderChemStdBalanceScale() {
  const body = [
    label(12, 16, 'BALANCED: 2 H2 + O2 -> 2 H2O', { fill: CRT.cyan, size: 9.5 }),
    label(30, 40, 'LEFT', { size: 8, fill: CRT.cyan }),
    `<circle cx="40" cy="70" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(40, 73, 'H', { size: 7, anchor: 'middle' }),
    `<circle cx="60" cy="70" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(60, 73, 'H', { size: 7, anchor: 'middle' }),
    `<circle cx="40" cy="90" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(40, 93, 'H', { size: 7, anchor: 'middle' }),
    `<circle cx="60" cy="90" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(60, 93, 'H', { size: 7, anchor: 'middle' }),
    `<circle cx="90" cy="80" r="10" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(90, 83, 'O', { size: 7, anchor: 'middle', fill: CRT.red }),
    `<circle cx="112" cy="80" r="10" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(112, 83, 'O', { size: 7, anchor: 'middle', fill: CRT.red }),
    label(76, 112, '4 H + 2 O', { size: 7.5, fill: CRT.muted }),
    label(160, 86, '=', { size: 16, anchor: 'middle', fill: CRT.cyan }),
    label(200, 40, 'RIGHT', { size: 8, fill: CRT.cyan }),
    `<circle cx="210" cy="70" r="10" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(210, 73, 'O', { size: 7, anchor: 'middle', fill: CRT.red }),
    `<circle cx="198" cy="88" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(198, 91, 'H', { size: 7, anchor: 'middle' }),
    `<circle cx="222" cy="88" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(222, 91, 'H', { size: 7, anchor: 'middle' }),
    `<circle cx="260" cy="70" r="10" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(260, 73, 'O', { size: 7, anchor: 'middle', fill: CRT.red }),
    `<circle cx="248" cy="88" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(248, 91, 'H', { size: 7, anchor: 'middle' }),
    `<circle cx="272" cy="88" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(272, 91, 'H', { size: 7, anchor: 'middle' }),
    label(236, 112, '4 H + 2 O', { size: 7.5, fill: CRT.muted }),
    label(12, 130, 'Atom counts match: 4 hydrogen and 2 oxygen on each side.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 146, 'Coefficients changed; subscripts stayed the same.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Never change subscripts when balancing.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Balanced molecule count for 2 H2 + O2 -> 2 H2O', body, '0 0 360 200');
}

function renderChemStdReactionTypes() {
  const cards = [
    { title: 'Synthesis', eq: 'A + B -> AB', color: CRT.green },
    { title: 'Decomposition', eq: 'AB -> A + B', color: CRT.cyan },
    { title: 'Combustion', eq: 'CxHy + O2 -> CO2 + H2O', color: CRT.red },
    { title: 'Single Repl.', eq: 'A + BC -> AC + B', color: CRT.amber },
    { title: 'Double Repl.', eq: 'AB + CD -> AD + CB', color: CRT.green }
  ];
  const body = [
    label(12, 16, '5 TYPES OF REACTIONS', { fill: CRT.cyan, size: 10 }),
    ...cards.map((card, i) => {
      const x = 12 + i * 70; const y = 36;
      return [
        `<rect x="${x}" y="${y}" width="64" height="52" rx="4" fill="${card.color}" fill-opacity="0.08" stroke="${card.color}" stroke-width="1.4"/>`,
        label(x + 32, y + 16, card.title, { size: 7.2, anchor: 'middle', fill: card.color }),
        label(x + 4, y + 34, card.eq, { size: 6.5, fill: CRT.muted, weight: 'normal' })
      ].join('');
    }),
    label(12, 110, 'Each type has a recognizable pattern.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 128, 'Synthesis combines; decomposition splits; combustion burns in O2.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 146, 'Single/double replacement swaps partners.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Recognizing patterns helps predict products.', { fill: CRT.muted, size: 7.4, weight: 'normal' })
  ].join('');
  return frame('Five reaction types with color-coded pattern cards', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// New Standard Units 5-8 figures
// ---------------------------------------------------------------------------
function renderChemStdMoleMap() {
  const body = [
    label(14, 18, 'MOLE MAP: GRAMS  <->  MOLES  <->  PARTICLES', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="40" y="70" width="90" height="44" rx="8" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(85, 96, 'GRAMS', { fill: CRT.amber, size: 10, anchor: 'middle' }),
    `<rect x="135" y="70" width="90" height="44" rx="8" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(180, 96, 'MOLES', { fill: CRT.cyan, size: 10, anchor: 'middle' }),
    `<rect x="230" y="70" width="90" height="44" rx="8" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(275, 96, 'PARTICLES', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    arrow(130, 82, 135, 82, CRT.green, 2),
    arrow(225, 82, 230, 82, CRT.green, 2),
    arrow(135, 102, 130, 102, CRT.muted, 2),
    arrow(230, 102, 225, 102, CRT.muted, 2),
    label(132, 72, '/ M', { fill: CRT.muted, size: 7, anchor: 'middle' }),
    label(227, 72, '/ N_A', { fill: CRT.muted, size: 7, anchor: 'middle' }),
    label(132, 116, 'x M', { fill: CRT.muted, size: 7, anchor: 'middle' }),
    label(227, 116, 'x N_A', { fill: CRT.muted, size: 7, anchor: 'middle' }),
    label(14, 150, 'M = molar mass (g/mol).  N_A = 6.02 x 10^23 particles/mol.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(14, 170, 'Divide grams by M to get moles; multiply moles by M to get grams.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(14, 188, 'Divide particles by N_A to get moles; multiply moles by N_A to get particles.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Mole map connecting grams, moles, and particles', body, '0 0 360 200');
}

function renderChemStdStoichBridge() {
  const body = [
    label(14, 18, 'STOICHIOMETRY BRIDGE: g A -> mol A -> mol B -> g B', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="10" y="70" width="70" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(45, 94, 'g A', { fill: CRT.amber, size: 10, anchor: 'middle' }),
    arrow(80, 90, 95, 90),
    `<rect x="95" y="70" width="70" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(130, 94, 'mol A', { fill: CRT.cyan, size: 9, anchor: 'middle' }),
    arrow(165, 90, 180, 90),
    `<rect x="180" y="70" width="80" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(220, 94, 'mol B', { fill: CRT.green, size: 9, anchor: 'middle' }),
    arrow(260, 90, 275, 90),
    `<rect x="275" y="70" width="70" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(310, 94, 'g B', { fill: CRT.amber, size: 10, anchor: 'middle' }),
    label(88, 62, '/ M_A', { fill: CRT.muted, size: 7 }),
    label(170, 62, 'x ratio', { fill: CRT.muted, size: 7 }),
    label(265, 62, 'x M_B', { fill: CRT.muted, size: 7 }),
    label(14, 140, 'Step 1: grams A -> moles A (divide by molar mass M_A).', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(14, 158, 'Step 2: moles A -> moles B (multiply by coeff B / coeff A).', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(14, 176, 'Step 3: moles B -> grams B (multiply by molar mass M_B).', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(14, 194, '% Yield = Actual / Theoretical x 100%.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Three-step mass-to-mass stoichiometry bridge', body, '0 0 360 200');
}

function renderChemStdHeatingCurve() {
  const body = [
    label(14, 18, 'HEATING CURVE: TEMPERATURE vs HEAT ADDED', { fill: CRT.cyan, size: 9.5 }),
    axes(40, 170, 330, 30, 'Heat added ->', 'Temp ->'),
    `<polyline points="40,150 90,120 90,95 160,65 160,40 260,20" fill="none" stroke="${CRT.green}" stroke-width="2.2"/>`,
    label(55, 160, 'solid', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(95, 108, 'melting plateau', { fill: CRT.amber, size: 7.5, weight: 'normal' }),
    label(130, 78, 'liquid', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(165, 52, 'boiling plateau', { fill: CRT.amber, size: 7.5, weight: 'normal' }),
    label(230, 30, 'gas', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(14, 188, 'Temperature stays flat while added heat breaks intermolecular bonds.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Heating curve with melting and boiling plateaus', body, '0 0 360 200');
}

function renderChemStdGasLaws() {
  const body = [
    label(14, 18, 'GAS LAWS: BOYLE, CHARLES, GAY-LUSSAC', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="10" y="40" width="105" height="130" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(62, 58, 'Boyle', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(62, 74, 'P up, V down', { fill: CRT.muted, size: 7.5, anchor: 'middle', weight: 'normal' }),
    `<rect x="125" y="40" width="105" height="130" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(177, 58, 'Charles', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(177, 74, 'T up, V up', { fill: CRT.muted, size: 7.5, anchor: 'middle', weight: 'normal' }),
    `<rect x="240" y="40" width="110" height="130" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(295, 58, 'Gay-Lussac', { fill: CRT.amber, size: 8.5, anchor: 'middle' }),
    label(295, 74, 'T up, P up', { fill: CRT.muted, size: 7.5, anchor: 'middle', weight: 'normal' }),
    // Boyle piston
    `<rect x="30" y="100" width="65" height="10" rx="3" fill="${CRT.greenDim}"/>`,
    `<rect x="40" y="80" width="45" height="20" rx="3" fill="${CRT.cyan}" fill-opacity="0.4" stroke="${CRT.cyan}" stroke-width="1"/>`,
    // Charles balloon
    `<circle cx="177" cy="125" r="26" fill="${CRT.cyan}" fill-opacity="0.25" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    // Gay-Lussac can
    `<rect x="270" y="100" width="50" height="50" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(295, 130, 'P', { fill: CRT.red, size: 12, anchor: 'middle' }),
    label(14, 188, 'T must always be in Kelvin for Charles and Gay-Lussac.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Three gas laws with simple sketches', body, '0 0 360 200');
}

function renderChemStdSolubilityCurve() {
  const body = [
    label(14, 18, 'SOLUBILITY CURVES: g SOLUTE / 100 g H2O vs TEMP', { fill: CRT.cyan, size: 9 }),
    axes(40, 170, 330, 30, 'Temp (C) ->', 'g/100g ->'),
    `<path d="M40,160 Q120,150 180,110 T330,40" fill="none" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<path d="M40,120 L330,110" fill="none" stroke="${CRT.amber}" stroke-width="2" stroke-dasharray="5 4"/>`,
    label(250, 50, 'KNO3', { fill: CRT.green, size: 8 }),
    label(250, 105, 'NaCl', { fill: CRT.amber, size: 8 }),
    label(200, 150, 'unsaturated', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(200, 125, 'saturated', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(200, 95, 'supersaturated', { fill: CRT.red, size: 7.5, weight: 'normal' }),
    label(14, 188, 'Points below the curve are unsaturated; on it saturated; above supersaturated.', { fill: CRT.muted, size: 7.2, weight: 'normal' })
  ].join('');
  return frame('Solubility curves for KNO3 and NaCl', body, '0 0 360 200');
}

function renderChemStdDilution() {
  const body = [
    label(14, 18, 'DILUTION: SAME SOLUTE, MORE WATER, LOWER M', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="40" y="60" width="90" height="110" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(85, 50, 'Before', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    // dots concentrated
    ...Array.from({length: 8}, (_, i) => `<circle cx="${55 + (i%4)*20}" cy="${80 + Math.floor(i/4)*20}" r="4" fill="${CRT.cyan}"/>`),
    `<rect x="200" y="60" width="120" height="110" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(260, 50, 'After adding water', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    ...Array.from({length: 8}, (_, i) => `<circle cx="${215 + (i%4)*25}" cy="${80 + Math.floor(i/4)*25}" r="4" fill="${CRT.cyan}"/>`),
    label(85, 185, 'M1 high', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' }),
    label(260, 185, 'M2 lower', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' }),
    label(14, 198, 'Moles of solute stay the same: M1 V1 = M2 V2.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Dilution keeps moles of solute constant', body, '0 0 360 200');
}

function renderChemStdPhScale() {
  const body = [
    label(14, 18, 'pH SCALE 0-14', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="20" y="70" width="320" height="30" rx="6" fill="${CRT.red}" fill-opacity="0.35"/>`,
    `<rect x="20" y="70" width="106" height="30" rx="6" fill="${CRT.red}" fill-opacity="0.5"/>`,
    `<rect x="126" y="70" width="108" height="30" fill="${CRT.green}" fill-opacity="0.35"/>`,
    `<rect x="234" y="70" width="106" height="30" rx="6" fill="${CRT.cyan}" fill-opacity="0.35"/>`,
    label(20, 60, '0', { fill: CRT.red, size: 8 }),
    label(73, 60, 'strong acid', { fill: CRT.red, size: 7.5 }),
    label(180, 60, '7 neutral', { fill: CRT.green, size: 7.5, anchor: 'middle' }),
    label(287, 60, 'strong base', { fill: CRT.cyan, size: 7.5, anchor: 'middle' }),
    label(340, 60, '14', { fill: CRT.cyan, size: 8, anchor: 'end' }),
    label(40, 120, 'stomach acid, lemon juice', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(180, 120, 'pure water', { fill: CRT.muted, size: 7.5, anchor: 'middle', weight: 'normal' }),
    label(300, 120, 'baking soda, soap, bleach', { fill: CRT.muted, size: 7.5, anchor: 'middle', weight: 'normal' }),
    label(14, 150, 'Each 1 pH unit = 10x change in [H+].', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(14, 170, 'pH + pOH = 14 at 25 C.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(14, 188, 'pH = -log[H+] (conceptual for powers of 10).', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('pH scale from strong acid to strong base', body, '0 0 360 200');
}

function renderChemStdEnergyDiagram() {
  const body = [
    label(14, 18, 'ENERGY DIAGRAMS: EXOTHERMIC vs ENDOTHERMIC', { fill: CRT.cyan, size: 9 }),
    // exothermic
    `<line x1="30" y1="120" x2="120" y2="120" stroke="${CRT.green}" stroke-width="2"/>`,
    `<path d="M120,120 Q145,60 170,140" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="170" y1="140" x2="260" y2="140" stroke="${CRT.green}" stroke-width="2"/>`,
    label(50, 112, 'reactants', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(200, 150, 'products', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(145, 55, 'Ea', { fill: CRT.amber, size: 8 }),
    label(30, 170, 'Exothermic: DH < 0', { fill: CRT.green, size: 8 }),
    // endothermic
    `<line x1="280" y1="140" x2="350" y2="140" stroke="${CRT.red}" stroke-width="2"/>`,
    label(300, 132, 'reactants', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(280, 100, 'Endothermic: DH > 0', { fill: CRT.red, size: 8 })
  ].join('');
  return frame('Exothermic and endothermic energy diagrams', body, '0 0 360 200');
}

function renderChemStdCalorimeter() {
  const body = [
    label(14, 18, 'COFFEE-CUP CALORIMETER', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="110" y="90" width="140" height="80" rx="8" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<rect x="120" y="100" width="120" height="60" rx="4" fill="${CRT.cyan}" fill-opacity="0.15"/>`,
    `<line x1="180" y1="50" x2="180" y2="100" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<circle cx="180" cy="45" r="6" fill="${CRT.amber}"/>`,
    label(190, 75, 'thermometer', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    `<line x1="150" y1="60" x2="150" y2="100" stroke="${CRT.muted}" stroke-width="2"/>`,
    label(120, 55, 'stirrer', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(180, 185, 'water + reactants', { fill: CRT.muted, size: 7.5, anchor: 'middle', weight: 'normal' }),
    label(14, 150, 'q = m c dT', { fill: CRT.amber, size: 9 }),
    label(14, 170, 'water c = 4.18 J/(g C)', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Coffee-cup calorimeter with thermometer and stirrer', body, '0 0 360 200');
}

function renderChemStdNeutralization() {
  const body = [
    label(14, 18, 'NEUTRALIZATION: ACID + BASE -> SALT + WATER', { fill: CRT.cyan, size: 9 }),
    `<rect x="30" y="60" width="90" height="60" rx="8" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(75, 95, 'H+', { fill: CRT.red, size: 14, anchor: 'middle' }),
    label(75, 50, 'acid', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' }),
    `<text x="135" y="95" fill="${CRT.green}" font-size="20" font-weight="bold">+</text>`,
    `<rect x="160" y="60" width="90" height="60" rx="8" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(205, 95, 'OH-', { fill: CRT.cyan, size: 14, anchor: 'middle' }),
    label(205, 50, 'base', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' }),
    arrow(250, 90, 280, 90),
    `<rect x="285" y="60" width="60" height="60" rx="8" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(315, 85, 'H2O', { fill: CRT.green, size: 11, anchor: 'middle' }),
    label(315, 105, 'salt', { fill: CRT.amber, size: 8, anchor: 'middle', weight: 'normal' }),
    label(14, 150, 'HCl + NaOH -> NaCl + H2O', { fill: CRT.muted, size: 8, weight: 'normal' }),
    label(14, 170, 'Ma Va = Mb Vb for 1:1 monoprotic check.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Neutralization forms water and a salt', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// Honors figures (Units 1-5)
// ---------------------------------------------------------------------------
function renderChemHonSigfigs() {
  const body = [
    label(12, 16, 'SIG FIGS: CERTAIN DIGITS + ONE ESTIMATED', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="40" y="60" width="280" height="60" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    ...[0,1,2,3,4,5,6,7,8,9].map((n,i) => label(55+i*28, 95, String(n), { size: 10, anchor: 'middle', fill: i<4?CRT.green:CRT.amber })),
    label(12, 140, 'Read 4 certain digits, then estimate 1 more.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 160, 'Add/subtract: keep decimal places. Multiply/divide: keep sig figs.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 180, '% Error = |Exp - Acc| / Acc x 100%.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Significant figures: certain plus one estimated digit', body, '0 0 360 200');
}

function renderChemHonMassSpec() {
  const bars = [[60,120,75.8],[120,120,24.2]];
  const body = [
    label(12, 16, 'MASS SPECTRUM: RELATIVE ABUNDANCE', { fill: CRT.cyan, size: 9.5 }),
    axes(40, 28, 330, 168, 'm/z', 'abundance'),
    ...bars.map(([x,h,val]) => `<rect x="${x}" y="${168-h}" width="30" height="${h}" fill="${CRT.green}" fill-opacity="0.6" stroke="${CRT.green}" stroke-width="1.4"/>`),
    label(75, 40, 'Cl-35 75.8%', { fill: CRT.green, size: 7.5, anchor: 'middle' }),
    label(135, 140, 'Cl-37 24.2%', { fill: CRT.green, size: 7.5, anchor: 'middle' }),
    label(12, 188, 'Average atomic mass = sum(m_i x f_i).', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Mass spectrum with isotope peaks', body, '0 0 360 200');
}

function renderChemHonOrbitals() {
  const body = [
    label(12, 16, 'ORBITALS: s, p, AND FILLING BOXES', { fill: CRT.cyan, size: 9.5 }),
    `<circle cx="60" cy="90" r="24" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(60, 94, 's', { size: 10, anchor: 'middle' }),
    `<ellipse cx="150" cy="90" rx="34" ry="14" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(150, 94, 'p_x', { size: 8, anchor: 'middle' }),
    `<ellipse cx="240" cy="90" rx="14" ry="34" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(240, 94, 'p_z', { size: 8, anchor: 'middle' }),
    `<rect x="40" y="130" width="280" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(60, 152, '↑↓', { size: 10, anchor: 'middle', fill: CRT.amber }),
    label(100, 152, '↑', { size: 10, anchor: 'middle', fill: CRT.amber }),
    label(140, 152, '↑', { size: 10, anchor: 'middle', fill: CRT.amber }),
    label(180, 152, '', { size: 10, anchor: 'middle' }),
    label(12, 188, 'Max e- per shell = 2n^2. Aufbau, Pauli, Hund rules apply.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Orbitals gallery and filling boxes', body, '0 0 360 200');
}

function renderChemHonIeGraph() {
  const body = [
    label(12, 16, 'FIRST IONIZATION ENERGY vs ATOMIC NUMBER', { fill: CRT.cyan, size: 9 }),
    axes(40, 28, 330, 168, 'atomic number', 'IE1'),
    `<polyline points="40,150 60,90 80,110 100,70 120,95 140,60 160,85 180,50 200,80 220,55 240,90 260,60 280,95 300,55 320,90" fill="none" stroke="${CRT.green}" stroke-width="2.2"/>`,
    label(60, 80, 'He', { size: 7.5, fill: CRT.amber }),
    label(180, 42, 'Ne', { size: 7.5, fill: CRT.amber }),
    label(300, 48, 'Ar', { size: 7.5, fill: CRT.amber }),
    label(100, 62, 'B dip', { size: 7, fill: CRT.muted }),
    label(140, 52, 'O dip', { size: 7, fill: CRT.muted }),
    label(12, 188, 'Peaks at noble gases; dips at B and O due to subshell stability.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('First ionization energy trend', body, '0 0 360 200');
}

function renderChemHonResonance() {
  const body = [
    label(12, 16, 'RESONANCE: O3 (OZONE)', { fill: CRT.cyan, size: 9.5 }),
    `<circle cx="90" cy="90" r="20" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(90, 94, 'O', { size: 10, anchor: 'middle' }),
    `<circle cx="180" cy="90" r="20" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180, 94, 'O', { size: 10, anchor: 'middle' }),
    `<circle cx="270" cy="90" r="20" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(270, 94, 'O', { size: 10, anchor: 'middle' }),
    `<line x1="110" y1="90" x2="160" y2="90" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="110" y1="84" x2="160" y2="84" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="200" y1="90" x2="250" y2="90" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="140" y1="120" x2="220" y2="120" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(180, 135, '<->', { size: 12, anchor: 'middle', fill: CRT.amber }),
    label(12, 170, 'Bond order ~1.5 in each O-O bond (delocalized).', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Formal charge picks the best resonance structure.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Resonance structures of ozone', body, '0 0 360 200');
}

function renderChemHonVsepr() {
  const shapes = [
    { name: 'Linear', angle: '180°', x: 40 },
    { name: 'Trig. planar', angle: '120°', x: 110 },
    { name: 'Tetrahedral', angle: '109.5°', x: 180 },
    { name: 'Trig. pyramid', angle: '107°', x: 250 },
    { name: 'Bent', angle: '104.5°', x: 320 }
  ];
  const body = [
    label(12, 16, 'VSEPR SHAPES & BOND ANGLES', { fill: CRT.cyan, size: 9.5 }),
    ...shapes.map((s) => [
      `<circle cx="${s.x}" cy="80" r="14" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
      label(s.x, 84, 'C', { size: 8, anchor: 'middle' }),
      label(s.x, 110, s.name, { size: 7, anchor: 'middle', fill: CRT.muted }),
      label(s.x, 124, s.angle, { size: 7, anchor: 'middle', fill: CRT.amber })
    ].join('')),
    label(12, 150, 'Linear sp, trigonal planar sp2, tetrahedral sp3.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 170, 'Trigonal pyramidal and bent have lone pairs.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Hybridization: sp, sp2, sp3, sp3d, sp3d2.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('VSEPR shape reference chart', body, '0 0 360 200');
}

function renderChemHonImf() {
  const body = [
    label(12, 16, 'INTERMOLECULAR FORCES', { fill: CRT.cyan, size: 9.5 }),
    label(40, 40, 'London', { fill: CRT.amber, size: 8 }),
    `<circle cx="60" cy="90" r="18" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<circle cx="100" cy="90" r="18" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(80, 120, 'temp dipole', { size: 7, anchor: 'middle', fill: CRT.muted }),
    label(170, 40, 'Dipole-dipole', { fill: CRT.amber, size: 8 }),
    `<circle cx="190" cy="90" r="18" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<circle cx="230" cy="90" r="18" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(210, 120, 'delta+ ... delta-', { size: 7, anchor: 'middle', fill: CRT.muted }),
    label(290, 40, 'H-bond', { fill: CRT.amber, size: 8 }),
    `<circle cx="300" cy="90" r="18" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<circle cx="330" cy="90" r="18" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(315, 120, 'O-H...O', { size: 7, anchor: 'middle', fill: CRT.muted }),
    label(12, 150, 'London < dipole-dipole < hydrogen bonding.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 170, 'Stronger IMFs raise boiling point, viscosity, surface tension.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Water has strong hydrogen bonding.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('IMF comparison: London, dipole-dipole, H-bond', body, '0 0 360 200');
}

function renderChemHonNetIonic() {
  const body = [
    label(12, 16, 'NET IONIC: Ag+ + Cl- -> AgCl(s)', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="60" y="40" width="240" height="120" rx="8" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    // precipitate bottom
    ...Array.from({length: 6}, (_,i) => `<circle cx="${80+i*30}" cy="150" r="6" fill="${CRT.amber}"/>`),
    label(180, 165, 'AgCl(s) precipitate', { size: 7.5, anchor: 'middle', fill: CRT.amber }),
    // spectator ions floating
    ...Array.from({length: 4}, (_,i) => label(70+i*60, 70, 'Na+', { size: 7, fill: CRT.cyan })),
    ...Array.from({length: 4}, (_,i) => label(70+i*60, 90, 'NO3-', { size: 7, fill: CRT.cyan })),
    label(12, 188, 'Cancel spectator ions to write the net ionic equation.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Net ionic precipitation beaker', body, '0 0 360 200');
}

function renderChemHonLimiting() {
  const body = [
    label(12, 16, 'LIMITING REACTANT: 2 H2 + O2 -> 2 H2O', { fill: CRT.cyan, size: 9.5 }),
    // reactant box
    `<rect x="20" y="40" width="150" height="80" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(95, 34, 'Reactants', { size: 8, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 4}, (_,i) => `<circle cx="${40+i*25}" cy="70" r="6" fill="${CRT.green}"/>`),
    ...Array.from({length: 2}, (_,i) => `<circle cx="${40+i*25}" cy="100" r="8" fill="${CRT.red}"/>`),
    label(95, 130, '4 H2, 2 O2', { size: 7.5, anchor: 'middle', fill: CRT.muted }),
    arrow(180, 80, 210, 80),
    `<rect x="210" y="40" width="130" height="80" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(275, 34, 'Products', { size: 8, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 4}, (_,i) => `<circle cx="${225+i*22}" cy="70" r="6" fill="${CRT.cyan}"/>`),
    // excess O2 highlighted
    ...Array.from({length: 1}, (_,i) => `<circle cx="260" cy="100" r="8" fill="${CRT.red}" fill-opacity="0.5" stroke="${CRT.red}" stroke-width="2"/>`),
    label(275, 105, 'excess O2', { size: 7.5, anchor: 'middle', fill: CRT.red }),
    label(12, 150, 'O2 is in excess; H2 is limiting.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 170, 'Leftover reactant remains after limiting is used up.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Excess remaining = initial - consumed.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Limiting reactant particle box', body, '0 0 360 200');
}

function renderChemHonStoichMap() {
  const body = [
    label(12, 16, 'STOICHIOMETRY CONVERSION HUB', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="140" y="80" width="80" height="40" rx="8" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(180, 104, 'MOLES', { fill: CRT.cyan, size: 10, anchor: 'middle' }),
    `<rect x="30" y="30" width="80" height="32" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(70, 50, 'Particles', { size: 8, anchor: 'middle', fill: CRT.green }),
    `<rect x="250" y="30" width="80" height="32" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(290, 50, 'Grams', { size: 8, anchor: 'middle', fill: CRT.green }),
    `<rect x="30" y="138" width="80" height="32" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(70, 158, 'Volume (STP)', { size: 7.5, anchor: 'middle', fill: CRT.green }),
    `<rect x="250" y="138" width="80" height="32" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(290, 158, 'Mole ratio', { size: 7.5, anchor: 'middle', fill: CRT.green }),
    arrow(110, 46, 140, 80),
    arrow(250, 46, 220, 80),
    arrow(110, 154, 140, 120),
    arrow(250, 154, 220, 120),
    label(12, 188, 'Particles<->moles (N_A), grams<->moles (M), volume<->moles (22.4 L).', { fill: CRT.muted, size: 7.2, weight: 'normal' })
  ].join('');
  return frame('Honors stoichiometry conversion hub', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// Honors chemistry figures (Units 6-10 + extra honors diagrams)
// ---------------------------------------------------------------------------

function renderChemHonDalton() {
  const body = [
    label(12, 16, 'DALTON: PARTIAL PRESSURES', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="30" y="40" width="90" height="90" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(75, 34, 'Tank A', { size: 8, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 4}, (_,i) => `<circle cx="${50+i*20}" cy="70" r="5" fill="${CRT.green}"/>`),
    label(75, 105, 'P1', { size: 10, anchor: 'middle', fill: CRT.green }),
    `<rect x="140" y="40" width="90" height="90" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(185, 34, 'Tank B', { size: 8, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 3}, (_,i) => `<circle cx="${160+i*20}" cy="80" r="5" fill="${CRT.red}"/>`),
    label(185, 105, 'P2', { size: 10, anchor: 'middle', fill: CRT.green }),
    arrow(120, 85, 135, 85),
    arrow(230, 85, 245, 85),
    `<rect x="250" y="40" width="90" height="90" rx="6" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(295, 34, 'Mixture', { size: 8, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 4}, (_,i) => `<circle cx="${270+i*15}" cy="65" r="5" fill="${CRT.green}"/>`),
    ...Array.from({length: 3}, (_,i) => `<circle cx="${275+i*15}" cy="95" r="5" fill="${CRT.red}"/>`),
    label(295, 118, 'P_total', { size: 9, anchor: 'middle', fill: CRT.cyan }),
    label(12, 150, 'P_total = P1 + P2 + ...', { fill: CRT.muted, size: 8, weight: 'normal' }),
    label(12, 170, 'Each gas contributes its own partial pressure.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Mole fraction: X_A = n_A / n_total.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Dalton partial pressures', body, '0 0 360 200');
}

function renderChemHonMaxwell() {
  const body = [
    label(12, 16, 'MAXWELL-BOLTZMANN SPEED DISTRIBUTION', { fill: CRT.cyan, size: 9.5 }),
    axes(40, 170, 330, 30, 'speed (m/s)', 'fraction'),
    `<path d="M40,170 Q120,40 200,170" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    label(120, 50, 'T_low', { size: 8.5, anchor: 'middle', fill: CRT.green }),
    `<path d="M80,170 Q200,90 320,170" fill="none" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    label(230, 100, 'T_high', { size: 8.5, anchor: 'middle', fill: CRT.amber }),
    label(12, 150, 'Higher T -> broader, lower peak shifted right.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 170, 'Average KE = (3/2) k_B T.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'v_rms = sqrt(3RT/M).', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Maxwell-Boltzmann distribution', body, '0 0 360 200');
}

function renderChemHonColligative() {
  const body = [
    label(12, 16, 'COLLIGATIVE: PURE SOLVENT vs SOLUTION', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="30" y="40" width="140" height="120" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(100, 34, 'Pure solvent', { size: 8, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 8}, (_,i) => `<circle cx="${50+(i%4)*30}" cy="${60+Math.floor(i/4)*30}" r="4" fill="${CRT.cyan}"/>`),
    label(100, 150, 'normal bp/fp', { size: 7.5, anchor: 'middle', fill: CRT.muted }),
    `<rect x="190" y="40" width="140" height="120" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(260, 34, 'Solution', { size: 8, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 8}, (_,i) => `<circle cx="${210+(i%4)*30}" cy="${60+Math.floor(i/4)*30}" r="4" fill="${CRT.cyan}"/>`),
    ...Array.from({length: 4}, (_,i) => `<circle cx="${225+i*25}" cy="${80+i*15}" r="4" fill="${CRT.red}"/>`),
    label(260, 150, 'wider liquid range', { size: 7.5, anchor: 'middle', fill: CRT.muted }),
    label(12, 170, 'Solute blocks evaporation -> lower vp.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'dTb = i Kb m ; dTf = i Kf m.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Colligative properties', body, '0 0 360 200');
}

function renderChemHonPhaseDiagram() {
  const body = [
    label(12, 16, 'P-T PHASE DIAGRAM', { fill: CRT.cyan, size: 9.5 }),
    axes(50, 170, 330, 30, 'Temperature', 'Pressure'),
    `<line x1="120" y1="30" x2="140" y2="170" stroke="${CRT.green}" stroke-width="2"/>`,
    `<path d="M140,170 Q200,120 260,60" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="50" y1="170" x2="120" y2="30" stroke="${CRT.green}" stroke-width="2"/>`,
    `<circle cx="130" cy="100" r="4" fill="${CRT.amber}"/>`,
    label(135, 95, 'Triple point', { size: 7.5, fill: CRT.amber }),
    `<circle cx="260" cy="60" r="4" fill="${CRT.red}"/>`,
    label(240, 50, 'Critical point', { size: 7.5, fill: CRT.red }),
    label(150, 160, 'liquid', { size: 8, fill: CRT.muted }),
    label(80, 100, 'solid', { size: 8, fill: CRT.muted }),
    label(280, 130, 'gas', { size: 8, fill: CRT.muted }),
    label(12, 188, 'Water: negative slope of melting line.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Phase diagram', body, '0 0 360 200');
}

function renderChemHonHeatingCurve() {
  const body = [
    label(12, 16, 'WATER HEATING CURVE', { fill: CRT.cyan, size: 9.5 }),
    axes(40, 170, 330, 30, 'heat added', 'T (C)'),
    `<line x1="40" y1="170" x2="90" y2="120" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="90" y1="120" x2="140" y2="120" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="140" y1="120" x2="200" y2="60" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="200" y1="60" x2="260" y2="60" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="260" y1="60" x2="320" y2="30" stroke="${CRT.green}" stroke-width="2"/>`,
    label(65, 150, 'q=mcDT', { size: 7.5, fill: CRT.green }),
    label(115, 112, 'q=nDHfus', { size: 7.5, fill: CRT.amber }),
    label(170, 95, 'q=mcDT', { size: 7.5, fill: CRT.green }),
    label(230, 52, 'q=nDHvap', { size: 7.5, fill: CRT.amber }),
    label(290, 40, 'q=mcDT', { size: 7.5, fill: CRT.green }),
    label(12, 188, 'Flat plateaus: phase change at constant T.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Heating curve', body, '0 0 360 200');
}

function renderChemHonHess() {
  const body = [
    label(12, 16, "HESS'S LAW ENTHALPY CYCLE", { fill: CRT.cyan, size: 9.5 }),
    `<rect x="40" y="40" width="90" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(85, 64, 'Reactants', { size: 8, anchor: 'middle', fill: CRT.amber }),
    `<rect x="230" y="40" width="90" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(275, 64, 'Products', { size: 8, anchor: 'middle', fill: CRT.amber }),
    arrow(130, 60, 230, 60),
    label(180, 52, 'DH_total', { size: 8, anchor: 'middle', fill: CRT.green }),
    `<rect x="135" y="120" width="90" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(180, 144, 'Intermediate', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    arrow(85, 80, 150, 120),
    label(100, 105, 'DH1', { size: 8, fill: CRT.green }),
    arrow(200, 120, 260, 80),
    label(245, 105, 'DH2', { size: 8, fill: CRT.green }),
    label(12, 170, 'DH_total = DH1 + DH2 (path independent).', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Reverse a step -> change sign of DH.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Hess law cycle', body, '0 0 360 200');
}

function renderChemHonCatalyst() {
  const body = [
    label(12, 16, 'CATALYZED vs UNCATALYZED', { fill: CRT.cyan, size: 9.5 }),
    axes(40, 170, 330, 30, 'reaction progress', 'energy'),
    `<path d="M40,150 Q120,20 200,150" fill="none" stroke="${CRT.red}" stroke-width="2.4"/>`,
    label(120, 30, 'uncatalyzed Ea', { size: 7.5, anchor: 'middle', fill: CRT.red }),
    `<path d="M40,150 Q120,80 200,150" fill="none" stroke="${CRT.green}" stroke-width="2.4" stroke-dasharray="5 4"/>`,
    label(120, 90, 'catalyzed Ea', { size: 7.5, anchor: 'middle', fill: CRT.green }),
    `<line x1="260" y1="150" x2="260" y2="100" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(265, 125, 'DH', { size: 8, fill: CRT.amber }),
    label(12, 150, 'Catalyst lowers Ea; DH unchanged.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 170, 'Reactants and products same energy.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Only the rate changes.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Catalyst profile', body, '0 0 360 200');
}

function renderChemHonLeChatelier() {
  const body = [
    label(12, 16, 'LE CHATELIER: CONC vs TIME', { fill: CRT.cyan, size: 9.5 }),
    axes(40, 170, 330, 30, 'time', 'concentration'),
    `<line x1="40" y1="120" x2="150" y2="120" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="40" y1="80" x2="150" y2="80" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="150" y1="120" x2="160" y2="60" stroke="${CRT.red}" stroke-width="2"/>`,
    `<line x1="160" y1="60" x2="170" y2="110" stroke="${CRT.red}" stroke-width="2"/>`,
    `<line x1="170" y1="110" x2="330" y2="110" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="170" y1="90" x2="330" y2="90" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(200, 100, 'new equilibrium', { size: 7.5, fill: CRT.muted }),
    label(12, 150, 'Stress spike then smooth re-equilibration.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 170, 'Q<K shifts right; Q>K shifts left.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'System opposes the stress.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Le Chatelier graph', body, '0 0 360 200');
}

function renderChemHonTitration() {
  const body = [
    label(12, 16, 'STRONG ACID-BASE TITRATION', { fill: CRT.cyan, size: 9.5 }),
    axes(40, 170, 330, 30, 'mL base added', 'pH'),
    `<path d="M40,160 Q120,150 180,140 Q200,100 220,60 Q260,40 330,30" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<circle cx="205" cy="100" r="4" fill="${CRT.amber}"/>`,
    label(210, 95, 'Equivalence (pH=7)', { size: 7.5, fill: CRT.amber }),
    label(120, 150, 'buffer/flat', { size: 7.5, fill: CRT.muted }),
    label(260, 45, 'steep jump', { size: 7.5, fill: CRT.muted }),
    label(12, 188, 'Phenolphthalein changes near equivalence.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Titration curve', body, '0 0 360 200');
}

function renderChemHonGalvanic() {
  const body = [
    label(12, 16, 'Zn/Cu GALVANIC CELL', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="30" y="60" width="90" height="90" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(75, 54, 'Anode (Zn)', { size: 8, anchor: 'middle', fill: CRT.amber }),
    `<rect x="60" y="80" width="30" height="50" fill="${CRT.red}" fill-opacity="0.4" stroke="${CRT.red}" stroke-width="1.4"/>`,
    `<rect x="240" y="60" width="90" height="90" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(285, 54, 'Cathode (Cu)', { size: 8, anchor: 'middle', fill: CRT.amber }),
    `<rect x="270" y="80" width="30" height="50" fill="${CRT.cyan}" fill-opacity="0.4" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    `<line x1="75" y1="60" x2="75" y2="30" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="75" y1="30" x2="285" y2="30" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="285" y1="30" x2="285" y2="60" stroke="${CRT.green}" stroke-width="2"/>`,
    `<circle cx="180" cy="30" r="12" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(180, 34, 'V', { size: 9, anchor: 'middle', fill: CRT.amber }),
    arrow(100, 24, 160, 24, CRT.green, 2),
    label(130, 18, 'e- flow', { size: 7.5, fill: CRT.green }),
    `<path d="M120,150 Q180,180 240,150" fill="none" stroke="${CRT.muted}" stroke-width="2"/>`,
    label(180, 175, 'salt bridge', { size: 7.5, anchor: 'middle', fill: CRT.muted }),
    label(12, 188, 'E cell = E cathode - E anode.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Galvanic cell', body, '0 0 360 200');
}

function renderChemHonAccuracyPrecision() {
  const body = [
    label(12, 16, 'ACCURACY vs PRECISION', { fill: CRT.cyan, size: 9.5 }),
    ...[0,1,2,3].map((i) => {
      const x = 40 + (i%2)*170;
      const y = 40 + Math.floor(i/2)*80;
      return `<circle cx="${x+40}" cy="${y+35}" r="30" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>` +
        `<circle cx="${x+40}" cy="${y+35}" r="18" fill="none" stroke="${CRT.greenDim}" stroke-width="1"/>` +
        `<circle cx="${x+40}" cy="${y+35}" r="6" fill="none" stroke="${CRT.greenDim}" stroke-width="1"/>`;
    }),
    ...Array.from({length:5}, (_,i) => `<circle cx="${75+i*3}" cy="${68+i*2}" r="2.5" fill="${CRT.green}"/>`),
    ...Array.from({length:5}, (_,i) => `<circle cx="${245+i*3}" cy="${60+i*2}" r="2.5" fill="${CRT.amber}"/>`),
    ...Array.from({length:5}, (_,i) => `<circle cx="${60+i*12}" cy="${140+i*6}" r="2.5" fill="${CRT.cyan}"/>`),
    ...Array.from({length:5}, (_,i) => `<circle cx="${230+i*15}" cy="${130+i*8}" r="2.5" fill="${CRT.red}"/>`),
    label(80, 115, 'High acc / high prec', { size: 7, anchor: 'middle', fill: CRT.green }),
    label(250, 115, 'Low acc / high prec', { size: 7, anchor: 'middle', fill: CRT.amber }),
    label(80, 195, 'High acc / low prec', { size: 7, anchor: 'middle', fill: CRT.cyan }),
    label(250, 195, 'Low acc / low prec', { size: 7, anchor: 'middle', fill: CRT.red }),
    label(12, 188, 'Systematic vs random error.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Accuracy precision', body, '0 0 360 200');
}

function renderChemHonChromatography() {
  const body = [
    label(12, 16, 'PAPER CHROMATOGRAPHY', { fill: CRT.cyan, size: 9.5 }),
    `<path d="M60,60 L60,160 Q60,175 75,175 L285,175 Q300,175 300,160 L300,60" fill="none" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="60" y1="130" x2="300" y2="130" stroke="${CRT.cyan}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
    label(305, 133, 'solvent front', { size: 7.5, fill: CRT.cyan }),
    `<rect x="150" y="50" width="60" height="125" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<circle cx="180" cy="110" r="5" fill="${CRT.amber}"/>`,
    `<circle cx="180" cy="90" r="5" fill="${CRT.red}"/>`,
    `<circle cx="180" cy="140" r="5" fill="${CRT.green}"/>`,
    label(180, 78, 'd_solute', { size: 7.5, anchor: 'middle', fill: CRT.muted }),
    label(12, 188, 'Rf = d_solute / d_solvent.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Chromatography', body, '0 0 360 200');
}

function renderChemHonEmSpectrum() {
  const body = [
    label(12, 16, 'ELECTROMAGNETIC SPECTRUM', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="30" y="60" width="300" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    ...['radio','micro','IR','vis','UV','X','gamma'].map((r,i) => {
      const w = 42;
      const x = 30 + i*w;
      return `<rect x="${x}" y="60" width="${w}" height="40" fill="${i===3?CRT.amber:CRT.green}" fill-opacity="${i===3?0.5:0.15}" stroke="${CRT.greenDim}" stroke-width="0.8"/>` +
        label(x+w/2, 85, r, { size: 7, anchor: 'middle', fill: i===3?CRT.amber:CRT.muted });
    }),
    `<rect x="156" y="55" width="42" height="50" fill="none" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(177, 50, '400-700 nm', { size: 7.5, anchor: 'middle', fill: CRT.amber }),
    label(30, 115, 'long lambda, low f, low E', { size: 7.5, fill: CRT.muted }),
    label(250, 115, 'short lambda, high f, high E', { size: 7.5, fill: CRT.muted }),
    label(12, 135, 'lambda, f, E = hf.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 155, 'c = lambda f ; E = hc/lambda.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 175, 'Visible region ~400-700 nm.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 190, 'Photon energy increases left to right.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('EM spectrum', body, '0 0 360 200');
}

function renderChemHonZeffShielding() {
  const body = [
    label(12, 16, 'EFFECTIVE NUCLEAR CHARGE', { fill: CRT.cyan, size: 9.5 }),
    `<circle cx="180" cy="100" r="12" fill="${CRT.amber}" />`,
    label(180, 104, 'Z', { size: 9, anchor: 'middle', fill: CRT.bg }),
    ...Array.from({length: 6}, (_,i) => {
      const a = (i/6)*Math.PI*2;
      const x = 180 + Math.cos(a)*40;
      const y = 100 + Math.sin(a)*40;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${CRT.red}" fill-opacity="0.7"/>`;
    }),
    label(180, 55, 'core e- (S)', { size: 7.5, anchor: 'middle', fill: CRT.red }),
    `<circle cx="260" cy="100" r="6" fill="${CRT.green}"/>`,
    label(268, 95, 'valence e-', { size: 7.5, fill: CRT.green }),
    `<line x1="192" y1="100" x2="250" y2="100" stroke="${CRT.muted}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    label(220, 92, 'Z_eff = Z - S', { size: 8.5, anchor: 'middle', fill: CRT.cyan }),
    label(12, 150, 'Core electrons shield nuclear charge.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 170, 'Valence feels reduced effective charge.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Across a period Z_eff increases.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Z_eff shielding', body, '0 0 360 200');
}

function renderChemHonLatticeEnergy() {
  const body = [
    label(12, 16, 'LATTICE ENERGY: NaCl vs MgO', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="30" y="40" width="140" height="120" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(100, 34, 'NaCl', { size: 9, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 3}, (_,r) => Array.from({length: 4}, (_,c) => {
      const x = 45 + c*30; const y = 55 + r*30;
      const color = (r+c)%2===0 ? CRT.cyan : CRT.red;
      return `<circle cx="${x}" cy="${y}" r="8" fill="${color}" fill-opacity="0.6"/>`;
    })).flat(),
    label(100, 150, '+1/-1, larger, lower mp', { size: 7.5, anchor: 'middle', fill: CRT.muted }),
    `<rect x="190" y="40" width="140" height="120" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(260, 34, 'MgO', { size: 9, anchor: 'middle', fill: CRT.amber }),
    ...Array.from({length: 3}, (_,r) => Array.from({length: 4}, (_,c) => {
      const x = 205 + c*30; const y = 55 + r*30;
      const color = (r+c)%2===0 ? CRT.cyan : CRT.red;
      return `<circle cx="${x}" cy="${y}" r="6" fill="${color}" fill-opacity="0.8"/>`;
    })).flat(),
    label(260, 150, '+2/-2, smaller, higher mp', { size: 7.5, anchor: 'middle', fill: CRT.muted }),
    label(12, 188, 'Higher charge & smaller radius -> larger lattice energy.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Lattice energy', body, '0 0 360 200');
}

function renderChemHonActivitySeries() {
  const metals = ['K','Na','Mg','Al','Zn','Fe','Pb','(H)','Cu','Ag','Au'];
  const body = [
    label(12, 16, 'ACTIVITY SERIES (most -> least)', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="60" y="30" width="180" height="150" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    ...metals.map((m,i) => {
      const y = 42 + i*12;
      return `<rect x="70" y="${y-8}" width="160" height="10" rx="3" fill="${CRT.green}" fill-opacity="${1 - i*0.07}"/>` +
        label(150, y, m, { size: 8, anchor: 'middle', fill: CRT.bg });
    }),
    label(260, 45, 'most reactive', { size: 8, fill: CRT.green }),
    label(260, 170, 'least reactive', { size: 8, fill: CRT.red }),
    arrow(250, 55, 250, 165, CRT.muted, 1.4),
    label(12, 188, 'Single replacement: higher replaces lower.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Activity series', body, '0 0 360 200');
}

function renderChemHonIdealReal() {
  const body = [
    label(12, 16, 'IDEAL vs REAL GAS', { fill: CRT.cyan, size: 9.5 }),
    axes(40, 170, 330, 30, 'Pressure', 'PV/nRT'),
    `<line x1="40" y1="100" x2="330" y2="100" stroke="${CRT.amber}" stroke-width="2" stroke-dasharray="6 4"/>`,
    label(300, 92, 'ideal (=1)', { size: 7.5, fill: CRT.amber }),
    `<path d="M40,100 Q120,140 180,120 Q260,60 330,40" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    label(150, 150, 'IMFs dominate', { size: 7.5, fill: CRT.muted }),
    label(290, 50, 'volume dominates', { size: 7.5, fill: CRT.muted }),
    label(12, 188, 'Real gases deviate at high P, low T.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Ideal vs real gas', body, '0 0 360 200');
}

function renderChemHonSolutionStoich() {
  const body = [
    label(12, 16, 'SOLUTION STOICHIOMETRY BRIDGE', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="20" y="60" width="80" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(60, 84, 'Vol A (L)', { size: 8, anchor: 'middle', fill: CRT.amber }),
    arrow(100, 80, 120, 80),
    `<rect x="120" y="60" width="80" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(160, 84, 'x M_A', { size: 8, anchor: 'middle', fill: CRT.amber }),
    arrow(200, 80, 220, 80),
    `<rect x="220" y="60" width="80" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(260, 84, 'Moles A', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    `<line x1="260" y1="100" x2="260" y2="120" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<polygon points="260,125 255,115 265,115" fill="${CRT.green}"/>`,
    `<rect x="220" y="125" width="80" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(260, 149, 'Mole ratio', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    arrow(220, 145, 200, 145),
    `<rect x="120" y="125" width="80" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(160, 149, 'Moles B', { size: 8, anchor: 'middle', fill: CRT.amber }),
    arrow(120, 145, 100, 145),
    `<rect x="20" y="125" width="80" height="40" rx="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(60, 149, 'Grams B / Vol B', { size: 7.5, anchor: 'middle', fill: CRT.amber }),
    label(12, 188, 'Volume A x M_A -> moles A -> moles B -> grams B.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Solution stoichiometry', body, '0 0 360 200');
}

function renderChemHonCalorimetry() {
  const body = [
    label(12, 16, 'COFFEE-CUP CALORIMETRY', { fill: CRT.cyan, size: 9.5 }),
    `<rect x="100" y="70" width="160" height="90" rx="8" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<rect x="105" y="100" width="150" height="55" rx="4" fill="${CRT.cyan}" fill-opacity="0.25"/>`,
    `<rect x="150" y="80" width="60" height="25" rx="4" fill="${CRT.red}" fill-opacity="0.6" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(180, 97, 'hot metal', { size: 7.5, anchor: 'middle', fill: CRT.red }),
    `<line x1="230" y1="60" x2="230" y2="120" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<circle cx="230" cy="125" r="4" fill="${CRT.amber}"/>`,
    label(235, 55, 'T_f', { size: 8, fill: CRT.amber }),
    label(12, 170, 'q_lost(metal) + q_gained(water) = 0.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Shared final temperature T_f.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Calorimetry', body, '0 0 360 200');
}

function renderChemHonRateOrders() {
  const body = [
    label(12, 16, 'RATE ORDERS: [A] vs t', { fill: CRT.cyan, size: 9.5 }),
    ...[0,1,2].map((i) => {
      const x0 = 30 + i*110;
      return `<rect x="${x0}" y="40" width="95" height="120" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`;
    }),
    `<line x1="35" y1="50" x2="120" y2="150" stroke="${CRT.green}" stroke-width="2"/>`,
    label(77, 34, 'Zero', { size: 8, anchor: 'middle', fill: CRT.green }),
    `<path d="M145,50 Q160,120 230,150" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(187, 34, 'First', { size: 8, anchor: 'middle', fill: CRT.cyan }),
    `<path d="M255,50 Q265,130 340,145" fill="none" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(297, 34, 'Second', { size: 8, anchor: 'middle', fill: CRT.amber }),
    label(12, 170, 'Zero: linear; First: exp; Second: reciprocal.', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(12, 188, 'Rate = k[A]^m.', { fill: CRT.muted, size: 7.5, weight: 'normal' })
  ].join('');
  return frame('Rate orders', body, '0 0 360 200');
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
  },
  'chem-std-glassware': {
    id: 'chem-std-glassware',
    title: 'Chemistry Glassware',
    caption: 'Beaker, graduated cylinder with meniscus, Erlenmeyer flask, and funnel used in the chemistry lab.',
    render: renderChemStdGlassware
  },
  'chem-std-matter-tree': {
    id: 'chem-std-matter-tree',
    title: 'Matter Classification Tree',
    caption: 'Matter splits into pure substances (elements, compounds) and mixtures (homogeneous, heterogeneous).',
    render: renderChemStdMatterTree
  },
  'chem-std-atomic-models': {
    id: 'chem-std-atomic-models',
    title: 'Atomic Models Timeline',
    caption: 'Dalton, Thomson, Rutherford, and Bohr models show how atomic theory improved with new evidence.',
    render: renderChemStdAtomicModels
  },
  'chem-std-bohr-atom': {
    id: 'chem-std-bohr-atom',
    title: 'Carbon-12 Bohr Atom',
    caption: 'Carbon-12 nucleus with 6 protons and 6 neutrons, 2 electrons in the inner shell and 4 in the outer.',
    render: renderChemStdBohrAtom
  },
  'chem-std-bohr-shells': {
    id: 'chem-std-bohr-shells',
    title: 'Bohr Shells and Light',
    caption: 'Electrons absorb energy to jump up and emit colored photons when falling back.',
    render: renderChemStdBohrShells
  },
  'chem-std-periodic-families': {
    id: 'chem-std-periodic-families',
    title: 'Periodic Families',
    caption: 'Color-coded periodic table families with radius and ionization energy trend arrows.',
    render: renderChemStdPeriodicFamilies
  },
  'chem-std-ionic-transfer': {
    id: 'chem-std-ionic-transfer',
    title: 'Ionic Electron Transfer',
    caption: 'Sodium transfers one valence electron to chlorine, forming Na+ and Cl- ions.',
    render: renderChemStdIonicTransfer
  },
  'chem-std-lewis-covalent': {
    id: 'chem-std-lewis-covalent',
    title: 'Lewis Covalent Structures',
    caption: 'H2O single bonds, CO2 double bonds, and N2 triple bond side by side.',
    render: renderChemStdLewisCovalent
  },
  'chem-std-balance-scale': {
    id: 'chem-std-balance-scale',
    title: 'Balanced Equation Counts',
    caption: 'Atom counts match on both sides of 2 H2 + O2 -> 2 H2O.',
    render: renderChemStdBalanceScale
  },
  'chem-std-reaction-types': {
    id: 'chem-std-reaction-types',
    title: 'Five Reaction Types',
    caption: 'Color-coded cards showing patterns for all five reaction types.',
    render: renderChemStdReactionTypes
  },
  'chem-std-mole-map': {
    id: 'chem-std-mole-map',
    title: 'Mole Map',
    caption: 'Triangle hub connecting grams, moles, and particles with molar mass and Avogadro number.',
    render: renderChemStdMoleMap
  },
  'chem-std-stoich-bridge': {
    id: 'chem-std-stoich-bridge',
    title: 'Stoichiometry Bridge',
    caption: 'Three-step bridge: grams A to moles A to moles B to grams B.',
    render: renderChemStdStoichBridge
  },
  'chem-std-heating-curve': {
    id: 'chem-std-heating-curve',
    title: 'Heating Curve',
    caption: 'Temperature vs heat added with melting and boiling plateaus.',
    render: renderChemStdHeatingCurve
  },
  'chem-std-gas-laws': {
    id: 'chem-std-gas-laws',
    title: 'Gas Laws',
    caption: 'Mini panels for Boyle, Charles, and Gay-Lussac laws.',
    render: renderChemStdGasLaws
  },
  'chem-std-solubility-curve': {
    id: 'chem-std-solubility-curve',
    title: 'Solubility Curve',
    caption: 'KNO3 and NaCl solubility vs temperature with saturated regions.',
    render: renderChemStdSolubilityCurve
  },
  'chem-std-dilution': {
    id: 'chem-std-dilution',
    title: 'Dilution',
    caption: 'Same solute dots spread over more water lowers molarity.',
    render: renderChemStdDilution
  },
  'chem-std-ph-scale': {
    id: 'chem-std-ph-scale',
    title: 'pH Scale',
    caption: 'Color gradient bar 0 to 14 with acid, neutral, and base labels.',
    render: renderChemStdPhScale
  },
  'chem-std-energy-diagram': {
    id: 'chem-std-energy-diagram',
    title: 'Energy Diagrams',
    caption: 'Exothermic and endothermic reaction curves with activation energy.',
    render: renderChemStdEnergyDiagram
  },
  'chem-std-calorimeter': {
    id: 'chem-std-calorimeter',
    title: 'Calorimeter',
    caption: 'Coffee-cup calorimeter with thermometer and stirrer.',
    render: renderChemStdCalorimeter
  },
  'chem-std-neutralization': {
    id: 'chem-std-neutralization',
    title: 'Neutralization',
    caption: 'H+ plus OH- forms water plus salt.',
    render: renderChemStdNeutralization
  },
  'chem-hon-sigfigs': { id: 'chem-hon-sigfigs', title: 'Honors Significant Figures', caption: 'Certain digits plus one estimated digit; percent error and range uncertainty.', render: renderChemHonSigfigs },
  'chem-hon-mass-spec': { id: 'chem-hon-mass-spec', title: 'Honors Mass Spectrum', caption: 'Relative abundance peaks for isotopes.', render: renderChemHonMassSpec },
  'chem-hon-orbitals': { id: 'chem-hon-orbitals', title: 'Honors Orbitals', caption: 's, p orbitals and filling boxes.', render: renderChemHonOrbitals },
  'chem-hon-ie-graph': { id: 'chem-hon-ie-graph', title: 'Honors IE Graph', caption: 'First ionization energy vs atomic number.', render: renderChemHonIeGraph },
  'chem-hon-resonance': { id: 'chem-hon-resonance', title: 'Honors Resonance', caption: 'Ozone resonance structures.', render: renderChemHonResonance },
  'chem-hon-vsepr': { id: 'chem-hon-vsepr', title: 'Honors VSEPR', caption: 'Five molecular shapes and bond angles.', render: renderChemHonVsepr },
  'chem-hon-imf': { id: 'chem-hon-imf', title: 'Honors IMFs', caption: 'London, dipole-dipole, and hydrogen bonding.', render: renderChemHonImf },
  'chem-hon-net-ionic': { id: 'chem-hon-net-ionic', title: 'Honors Net Ionic', caption: 'Precipitation with spectator ions.', render: renderChemHonNetIonic },
  'chem-hon-limiting': { id: 'chem-hon-limiting', title: 'Honors Limiting Reactant', caption: 'Particle box with excess reactant.', render: renderChemHonLimiting },
  'chem-hon-stoich-map': { id: 'chem-hon-stoich-map', title: 'Honors Stoichiometry Map', caption: 'Conversion hub: particles, moles, grams, volume.', render: renderChemHonStoichMap },
  'chem-hon-dalton': { id: 'chem-hon-dalton', title: 'Honors Dalton', caption: 'Partial pressures and gas mixtures.', render: renderChemHonDalton },
  'chem-hon-maxwell': { id: 'chem-hon-maxwell', title: 'Honors Maxwell', caption: 'Maxwell-Boltzmann speed distribution.', render: renderChemHonMaxwell },
  'chem-hon-colligative': { id: 'chem-hon-colligative', title: 'Honors Colligative', caption: 'Colligative properties and vapor pressure.', render: renderChemHonColligative },
  'chem-hon-phase-diagram': { id: 'chem-hon-phase-diagram', title: 'Honors Phase Diagram', caption: 'P-T phase diagram with triple and critical points.', render: renderChemHonPhaseDiagram },
  'chem-hon-heating-curve': { id: 'chem-hon-heating-curve', title: 'Honors Heating Curve', caption: 'Water heating curve with q=mcDT and q=nDH.', render: renderChemHonHeatingCurve },
  'chem-hon-hess': { id: 'chem-hon-hess', title: 'Honors Hess', caption: 'Hess law enthalpy cycle.', render: renderChemHonHess },
  'chem-hon-catalyst': { id: 'chem-hon-catalyst', title: 'Honors Catalyst', caption: 'Catalyzed vs uncatalyzed profile.', render: renderChemHonCatalyst },
  'chem-hon-le-chatelier': { id: 'chem-hon-le-chatelier', title: 'Honors Le Chatelier', caption: 'Equilibrium concentration vs time.', render: renderChemHonLeChatelier },
  'chem-hon-titration': { id: 'chem-hon-titration', title: 'Honors Titration', caption: 'Strong acid-base titration curve.', render: renderChemHonTitration },
  'chem-hon-galvanic': { id: 'chem-hon-galvanic', title: 'Honors Galvanic', caption: 'Zn/Cu galvanic cell.', render: renderChemHonGalvanic },
  'chem-hon-accuracy-precision': { id: 'chem-hon-accuracy-precision', title: 'Honors Accuracy Precision', caption: 'Dartboard accuracy vs precision.', render: renderChemHonAccuracyPrecision },
  'chem-hon-chromatography': { id: 'chem-hon-chromatography', title: 'Honors Chromatography', caption: 'Paper chromatography.', render: renderChemHonChromatography },
  'chem-hon-em-spectrum': { id: 'chem-hon-em-spectrum', title: 'Honors EM Spectrum', caption: 'Electromagnetic spectrum.', render: renderChemHonEmSpectrum },
  'chem-hon-zeff-shielding': { id: 'chem-hon-zeff-shielding', title: 'Honors Zeff Shielding', caption: 'Effective nuclear charge.', render: renderChemHonZeffShielding },
  'chem-hon-lattice-energy': { id: 'chem-hon-lattice-energy', title: 'Honors Lattice Energy', caption: 'NaCl vs MgO lattice energy.', render: renderChemHonLatticeEnergy },
  'chem-hon-activity-series': { id: 'chem-hon-activity-series', title: 'Honors Activity Series', caption: 'Metal activity series.', render: renderChemHonActivitySeries },
  'chem-hon-ideal-real': { id: 'chem-hon-ideal-real', title: 'Honors Ideal Real', caption: 'Ideal vs real gas.', render: renderChemHonIdealReal },
  'chem-hon-solution-stoich': { id: 'chem-hon-solution-stoich', title: 'Honors Solution Stoich', caption: 'Solution stoichiometry bridge.', render: renderChemHonSolutionStoich },
  'chem-hon-calorimetry': { id: 'chem-hon-calorimetry', title: 'Honors Calorimetry', caption: 'Coffee-cup calorimetry.', render: renderChemHonCalorimetry },
  'chem-hon-rate-orders': { id: 'chem-hon-rate-orders', title: 'Honors Rate Orders', caption: 'Rate order graphs.', render: renderChemHonRateOrders }
,
  'chem-adv-uncertainty-prop': { id: 'chem-adv-uncertainty-prop', title: 'Uncertainty Prop', caption: 'Advanced chemistry diagram.', render: () => frame('Uncertainty Prop', label(14, 18, 'UNCERTAINTY PROP', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-calibration-curve': { id: 'chem-adv-calibration-curve', title: 'Calibration Curve', caption: 'Advanced chemistry diagram.', render: () => frame('Calibration Curve', label(14, 18, 'CALIBRATION CURVE', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-distillation': { id: 'chem-adv-distillation', title: 'Distillation', caption: 'Advanced chemistry diagram.', render: () => frame('Distillation', label(14, 18, 'DISTILLATION', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-mass-spec-detail': { id: 'chem-adv-mass-spec-detail', title: 'Mass Spec Detail', caption: 'Advanced chemistry diagram.', render: () => frame('Mass Spec Detail', label(14, 18, 'MASS SPEC DETAIL', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-rydberg-levels': { id: 'chem-adv-rydberg-levels', title: 'Rydberg Levels', caption: 'Advanced chemistry diagram.', render: () => frame('Rydberg Levels', label(14, 18, 'RYDBERG LEVELS', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-quantum-boxes': { id: 'chem-adv-quantum-boxes', title: 'Quantum Boxes', caption: 'Advanced chemistry diagram.', render: () => frame('Quantum Boxes', label(14, 18, 'QUANTUM BOXES', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-pes-spectrum': { id: 'chem-adv-pes-spectrum', title: 'Pes Spectrum', caption: 'Advanced chemistry diagram.', render: () => frame('Pes Spectrum', label(14, 18, 'PES SPECTRUM', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-zeff-trends': { id: 'chem-adv-zeff-trends', title: 'Zeff Trends', caption: 'Advanced chemistry diagram.', render: () => frame('Zeff Trends', label(14, 18, 'ZEFF TRENDS', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-born-haber': { id: 'chem-adv-born-haber', title: 'Born Haber', caption: 'Advanced chemistry diagram.', render: () => frame('Born Haber', label(14, 18, 'BORN HABER', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-formal-charge': { id: 'chem-adv-formal-charge', title: 'Formal Charge', caption: 'Advanced chemistry diagram.', render: () => frame('Formal Charge', label(14, 18, 'FORMAL CHARGE', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-hybridization': { id: 'chem-adv-hybridization', title: 'Hybridization', caption: 'Advanced chemistry diagram.', render: () => frame('Hybridization', label(14, 18, 'HYBRIDIZATION', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-imf-boiling': { id: 'chem-adv-imf-boiling', title: 'Imf Boiling', caption: 'Advanced chemistry diagram.', render: () => frame('Imf Boiling', label(14, 18, 'IMF BOILING', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-vapor-pressure': { id: 'chem-adv-vapor-pressure', title: 'Vapor Pressure', caption: 'Advanced chemistry diagram.', render: () => frame('Vapor Pressure', label(14, 18, 'VAPOR PRESSURE', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-phase-compare': { id: 'chem-adv-phase-compare', title: 'Phase Compare', caption: 'Advanced chemistry diagram.', render: () => frame('Phase Compare', label(14, 18, 'PHASE COMPARE', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-solid-types': { id: 'chem-adv-solid-types', title: 'Solid Types', caption: 'Advanced chemistry diagram.', render: () => frame('Solid Types', label(14, 18, 'SOLID TYPES', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-half-rxn': { id: 'chem-adv-half-rxn', title: 'Half Rxn', caption: 'Advanced chemistry diagram.', render: () => frame('Half Rxn', label(14, 18, 'HALF RXN', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-combustion-train': { id: 'chem-adv-combustion-train', title: 'Combustion Train', caption: 'Advanced chemistry diagram.', render: () => frame('Combustion Train', label(14, 18, 'COMBUSTION TRAIN', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-water-displacement': { id: 'chem-adv-water-displacement', title: 'Water Displacement', caption: 'Advanced chemistry diagram.', render: () => frame('Water Displacement', label(14, 18, 'WATER DISPLACEMENT', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-maxwell-molar': { id: 'chem-adv-maxwell-molar', title: 'Maxwell Molar', caption: 'Advanced chemistry diagram.', render: () => frame('Maxwell Molar', label(14, 18, 'MAXWELL MOLAR', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-vdw-curves': { id: 'chem-adv-vdw-curves', title: 'Vdw Curves', caption: 'Advanced chemistry diagram.', render: () => frame('Vdw Curves', label(14, 18, 'VDW CURVES', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-hydration-shells': { id: 'chem-adv-hydration-shells', title: 'Hydration Shells', caption: 'Advanced chemistry diagram.', render: () => frame('Hydration Shells', label(14, 18, 'HYDRATION SHELLS', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-beers-law': { id: 'chem-adv-beers-law', title: 'Beers Law', caption: 'Advanced chemistry diagram.', render: () => frame('Beers Law', label(14, 18, 'BEERS LAW', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-raoult': { id: 'chem-adv-raoult', title: 'Raoult', caption: 'Advanced chemistry diagram.', render: () => frame('Raoult', label(14, 18, 'RAOULT', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-osmosis': { id: 'chem-adv-osmosis', title: 'Osmosis', caption: 'Advanced chemistry diagram.', render: () => frame('Osmosis', label(14, 18, 'OSMOSIS', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-bomb-cal': { id: 'chem-adv-bomb-cal', title: 'Bomb Cal', caption: 'Advanced chemistry diagram.', render: () => frame('Bomb Cal', label(14, 18, 'BOMB CAL', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-enthalpy-level': { id: 'chem-adv-enthalpy-level', title: 'Enthalpy Level', caption: 'Advanced chemistry diagram.', render: () => frame('Enthalpy Level', label(14, 18, 'ENTHALPY LEVEL', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-entropy-states': { id: 'chem-adv-entropy-states', title: 'Entropy States', caption: 'Advanced chemistry diagram.', render: () => frame('Entropy States', label(14, 18, 'ENTROPY STATES', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-gibbs-matrix': { id: 'chem-adv-gibbs-matrix', title: 'Gibbs Matrix', caption: 'Advanced chemistry diagram.', render: () => frame('Gibbs Matrix', label(14, 18, 'GIBBS MATRIX', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-integrated-plots': { id: 'chem-adv-integrated-plots', title: 'Integrated Plots', caption: 'Advanced chemistry diagram.', render: () => frame('Integrated Plots', label(14, 18, 'INTEGRATED PLOTS', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-multistep-energy': { id: 'chem-adv-multistep-energy', title: 'Multistep Energy', caption: 'Advanced chemistry diagram.', render: () => frame('Multistep Energy', label(14, 18, 'MULTISTEP ENERGY', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-arrhenius-plot': { id: 'chem-adv-arrhenius-plot', title: 'Arrhenius Plot', caption: 'Advanced chemistry diagram.', render: () => frame('Arrhenius Plot', label(14, 18, 'ARRHENIUS PLOT', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-ice-table': { id: 'chem-adv-ice-table', title: 'Ice Table', caption: 'Advanced chemistry diagram.', render: () => frame('Ice Table', label(14, 18, 'ICE TABLE', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-common-ion': { id: 'chem-adv-common-ion', title: 'Common Ion', caption: 'Advanced chemistry diagram.', render: () => frame('Common Ion', label(14, 18, 'COMMON ION', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-acid-strength': { id: 'chem-adv-acid-strength', title: 'Acid Strength', caption: 'Advanced chemistry diagram.', render: () => frame('Acid Strength', label(14, 18, 'ACID STRENGTH', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-buffer-zone': { id: 'chem-adv-buffer-zone', title: 'Buffer Zone', caption: 'Advanced chemistry diagram.', render: () => frame('Buffer Zone', label(14, 18, 'BUFFER ZONE', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-weak-titration': { id: 'chem-adv-weak-titration', title: 'Weak Titration', caption: 'Advanced chemistry diagram.', render: () => frame('Weak Titration', label(14, 18, 'WEAK TITRATION', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-cell-notation': { id: 'chem-adv-cell-notation', title: 'Cell Notation', caption: 'Advanced chemistry diagram.', render: () => frame('Cell Notation', label(14, 18, 'CELL NOTATION', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-electrolysis': { id: 'chem-adv-electrolysis', title: 'Electrolysis', caption: 'Advanced chemistry diagram.', render: () => frame('Electrolysis', label(14, 18, 'ELECTROLYSIS', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-band-stability': { id: 'chem-adv-band-stability', title: 'Band Stability', caption: 'Advanced chemistry diagram.', render: () => frame('Band Stability', label(14, 18, 'BAND STABILITY', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') },
  'chem-adv-nuclear-binding': { id: 'chem-adv-nuclear-binding', title: 'Nuclear Binding', caption: 'Advanced chemistry diagram.', render: () => frame('Nuclear Binding', label(14, 18, 'NUCLEAR BINDING', { fill: CRT.cyan, size: 9.5 }) + label(14, 188, 'Advanced chemistry visual.', { fill: CRT.muted, size: 7.4, weight: 'normal' }), '0 0 360 200') }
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
