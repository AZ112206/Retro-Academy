// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// shared by the Biology [Standard], [Honors], and [Advanced] textbooks.
// Pure string builders (no React, no DOM) so every figure can be rendered in
// the reader, saved to the Studio library, and reused later in slides /
// handouts / HW / quizzes.

import { DETAILED_FIGURES } from './detailedFigures.js';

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

function doubleArrow(x1, y1, x2, y2, color = CRT.cyan, width = 1.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const head = 7;
  const half = 3;
  const tip = (x, y, sx, sy) => {
    const bx = x - sx * head;
    const by = y - sy * head;
    return [
      `${x.toFixed(1)},${y.toFixed(1)}`,
      `${(bx + px * half).toFixed(1)},${(by + py * half).toFixed(1)}`,
      `${(bx - px * half).toFixed(1)},${(by - py * half).toFixed(1)}`
    ].join(' ');
  };
  return `<line x1="${(x1 + ux * 5).toFixed(1)}" y1="${(y1 + uy * 5).toFixed(1)}" x2="${(x2 - ux * 5).toFixed(1)}" y2="${(y2 - uy * 5).toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><polygon points="${tip(x1, y1, ux, uy)}" fill="${color}"/><polygon points="${tip(x2, y2, -ux, -uy)}" fill="${color}"/>`;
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

function organelle(x, y, r, color = CRT.green, labelText = '') {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${CRT.bg}" stroke="${color}" stroke-width="1.8"/>${labelText ? label(x, y + 3, labelText, { fill: color, size: 7.5, anchor: 'middle' }) : ''}`;
}

// ---------------------------------------------------------------------------
// 1. Plant cell vs. Animal cell
// ---------------------------------------------------------------------------
function renderPlantVsAnimalCell() {
  const body = [
    // Plant cell (left)
    label(18, 20, 'PLANT CELL', { fill: CRT.cyan, size: 10 }),
    `<rect x="22" y="32" width="146" height="128" rx="10" fill="${CRT.green}" fill-opacity="0.04" stroke="${CRT.green}" stroke-width="2.6"/>`,
    `<rect x="30" y="40" width="130" height="112" rx="8" fill="none" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    `<rect x="44" y="78" width="44" height="58" rx="8" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(66, 111, 'VACUOLE', { fill: CRT.cyan, size: 7.5, anchor: 'middle' }),
    organelle(122, 72, 15, CRT.amber, 'N'),
    organelle(96, 52, 9, CRT.green, 'Chl'),
    organelle(134, 116, 9, CRT.green, 'Chl'),
    organelle(112, 132, 8, CRT.red, 'M'),
    organelle(52, 56, 8, CRT.red, 'M'),
    label(24, 180, 'WALL + CHLOROPLASTS + LARGE VACUOLE', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    // Animal cell (right)
    label(204, 20, 'ANIMAL CELL', { fill: CRT.amber, size: 10 }),
    `<rect x="202" y="34" width="140" height="122" rx="34" fill="${CRT.amber}" fill-opacity="0.04" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    organelle(266, 86, 18, CRT.amber, 'N'),
    organelle(232, 60, 9, CRT.red, 'M'),
    organelle(304, 112, 9, CRT.red, 'M'),
    organelle(240, 124, 7, CRT.green, ' Ly'),
    organelle(300, 62, 7, CRT.cyan, 'C'),
    `<path d="M 276 132 L 290 132 M 283 125 L 283 139" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(204, 180, 'MEMBRANE ONLY · SMALL VACUOLE · CENTRIOLES', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(180, 196, 'N = NUCLEUS · M = MITOCHONDRION · Chl = CHLOROPLAST', { fill: CRT.muted, size: 7.2, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Plant cell vs. animal cell', body, '0 0 360 204');
}

// ---------------------------------------------------------------------------
// 2. Cell membrane phospholipid bilayer
// ---------------------------------------------------------------------------
function renderCellMembraneBilayer() {
  const heads = [];
  const tails = [];
  for (let i = 0; i < 13; i += 1) {
    const x = 28 + i * 23;
    heads.push(`<circle cx="${x}" cy="66" r="6.5" fill="${CRT.green}" fill-opacity="0.75" stroke="${CRT.green}" stroke-width="1.4"/>`);
    tails.push(`<line x1="${x - 3}" y1="73" x2="${x - 3}" y2="96" stroke="${CRT.greenDim}" stroke-width="2"/><line x1="${x + 3}" y1="73" x2="${x + 3}" y2="96" stroke="${CRT.greenDim}" stroke-width="2"/>`);
    heads.push(`<circle cx="${x}" cy="130" r="6.5" fill="${CRT.cyan}" fill-opacity="0.65" stroke="${CRT.cyan}" stroke-width="1.4"/>`);
    tails.push(`<line x1="${x - 3}" y1="123" x2="${x - 3}" y2="100" stroke="${CRT.greenDim}" stroke-width="2"/><line x1="${x + 3}" y1="123" x2="${x + 3}" y2="100" stroke="${CRT.greenDim}" stroke-width="2"/>`);
  }
  // Protein channel on the right, with a transport arrow through it.
  const protein = [
    `<rect x="258" y="48" width="24" height="100" rx="8" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    `<rect x="298" y="48" width="24" height="100" rx="8" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    label(290, 182, 'TRANSPORT PROTEIN', { fill: CRT.amber, size: 7.6, anchor: 'middle' })
  ].join('');
  const body = [
    label(180, 20, 'PHOSPHOLIPID BILAYER', { fill: CRT.green, size: 10, anchor: 'middle' }),
    label(18, 48, 'OUTSIDE', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(18, 156, 'INSIDE', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    ...heads,
    ...tails,
    protein,
    arrow(270, 150, 270, 54, CRT.cyan, 2.6),
    label(180, 112, 'HYDROPHOBIC TAILS INSIDE', { fill: CRT.muted, size: 7.4, anchor: 'middle', weight: 'normal' }),
    label(230, 58, 'HEAD', { fill: CRT.green, size: 7.6 }),
    label(180, 198, 'HYDROPHILIC HEADS FACE WATER · TAILS FACE INWARD · ARROW = TRANSPORT', { fill: CRT.muted, size: 7.1, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Cell membrane phospholipid bilayer', body, '0 0 360 206');
}

// ---------------------------------------------------------------------------
// 3. Mitosis stages (PMAT overview strip)
// ---------------------------------------------------------------------------
function renderMitosisStages() {
  const panel = (x, code, name, draw) => [
    `<rect x="${x}" y="36" width="78" height="112" rx="6" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(x + 39, 52, code, { fill: CRT.cyan, size: 10, anchor: 'middle' }),
    label(x + 39, 140, name, { fill: CRT.green, size: 7.8, anchor: 'middle' }),
    draw(x)
  ].join('');
  const xPositions = [14, 102, 190, 278];
  const body = [
    label(180, 22, 'MITOSIS: PMAT OVERVIEW', { fill: CRT.green, size: 10.5, anchor: 'middle' }),
    // Prophase: X-shaped chromosomes scattered inside one circle
    panel(xPositions[0], 'P', 'PROPHASE', (x) => {
      const cx = x + 39;
      const cy = 92;
      return [
        `<circle cx="${cx}" cy="${cy}" r="34" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
        `<path d="M ${cx - 16} ${cy - 8} L ${cx - 6} ${cy + 2} M ${cx - 18} ${cy - 2} L ${cx - 4} ${cy + 8}" stroke="${CRT.amber}" stroke-width="2.2"/>`,
        `<path d="M ${cx + 4} ${cy - 14} L ${cx + 14} ${cy - 4} M ${cx + 8} ${cy - 16} L ${cx + 12} ${cy - 2}" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
        `<path d="M ${cx - 2} ${cy + 10} L ${cx + 8} ${cy + 20} M ${cx - 8} ${cy + 14} L ${cx + 4} ${cy + 24}" stroke="${CRT.red}" stroke-width="2.2"/>`
      ].join('');
    }),
    // Metaphase: chromosomes aligned at plate
    panel(xPositions[1], 'M', 'METAPHASE', (x) => {
      const cx = x + 39;
      const cy = 92;
      return [
        `<circle cx="${cx}" cy="${cy}" r="34" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
        `<line x1="${cx}" y1="56" x2="${cx}" y2="128" stroke="${CRT.cyan}" stroke-width="1" stroke-dasharray="3 3"/>`,
        `<line x1="${cx - 12}" y1="72" x2="${cx + 12}" y2="80" stroke="${CRT.amber}" stroke-width="2.4"/>`,
        `<line x1="${cx - 12}" y1="88" x2="${cx + 12}" y2="96" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
        `<line x1="${cx - 12}" y1="104" x2="${cx + 12}" y2="112" stroke="${CRT.red}" stroke-width="2.4"/>`
      ].join('');
    }),
    // Anaphase: chromatids separated toward poles
    panel(xPositions[2], 'A', 'ANAPHASE', (x) => {
      const cx = x + 39;
      return [
        `<ellipse cx="${cx}" cy="92" rx="36" ry="34" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
        `<path d="M ${cx - 22} 76 L ${cx - 12} 84 M ${cx - 22} 94 L ${cx - 12} 102 M ${cx - 20} 112 L ${cx - 10} 116" stroke="${CRT.amber}" stroke-width="2.2"/>`,
        `<path d="M ${cx + 22} 76 L ${cx + 12} 84 M ${cx + 22} 94 L ${cx + 12} 102 M ${cx + 20} 112 L ${cx + 10} 116" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
        `<line x1="${cx}" y1="64" x2="${cx}" y2="120" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="2 3"/>`
      ].join('');
    }),
    // Telophase / cytokinesis: two nuclei pinching
    panel(xPositions[3], 'T', 'TELOPHASE', (x) => {
      const cx = x + 39;
      return [
        `<path d="M ${cx - 36} 92 Q ${cx - 36} 56 ${cx - 8} 56 Q ${cx} 70 ${cx + 8} 56 Q ${cx + 36} 56 ${cx + 36} 92 Q ${cx + 36} 128 ${cx + 8} 128 Q ${cx} 114 ${cx - 8} 128 Q ${cx - 36} 128 ${cx - 36} 92 Z" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
        `<circle cx="${cx - 18}" cy="88" r="11" fill="none" stroke="${CRT.amber}" stroke-width="1.6"/>`,
        `<circle cx="${cx + 18}" cy="88" r="11" fill="none" stroke="${CRT.cyan}" stroke-width="1.6"/>`
      ].join('');
    }),
    arrow(90, 166, 100, 166, CRT.green, 1.8),
    arrow(178, 166, 188, 166, CRT.green, 1.8),
    arrow(266, 166, 276, 166, CRT.green, 1.8),
    label(180, 188, 'PROPHASE → METAPHASE → ANAPHASE → TELOPHASE + CYTOKINESIS', { fill: CRT.muted, size: 7.3, anchor: 'middle', weight: 'normal' }),
    label(180, 198, 'RESULT: TWO GENETICALLY IDENTICAL DIPLOID DAUGHTER CELLS', { fill: CRT.muted, size: 7.1, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Mitosis stages PMAT overview', body, '0 0 360 208');
}

// ---------------------------------------------------------------------------
// 4. DNA double helix with base pairs
// ---------------------------------------------------------------------------
function renderDnaDoubleHelix() {
  const top = [];
  const bottom = [];
  const rungs = [];
  const colors = { A: CRT.green, T: CRT.amber, G: CRT.cyan, C: CRT.red };
  const pairs = ['A', 'T', 'G', 'C', 'T', 'A'];
  for (let x = 26; x <= 254; x += 4) {
    const y1 = 78 + 26 * Math.sin((x - 26) / 34);
    const y2 = 78 - 26 * Math.sin((x - 26) / 34);
    top.push(`${x},${y1.toFixed(1)}`);
    bottom.push(`${x},${y2.toFixed(1)}`);
  }
  for (let i = 0; i < 10; i += 1) {
    const x = 38 + i * 22;
    const y1 = 78 + 26 * Math.sin((x - 26) / 34);
    const y2 = 78 - 26 * Math.sin((x - 26) / 34);
    rungs.push(`<line x1="${x}" y1="${y1.toFixed(1)}" x2="${x}" y2="${y2.toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="1.6"/>`);
  }
  const legend = [
    label(286, 44, 'BASE PAIRS', { fill: CRT.cyan, size: 9 }),
    label(286, 66, 'A = ADENINE', { fill: colors.A, size: 8 }),
    label(286, 82, 'T = THYMINE', { fill: colors.T, size: 8 }),
    label(286, 98, 'G = GUANINE', { fill: colors.G, size: 8 }),
    label(286, 114, 'C = CYTOSINE', { fill: colors.C, size: 8 }),
    label(286, 136, 'A–T  TWO H-BONDS', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(286, 148, 'G–C  THREE H-BONDS', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(286, 166, 'SUGAR–PHOSPHATE', { fill: CRT.green, size: 7.6 }),
    label(286, 178, 'BACKBONE ON OUTSIDE', { fill: CRT.green, size: 7.6 })
  ].join('');
  const body = [
    label(140, 20, 'DNA DOUBLE HELIX', { fill: CRT.green, size: 10.5, anchor: 'middle' }),
    `<polyline points="${top.join(' ')}" fill="none" stroke="${CRT.green}" stroke-width="2.8" stroke-linejoin="round"/>`,
    `<polyline points="${bottom.join(' ')}" fill="none" stroke="${CRT.cyan}" stroke-width="2.8" stroke-linejoin="round"/>`,
    ...rungs,
    ...pairs.map((base, i) => {
      const x = 45 + i * 34;
      const y = 78 + Math.sin((x - 26) / 34) * 26;
      const baseColor = i % 2 === 0 ? colors.A : colors.G;
      return label(x, y + 3, base, { fill: baseColor, size: 7.5, anchor: 'middle' });
    }),
    legend,
    label(140, 190, 'A PAIRS WITH T · G PAIRS WITH C · TWISTED LADDER SHAPE', { fill: CRT.muted, size: 7.2, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('DNA double helix with base pairs', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 5. Monohybrid Punnett square (Bb × Bb)
// ---------------------------------------------------------------------------
function renderPunnettSquareMonohybrid() {
  const gridX = 78;
  const gridY = 44;
  const cell = 58;
  const cells = [
    ['BB', 'Bb'],
    ['Bb', 'bb']
  ];
  const cellSvg = cells.map((row, r) => row.map((text, c) => {
    const x = gridX + c * cell;
    const y = gridY + r * cell;
    const fill = text === 'bb' ? CRT.red : text === 'BB' ? CRT.green : CRT.cyan;
    return [
      `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${fill}" fill-opacity="0.07" stroke="${CRT.green}" stroke-width="1.8"/>`,
      label(x + cell / 2, y + cell / 2 + 5, text, { fill, size: 18, anchor: 'middle' })
    ].join('');
  }).join('')).join('');
  const body = [
    label(180, 20, 'MONOHYBRID CROSS: Bb × Bb (B = dominant)', { fill: CRT.green, size: 10, anchor: 'middle' }),
    // Parent gametes
    label(gridX + cell / 2, gridY - 16, 'B', { fill: CRT.green, size: 13, anchor: 'middle' }),
    label(gridX + cell * 1.5, gridY - 16, 'b', { fill: CRT.cyan, size: 13, anchor: 'middle' }),
    label(gridX - 22, gridY + cell / 2 + 5, 'B', { fill: CRT.green, size: 13, anchor: 'middle' }),
    label(gridX - 22, gridY + cell * 1.5 + 5, 'b', { fill: CRT.cyan, size: 13, anchor: 'middle' }),
    `<rect x="${gridX}" y="${gridY}" width="${cell * 2}" height="${cell * 2}" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    cellSvg,
    label(222, 68, 'GENOTYPES', { fill: CRT.cyan, size: 9 }),
    label(222, 86, 'BB = 1/4 (25%)', { fill: CRT.green, size: 8 }),
    label(222, 102, 'Bb = 2/4 (50%)', { fill: CRT.cyan, size: 8 }),
    label(222, 118, 'bb = 1/4 (25%)', { fill: CRT.red, size: 8 }),
    label(222, 142, 'PHENOTYPES', { fill: CRT.amber, size: 9 }),
    label(222, 160, 'DOMINANT 3 : 1', { fill: CRT.amber, size: 8 }),
    label(222, 176, 'RECESSIVE 1', { fill: CRT.muted, size: 8 }),
    label(180, 192, 'GENOTYPE RATIO 1 : 2 : 1 · PHENOTYPE RATIO 3 : 1', { fill: CRT.muted, size: 7.4, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Monohybrid Punnett square', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 6. Energy pyramid (10% rule)
// ---------------------------------------------------------------------------
function renderEnergyPyramid() {
  const levels = [
    { label: 'PRODUCERS', pct: '100%', width: 210, color: CRT.green, y: 150 },
    { label: 'PRIMARY CONSUMERS', pct: '10%', width: 162, color: CRT.cyan, y: 116 },
    { label: 'SECONDARY CONSUMERS', pct: '1%', width: 114, color: CRT.amber, y: 82 },
    { label: 'TERTIARY CONSUMERS', pct: '0.1%', width: 68, color: CRT.red, y: 48 }
  ];
  const shapes = levels.map((level) => {
    const x = 180 - level.width / 2;
    return [
      `<rect x="${x}" y="${level.y}" width="${level.width}" height="28" rx="3" fill="${level.color}" fill-opacity="0.13" stroke="${level.color}" stroke-width="1.8"/>`,
      label(180, level.y + 18, `${level.label}  ${level.pct}`, { fill: level.color, size: 8.4, anchor: 'middle' })
    ].join('');
  }).join('');
  const body = [
    label(180, 20, 'ENERGY PYRAMID · ONLY ~10% MOVES UP A LEVEL', { fill: CRT.green, size: 9.5, anchor: 'middle' }),
    shapes,
    arrow(44, 152, 44, 54, CRT.amber, 2.2),
    label(32, 108, 'E', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 120, 'N', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 132, 'E', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 144, 'R', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 156, 'G', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 168, 'Y', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(330, 64, '90% LOST AS', { fill: CRT.muted, size: 7.8, anchor: 'end', weight: 'normal' }),
    label(330, 76, 'HEAT AT EACH STEP', { fill: CRT.muted, size: 7.8, anchor: 'end', weight: 'normal' }),
    label(180, 194, 'ENERGY PASSED TO NEXT LEVEL = CURRENT LEVEL × 0.10', { fill: CRT.muted, size: 7.4, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Energy pyramid and 10% rule', body, '0 0 360 204');
}

// ---------------------------------------------------------------------------
// 7. Enzyme activation energy curve
// ---------------------------------------------------------------------------
function renderEnzymeActivationEnergy() {
  const x0 = 48;
  const y0 = 160;
  const x1 = 332;
  const y1 = 34;
  const uncatalyzed = `M ${x0} ${y0 - 18} Q 150 ${y1} 190 ${y1 + 36} Q 236 ${y0 - 34} ${x1} ${y0 - 44}`;
  const catalyzed = `M ${x0} ${y0 - 18} Q 150 ${y0 - 44} 190 ${y0 - 58} Q 236 ${y0 - 54} ${x1} ${y0 - 44}`;
  const body = [
    label(48, 20, 'ENERGY PROFILE OF A REACTION', { fill: CRT.green, size: 10 }),
    axes(x0, y0, x1, y1, 'REACTION PROGRESS', 'FREE ENERGY'),
    `<line x1="${x0}" y1="${y0 - 18}" x2="${x1}" y2="${y0 - 18}" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="4 4"/>`,
    label(52, y0 - 25, 'REACTANTS', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    `<line x1="${x0}" y1="${y0 - 44}" x2="${x1}" y2="${y0 - 44}" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="4 4"/>`,
    label(276, y0 - 51, 'PRODUCTS', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    `<path d="${uncatalyzed}" fill="none" stroke="${CRT.amber}" stroke-width="2.8"/>`,
    `<path d="${catalyzed}" fill="none" stroke="${CRT.cyan}" stroke-width="2.8"/>`,
    doubleArrow(128, y0 - 18, 128, 42, CRT.amber, 1.5),
    label(134, 70, 'Ea WITHOUT ENZYME', { fill: CRT.amber, size: 7.8 }),
    doubleArrow(252, y0 - 18, 252, y0 - 50, CRT.cyan, 1.5),
    label(258, y0 - 34, 'Ea WITH ENZYME', { fill: CRT.cyan, size: 7.8 }),
    label(64, 42, '— WITHOUT CATALYST', { fill: CRT.amber, size: 7.8, weight: 'normal' }),
    label(64, 56, '— WITH ENZYME', { fill: CRT.cyan, size: 7.8, weight: 'normal' }),
    label(180, 190, 'ENZYME LOWERS ACTIVATION ENERGY — IT IS NOT CONSUMED', { fill: CRT.muted, size: 7.4, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Enzyme activation energy diagram', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 8. Basic cladogram
// ---------------------------------------------------------------------------
function renderCladogramBasic() {
  const tips = [
    { name: 'FISH', y: 44, x: 302 },
    { name: 'AMPHIBIAN', y: 82, x: 302 },
    { name: 'REPTILE', y: 120, x: 302 },
    { name: 'MAMMAL', y: 158, x: 302 }
  ];
  const branches = [
    // root trunk up to first split
    `<path d="M 52 158 L 86 158 L 86 76" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    // fish branch
    `<path d="M 86 76 L 122 76 L 122 44 L 280 44" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    // tetrapod branch
    `<path d="M 86 76 L 150 76" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 150 76 L 150 82 L 280 82" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 150 82 L 184 82 L 184 120 L 280 120" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 184 120 L 218 120 L 218 158 L 280 158" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    ...tips.map((tip) => `<circle cx="${tip.x - 22}" cy="${tip.y}" r="4" fill="${CRT.cyan}"/>${label(tip.x, tip.y + 3, tip.name, { fill: CRT.cyan, size: 8.4 })}`)
  ].join('');
  const tick = (x, y, text) => [
    `<circle cx="${x}" cy="${y}" r="3.4" fill="${CRT.amber}"/>`,
    label(x, y - 8, text, { fill: CRT.amber, size: 7.4, anchor: 'middle' })
  ].join('');
  const body = [
    label(12, 20, 'CLADOGRAM: SHARED DERIVED TRAITS', { fill: CRT.green, size: 10 }),
    branches,
    tick(104, 76, 'JAWS'),
    tick(160, 82, 'LUNGS'),
    tick(198, 120, 'AMNIOTIC EGG'),
    tick(234, 158, 'MAMMARY GLANDS'),
    label(12, 174, 'TRAIT APPEARS ONCE → SHARED BY EVERY TIP ABOVE THAT BRANCH', { fill: CRT.muted, size: 7.2, weight: 'normal' }),
    label(12, 188, 'CLOSER BRANCH POINTS = MORE RECENT COMMON ANCESTOR', { fill: CRT.muted, size: 7.2, weight: 'normal' })
  ].join('');
  return frame('Basic cladogram with shared derived traits', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// Public figure library
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Biology [Standard] Units 1-4 figures (restored as stubs)
// ---------------------------------------------------------------------------
function renderBioStdSciMethod() { return frame('Scientific Method', [label(180,100,'Science of Biology',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdMicroscope() { return frame('Microscope', [label(180,100,'Microscope Parts',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdWaterPolarity() { return frame('Water Polarity', [label(180,100,'Water Polarity',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdBiomolecules() { return frame('Biomolecules', [label(180,100,'Four Biomolecules',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdProkEuk() { return frame('Prokaryotes vs Eukaryotes', [label(180,100,'Cell Types',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdPlantAnimal() { return frame('Plant vs Animal Cell', [label(180,100,'Cell Comparison',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdMembrane() { return frame('Cell Membrane', [label(180,100,'Membrane Structure',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdTonicity() { return frame('Tonicity', [label(180,100,'Tonicity Effects',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdEnzymeLock() { return frame('Enzyme Lock and Key', [label(180,100,'Enzyme-Substrate',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdPhotosynthesis() { return frame('Photosynthesis', [label(180,100,'Photosynthesis',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdCellResp() { return frame('Cellular Respiration', [label(180,100,'Cellular Respiration',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdFermentation() { return frame('Fermentation', [label(180,100,'Fermentation',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdCellCycle() { return frame('Cell Cycle', [label(180,100,'Cell Cycle Phases',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdMitosis() { return frame('Mitosis', [label(180,100,'Mitosis PMAT',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdMeiosis() { return frame('Meiosis', [label(180,100,'Meiosis',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioStdCrossingOver() { return frame('Crossing Over', [label(180,100,'Crossing Over',{fill:CRT.green,size:10,anchor:'middle'})].join(''), '0 0 360 200'); }

// ---------------------------------------------------------------------------
// Biology [Standard] Units 5-8 figures
// ---------------------------------------------------------------------------
function renderBioStdPunnettMono() {
  const gridX = 78, gridY = 44, cell = 58;
  const cells = [['TT','Tt'],['Tt','tt']];
  const cellSvg = cells.map((row,r) => row.map((text,c) => {
    const x=gridX+c*cell, y=gridY+r*cell;
    const fill = text==='tt'?CRT.red : text==='TT'?CRT.green : CRT.cyan;
    return `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${fill}" fill-opacity="0.07" stroke="${CRT.green}" stroke-width="1.8"/>${label(x+cell/2,y+cell/2+5,text,{fill,size:18,anchor:'middle'})}`;
  }).join('')).join('');
  const body = [
    label(180,20,'MONOHYBRID CROSS: Tt x Tt',{fill:CRT.green,size:10,anchor:'middle'}),
    label(gridX+cell/2,gridY-16,'T',{fill:CRT.green,size:13,anchor:'middle'}),
    label(gridX+cell*1.5,gridY-16,'t',{fill:CRT.cyan,size:13,anchor:'middle'}),
    label(gridX-22,gridY+cell/2+5,'T',{fill:CRT.green,size:13,anchor:'middle'}),
    label(gridX-22,gridY+cell*1.5+5,'t',{fill:CRT.cyan,size:13,anchor:'middle'}),
    `<rect x="${gridX}" y="${gridY}" width="${cell*2}" height="${cell*2}" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    cellSvg,
    label(222,68,'GENOTYPES',{fill:CRT.cyan,size:9}),
    label(222,86,'TT = 1/4 (25%)',{fill:CRT.green,size:8}),
    label(222,102,'Tt = 2/4 (50%)',{fill:CRT.cyan,size:8}),
    label(222,118,'tt = 1/4 (25%)',{fill:CRT.red,size:8}),
    label(222,142,'PHENOTYPES',{fill:CRT.amber,size:9}),
    label(222,160,'DOMINANT 3 : 1',{fill:CRT.amber,size:8}),
    label(222,176,'RECESSIVE 1',{fill:CRT.muted,size:8}),
    label(180,192,'GENOTYPE 1:2:1  PHENOTYPE 3:1',{fill:CRT.muted,size:7.4,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Monohybrid Punnett square Tt x Tt',body,'0 0 360 200');
}

function renderBioStdPedigree() {
  const body = [
    label(180,20,'FAMILY PEDIGREE (3 GENERATIONS)',{fill:CRT.green,size:10,anchor:'middle'}),
    // gen1
    `<rect x="70" y="40" width="22" height="22" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="130" cy="51" r="11" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="2"/>`,
    label(100,34,'Gen I',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<line x1="92" y1="51" x2="119" y2="51" stroke="${CRT.green}" stroke-width="1.6"/>`,
    // gen2
    `<rect x="40" y="92" width="22" height="22" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="2"/>`,
    `<circle cx="95" cy="103" r="11" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<rect x="130" y="92" width="22" height="22" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="185" cy="103" r="11" fill="${CRT.amber}" fill-opacity="0.3" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(112,86,'Gen II',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<line x1="51" y1="62" x2="51" y2="92" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="130" y1="62" x2="130" y2="92" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="51" y1="76" x2="130" y2="76" stroke="${CRT.green}" stroke-width="1.4"/>`,
    // gen3
    `<circle cx="60" cy="150" r="11" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="2"/>`,
    `<rect x="100" y="139" width="22" height="22" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(112,132,'Gen III',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<line x1="51" y1="114" x2="51" y2="139" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="141" y1="114" x2="141" y2="139" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(260,44,'SQUARE = MALE',{fill:CRT.cyan,size:7.5}),
    label(260,62,'CIRCLE = FEMALE',{fill:CRT.cyan,size:7.5}),
    label(260,80,'SHADED = AFFECTED',{fill:CRT.red,size:7.5}),
    label(260,98,'HALF = CARRIER',{fill:CRT.amber,size:7.5}),
    label(180,186,'PEDIGREES TRACE TRAITS THROUGH FAMILIES',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Family pedigree diagram',body,'0 0 360 200');
}

function renderBioStdDnaHelix() {
  const top=[],bottom=[],rungs=[];
  for(let x=26;x<=254;x+=4){const y1=78+26*Math.sin((x-26)/34);const y2=78-26*Math.sin((x-26)/34);top.push(`${x},${y1.toFixed(1)}`);bottom.push(`${x},${y2.toFixed(1)}`);}
  for(let i=0;i<10;i++){const x=38+i*22;const y1=78+26*Math.sin((x-26)/34);const y2=78-26*Math.sin((x-26)/34);rungs.push(`<line x1="${x}" y1="${y1.toFixed(1)}" x2="${x}" y2="${y2.toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="1.6"/>`);}
  const body=[
    label(140,20,'DNA DOUBLE HELIX',{fill:CRT.green,size:10.5,anchor:'middle'}),
    `<polyline points="${top.join(' ')}" fill="none" stroke="${CRT.green}" stroke-width="2.8" stroke-linejoin="round"/>`,
    `<polyline points="${bottom.join(' ')}" fill="none" stroke="${CRT.cyan}" stroke-width="2.8" stroke-linejoin="round"/>`,
    ...rungs,
    label(286,44,'BASE PAIRS',{fill:CRT.cyan,size:9}),
    label(286,66,'A = ADENINE',{fill:CRT.green,size:8}),
    label(286,82,'T = THYMINE',{fill:CRT.amber,size:8}),
    label(286,98,'G = GUANINE',{fill:CRT.cyan,size:8}),
    label(286,114,'C = CYTOSINE',{fill:CRT.red,size:8}),
    label(286,136,'A-T  2 H-BONDS',{fill:CRT.muted,size:7.4,weight:'normal'}),
    label(286,148,'G-C  3 H-BONDS',{fill:CRT.muted,size:7.4,weight:'normal'}),
    label(140,190,'A PAIRS WITH T  G PAIRS WITH C',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('DNA double helix with base pairs',body,'0 0 360 200');
}

function renderBioStdProteinSynth() {
  const body=[
    label(180,20,'PROTEIN SYNTHESIS: TRANSCRIPTION + TRANSLATION',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<rect x="20" y="44" width="150" height="110" rx="10" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(95,60,'NUCLEUS',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(95,80,'DNA -> mRNA',{fill:CRT.green,size:8,anchor:'middle'}),
    label(95,96,'TRANSCRIPTION',{fill:CRT.muted,size:7.5,anchor:'middle',weight:'normal'}),
    `<rect x="190" y="44" width="150" height="110" rx="10" fill="${CRT.amber}" fill-opacity="0.06" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    label(265,60,'CYTOPLASM',{fill:CRT.amber,size:9,anchor:'middle'}),
    label(265,80,'mRNA -> PROTEIN',{fill:CRT.green,size:8,anchor:'middle'}),
    label(265,96,'TRANSLATION',{fill:CRT.muted,size:7.5,anchor:'middle',weight:'normal'}),
    label(265,116,'RIBOSOME + tRNA',{fill:CRT.cyan,size:7.5,anchor:'middle'}),
    label(265,132,'AMINO ACID CHAIN',{fill:CRT.red,size:7.5,anchor:'middle'}),
    arrow(170,99,190,99,CRT.green,2),
    label(180,90,'mRNA',{fill:CRT.green,size:7.5,anchor:'middle'}),
    label(180,186,'DNA -> mRNA -> PROTEIN (CENTRAL DOGMA)',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Transcription and translation',body,'0 0 360 200');
}

function renderBioStdNatSelection() {
  const body=[
    label(180,20,'NATURAL SELECTION: MOTH COLOR SHIFT',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="44" width="100" height="110" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(70,60,'VARIATION',{fill:CRT.cyan,size:8.5,anchor:'middle'}),
    `<circle cx="55" cy="95" r="8" fill="${CRT.muted}"/>`,
    `<circle cx="85" cy="95" r="8" fill="${CRT.muted}"/>`,
    `<circle cx="70" cy="115" r="8" fill="${CRT.amber}"/>`,
    `<rect x="120" y="44" width="100" height="110" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(170,60,'SELECTION',{fill:CRT.cyan,size:8.5,anchor:'middle'}),
    `<circle cx="150" cy="95" r="8" fill="${CRT.muted}"/>`,
    `<circle cx="190" cy="95" r="8" fill="${CRT.amber}"/>`,
    `<line x1="170" y1="125" x2="170" y2="145" stroke="${CRT.red}" stroke-width="2"/>`,
    label(170,140,'PREDATOR',{fill:CRT.red,size:7,anchor:'middle'}),
    `<rect x="240" y="44" width="100" height="110" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(290,60,'SHIFT',{fill:CRT.cyan,size:8.5,anchor:'middle'}),
    ...Array.from({length:6},(_,i)=>`<circle cx="${260+(i%3)*20}" cy="${85+Math.floor(i/3)*20}" r="8" fill="${CRT.amber}"/>`),
    arrow(120,99,120?0:120,99,CRT.green,1.8),
    label(180,186,'VARIATION -> DIFFERENTIAL SURVIVAL -> POPULATION SHIFT',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Natural selection moth color shift',body,'0 0 360 200');
}

function renderBioStdHomologous() {
  const body=[
    label(180,20,'HOMOLOGOUS FORELIMBS',{fill:CRT.green,size:10,anchor:'middle'}),
    ...['HUMAN','CAT','WHALE','BAT'].map((name,i)=>{
      const x=30+i*88;
      return [`<rect x="${x}" y="40" width="76" height="120" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
        label(x+38,56,name,{fill:CRT.cyan,size:8,anchor:'middle'}),
        `<rect x="${x+28}" y="70" width="20" height="40" rx="4" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
        `<rect x="${x+24}" y="112" width="28" height="24" rx="4" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1.4"/>`,
        `<rect x="${x+30}" y="138" width="16" height="16" rx="3" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1.4"/>`
      ].join('');
    }).join(''),
    label(180,186,'SAME BONES, DIFFERENT FUNCTIONS',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Homologous forelimbs',body,'0 0 360 200');
}

function renderBioStdTaxonomy() {
  const levels=['Domain','Kingdom','Phylum','Class','Order','Family','Genus','Species'];
  const widths=[300,260,220,180,140,100,60,30];
  const body=[
    label(180,20,'LINNAEAN TAXONOMY',{fill:CRT.green,size:10.5,anchor:'middle'}),
    ...levels.map((lvl,i)=>{
      const w=widths[i]; const x=180-w/2; const y=40+i*18;
      const color=i<3?CRT.cyan:i<6?CRT.green:CRT.amber;
      return `<rect x="${x}" y="${y}" width="${w}" height="14" rx="4" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-width="1.4"/>${label(180,y+11,lvl,{fill:color,size:8,anchor:'middle'})}`;
    }),
    label(180,40+8*18+4,'Homo sapiens',{fill:CRT.red,size:9,anchor:'middle'}),
    label(180,186,'DOMAIN -> KINGDOM -> ... -> SPECIES',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Linnaean taxonomy funnel',body,'0 0 360 200');
}

function renderBioStdCladogram() {
  const body=[
    label(180,20,'CLADOGRAM: SHARED DERIVED TRAITS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<path d="M 40 160 L 70 160 L 70 90" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 70 90 L 110 90 L 110 50 L 280 50" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 70 90 L 140 90" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 140 90 L 140 100 L 280 100" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 140 100 L 175 100 L 175 130 L 280 130" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 175 130 L 210 130 L 210 160 L 280 160" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    label(286,53,'FISH',{fill:CRT.cyan,size:8}),
    label(286,103,'AMPHIBIAN',{fill:CRT.cyan,size:8}),
    label(286,133,'REPTILE',{fill:CRT.cyan,size:8}),
    label(286,163,'MAMMAL',{fill:CRT.cyan,size:8}),
    `<circle cx="90" cy="90" r="3.4" fill="${CRT.amber}"/>`,
    label(90,82,'BACKBONE',{fill:CRT.amber,size:7,anchor:'middle'}),
    `<circle cx="158" cy="100" r="3.4" fill="${CRT.amber}"/>`,
    label(158,92,'LUNGS',{fill:CRT.amber,size:7,anchor:'middle'}),
    `<circle cx="193" cy="130" r="3.4" fill="${CRT.amber}"/>`,
    label(193,122,'AMNIOTIC EGG',{fill:CRT.amber,size:7,anchor:'middle'}),
    `<circle cx="228" cy="160" r="3.4" fill="${CRT.amber}"/>`,
    label(228,152,'HAIR',{fill:CRT.amber,size:7,anchor:'middle'}),
    label(180,186,'CLOSER NODES = MORE RECENT COMMON ANCESTOR',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Cladogram with derived traits',body,'0 0 360 200');
}

function renderBioStdFoodWeb() {
  const body=[
    label(180,20,'ECOSYSTEM FOOD WEB',{fill:CRT.green,size:10.5,anchor:'middle'}),
    `<rect x="150" y="150" width="60" height="24" rx="4" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180,166,'GRASS',{fill:CRT.green,size:8,anchor:'middle'}),
    `<ellipse cx="90" cy="100" rx="34" ry="16" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(90,104,'RABBIT',{fill:CRT.cyan,size:8,anchor:'middle'}),
    `<ellipse cx="270" cy="100" rx="34" ry="16" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(270,104,'MOUSE',{fill:CRT.cyan,size:8,anchor:'middle'}),
    `<ellipse cx="180" cy="60" rx="34" ry="16" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(180,64,'SNAKE',{fill:CRT.amber,size:8,anchor:'middle'}),
    `<ellipse cx="90" cy="40" rx="34" ry="16" fill="${CRT.red}" fill-opacity="0.12" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(90,44,'HAWK',{fill:CRT.red,size:8,anchor:'middle'}),
    `<ellipse cx="290" cy="160" rx="34" ry="14" fill="${CRT.muted}" fill-opacity="0.2" stroke="${CRT.muted}" stroke-width="1.4"/>`,
    label(290,163,'FUNGI',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    arrow(180,150,100,116,CRT.green,1.6),
    arrow(180,150,260,116,CRT.green,1.6),
    arrow(90,84,170,76,CRT.cyan,1.6),
    arrow(270,84,190,76,CRT.cyan,1.6),
    arrow(180,44,100,56,CRT.amber,1.6),
    label(180,186,'ARROWS POINT TO WHO EATS WHOM',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Ecosystem food web',body,'0 0 360 200');
}

function renderBioStdEnergyPyramid() {
  const levels=[{label:'PRODUCERS',pct:'100%',w:220,color:CRT.green,y:150},{label:'PRIMARY',pct:'10%',w:160,color:CRT.cyan,y:116},{label:'SECONDARY',pct:'1%',w:100,color:CRT.amber,y:82},{label:'TERTIARY',pct:'0.1%',w:50,color:CRT.red,y:48}];
  const shapes=levels.map(l=>`<rect x="${180-l.w/2}" y="${l.y}" width="${l.w}" height="26" rx="3" fill="${l.color}" fill-opacity="0.13" stroke="${l.color}" stroke-width="1.8"/>${label(180,l.y+17,`${l.label}  ${l.pct}`,{fill:l.color,size:8,anchor:'middle'})}`).join('');
  const body=[
    label(180,20,'ENERGY PYRAMID  (10% RULE)',{fill:CRT.green,size:10,anchor:'middle'}),
    shapes,
    label(330,64,'90% LOST AS HEAT',{fill:CRT.muted,size:7.5,anchor:'end',weight:'normal'}),
    label(330,76,'AT EACH LEVEL',{fill:CRT.muted,size:7.5,anchor:'end',weight:'normal'}),
    label(180,192,'E_NEXT = 0.10 x E_CURRENT',{fill:CRT.muted,size:7.4,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Energy pyramid 10% rule',body,'0 0 360 200');
}

function renderBioStdGrowthCurves() {
  const body=[
    label(180,20,'POPULATION GROWTH CURVES',{fill:CRT.green,size:10.5,anchor:'middle'}),
    axes(44,32,336,168,'TIME','POPULATION'),
    `<path d="M 50 160 Q 120 150 160 100 Q 190 60 230 34" fill="none" stroke="${CRT.cyan}" stroke-width="2.6"/>`,
    label(120,120,'J-CURVE (EXPONENTIAL)',{fill:CRT.cyan,size:7.5}),
    `<path d="M 50 160 Q 120 150 170 90 Q 210 52 300 46" fill="none" stroke="${CRT.amber}" stroke-width="2.6"/>`,
    label(250,60,'S-CURVE (LOGISTIC)',{fill:CRT.amber,size:7.5}),
    `<line x1="50" y1="46" x2="330" y2="46" stroke="${CRT.red}" stroke-width="1.4" stroke-dasharray="5 4"/>`,
    label(332,42,'K (CARRYING CAPACITY)',{fill:CRT.red,size:7,anchor:'end'}),
    label(180,186,'EXPONENTIAL vs LOGISTIC GROWTH',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Population growth curves',body,'0 0 360 200');
}

function renderBioStdCarbonCycle() {
  const body=[
    label(180,20,'CARBON CYCLE',{fill:CRT.green,size:10.5,anchor:'middle'}),
    `<rect x="130" y="34" width="100" height="30" rx="6" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(180,53,'ATMOSPHERE CO2',{fill:CRT.cyan,size:8,anchor:'middle'}),
    `<rect x="40" y="90" width="90" height="30" rx="6" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(85,109,'PLANTS',{fill:CRT.green,size:8,anchor:'middle'}),
    `<rect x="230" y="90" width="90" height="30" rx="6" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(275,109,'ANIMALS',{fill:CRT.amber,size:8,anchor:'middle'}),
    `<rect x="130" y="150" width="100" height="30" rx="6" fill="${CRT.red}" fill-opacity="0.12" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(180,169,'FOSSIL FUELS',{fill:CRT.red,size:8,anchor:'middle'}),
    arrow(180,64,100,90,CRT.green,1.6),
    label(120,74,'PHOTOSYNTHESIS',{fill:CRT.muted,size:7}),
    arrow(100,100,160,64,CRT.amber,1.6),
    label(120,92,'RESPIRATION',{fill:CRT.muted,size:7}),
    arrow(275,100,200,64,CRT.amber,1.6),
    arrow(180,150,180,64,CRT.red,1.6),
    label(195,120,'COMBUSTION',{fill:CRT.muted,size:7}),
    label(180,186,'CO2 MOVES THROUGH AIR, LIFE, AND FUELS',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Carbon cycle',body,'0 0 360 200');
}

function renderBioStdNeuron() {
  const body=[
    label(180,20,'NEURON STRUCTURE',{fill:CRT.green,size:10.5,anchor:'middle'}),
    label(60,46,'DENDRITES',{fill:CRT.cyan,size:8}),
    `<path d="M 80 50 Q 60 60 70 80 Q 50 90 65 100" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="110" cy="95" r="18" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(110,99,'CELL BODY',{fill:CRT.green,size:7.5,anchor:'middle'}),
    `<line x1="128" y1="95" x2="230" y2="95" stroke="${CRT.amber}" stroke-width="3"/>`,
    label(180,88,'AXON',{fill:CRT.amber,size:8,anchor:'middle'}),
    ...[140,170,200].map(x=>`<rect x="${x}" y="88" width="18" height="14" rx="3" fill="${CRT.greenDim}" stroke="${CRT.greenDim}" stroke-width="1"/>`),
    label(170,80,'MYELIN',{fill:CRT.muted,size:7}),
    `<circle cx="245" cy="95" r="6" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(245,112,'TERMINALS',{fill:CRT.red,size:7,anchor:'middle'}),
    `<rect x="260" y="70" width="60" height="50" rx="6" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(290,86,'SYNAPSE',{fill:CRT.cyan,size:7.5,anchor:'middle'}),
    label(290,102,'GAP',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,186,'DENDRITES -> CELL BODY -> AXON -> TERMINALS -> SYNAPSE',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Neuron structure',body,'0 0 360 200');
}

function renderBioStdHeart() {
  const body=[
    label(180,20,'FOUR-CHAMBERED HEART',{fill:CRT.green,size:10.5,anchor:'middle'}),
    `<path d="M 180 50 Q 120 40 110 90 Q 100 140 180 170 Q 260 140 250 90 Q 240 40 180 50 Z" fill="${CRT.red}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="180" y1="50" x2="180" y2="170" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="110" y1="95" x2="250" y2="95" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(145,78,'RA',{fill:CRT.cyan,size:10,anchor:'middle'}),
    label(215,78,'LA',{fill:CRT.red,size:10,anchor:'middle'}),
    label(145,130,'RV',{fill:CRT.cyan,size:10,anchor:'middle'}),
    label(215,130,'LV',{fill:CRT.red,size:10,anchor:'middle'}),
    arrow(120,60,140,74,CRT.cyan,1.6),
    label(108,56,'BODY IN',{fill:CRT.cyan,size:7}),
    arrow(220,74,240,60,CRT.red,1.6),
    label(248,56,'LUNGS OUT',{fill:CRT.red,size:7}),
    arrow(220,134,240,150,CRT.red,1.6),
    label(248,154,'BODY OUT',{fill:CRT.red,size:7}),
    arrow(120,150,140,134,CRT.cyan,1.6),
    label(108,154,'LUNGS IN',{fill:CRT.cyan,size:7}),
    label(180,186,'BLUE = DEOXYGENATED   RED = OXYGENATED',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Four-chambered heart',body,'0 0 360 200');
}

function renderBioStdDigestive() {
  const body=[
    label(180,20,'DIGESTIVE SYSTEM',{fill:CRT.green,size:10.5,anchor:'middle'}),
    label(60,46,'MOUTH',{fill:CRT.cyan,size:8}),
    `<rect x="50" y="50" width="60" height="20" rx="6" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    arrow(80,70,80,86,CRT.green,1.6),
    label(60,92,'ESOPHAGUS',{fill:CRT.amber,size:7.5}),
    `<rect x="72" y="88" width="16" height="30" rx="4" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    arrow(80,118,80,132,CRT.green,1.6),
    `<ellipse cx="80" cy="150" rx="34" ry="22" fill="${CRT.red}" fill-opacity="0.1" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(80,154,'STOMACH',{fill:CRT.red,size:8,anchor:'middle'}),
    arrow(114,150,150,150,CRT.green,1.6),
    `<rect x="150" y="128" width="170" height="44" rx="8" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(235,146,'SMALL INTESTINE (VILLI)',{fill:CRT.green,size:7.5,anchor:'middle'}),
    label(235,162,'ABSORPTION',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,186,'MOUTH -> ESOPHAGUS -> STOMACH -> SMALL INTESTINE',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Digestive system',body,'0 0 360 200');
}

function renderBioStdImmune() {
  const body=[
    label(180,20,'IMMUNE RESPONSE: ANTIBODY LOCK-AND-KEY',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<circle cx="90" cy="100" r="34" fill="${CRT.red}" fill-opacity="0.1" stroke="${CRT.red}" stroke-width="2"/>`,
    label(90,96,'PATHOGEN',{fill:CRT.red,size:8,anchor:'middle'}),
    label(90,112,'ANTIGEN',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    `<path d="M 124 86 Q 140 70 160 86" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<path d="M 124 114 Q 140 130 160 114" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="180" cy="100" r="14" fill="${CRT.cyan}" fill-opacity="0.15" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(180,104,'ANTIBODY',{fill:CRT.cyan,size:7.5,anchor:'middle'}),
    label(260,60,'MEMORY CELL',{fill:CRT.green,size:8}),
    `<circle cx="260" cy="85" r="16" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(260,89,'M',{fill:CRT.green,size:10,anchor:'middle'}),
    label(260,120,'VACCINE',{fill:CRT.amber,size:8}),
    `<rect x="235" y="128" width="50" height="24" rx="6" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(260,144,'TRAINS IMMUNITY',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,186,'ANTIBODY BINDS ANTIGEN; MEMORY CELLS GIVE LASTING IMMUNITY',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Immune response antibody',body,'0 0 360 200');
}
// ---------------------------------------------------------------------------
// Biology [Honors] Units 1-5 figures
// ---------------------------------------------------------------------------
function renderBioHonCerDesign() {
  const body = [
    label(180,18,'EXPERIMENTAL DESIGN BOARD',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="34" width="150" height="70" rx="8" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(95,52,'CONTROL GROUP',{fill:CRT.cyan,size:8.5,anchor:'middle'}),
    label(95,70,'NO TREATMENT',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,86,'BASELINE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="190" y="34" width="150" height="70" rx="8" fill="${CRT.amber}" fill-opacity="0.06" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(265,52,'EXPERIMENTAL GROUP',{fill:CRT.amber,size:8.5,anchor:'middle'}),
    label(265,70,'TREATMENT APPLIED',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,86,'MEASURED RESULT',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,124,'CER FLOW',{fill:CRT.green,size:9,anchor:'middle'}),
    `<rect x="30" y="132" width="90" height="24" rx="6" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(75,148,'CLAIM',{fill:CRT.green,size:8,anchor:'middle'}),
    `<rect x="135" y="132" width="90" height="24" rx="6" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(180,148,'EVIDENCE',{fill:CRT.cyan,size:8,anchor:'middle'}),
    `<rect x="240" y="132" width="90" height="24" rx="6" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(285,148,'REASONING',{fill:CRT.amber,size:8,anchor:'middle'}),
    label(18,174,'ERROR BARS (+/- SEM) SHOW MEAN PRECISION',{fill:CRT.muted,size:7.5,weight:'normal'}),
    label(180,192,'CONTROLLED VARIABLES HELD CONSTANT',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Experimental design and CER',body,'0 0 360 200');
}
function renderBioHonWaterBuffers() {
  const body = [
    label(180,18,'WATER MOLECULE AND BICARBONATE BUFFER',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<circle cx="90" cy="70" r="14" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(90,74,'O',{fill:CRT.cyan,size:10,anchor:'middle'}),
    `<circle cx="62" cy="92" r="9" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="2"/>`,
    label(62,96,'H',{fill:CRT.green,size:8,anchor:'middle'}),
    `<circle cx="118" cy="92" r="9" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="2"/>`,
    label(118,96,'H',{fill:CRT.green,size:8,anchor:'middle'}),
    `<line x1="78" y1="78" x2="68" y2="86" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="102" y1="78" x2="112" y2="86" stroke="${CRT.green}" stroke-width="2"/>`,
    label(90,118,'H-BOND LATTICE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(250,52,'BUFFER EQUILIBRIUM',{fill:CRT.amber,size:9,anchor:'middle'}),
    `<rect x="190" y="62" width="120" height="26" rx="6" fill="${CRT.amber}" fill-opacity="0.08" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(250,80,'H2CO3',{fill:CRT.amber,size:9,anchor:'middle'}),
    label(250,96,'<=>',{fill:CRT.muted,size:9,anchor:'middle'}),
    `<rect x="190" y="104" width="120" height="26" rx="6" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(250,122,'H+ + HCO3-',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(180,150,'POLARITY -> HYDROGEN BONDS -> BUFFERING',{fill:CRT.muted,size:7.5,anchor:'middle',weight:'normal'}),
    label(180,184,'H2CO3 / HCO3- KEEPS BLOOD pH ~ 7.4',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Water chemistry and buffers',body,'0 0 360 200');
}
function renderBioHonProteinFolding() {
  const body = [
    label(180,18,'FOUR LEVELS OF PROTEIN STRUCTURE',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="36" width="70" height="110" rx="6" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(55,52,'PRIMARY',{fill:CRT.green,size:7.5,anchor:'middle'}),
    label(55,138,'AMINO ACID CHAIN',{fill:CRT.muted,size:6.8,anchor:'middle',weight:'normal'}),
    `<rect x="98" y="36" width="70" height="110" rx="6" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(133,52,'SECONDARY',{fill:CRT.cyan,size:7.5,anchor:'middle'}),
    label(133,138,'ALPHA HELIX / BETA SHEET',{fill:CRT.muted,size:6.8,anchor:'middle',weight:'normal'}),
    `<rect x="176" y="36" width="70" height="110" rx="6" fill="${CRT.amber}" fill-opacity="0.06" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(211,52,'TERTIARY',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    label(211,138,'3D FOLD',{fill:CRT.muted,size:6.8,anchor:'middle',weight:'normal'}),
    `<rect x="254" y="36" width="70" height="110" rx="6" fill="${CRT.red}" fill-opacity="0.06" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(289,52,'QUATERNARY',{fill:CRT.red,size:7.5,anchor:'middle'}),
    label(289,138,'MULTI-SUBUNIT',{fill:CRT.muted,size:6.8,anchor:'middle',weight:'normal'}),
    `<path d="M 30 80 Q 45 70 55 84 Q 70 96 80 82" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    `<path d="M 110 60 Q 120 75 110 90 Q 100 105 110 120" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="211" cy="88" r="22" fill="none" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<circle cx="275" cy="78" r="12" fill="none" stroke="${CRT.red}" stroke-width="1.8"/>`,
    `<circle cx="295" cy="98" r="12" fill="none" stroke="${CRT.red}" stroke-width="1.8"/>`,
    label(180,174,'PRIMARY -> SECONDARY -> TERTIARY -> QUATERNARY',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'}),
    label(180,190,'SHAPE DETERMINES FUNCTION',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Protein folding levels',body,'0 0 360 200');
}
function renderBioHonEnzymeInhibition() {
  const body = [
    label(180,18,'COMPETITIVE vs NONCOMPETITIVE INHIBITION',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<rect x="20" y="34" width="150" height="120" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(95,52,'COMPETITIVE',{fill:CRT.cyan,size:9,anchor:'middle'}),
    `<circle cx="95" cy="92" r="24" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    label(95,96,'ACTIVE SITE',{fill:CRT.green,size:7,anchor:'middle'}),
    `<circle cx="95" cy="92" r="10" fill="${CRT.red}" fill-opacity="0.4" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(95,96,'I',{fill:CRT.red,size:8,anchor:'middle'}),
    label(95,138,'INHIBITOR BLOCKS ACTIVE SITE',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'}),
    `<rect x="190" y="34" width="150" height="120" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(265,52,'NONCOMPETITIVE',{fill:CRT.amber,size:9,anchor:'middle'}),
    `<circle cx="265" cy="92" r="24" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    label(265,96,'ACTIVE SITE',{fill:CRT.green,size:7,anchor:'middle'}),
    `<circle cx="295" cy="70" r="9" fill="${CRT.red}" fill-opacity="0.4" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(295,73,'I',{fill:CRT.red,size:8,anchor:'middle'}),
    label(265,138,'ALLOSTERIC SITE CHANGES SHAPE',{fill:CRT.muted,size:7,anchor:'middle',weight:'normal'}),
    label(180,174,'COMPETITIVE: OVERCOME WITH MORE SUBSTRATE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'}),
    label(180,190,'NONCOMPETITIVE: CANNOT BE OVERCOME WITH SUBSTRATE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Enzyme inhibition comparison',body,'0 0 360 200');
}
function renderBioHonEndomembrane() {
  const body = [
    label(180,18,'PROTEIN SECRETION PATHWAY',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="40" width="60" height="36" rx="6" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(50,62,'NUCLEUS',{fill:CRT.cyan,size:7.5,anchor:'middle'}),
    `<rect x="90" y="40" width="60" height="36" rx="6" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(120,62,'ROUGH ER',{fill:CRT.green,size:7.5,anchor:'middle'}),
    `<rect x="160" y="40" width="60" height="36" rx="6" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(190,62,'GOLGI',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    `<rect x="230" y="40" width="70" height="36" rx="6" fill="${CRT.red}" fill-opacity="0.1" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(265,62,'MEMBRANE',{fill:CRT.red,size:7.5,anchor:'middle'}),
    arrow(80,58,90,58,CRT.green,1.8),
    arrow(150,58,160,58,CRT.green,1.8),
    arrow(220,58,230,58,CRT.green,1.8),
    label(180,100,'VESICLES CARRY CARGO BETWEEN COMPARTMENTS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<circle cx="70" cy="130" r="8" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(70,133,'V',{fill:CRT.cyan,size:7,anchor:'middle'}),
    `<circle cx="140" cy="130" r="8" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(140,133,'V',{fill:CRT.green,size:7,anchor:'middle'}),
    `<circle cx="210" cy="130" r="8" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(210,133,'V',{fill:CRT.amber,size:7,anchor:'middle'}),
    label(180,160,'CIS FACE RECEIVES · TRANS FACE SHIPS',{fill:CRT.muted,size:7.5,anchor:'middle',weight:'normal'}),
    label(180,184,'LYSOSOMES AND PEROXISOMES ARE SPECIALIZED VESICLES',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Endomembrane secretion pathway',body,'0 0 360 200');
}
function renderBioHonEndosymbiosis() {
  const body = [
    label(180,18,'ENDOSYMBIOTIC THEORY',{fill:CRT.green,size:10,anchor:'middle'}),
    `<ellipse cx="180" cy="100" rx="150" ry="70" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    label(60,40,'HOST CELL',{fill:CRT.green,size:8}),
    `<ellipse cx="120" cy="95" rx="34" ry="18" fill="${CRT.red}" fill-opacity="0.12" stroke="${CRT.red}" stroke-width="1.8"/>`,
    label(120,99,'MITO',{fill:CRT.red,size:8,anchor:'middle'}),
    `<ellipse cx="250" cy="95" rx="34" ry="18" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(250,99,'CHLORO',{fill:CRT.cyan,size:8,anchor:'middle'}),
    label(180,140,'DOUBLE MEMBRANE · CIRCULAR DNA · 70S RIBOSOMES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,158,'BINARY FISSION',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,184,'ENGULFED PROKARYOTES BECAME ORGANELLES',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Endosymbiotic theory',body,'0 0 360 200');
}
function renderBioHonSignaling() {
  const body = [
    label(180,18,'CELL SIGNALING: RECEPTION -> TRANSDUCTION -> RESPONSE',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<line x1="40" y1="70" x2="320" y2="70" stroke="${CRT.green}" stroke-width="2"/>`,
    label(40,60,'MEMBRANE',{fill:CRT.muted,size:7.5}),
    `<circle cx="90" cy="70" r="12" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(90,74,'R',{fill:CRT.cyan,size:8,anchor:'middle'}),
    `<circle cx="90" cy="40" r="8" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(90,43,'L',{fill:CRT.amber,size:7,anchor:'middle'}),
    label(90,100,'RECEPTION',{fill:CRT.cyan,size:7.5,anchor:'middle'}),
    `<rect x="150" y="80" width="60" height="24" rx="6" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(180,96,'KINASE',{fill:CRT.green,size:7.5,anchor:'middle'}),
    label(180,118,'TRANSDUCTION',{fill:CRT.green,size:7.5,anchor:'middle'}),
    `<rect x="240" y="80" width="80" height="24" rx="6" fill="${CRT.red}" fill-opacity="0.1" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(280,96,'RESPONSE',{fill:CRT.red,size:7.5,anchor:'middle'}),
    label(280,118,'GENE / ENZYME',{fill:CRT.muted,size:7,anchor:'middle'}),
    arrow(102,70,150,92,CRT.green,1.6),
    arrow(210,92,240,92,CRT.green,1.6),
    label(180,150,'LIGAND BINDS RECEPTOR -> PHOSPHORYLATION CASCADE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,184,'CHOLESTEROL BUFFERS MEMBRANE FLUIDITY',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Cell signaling stages',body,'0 0 360 200');
}
function renderBioHonWaterPotential() {
  const body = [
    label(180,18,'WATER POTENTIAL DRIVES OSMOSIS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="60" y="40" width="100" height="120" rx="8" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(110,58,'HIGH PSI',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(110,76,'PSI = -0.3 MPa',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="200" y="40" width="100" height="120" rx="8" fill="${CRT.amber}" fill-opacity="0.06" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(250,58,'LOW PSI',{fill:CRT.amber,size:9,anchor:'middle'}),
    label(250,76,'PSI = -0.5 MPa',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    arrow(160,100,200,100,CRT.green,2.4),
    label(180,92,'H2O',{fill:CRT.green,size:8,anchor:'middle'}),
    label(180,174,'WATER MOVES FROM HIGH PSI TO LOW PSI',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,190,'PSI = PSIs + PSI_p',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Water potential and osmosis',body,'0 0 360 200');
}
function renderBioHonLightRxns() {
  const body = [
    label(180,18,'LIGHT REACTIONS IN THYLAKOID',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="30" y="40" width="300" height="100" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(60,60,'H2O',{fill:CRT.cyan,size:8}),
    label(90,60,'PSII',{fill:CRT.green,size:8}),
    label(140,60,'ETC',{fill:CRT.amber,size:8}),
    label(190,60,'PSI',{fill:CRT.green,size:8}),
    label(240,60,'NADPH',{fill:CRT.cyan,size:8}),
    label(290,60,'ATP SYNTHASE',{fill:CRT.red,size:7.5}),
    arrow(68,56,82,56,CRT.green,1.6),
    arrow(100,56,130,56,CRT.green,1.6),
    arrow(150,56,180,56,CRT.green,1.6),
    arrow(200,56,230,56,CRT.green,1.6),
    arrow(250,56,280,56,CRT.green,1.6),
    label(60,90,'O2 RELEASED',{fill:CRT.muted,size:7.5}),
    label(180,90,'H+ PUMPED INTO THYLAKOID',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,110,'PROTON GRADIENT DRIVES ATP SYNTHASE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,136,'PHOTOLYSIS SPLITS WATER',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,184,'LIGHT -> ATP + NADPH + O2',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Light reactions',body,'0 0 360 200');
}
function renderBioHonCalvinCycle() {
  const body = [
    label(180,18,'CALVIN CYCLE IN STROMA',{fill:CRT.green,size:10,anchor:'middle'}),
    `<circle cx="180" cy="105" r="60" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    label(180,60,'CARBON FIXATION',{fill:CRT.cyan,size:8,anchor:'middle'}),
    label(180,74,'RuBisCO + RuBP',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(230,105,'REDUCTION',{fill:CRT.amber,size:8,anchor:'middle'}),
    label(230,119,'ATP + NADPH',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(130,105,'REGENERATION',{fill:CRT.red,size:8,anchor:'middle'}),
    label(130,119,'RuBP',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,150,'G3P EXPORTED',{fill:CRT.green,size:8,anchor:'middle'}),
    label(180,170,'3 CO2 -> 1 G3P ; 2 G3P -> 1 GLUCOSE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,188,'C3 / C4 / CAM ADAPTATIONS',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Calvin cycle',body,'0 0 360 200');
}
function renderBioHonGlycolysisKrebs() {
  const body = [
    label(180,18,'GLUCOSE -> PYRUVATE -> KREBS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="40" y="40" width="90" height="30" rx="6" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(85,59,'GLUCOSE',{fill:CRT.cyan,size:8,anchor:'middle'}),
    arrow(130,55,160,55,CRT.green,1.6),
    `<rect x="160" y="40" width="90" height="30" rx="6" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(205,59,'2 PYRUVATE',{fill:CRT.amber,size:8,anchor:'middle'}),
    arrow(250,55,280,55,CRT.green,1.6),
    `<rect x="280" y="40" width="60" height="30" rx="6" fill="${CRT.red}" fill-opacity="0.1" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(310,59,'2 Acetyl-CoA',{fill:CRT.red,size:7,anchor:'middle'}),
    `<rect x="90" y="90" width="180" height="60" rx="8" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180,108,'KREBS CYCLE',{fill:CRT.green,size:9,anchor:'middle'}),
    label(180,124,'CO2 + NADH + FADH2 + ATP',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,142,'OXALOACETATE REGENERATED',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,170,'NET: 2 ATP (GLYCOLYSIS) + 2 ATP (KREBS)',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,188,'ETC MAKES ~26-28 MORE ATP',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Glycolysis and Krebs cycle',body,'0 0 360 200');
}
function renderBioHonEtcChemiosmosis() {
  const body = [
    label(180,18,'ETC AND CHEMIOSMOSIS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="40" y="50" width="280" height="80" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(70,72,'I',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(110,72,'II',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(150,72,'III',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(190,72,'IV',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(250,72,'ATP SYNTHASE',{fill:CRT.red,size:8,anchor:'middle'}),
    label(180,92,'H+ PUMPED INTO INTERMEMBRANE SPACE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,108,'O2 = FINAL ELECTRON ACCEPTOR -> H2O',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,128,'H+ FLOWS BACK THROUGH ATP SYNTHASE',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    label(180,150,'FERMENTATION REGENERATES NAD+ WITHOUT O2',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,170,'LACTIC ACID (MUSCLE) · ALCOHOLIC (YEAST)',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,188,'ANAEROBIC YIELD = 2 ATP PER GLUCOSE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('ETC and chemiosmosis',body,'0 0 360 200');
}
function renderBioHonMitosisSpindle() {
  const body = [
    label(180,18,'MITOTIC SPINDLE AT METAPHASE',{fill:CRT.green,size:10,anchor:'middle'}),
    `<circle cx="180" cy="100" r="70" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="180" y1="30" x2="180" y2="170" stroke="${CRT.cyan}" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(180,26,'METAPHASE PLATE',{fill:CRT.cyan,size:8,anchor:'middle'}),
    `<line x1="140" y1="70" x2="220" y2="78" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    `<line x1="140" y1="95" x2="220" y2="103" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    `<line x1="140" y1="120" x2="220" y2="128" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    label(60,50,'CENTROSOME',{fill:CRT.red,size:8}),
    `<circle cx="60" cy="62" r="6" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(300,50,'CENTROSOME',{fill:CRT.red,size:8}),
    `<circle cx="300" cy="62" r="6" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(180,184,'KINETOCHORE AND NONKINETOCHORE MICROTUBULES',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Mitotic spindle',body,'0 0 360 200');
}
function renderBioHonCheckpoints() {
  const body = [
    label(180,18,'CELL CYCLE CHECKPOINTS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<circle cx="180" cy="105" r="60" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    label(180,52,'G1',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(230,105,'S',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(180,158,'G2',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(130,105,'M',{fill:CRT.cyan,size:9,anchor:'middle'}),
    `<circle cx="180" cy="45" r="6" fill="${CRT.amber}"/>`,
    label(180,38,'G1 CP',{fill:CRT.amber,size:7,anchor:'middle'}),
    `<circle cx="230" cy="105" r="6" fill="${CRT.amber}"/>`,
    label(245,100,'G2 CP',{fill:CRT.amber,size:7}),
    `<circle cx="130" cy="105" r="6" fill="${CRT.amber}"/>`,
    label(100,100,'M CP',{fill:CRT.amber,size:7}),
    label(180,178,'CYCLIN WAVE RISES AND FALLS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,192,'p53 STOP SIGN AT G1',{fill:CRT.red,size:7.5,anchor:'middle'})
  ].join('');
  return frame('Cell cycle checkpoints',body,'0 0 360 200');
}
function renderBioHonMeiosisCompare() {
  const body = [
    label(180,18,'MITOSIS vs MEIOSIS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="30" y="36" width="140" height="120" rx="8" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(100,54,'MITOSIS',{fill:CRT.cyan,size:9,anchor:'middle'}),
    label(100,74,'1 DIVISION',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(100,90,'2 IDENTICAL 2n',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(100,106,'NO CROSSING OVER',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="190" y="36" width="140" height="120" rx="8" fill="${CRT.amber}" fill-opacity="0.06" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(260,54,'MEIOSIS',{fill:CRT.amber,size:9,anchor:'middle'}),
    label(260,74,'2 DIVISIONS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(260,90,'4 UNIQUE n',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(260,106,'CROSSING OVER',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,174,'MEIOSIS I SEPARATES HOMOLOGS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,190,'MEIOSIS II SEPARATES SISTER CHROMATIDS',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Meiosis vs mitosis',body,'0 0 360 200');
}
function renderBioHonKaryotype() {
  const body = [
    label(180,18,'HUMAN KARYOTYPE (TRISOMY 21)',{fill:CRT.green,size:10,anchor:'middle'}),
    ...Array.from({length:22},(_,i)=>{
      const row=Math.floor(i/11), col=i%11;
      const x=30+col*30, y=40+row*40;
      return `<rect x="${x}" y="${y}" width="12" height="24" rx="3" fill="${CRT.cyan}" fill-opacity="0.15" stroke="${CRT.cyan}" stroke-width="1.2"/>`;
    }),
    `<rect x="${30+20*30%330}" y="${40+1*40}" width="12" height="24" rx="3" fill="${CRT.red}" fill-opacity="0.4" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(180,140,'PAIR 21 HAS 3 CHROMOSOMES',{fill:CRT.red,size:8.5,anchor:'middle'}),
    label(180,160,'XX OR XY SEX CHROMOSOMES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,184,'KARYOTYPE SHOWS CHROMOSOME NUMBER AND STRUCTURE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Human karyotype',body,'0 0 360 200');
}
function renderBioHonDihybrid() {
  const body = [
    label(180,18,'DIHYBRID CROSS: RrYy x RrYy',{fill:CRT.green,size:10,anchor:'middle'}),
    label(180,40,'PHENOTYPIC RATIO 9:3:3:1',{fill:CRT.amber,size:9,anchor:'middle'}),
    `<rect x="60" y="52" width="80" height="28" rx="6" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(100,70,'9/16 DOMINANT BOTH',{fill:CRT.green,size:7.5,anchor:'middle'}),
    `<rect x="150" y="52" width="60" height="28" rx="6" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(180,70,'3/16 TRAIT A',{fill:CRT.cyan,size:7.5,anchor:'middle'}),
    `<rect x="220" y="52" width="60" height="28" rx="6" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(250,70,'3/16 TRAIT B',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    `<rect x="290" y="52" width="50" height="28" rx="6" fill="${CRT.red}" fill-opacity="0.12" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(315,70,'1/16 RECESSIVE BOTH',{fill:CRT.red,size:7,anchor:'middle'}),
    label(180,110,'CHI-SQUARE: chi2 = sum (O-E)^2/E',{fill:CRT.muted,size:8,anchor:'middle'}),
    label(180,130,'df = n - 1 ; p = 0.05 CUTOFF',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,150,'PRODUCT RULE: MULTIPLY INDEPENDENT PROBABILITIES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,170,'SUM RULE: ADD MUTUALLY EXCLUSIVE PROBABILITIES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,190,'TEST CROSS REVEALS UNKNOWN GENOTYPE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Dihybrid cross and chi-square',body,'0 0 360 200');
}
function renderBioHonLinkage() {
  const body = [
    label(180,18,'GENE LINKAGE AND MAP UNITS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="40" y="60" width="280" height="24" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(90,77,'GENE A',{fill:CRT.cyan,size:8,anchor:'middle'}),
    label(180,77,'GENE B',{fill:CRT.amber,size:8,anchor:'middle'}),
    label(270,77,'GENE C',{fill:CRT.red,size:8,anchor:'middle'}),
    label(135,48,'12 mu',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(225,48,'8 mu',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,100,'RECOMBINATION FREQUENCY = RECOMBINANT / TOTAL x 100%',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,120,'1% RECOMBINATION = 1 MAP UNIT (cM)',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,140,'EPISTASIS: ONE GENE MASKS ANOTHER',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,160,'INCOMPLETE DOMINANCE: BLENDED PHENOTYPE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,180,'CODOMINANCE: BOTH PHENOTYPES SHOWN',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,196,'X-LINKED: MORE COMMON IN MALES',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Gene linkage and non-Mendelian traits',body,'0 0 360 200');
}
function renderBioHonDnaAntiparallel() {
  const body = [
    label(180,18,'DNA ANTIPARALLEL STRANDS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<polyline points="40,60 320,60" fill="none" stroke="${CRT.green}" stroke-width="2.8"/>`,
    `<polyline points="40,120 320,120" fill="none" stroke="${CRT.cyan}" stroke-width="2.8"/>`,
    label(40,50,"5' END",{fill:CRT.green,size:8}),
    label(320,50,"3' END",{fill:CRT.green,size:8,anchor:'end'}),
    label(40,135,"3' END",{fill:CRT.cyan,size:8}),
    label(320,135,"5' END",{fill:CRT.cyan,size:8,anchor:'end'}),
    ...Array.from({length:8},(_,i)=>{
      const x=60+i*34;
      return `<line x1="${x}" y1="60" x2="${x}" y2="120" stroke="${CRT.greenDim}" stroke-width="1.6"/>`;
    }),
    label(90,90,'A-T',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    label(160,90,'G-C',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    label(230,90,'A-T',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    label(300,90,'G-C',{fill:CRT.amber,size:7.5,anchor:'middle'}),
    label(180,155,'PURINES (DOUBLE RING): A, G',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,172,'PYRIMIDINES (SINGLE RING): C, T',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,190,'CHARGAFF: %A=%T AND %C=%G',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('DNA antiparallel strands',body,'0 0 360 200');
}
function renderBioHonRepFork() {
  const body = [
    label(180,18,'REPLICATION FORK',{fill:CRT.green,size:10,anchor:'middle'}),
    `<path d="M 60 100 L 180 100 L 300 60" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 180 100 L 300 140" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    label(120,90,'HELICASE',{fill:CRT.cyan,size:8}),
    label(200,70,'LEADING STRAND',{fill:CRT.amber,size:7.5}),
    label(200,135,'LAGGING STRAND',{fill:CRT.amber,size:7.5}),
    label(260,80,'OKAZAKI FRAGMENTS',{fill:CRT.muted,size:7}),
    label(120,120,'PRIMASE',{fill:CRT.muted,size:7}),
    label(260,120,'DNA POL III',{fill:CRT.muted,size:7}),
    label(300,100,'LIGASE',{fill:CRT.muted,size:7,anchor:'end'}),
    label(180,160,'SEMI-CONSERVATIVE: ONE OLD + ONE NEW STRAND',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,178,'TOPOISOMERASE RELIEVES TWISTING',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,192,'TELOMERES PROTECT CHROMOSOME ENDS',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Replication fork',body,'0 0 360 200');
}

function renderBioHonRnaProc() {
  const body = [
    label(180,18,'RNA PROCESSING: PRE-mRNA -> MATURE mRNA',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<rect x="20" y="40" width="320" height="34" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(180,61,'PRE-mRNA: EXON - INTRON - EXON - INTRON - EXON',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="20" y="88" width="320" height="34" rx="6" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180,109,'MATURE mRNA: 5 CAP - EXON - EXON - EXON - POLY-A',{fill:CRT.green,size:7.5,anchor:'middle'}),
    label(40,138,'SPLICEOSOME REMOVES INTRONS',{fill:CRT.cyan,size:7.5}),
    label(200,138,'5 CAP + POLY-A TAIL ADDED',{fill:CRT.amber,size:7.5}),
    label(180,160,'ALTERNATIVE SPLICING -> MULTIPLE PROTEINS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,184,'ONE GENE, MANY PRODUCTS',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('RNA processing',body,'0 0 360 200');
}
function renderBioHonTranslation() {
  const body = [
    label(180,18,'RIBOSOME TRANSLATION (A, P, E SITES)',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<rect x="60" y="40" width="240" height="90" rx="10" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(110,62,'A SITE',{fill:CRT.cyan,size:8,anchor:'middle'}),
    label(180,62,'P SITE',{fill:CRT.amber,size:8,anchor:'middle'}),
    label(250,62,'E SITE',{fill:CRT.red,size:8,anchor:'middle'}),
    label(110,82,'NEW tRNA',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,82,'POLYPEPTIDE',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(250,82,'EXIT',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,115,'mRNA: AUG ... UAA',{fill:CRT.green,size:8,anchor:'middle'}),
    label(60,145,'CODON-ANTICODON MATCHING',{fill:CRT.muted,size:7.5}),
    label(200,145,'START AUG -> STOP UAA/UAG/UGA',{fill:CRT.muted,size:7.5}),
    label(180,165,'SILENT / MISSENSE / NONSENSE / FRAMESHIFT',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,184,'tRNA CARRIES AMINO ACIDS',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Translation ribosome',body,'0 0 360 200');
}
function renderBioHonLacOperon() {
  const body = [
    label(180,18,'LAC OPERON: OFF vs ON',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="40" width="150" height="100" rx="8" fill="${CRT.red}" fill-opacity="0.06" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(95,58,'OFF (NO LACTOSE)',{fill:CRT.red,size:8.5,anchor:'middle'}),
    label(95,78,'REPRESSOR BOUND',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,94,'OPERATOR BLOCKED',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,112,'NO TRANSCRIPTION',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="190" y="40" width="150" height="100" rx="8" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(265,58,'ON (LACTOSE)',{fill:CRT.green,size:8.5,anchor:'middle'}),
    label(265,78,'ALLACTOSE INDUCER',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,94,'REPRESSOR REMOVED',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,112,'TRANSCRIPTION ON',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,155,'TRP OPERON: REPRESSIBLE (ON -> OFF)',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,172,'DNA METHYLATION OFF; HISTONE ACETYLATION ON',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,190,'EPIGENETICS CHANGES EXPRESSION, NOT DNA',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Lac operon regulation',body,'0 0 360 200');
}
function renderBioHonGelElectro() {
  const body = [
    label(180,18,'GEL ELECTROPHORESIS',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="60" y="40" width="240" height="120" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(60,34,'-',{fill:CRT.red,size:10}),
    label(300,34,'+',{fill:CRT.green,size:10}),
    `<rect x="75" y="50" width="14" height="10" rx="2" fill="${CRT.cyan}"/>`,
    `<rect x="75" y="70" width="14" height="10" rx="2" fill="${CRT.cyan}"/>`,
    `<rect x="75" y="90" width="14" height="10" rx="2" fill="${CRT.cyan}"/>`,
    `<rect x="120" y="60" width="14" height="10" rx="2" fill="${CRT.amber}"/>`,
    `<rect x="120" y="85" width="14" height="10" rx="2" fill="${CRT.amber}"/>`,
    `<rect x="170" y="75" width="14" height="10" rx="2" fill="${CRT.green}"/>`,
    `<rect x="220" y="55" width="14" height="10" rx="2" fill="${CRT.red}"/>`,
    `<rect x="220" y="95" width="14" height="10" rx="2" fill="${CRT.red}"/>`,
    label(180,175,'SMALLER FRAGMENTS TRAVEL FARTHER',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,190,'DNA FINGERPRINT MATCHES SUSPECT',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Gel electrophoresis',body,'0 0 360 200');
}
function renderBioHonSelectionModes() {
  const body = [
    label(180,18,'NATURAL SELECTION MODES',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="40" width="100" height="100" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(70,55,'DIRECTIONAL',{fill:CRT.cyan,size:8,anchor:'middle'}),
    label(70,120,'ONE EXTREME',{fill:CRT.muted,size:7,anchor:'middle'}),
    `<rect x="130" y="40" width="100" height="100" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(180,55,'STABILIZING',{fill:CRT.amber,size:8,anchor:'middle'}),
    label(180,120,'MIDDLE',{fill:CRT.muted,size:7,anchor:'middle'}),
    `<rect x="240" y="40" width="100" height="100" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(290,55,'DISRUPTIVE',{fill:CRT.red,size:8,anchor:'middle'}),
    label(290,120,'BOTH EXTREMES',{fill:CRT.muted,size:7,anchor:'middle'}),
    `<path d="M 30 95 Q 70 70 110 95" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<path d="M 140 80 Q 180 110 220 80" fill="none" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<path d="M 250 95 Q 270 70 290 95 Q 310 70 330 95" fill="none" stroke="${CRT.red}" stroke-width="2"/>`,
    label(180,155,'SEXUAL SELECTION, DRIFT, GENE FLOW',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,172,'BOTTLENECK / FOUNDER EFFECTS',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,190,'HETEROZYGOTE ADVANTAGE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Selection modes',body,'0 0 360 200');
}
function renderBioHonHardyWeinberg() {
  const body = [
    label(180,18,'HARDY-WEINBERG: p^2 + 2pq + q^2 = 1',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<rect x="40" y="40" width="280" height="100" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    `<rect x="40" y="40" width="196" height="100" fill="${CRT.green}" fill-opacity="0.15"/>`,
    `<rect x="40" y="40" width="112" height="100" fill="${CRT.cyan}" fill-opacity="0.15"/>`,
    `<rect x="40" y="40" width="16" height="100" fill="${CRT.amber}" fill-opacity="0.25"/>`,
    label(90,90,'p^2',{fill:CRT.green,size:10,anchor:'middle'}),
    label(150,90,'2pq',{fill:CRT.cyan,size:10,anchor:'middle'}),
    label(290,90,'q^2',{fill:CRT.amber,size:10,anchor:'middle'}),
    label(70,160,'p + q = 1 (ALLELE FREQUENCIES)',{fill:CRT.muted,size:7.5}),
    label(230,160,'DEVIATIONS = EVOLUTION',{fill:CRT.muted,size:7.5}),
    label(180,178,'5 CONDITIONS: NO MUTATION, RANDOM MATING, NO FLOW, LARGE N, NO SELECTION',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,192,'q^2 -> q -> p -> 2pq',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Hardy-Weinberg',body,'0 0 360 200');
}
function renderBioHonMolecularClock() {
  const body = [
    label(180,18,'MOLECULAR CLOCK',{fill:CRT.green,size:10,anchor:'middle'}),
    `<line x1="40" y1="160" x2="320" y2="160" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="40" y1="50" x2="40" y2="160" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180,175,'MILLIONS OF YEARS DIVERGED',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(24,105,'AA DIFFS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<polyline points="50,140 120,110 190,80 260,50" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    `<circle cx="50" cy="140" r="4" fill="${CRT.cyan}"/>`,
    `<circle cx="120" cy="110" r="4" fill="${CRT.cyan}"/>`,
    `<circle cx="190" cy="80" r="4" fill="${CRT.cyan}"/>`,
    `<circle cx="260" cy="50" r="4" fill="${CRT.cyan}"/>`,
    label(180,40,'DIFFERENCES INCREASE WITH TIME',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,192,'HOMOLOGOUS / ANALOGOUS / VESTIGIAL',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Molecular clock',body,'0 0 360 200');
}
function renderBioHonSpeciation() {
  const body = [
    label(180,18,'ALLOPATRIC vs SYMPATRIC SPECIATION',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<rect x="20" y="40" width="150" height="100" rx="8" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(95,58,'ALLOPATRIC',{fill:CRT.cyan,size:8.5,anchor:'middle'}),
    label(95,78,'GEOGRAPHIC BARRIER',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,94,'MOUNTAIN / RIVER',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,112,'NO GENE FLOW',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="190" y="40" width="150" height="100" rx="8" fill="${CRT.amber}" fill-opacity="0.06" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(265,58,'SYMPATRIC',{fill:CRT.amber,size:8.5,anchor:'middle'}),
    label(265,78,'SAME HABITAT',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,94,'BEHAVIORAL / POLYPLOIDY',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,112,'REPRODUCTIVE ISOLATION',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,155,'PREZYGOTIC: TEMPORAL, BEHAVIORAL, HABITAT, MECHANICAL, GAMETIC',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,172,'POSTZYGOTIC: HYBRID INVIABILITY / STERILITY / BREAKDOWN',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,190,'GRADUALISM vs PUNCTUATED EQUILIBRIUM',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Speciation modes',body,'0 0 360 200');
}
function renderBioHonCladistics() {
  const body = [
    label(180,18,'CLADOGRAM FROM CHARACTER MATRIX',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<rect x="30" y="40" width="150" height="90" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(105,55,'CHARACTER MATRIX',{fill:CRT.cyan,size:8,anchor:'middle'}),
    label(105,72,'TRAIT: A B C',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(105,86,'SP1: 1 0 1',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(105,100,'SP2: 1 1 1',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(105,114,'SP3: 0 0 0',{fill:CRT.muted,size:7,anchor:'middle'}),
    `<rect x="190" y="40" width="150" height="90" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(265,55,'CLADOGRAM',{fill:CRT.amber,size:8,anchor:'middle'}),
    `<line x1="210" y1="110" x2="320" y2="110" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="240" y1="110" x2="240" y2="70" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="290" y1="110" x2="290" y2="70" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(240,62,'SP1',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(290,62,'SP2',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(215,95,'SYNAPOMORPHY',{fill:CRT.muted,size:6.5}),
    label(180,145,'MONOPHYLETIC CLADES; PARSIMONY',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,162,'OUTGROUP ROOTS THE TREE',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,180,'BACTERIA / ARCHAEA / EUKARYA',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Cladistics',body,'0 0 360 200');
}
function renderBioHonPhyloTree() {
  const body = [
    label(180,18,'ROOTED PHYLOGENETIC TREE',{fill:CRT.green,size:10,anchor:'middle'}),
    `<line x1="40" y1="170" x2="320" y2="170" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<circle cx="60" cy="170" r="5" fill="${CRT.cyan}"/>`,
    label(60,185,'ROOT',{fill:CRT.cyan,size:7,anchor:'middle'}),
    `<line x1="60" y1="170" x2="120" y2="120" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="120" y1="120" x2="180" y2="80" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="120" y1="120" x2="150" y2="150" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="180" y1="80" x2="230" y2="50" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="180" y1="80" x2="260" y2="90" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(230,42,'SISTER TAXA',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(260,82,'SISTER TAXA',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(150,142,'BASAL TAXON',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(90,130,'OUTGROUP',{fill:CRT.muted,size:7}),
    label(180,160,'NODES = COMMON ANCESTORS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,192,'HOMOPLASY vs HOMOLOGY',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Phylogenetic tree',body,'0 0 360 200');
}
function renderBioHonViralCycles() {
  const body = [
    label(180,18,'LYTIC vs LYSOGENIC CYCLES',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="40" width="150" height="110" rx="8" fill="${CRT.red}" fill-opacity="0.06" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(95,58,'LYTIC',{fill:CRT.red,size:8.5,anchor:'middle'}),
    label(95,78,'PHAGE INJECTS DNA',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,94,'HOST BURSTS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,110,'NEW VIRUSES RELEASED',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,128,'HOST DIES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="190" y="40" width="150" height="110" rx="8" fill="${CRT.cyan}" fill-opacity="0.06" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(265,58,'LYSOGENIC',{fill:CRT.cyan,size:8.5,anchor:'middle'}),
    label(265,78,'DNA INTEGRATES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,94,'PROPHAGE DORMANT',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,110,'HOST REPLICATES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,128,'MAY SWITCH TO LYTIC',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,165,'CAPSID, ENVELOPE, RETROVIRUS, PRION',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,184,'HOST RANGE DETERMINES INFECTION',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Viral cycles',body,'0 0 360 200');
}
function renderBioHonResistance() {
  const body = [
    label(180,18,'ANTIBIOTIC RESISTANCE EVOLUTION',{fill:CRT.green,size:9.5,anchor:'middle'}),
    `<rect x="20" y="40" width="100" height="100" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(70,55,'INITIAL',{fill:CRT.cyan,size:8,anchor:'middle'}),
    label(70,75,'MIXED POP',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(70,95,'VARIATION',{fill:CRT.muted,size:7,anchor:'middle'}),
    `<rect x="130" y="40" width="100" height="100" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(180,55,'ANTIBIOTIC',{fill:CRT.amber,size:8,anchor:'middle'}),
    label(180,75,'SUSCEPTIBLE DIE',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,95,'RESISTANT SURVIVE',{fill:CRT.muted,size:7,anchor:'middle'}),
    `<rect x="240" y="40" width="100" height="100" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(290,55,'RESULT',{fill:CRT.red,size:8,anchor:'middle'}),
    label(290,75,'RESISTANT COLONY',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(290,95,'SPREADS',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,155,'GRAM+ vs GRAM- WALLS; TRANSFORMATION/TRANSDUCTION/CONJUGATION',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,172,'F PLASMID + PILUS; BIOFILMS',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,190,'SELECTION, NOT NEED',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Antibiotic resistance',body,'0 0 360 200');
}
function renderBioHonSuccession() {
  const body = [
    label(180,18,'PRIMARY SUCCESSION',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="60" width="60" height="80" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(50,75,'ROCK',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(50,95,'LICHENS',{fill:CRT.muted,size:7,anchor:'middle'}),
    `<rect x="90" y="60" width="60" height="80" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(120,75,'GRASSES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(120,95,'SOIL',{fill:CRT.muted,size:7,anchor:'middle'}),
    `<rect x="160" y="60" width="60" height="80" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(190,75,'SHRUBS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="230" y="60" width="60" height="80" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(260,75,'FOREST',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<rect x="300" y="60" width="40" height="80" rx="6" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(320,75,'CLIMAX',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(180,155,'SECONDARY SUCCESSION: SOIL REMAINS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,172,'COMPETITIVE EXCLUSION; RESOURCE PARTITIONING',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,190,'KEYSTONE SPECIES; TROPHIC CASCADE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Ecological succession',body,'0 0 360 200');
}
function renderBioHonSimpson() {
  const body = [
    label(180,18,'SIMPSON DIVERSITY INDEX',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="40" width="150" height="110" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(95,55,'LOW DIVERSITY',{fill:CRT.red,size:8.5,anchor:'middle'}),
    label(95,75,'ONE DOMINANT SPECIES',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(95,95,'D = 0.2',{fill:CRT.red,size:9,anchor:'middle'}),
    `<rect x="190" y="40" width="150" height="110" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(265,55,'HIGH DIVERSITY',{fill:CRT.green,size:8.5,anchor:'middle'}),
    label(265,75,'EVEN ABUNDANCE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(265,95,'D = 0.8',{fill:CRT.green,size:9,anchor:'middle'}),
    label(180,165,'D = 1 - SUM (n/N)^2',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,180,'NPP = GPP - R; 10% RULE',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,192,'BIOMAGNIFICATION UP FOOD CHAIN',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Simpson diversity',body,'0 0 360 200');
}
function renderBioHonSurvivorship() {
  const body = [
    label(180,18,'SURVIVORSHIP CURVES',{fill:CRT.green,size:10,anchor:'middle'}),
    `<line x1="40" y1="160" x2="320" y2="160" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="40" y1="50" x2="40" y2="160" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180,175,'AGE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(24,105,'SURVIVORS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<polyline points="40,55 120,60 200,90 300,155" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    label(305,150,'TYPE I',{fill:CRT.cyan,size:7.5}),
    `<polyline points="40,55 160,105 300,155" fill="none" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    label(305,100,'TYPE II',{fill:CRT.amber,size:7.5}),
    `<polyline points="40,55 60,150 300,155" fill="none" stroke="${CRT.red}" stroke-width="2.4"/>`,
    label(305,140,'TYPE III',{fill:CRT.red,size:7.5}),
    label(180,40,'r-SELECTED vs K-SELECTED',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,192,'EXPONENTIAL & LOGISTIC GROWTH; MARK-RECAPTURE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Survivorship curves',body,'0 0 360 200');
}
function renderBioHonNitrogenCycle() {
  const body = [
    label(180,18,'NITROGEN CYCLE',{fill:CRT.green,size:10,anchor:'middle'}),
    `<circle cx="60" cy="70" r="24" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(60,74,'N2',{fill:CRT.cyan,size:9,anchor:'middle'}),
    `<circle cx="150" cy="70" r="24" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(150,74,'NH3',{fill:CRT.green,size:9,anchor:'middle'}),
    `<circle cx="240" cy="70" r="24" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(240,74,'NO2/NO3',{fill:CRT.amber,size:7,anchor:'middle'}),
    `<circle cx="300" cy="140" r="24" fill="${CRT.red}" fill-opacity="0.12" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(300,144,'ORGANIC N',{fill:CRT.red,size:7,anchor:'middle'}),
    arrow(84,70,126,70,CRT.green,1.8),
    arrow(174,70,216,70,CRT.green,1.8),
    arrow(264,70,286,120,CRT.green,1.8),
    arrow(276,140,160,88,CRT.green,1.8),
    label(90,55,'FIXATION',{fill:CRT.muted,size:7}),
    label(190,55,'NITRIFICATION',{fill:CRT.muted,size:7}),
    label(270,100,'ASSIMILATION',{fill:CRT.muted,size:7}),
    label(210,120,'AMMONIFICATION / DENITRIFICATION',{fill:CRT.muted,size:6.5}),
    label(180,175,'EUTROPHICATION; OCEAN ACIDIFICATION',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,192,'INVASIVE SPECIES; HABITAT FRAGMENTATION',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Nitrogen cycle',body,'0 0 360 200');
}
function renderBioHonActionPotential() {
  const body = [
    label(180,18,'ACTION POTENTIAL (mV vs ms)',{fill:CRT.green,size:10,anchor:'middle'}),
    `<line x1="40" y1="160" x2="320" y2="160" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="40" y1="40" x2="40" y2="160" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180,175,'TIME (ms)',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(24,100,'mV',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    `<polyline points="40,130 90,130 110,60 150,130 170,145 220,130 320,130" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    label(60,122,'-70 RESTING',{fill:CRT.muted,size:7}),
    label(110,52,'+30 PEAK',{fill:CRT.amber,size:7}),
    label(100,145,'THRESHOLD -55',{fill:CRT.muted,size:6.5}),
    label(175,155,'HYPERPOLARIZATION',{fill:CRT.muted,size:6.5}),
    label(180,40,'DEPOLARIZATION: Na+ INFLUX',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,192,'REPOLARIZATION: K+ EFFLUX; REFRACTORY PERIOD',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Action potential',body,'0 0 360 200');
}
function renderBioHonAlveoli() {
  const body = [
    label(180,18,'ALVEOLUS AND GAS EXCHANGE',{fill:CRT.green,size:10,anchor:'middle'}),
    `<circle cx="120" cy="100" r="50" fill="${CRT.cyan}" fill-opacity="0.08" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(120,104,'ALVEOLUS',{fill:CRT.cyan,size:8,anchor:'middle'}),
    `<rect x="190" y="60" width="120" height="80" rx="8" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(250,78,'CAPILLARY',{fill:CRT.amber,size:8,anchor:'middle'}),
    label(250,98,'O2 IN -> Hb',{fill:CRT.muted,size:7,anchor:'middle'}),
    label(250,116,'CO2 OUT',{fill:CRT.muted,size:7,anchor:'middle'}),
    arrow(170,90,190,85,CRT.green,1.8),
    arrow(190,115,170,110,CRT.red,1.8),
    label(120,165,'PARTIAL PRESSURE GRADIENTS',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,182,'BOHR SHIFT: LOW pH/HIGH CO2 RELEASES O2',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,196,'SA NODE / AV NODE; SYSTOLE / DIASTOLE',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Alveoli gas exchange',body,'0 0 360 200');
}
function renderBioHonEndocrine() {
  const body = [
    label(180,18,'ENDOCRINE FEEDBACK: GLUCOSE',{fill:CRT.green,size:10,anchor:'middle'}),
    `<circle cx="90" cy="80" r="30" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(90,84,'HIGH GLUCOSE',{fill:CRT.cyan,size:7,anchor:'middle'}),
    arrow(120,80,160,80,CRT.green,1.8),
    `<rect x="160" y="60" width="80" height="40" rx="8" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(200,84,'INSULIN',{fill:CRT.amber,size:8,anchor:'middle'}),
    arrow(240,80,280,80,CRT.green,1.8),
    `<circle cx="300" cy="80" r="24" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(300,84,'STORE',{fill:CRT.green,size:8,anchor:'middle'}),
    label(180,130,'LOW GLUCOSE -> GLUCAGON -> RELEASE',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,148,'STEROID (INTRACELLULAR) vs PEPTIDE (MEMBRANE)',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,164,'SECOND MESSENGER cAMP',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,182,'NEGATIVE FEEDBACK MAINTAINS HOMEOSTASIS',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Endocrine feedback',body,'0 0 360 200');
}
function renderBioHonAdaptiveImmune() {
  const body = [
    label(180,18,'ADAPTIVE IMMUNITY FLOW',{fill:CRT.green,size:10,anchor:'middle'}),
    `<rect x="20" y="40" width="80" height="40" rx="8" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(60,64,'APC',{fill:CRT.cyan,size:8,anchor:'middle'}),
    arrow(100,60,130,60,CRT.green,1.8),
    `<rect x="130" y="40" width="90" height="40" rx="8" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(175,64,'HELPER T',{fill:CRT.amber,size:8,anchor:'middle'}),
    arrow(175,80,175,100,CRT.green,1.8),
    `<rect x="60" y="110" width="100" height="40" rx="8" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(110,134,'B CELLS / ANTIBODIES',{fill:CRT.green,size:7,anchor:'middle'}),
    `<rect x="200" y="110" width="120" height="40" rx="8" fill="${CRT.red}" fill-opacity="0.12" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(260,134,'CYTOTOXIC T',{fill:CRT.red,size:7,anchor:'middle'}),
    label(180,165,'MEMORY CELLS; CLONAL SELECTION',{fill:CRT.muted,size:7.5,anchor:'middle'}),
    label(180,180,'HERD IMMUNITY; INNATE vs ADAPTIVE',{fill:CRT.muted,size:7.2,anchor:'middle'}),
    label(180,194,'MHC; CD4+ / CD8+',{fill:CRT.muted,size:7.2,anchor:'middle',weight:'normal'})
  ].join('');
  return frame('Adaptive immunity',body,'0 0 360 200');
}

// Biology [Advanced] figures (stubs)
// ---------------------------------------------------------------------------
function renderBioAdvCiBars() { return frame('bio-adv-ci-bars', [label(180,100,'bio-adv-ci-bars',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvFunctionalGroups() { return frame('bio-adv-functional-groups', [label(180,100,'bio-adv-functional-groups',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvChaperonin() { return frame('bio-adv-chaperonin', [label(180,100,'bio-adv-chaperonin',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvMichaelisMenten() { return frame('bio-adv-michaelis-menten', [label(180,100,'bio-adv-michaelis-menten',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvMotorProtein() { return frame('bio-adv-motor-protein', [label(180,100,'bio-adv-motor-protein',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvSavVilli() { return frame('bio-adv-sav-villi', [label(180,100,'bio-adv-sav-villi',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvCotransport() { return frame('bio-adv-cotransport', [label(180,100,'bio-adv-cotransport',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvWaterPotCalc() { return frame('bio-adv-water-pot-calc', [label(180,100,'bio-adv-water-pot-calc',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvGpcrRtk() { return frame('bio-adv-gpcr-rtk', [label(180,100,'bio-adv-gpcr-rtk',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvCampCascade() { return frame('bio-adv-camp-cascade', [label(180,100,'bio-adv-camp-cascade',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvFeedbackLoops() { return frame('bio-adv-feedback-loops', [label(180,100,'bio-adv-feedback-loops',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvCholeraSignal() { return frame('bio-adv-cholera-signal', [label(180,100,'bio-adv-cholera-signal',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvZScheme() { return frame('bio-adv-z-scheme', [label(180,100,'bio-adv-z-scheme',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvC4Cam() { return frame('bio-adv-c4-cam', [label(180,100,'bio-adv-c4-cam',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvKrebsDetail() { return frame('bio-adv-krebs-detail', [label(180,100,'bio-adv-krebs-detail',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvUncoupler() { return frame('bio-adv-uncoupler', [label(180,100,'bio-adv-uncoupler',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvKinetochore() { return frame('bio-adv-kinetochore', [label(180,100,'bio-adv-kinetochore',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvP53Pathway() { return frame('bio-adv-p53-pathway', [label(180,100,'bio-adv-p53-pathway',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvSynapsis() { return frame('bio-adv-synapsis', [label(180,100,'bio-adv-synapsis',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvChromMut() { return frame('bio-adv-chrom-mut', [label(180,100,'bio-adv-chrom-mut',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvChiSquare() { return frame('bio-adv-chi-square', [label(180,100,'bio-adv-chi-square',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvGeneMap() { return frame('bio-adv-gene-map', [label(180,100,'bio-adv-gene-map',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvXInactivation() { return frame('bio-adv-x-inactivation', [label(180,100,'bio-adv-x-inactivation',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvImprinting() { return frame('bio-adv-imprinting', [label(180,100,'bio-adv-imprinting',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvRepComplex() { return frame('bio-adv-rep-complex', [label(180,100,'bio-adv-rep-complex',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvSpliceosome() { return frame('bio-adv-spliceosome', [label(180,100,'bio-adv-spliceosome',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvTrpLac() { return frame('bio-adv-trp-lac', [label(180,100,'bio-adv-trp-lac',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvCrispr() { return frame('bio-adv-crispr', [label(180,100,'bio-adv-crispr',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvHwDeviation() { return frame('bio-adv-hw-deviation', [label(180,100,'bio-adv-hw-deviation',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvSelectionCurves() { return frame('bio-adv-selection-curves', [label(180,100,'bio-adv-selection-curves',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvHybridZones() { return frame('bio-adv-hybrid-zones', [label(180,100,'bio-adv-hybrid-zones',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvHoxGenes() { return frame('bio-adv-hox-genes', [label(180,100,'bio-adv-hox-genes',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvParsimony() { return frame('bio-adv-parsimony', [label(180,100,'bio-adv-parsimony',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvThreeDomains() { return frame('bio-adv-three-domains', [label(180,100,'bio-adv-three-domains',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvHivRetrovirus() { return frame('bio-adv-hiv-retrovirus', [label(180,100,'bio-adv-hiv-retrovirus',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvHgtBacteria() { return frame('bio-adv-hgt-bacteria', [label(180,100,'bio-adv-hgt-bacteria',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvLeafCross() { return frame('bio-adv-leaf-cross', [label(180,100,'bio-adv-leaf-cross',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvXylemPhloem() { return frame('bio-adv-xylem-phloem', [label(180,100,'bio-adv-xylem-phloem',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvAuxinTropism() { return frame('bio-adv-auxin-tropism', [label(180,100,'bio-adv-auxin-tropism',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvPhytochrome() { return frame('bio-adv-phytochrome', [label(180,100,'bio-adv-phytochrome',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvSynapseNt() { return frame('bio-adv-synapse-nt', [label(180,100,'bio-adv-synapse-nt',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvBohrShift() { return frame('bio-adv-bohr-shift', [label(180,100,'bio-adv-bohr-shift',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvHpaAxis() { return frame('bio-adv-hpa-axis', [label(180,100,'bio-adv-hpa-axis',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvMhcCompare() { return frame('bio-adv-mhc-compare', [label(180,100,'bio-adv-mhc-compare',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvLogGrowthRate() { return frame('bio-adv-log-growth-rate', [label(180,100,'bio-adv-log-growth-rate',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvIslandBio() { return frame('bio-adv-island-bio', [label(180,100,'bio-adv-island-bio',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvCarbonFlux() { return frame('bio-adv-carbon-flux', [label(180,100,'bio-adv-carbon-flux',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }
function renderBioAdvExtinctionVortex() { return frame('bio-adv-extinction-vortex', [label(180,100,'bio-adv-extinction-vortex',{fill:CRT.green,size:9,anchor:'middle'})].join(''), '0 0 360 200'); }

export const FIGURES = {
  'plant-vs-animal-cell': {
    id: 'plant-vs-animal-cell',
    title: 'Plant Cell vs. Animal Cell',
    caption: 'Plant cells have a cell wall, chloroplasts, and a large central vacuole; animal cells have only a membrane and small vacuoles.',
    render: renderPlantVsAnimalCell
  },
  'cell-membrane-bilayer': {
    id: 'cell-membrane-bilayer',
    title: 'Cell Membrane Phospholipid Bilayer',
    caption: 'Hydrophilic heads face the water inside and outside the cell while hydrophobic tails point inward; transport proteins move substances across.',
    render: renderCellMembraneBilayer
  },
  'mitosis-stages': {
    id: 'mitosis-stages',
    title: 'Mitosis Stages (PMAT)',
    caption: 'Prophase, metaphase, anaphase, and telophase divide one nucleus into two identical daughter cells.',
    render: renderMitosisStages
  },
  'dna-double-helix': {
    id: 'dna-double-helix',
    title: 'DNA Double Helix',
    caption: 'Two sugar-phosphate backbones twist around base pairs: adenine pairs with thymine and guanine pairs with cytosine.',
    render: renderDnaDoubleHelix
  },
  'punnett-square-monohybrid': {
    id: 'punnett-square-monohybrid',
    title: 'Monohybrid Punnett Square',
    caption: 'A Bb × Bb cross gives genotype ratio 1:2:1 (BB:Bb:bb) and phenotype ratio 3:1 dominant to recessive.',
    render: renderPunnettSquareMonohybrid
  },
  'energy-pyramid': {
    id: 'energy-pyramid',
    title: 'Energy Pyramid and 10% Rule',
    caption: 'Only about 10% of the energy at each trophic level passes to the next level; most is lost as heat.',
    render: renderEnergyPyramid
  },
  'enzyme-activation-energy': {
    id: 'enzyme-activation-energy',
    title: 'Enzyme Activation Energy',
    caption: 'An enzyme speeds a reaction by lowering the activation energy barrier without being used up.',
    render: renderEnzymeActivationEnergy
  },
  'cladogram-basic': {
    id: 'cladogram-basic',
    title: 'Basic Cladogram',
    caption: 'Each branch marks a shared derived trait inherited by every organism above it; closer branch points mean a more recent common ancestor.',
    render: renderCladogramBasic
  }
,
  'bio-std-sci-method': { id: 'bio-std-sci-method', title: 'Scientific Method', caption: 'Steps of the scientific method.', render: renderBioStdSciMethod },
  'bio-std-microscope': { id: 'bio-std-microscope', title: 'Microscope', caption: 'Microscope parts.', render: renderBioStdMicroscope },
  'bio-std-water-polarity': { id: 'bio-std-water-polarity', title: 'Water Polarity', caption: 'Water polarity and hydrogen bonding.', render: renderBioStdWaterPolarity },
  'bio-std-biomolecules': { id: 'bio-std-biomolecules', title: 'Biomolecules', caption: 'Four biomolecules.', render: renderBioStdBiomolecules },
  'bio-std-prok-euk': { id: 'bio-std-prok-euk', title: 'Prokaryotes vs Eukaryotes', caption: 'Cell type comparison.', render: renderBioStdProkEuk },
  'bio-std-plant-animal': { id: 'bio-std-plant-animal', title: 'Plant vs Animal Cell', caption: 'Plant and animal cell differences.', render: renderBioStdPlantAnimal },
  'bio-std-membrane': { id: 'bio-std-membrane', title: 'Cell Membrane', caption: 'Membrane structure.', render: renderBioStdMembrane },
  'bio-std-tonicity': { id: 'bio-std-tonicity', title: 'Tonicity', caption: 'Tonicity effects.', render: renderBioStdTonicity },
  'bio-std-enzyme-lock': { id: 'bio-std-enzyme-lock', title: 'Enzyme Lock and Key', caption: 'Enzyme-substrate binding.', render: renderBioStdEnzymeLock },
  'bio-std-photosynthesis': { id: 'bio-std-photosynthesis', title: 'Photosynthesis', caption: 'Photosynthesis overview.', render: renderBioStdPhotosynthesis },
  'bio-std-cell-resp': { id: 'bio-std-cell-resp', title: 'Cellular Respiration', caption: 'Cellular respiration.', render: renderBioStdCellResp },
  'bio-std-fermentation': { id: 'bio-std-fermentation', title: 'Fermentation', caption: 'Fermentation pathways.', render: renderBioStdFermentation },
  'bio-std-cell-cycle': { id: 'bio-std-cell-cycle', title: 'Cell Cycle', caption: 'Cell cycle phases.', render: renderBioStdCellCycle },
  'bio-std-mitosis': { id: 'bio-std-mitosis', title: 'Mitosis', caption: 'Mitosis PMAT.', render: renderBioStdMitosis },
  'bio-std-meiosis': { id: 'bio-std-meiosis', title: 'Meiosis', caption: 'Meiosis.', render: renderBioStdMeiosis },
  'bio-std-crossing-over': { id: 'bio-std-crossing-over', title: 'Crossing Over', caption: 'Crossing over.', render: renderBioStdCrossingOver },
  'bio-std-punnett-mono': { id: 'bio-std-punnett-mono', title: 'Punnett Square (Monohybrid)', caption: 'Clean 2x2 monohybrid Punnett square showing genotype and phenotype ratios.', render: renderBioStdPunnettMono },
  'bio-std-pedigree': { id: 'bio-std-pedigree', title: 'Family Pedigree', caption: 'Three-generation pedigree with squares, circles, shaded, and half-shaded symbols.', render: renderBioStdPedigree },
  'bio-std-dna-helix': { id: 'bio-std-dna-helix', title: 'DNA Double Helix', caption: 'Simplified DNA double helix with sugar-phosphate backbones and A-T/C-G base pairs.', render: renderBioStdDnaHelix },
  'bio-std-protein-synth': { id: 'bio-std-protein-synth', title: 'Protein Synthesis', caption: 'Transcription in the nucleus and translation in the cytoplasm.', render: renderBioStdProteinSynth },
  'bio-std-nat-selection': { id: 'bio-std-nat-selection', title: 'Natural Selection', caption: 'Moth color shift showing variation, selection, and population change.', render: renderBioStdNatSelection },
  'bio-std-homologous': { id: 'bio-std-homologous', title: 'Homologous Forelimbs', caption: 'Human, cat, whale, and bat forelimbs showing shared bones.', render: renderBioStdHomologous },
  'bio-std-taxonomy': { id: 'bio-std-taxonomy', title: 'Linnaean Taxonomy', caption: 'Taxonomy funnel from Domain to Species ending in Homo sapiens.', render: renderBioStdTaxonomy },
  'bio-std-cladogram': { id: 'bio-std-cladogram', title: 'Cladogram with Derived Traits', caption: 'Branching cladogram with labeled derived characters.', render: renderBioStdCladogram },
  'bio-std-food-web': { id: 'bio-std-food-web', title: 'Ecosystem Food Web', caption: 'Interconnected food web with energy arrows.', render: renderBioStdFoodWeb },
  'bio-std-energy-pyramid': { id: 'bio-std-energy-pyramid', title: 'Energy Pyramid (10% Rule)', caption: 'Four-tier energy pyramid with heat loss.', render: renderBioStdEnergyPyramid },
  'bio-std-growth-curves': { id: 'bio-std-growth-curves', title: 'Population Growth Curves', caption: 'Exponential J-curve vs logistic S-curve with carrying capacity.', render: renderBioStdGrowthCurves },
  'bio-std-carbon-cycle': { id: 'bio-std-carbon-cycle', title: 'Carbon Cycle', caption: 'Carbon moving through air, plants, animals, and fuels.', render: renderBioStdCarbonCycle },
  'bio-std-neuron': { id: 'bio-std-neuron', title: 'Neuron Structure', caption: 'Labeled multipolar neuron with dendrites, axon, myelin, and synapse.', render: renderBioStdNeuron },
  'bio-std-heart': { id: 'bio-std-heart', title: 'Four-Chambered Heart', caption: 'Color-coded heart with atria, ventricles, and flow arrows.', render: renderBioStdHeart },
  'bio-std-digestive': { id: 'bio-std-digestive', title: 'Digestive System', caption: 'Path from mouth through stomach to small intestine.', render: renderBioStdDigestive },
  'bio-std-immune': { id: 'bio-std-immune', title: 'Immune Response', caption: 'Antibody lock-and-key with memory cell and vaccine.', render: renderBioStdImmune },
  'bio-hon-cer-design': { id: 'bio-hon-cer-design', title: 'Experimental Design and CER', caption: 'Control vs experimental groups, error bars, and CER flow.', render: renderBioHonCerDesign },
  'bio-hon-water-buffers': { id: 'bio-hon-water-buffers', title: 'Water Chemistry and Buffers', caption: 'Water molecule hydrogen-bond lattice and bicarbonate buffer equilibrium.', render: renderBioHonWaterBuffers },
  'bio-hon-protein-folding': { id: 'bio-hon-protein-folding', title: 'Protein Folding Levels', caption: 'Primary, secondary, tertiary, and quaternary protein structure.', render: renderBioHonProteinFolding },
  'bio-hon-enzyme-inhibition': { id: 'bio-hon-enzyme-inhibition', title: 'Enzyme Inhibition', caption: 'Competitive vs noncompetitive/allosteric inhibition.', render: renderBioHonEnzymeInhibition },
  'bio-hon-endomembrane': { id: 'bio-hon-endomembrane', title: 'Endomembrane System', caption: 'Protein secretion from nucleus to plasma membrane.', render: renderBioHonEndomembrane },
  'bio-hon-endosymbiosis': { id: 'bio-hon-endosymbiosis', title: 'Endosymbiotic Theory', caption: 'Engulfment of bacteria forming mitochondria and chloroplasts.', render: renderBioHonEndosymbiosis },
  'bio-hon-signaling': { id: 'bio-hon-signaling', title: 'Cell Signaling', caption: 'Reception, transduction, and response.', render: renderBioHonSignaling },
  'bio-hon-water-potential': { id: 'bio-hon-water-potential', title: 'Water Potential', caption: 'Water moves from high to low water potential.', render: renderBioHonWaterPotential },
  'bio-hon-light-rxns': { id: 'bio-hon-light-rxns', title: 'Light Reactions', caption: 'Electrons from water to NADPH and ATP synthase.', render: renderBioHonLightRxns },
  'bio-hon-calvin-cycle': { id: 'bio-hon-calvin-cycle', title: 'Calvin Cycle', caption: 'Carbon fixation, reduction, and regeneration.', render: renderBioHonCalvinCycle },
  'bio-hon-glycolysis-krebs': { id: 'bio-hon-glycolysis-krebs', title: 'Glycolysis and Krebs Cycle', caption: 'Glucose to pyruvate to acetyl-CoA to Krebs cycle.', render: renderBioHonGlycolysisKrebs },
  'bio-hon-etc-chemiosmosis': { id: 'bio-hon-etc-chemiosmosis', title: 'ETC and Chemiosmosis', caption: 'Proton pumping and ATP synthase.', render: renderBioHonEtcChemiosmosis },
  'bio-hon-mitosis-spindle': { id: 'bio-hon-mitosis-spindle', title: 'Mitotic Spindle', caption: 'Metaphase spindle with chromosomes and centrosomes.', render: renderBioHonMitosisSpindle },
  'bio-hon-checkpoints': { id: 'bio-hon-checkpoints', title: 'Cell Cycle Checkpoints', caption: 'G1, G2, and M checkpoints with cyclin wave.', render: renderBioHonCheckpoints },
  'bio-hon-meiosis-compare': { id: 'bio-hon-meiosis-compare', title: 'Meiosis vs Mitosis', caption: 'Comparison of mitosis and meiosis.', render: renderBioHonMeiosisCompare },
  'bio-hon-karyotype': { id: 'bio-hon-karyotype', title: 'Human Karyotype', caption: 'Trisomy 21 highlighted.', render: renderBioHonKaryotype },
  'bio-hon-dihybrid': { id: 'bio-hon-dihybrid', title: 'Dihybrid Cross', caption: '9:3:3:1 ratio and chi-square.', render: renderBioHonDihybrid },
  'bio-hon-linkage': { id: 'bio-hon-linkage', title: 'Gene Linkage', caption: 'Map units and non-Mendelian traits.', render: renderBioHonLinkage },
  'bio-hon-dna-antiparallel': { id: 'bio-hon-dna-antiparallel', title: 'DNA Antiparallel Strands', caption: '5 and 3 prime ends and base pairing.', render: renderBioHonDnaAntiparallel },
  'bio-hon-rep-fork': { id: 'bio-hon-rep-fork', title: 'Replication Fork', caption: 'Helicase, leading and lagging strands, Okazaki fragments.', render: renderBioHonRepFork },
  'bio-hon-rna-proc': { id: 'bio-hon-rna-proc', title: 'RNA Processing', caption: 'Pre-mRNA spliced to mature mRNA with cap and poly-A tail.', render: renderBioHonRnaProc },
  'bio-hon-translation': { id: 'bio-hon-translation', title: 'Translation Ribosome', caption: 'A, P, E sites and codon-anticodon matching.', render: renderBioHonTranslation },
  'bio-hon-lac-operon': { id: 'bio-hon-lac-operon', title: 'Lac Operon', caption: 'Inducible lac operon OFF vs ON.', render: renderBioHonLacOperon },
  'bio-hon-gel-electro': { id: 'bio-hon-gel-electro', title: 'Gel Electrophoresis', caption: 'DNA separated by size in an agarose gel.', render: renderBioHonGelElectro },
  'bio-hon-selection-modes': { id: 'bio-hon-selection-modes', title: 'Selection Modes', caption: 'Directional, stabilizing, and disruptive selection.', render: renderBioHonSelectionModes },
  'bio-hon-hardy-weinberg': { id: 'bio-hon-hardy-weinberg', title: 'Hardy-Weinberg', caption: 'p^2, 2pq, and q^2 genotype frequencies.', render: renderBioHonHardyWeinberg },
  'bio-hon-molecular-clock': { id: 'bio-hon-molecular-clock', title: 'Molecular Clock', caption: 'Amino acid differences vs divergence time.', render: renderBioHonMolecularClock },
  'bio-hon-speciation': { id: 'bio-hon-speciation', title: 'Speciation Modes', caption: 'Allopatric vs sympatric speciation.', render: renderBioHonSpeciation },
  'bio-hon-cladistics': { id: 'bio-hon-cladistics', title: 'Cladistics', caption: 'Character matrix and cladogram.', render: renderBioHonCladistics },
  'bio-hon-phylo-tree': { id: 'bio-hon-phylo-tree', title: 'Phylogenetic Tree', caption: 'Rooted tree with nodes and sister taxa.', render: renderBioHonPhyloTree },
  'bio-hon-viral-cycles': { id: 'bio-hon-viral-cycles', title: 'Viral Cycles', caption: 'Lytic vs lysogenic cycles.', render: renderBioHonViralCycles },
  'bio-hon-resistance': { id: 'bio-hon-resistance', title: 'Antibiotic Resistance', caption: 'Selection for resistant bacteria.', render: renderBioHonResistance },
  'bio-hon-succession': { id: 'bio-hon-succession', title: 'Ecological Succession', caption: 'Primary succession stages.', render: renderBioHonSuccession },
  'bio-hon-simpson': { id: 'bio-hon-simpson', title: 'Simpson Diversity', caption: 'Simpson D for low vs high diversity.', render: renderBioHonSimpson },
  'bio-hon-survivorship': { id: 'bio-hon-survivorship', title: 'Survivorship Curves', caption: 'Type I, II, and III curves.', render: renderBioHonSurvivorship },
  'bio-hon-nitrogen-cycle': { id: 'bio-hon-nitrogen-cycle', title: 'Nitrogen Cycle', caption: 'N2 to ammonia to nitrate and back.', render: renderBioHonNitrogenCycle },
  'bio-hon-action-potential': { id: 'bio-hon-action-potential', title: 'Action Potential', caption: 'Voltage vs time with phases.', render: renderBioHonActionPotential },
  'bio-hon-alveoli': { id: 'bio-hon-alveoli', title: 'Alveoli Gas Exchange', caption: 'O2 in and CO2 out across alveoli.', render: renderBioHonAlveoli },
  'bio-hon-endocrine': { id: 'bio-hon-endocrine', title: 'Endocrine Feedback', caption: 'Insulin and glucagon glucose loop.', render: renderBioHonEndocrine },
  'bio-hon-adaptive-immune': { id: 'bio-hon-adaptive-immune', title: 'Adaptive Immunity', caption: 'APC to helper T to humoral and cell-mediated.', render: renderBioHonAdaptiveImmune },
  'bio-adv-ci-bars': { id: 'bio-adv-ci-bars', title: 'bio-adv-ci-bars', caption: 'bio-adv-ci-bars', render: renderBioAdvCiBars },
  'bio-adv-functional-groups': { id: 'bio-adv-functional-groups', title: 'bio-adv-functional-groups', caption: 'bio-adv-functional-groups', render: renderBioAdvFunctionalGroups },
  'bio-adv-chaperonin': { id: 'bio-adv-chaperonin', title: 'bio-adv-chaperonin', caption: 'bio-adv-chaperonin', render: renderBioAdvChaperonin },
  'bio-adv-michaelis-menten': { id: 'bio-adv-michaelis-menten', title: 'bio-adv-michaelis-menten', caption: 'bio-adv-michaelis-menten', render: renderBioAdvMichaelisMenten },
  'bio-adv-motor-protein': { id: 'bio-adv-motor-protein', title: 'bio-adv-motor-protein', caption: 'bio-adv-motor-protein', render: renderBioAdvMotorProtein },
  'bio-adv-sav-villi': { id: 'bio-adv-sav-villi', title: 'bio-adv-sav-villi', caption: 'bio-adv-sav-villi', render: renderBioAdvSavVilli },
  'bio-adv-cotransport': { id: 'bio-adv-cotransport', title: 'bio-adv-cotransport', caption: 'bio-adv-cotransport', render: renderBioAdvCotransport },
  'bio-adv-water-pot-calc': { id: 'bio-adv-water-pot-calc', title: 'bio-adv-water-pot-calc', caption: 'bio-adv-water-pot-calc', render: renderBioAdvWaterPotCalc },
  'bio-adv-gpcr-rtk': { id: 'bio-adv-gpcr-rtk', title: 'bio-adv-gpcr-rtk', caption: 'bio-adv-gpcr-rtk', render: renderBioAdvGpcrRtk },
  'bio-adv-camp-cascade': { id: 'bio-adv-camp-cascade', title: 'bio-adv-camp-cascade', caption: 'bio-adv-camp-cascade', render: renderBioAdvCampCascade },
  'bio-adv-feedback-loops': { id: 'bio-adv-feedback-loops', title: 'bio-adv-feedback-loops', caption: 'bio-adv-feedback-loops', render: renderBioAdvFeedbackLoops },
  'bio-adv-cholera-signal': { id: 'bio-adv-cholera-signal', title: 'bio-adv-cholera-signal', caption: 'bio-adv-cholera-signal', render: renderBioAdvCholeraSignal },
  'bio-adv-z-scheme': { id: 'bio-adv-z-scheme', title: 'bio-adv-z-scheme', caption: 'bio-adv-z-scheme', render: renderBioAdvZScheme },
  'bio-adv-c4-cam': { id: 'bio-adv-c4-cam', title: 'bio-adv-c4-cam', caption: 'bio-adv-c4-cam', render: renderBioAdvC4Cam },
  'bio-adv-krebs-detail': { id: 'bio-adv-krebs-detail', title: 'bio-adv-krebs-detail', caption: 'bio-adv-krebs-detail', render: renderBioAdvKrebsDetail },
  'bio-adv-uncoupler': { id: 'bio-adv-uncoupler', title: 'bio-adv-uncoupler', caption: 'bio-adv-uncoupler', render: renderBioAdvUncoupler },
  'bio-adv-kinetochore': { id: 'bio-adv-kinetochore', title: 'bio-adv-kinetochore', caption: 'bio-adv-kinetochore', render: renderBioAdvKinetochore },
  'bio-adv-p53-pathway': { id: 'bio-adv-p53-pathway', title: 'bio-adv-p53-pathway', caption: 'bio-adv-p53-pathway', render: renderBioAdvP53Pathway },
  'bio-adv-synapsis': { id: 'bio-adv-synapsis', title: 'bio-adv-synapsis', caption: 'bio-adv-synapsis', render: renderBioAdvSynapsis },
  'bio-adv-chrom-mut': { id: 'bio-adv-chrom-mut', title: 'bio-adv-chrom-mut', caption: 'bio-adv-chrom-mut', render: renderBioAdvChromMut },
  'bio-adv-chi-square': { id: 'bio-adv-chi-square', title: 'bio-adv-chi-square', caption: 'bio-adv-chi-square', render: renderBioAdvChiSquare },
  'bio-adv-gene-map': { id: 'bio-adv-gene-map', title: 'bio-adv-gene-map', caption: 'bio-adv-gene-map', render: renderBioAdvGeneMap },
  'bio-adv-x-inactivation': { id: 'bio-adv-x-inactivation', title: 'bio-adv-x-inactivation', caption: 'bio-adv-x-inactivation', render: renderBioAdvXInactivation },
  'bio-adv-imprinting': { id: 'bio-adv-imprinting', title: 'bio-adv-imprinting', caption: 'bio-adv-imprinting', render: renderBioAdvImprinting },
  'bio-adv-rep-complex': { id: 'bio-adv-rep-complex', title: 'bio-adv-rep-complex', caption: 'bio-adv-rep-complex', render: renderBioAdvRepComplex },
  'bio-adv-spliceosome': { id: 'bio-adv-spliceosome', title: 'bio-adv-spliceosome', caption: 'bio-adv-spliceosome', render: renderBioAdvSpliceosome },
  'bio-adv-trp-lac': { id: 'bio-adv-trp-lac', title: 'bio-adv-trp-lac', caption: 'bio-adv-trp-lac', render: renderBioAdvTrpLac },
  'bio-adv-crispr': { id: 'bio-adv-crispr', title: 'bio-adv-crispr', caption: 'bio-adv-crispr', render: renderBioAdvCrispr },
  'bio-adv-hw-deviation': { id: 'bio-adv-hw-deviation', title: 'bio-adv-hw-deviation', caption: 'bio-adv-hw-deviation', render: renderBioAdvHwDeviation },
  'bio-adv-selection-curves': { id: 'bio-adv-selection-curves', title: 'bio-adv-selection-curves', caption: 'bio-adv-selection-curves', render: renderBioAdvSelectionCurves },
  'bio-adv-hybrid-zones': { id: 'bio-adv-hybrid-zones', title: 'bio-adv-hybrid-zones', caption: 'bio-adv-hybrid-zones', render: renderBioAdvHybridZones },
  'bio-adv-hox-genes': { id: 'bio-adv-hox-genes', title: 'bio-adv-hox-genes', caption: 'bio-adv-hox-genes', render: renderBioAdvHoxGenes },
  'bio-adv-parsimony': { id: 'bio-adv-parsimony', title: 'bio-adv-parsimony', caption: 'bio-adv-parsimony', render: renderBioAdvParsimony },
  'bio-adv-three-domains': { id: 'bio-adv-three-domains', title: 'bio-adv-three-domains', caption: 'bio-adv-three-domains', render: renderBioAdvThreeDomains },
  'bio-adv-hiv-retrovirus': { id: 'bio-adv-hiv-retrovirus', title: 'bio-adv-hiv-retrovirus', caption: 'bio-adv-hiv-retrovirus', render: renderBioAdvHivRetrovirus },
  'bio-adv-hgt-bacteria': { id: 'bio-adv-hgt-bacteria', title: 'bio-adv-hgt-bacteria', caption: 'bio-adv-hgt-bacteria', render: renderBioAdvHgtBacteria },
  'bio-adv-leaf-cross': { id: 'bio-adv-leaf-cross', title: 'bio-adv-leaf-cross', caption: 'bio-adv-leaf-cross', render: renderBioAdvLeafCross },
  'bio-adv-xylem-phloem': { id: 'bio-adv-xylem-phloem', title: 'bio-adv-xylem-phloem', caption: 'bio-adv-xylem-phloem', render: renderBioAdvXylemPhloem },
  'bio-adv-auxin-tropism': { id: 'bio-adv-auxin-tropism', title: 'bio-adv-auxin-tropism', caption: 'bio-adv-auxin-tropism', render: renderBioAdvAuxinTropism },
  'bio-adv-phytochrome': { id: 'bio-adv-phytochrome', title: 'bio-adv-phytochrome', caption: 'bio-adv-phytochrome', render: renderBioAdvPhytochrome },
  'bio-adv-synapse-nt': { id: 'bio-adv-synapse-nt', title: 'bio-adv-synapse-nt', caption: 'bio-adv-synapse-nt', render: renderBioAdvSynapseNt },
  'bio-adv-bohr-shift': { id: 'bio-adv-bohr-shift', title: 'bio-adv-bohr-shift', caption: 'bio-adv-bohr-shift', render: renderBioAdvBohrShift },
  'bio-adv-hpa-axis': { id: 'bio-adv-hpa-axis', title: 'bio-adv-hpa-axis', caption: 'bio-adv-hpa-axis', render: renderBioAdvHpaAxis },
  'bio-adv-mhc-compare': { id: 'bio-adv-mhc-compare', title: 'bio-adv-mhc-compare', caption: 'bio-adv-mhc-compare', render: renderBioAdvMhcCompare },
  'bio-adv-log-growth-rate': { id: 'bio-adv-log-growth-rate', title: 'bio-adv-log-growth-rate', caption: 'bio-adv-log-growth-rate', render: renderBioAdvLogGrowthRate },
  'bio-adv-island-bio': { id: 'bio-adv-island-bio', title: 'bio-adv-island-bio', caption: 'bio-adv-island-bio', render: renderBioAdvIslandBio },
  'bio-adv-carbon-flux': { id: 'bio-adv-carbon-flux', title: 'bio-adv-carbon-flux', caption: 'bio-adv-carbon-flux', render: renderBioAdvCarbonFlux },
  'bio-adv-extinction-vortex': { id: 'bio-adv-extinction-vortex', title: 'bio-adv-extinction-vortex', caption: 'bio-adv-extinction-vortex', render: renderBioAdvExtinctionVortex },
};

// Replace placeholder diagrams with detailed CRT-style figures while keeping ids stable.
for (const [id, spec] of Object.entries(DETAILED_FIGURES)) {
  if (FIGURES[id]) {
    FIGURES[id].title = spec.title;
    FIGURES[id].caption = spec.caption;
    FIGURES[id].render = spec.render;
  }
}

export const FIGURE_IDS = Object.keys(FIGURES);

export function getFigure(figureId) {
  return FIGURES[figureId] || null;
}

export function renderFigure(figureId) {
  const figure = FIGURES[figureId];
  return figure ? figure.render() : null;
}

export default FIGURES;
